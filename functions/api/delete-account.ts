import {
  addDaysIso,
  createId,
  dispatchNotification,
  errorResponse,
  handleOptions,
  hasDatabase,
  hasHoneypot,
  jsonResponse,
  logEvent,
  methodNotAllowed,
  normalizeEmail,
  readBoolean,
  readJsonBody,
  readOptionalText,
  resolveLocale,
  resolveRole,
  serviceUnconfigured,
  type FamiroPagesFunction,
} from './_shared'

const INSERT_DELETION_REQUEST = `
  INSERT INTO deletion_requests (
    id, email_normalized, family_name, role, confirmed_permanent,
    locale, status, sla_due_at, created_at
  )
  VALUES (?, ?, ?, ?, ?, ?, 'PENDING_VERIFICATION', ?, ?)
`

const SLA_DAYS = 7

export const onRequest: FamiroPagesFunction = async (context) => {
  const { request, env } = context

  if (request.method === 'OPTIONS') {
    return handleOptions()
  }

  if (request.method !== 'POST') {
    return methodNotAllowed()
  }

  const parsed = await readJsonBody(request)

  if (!parsed.ok) {
    return parsed.response
  }

  const requestId = createId('req')

  const accepted = () =>
    jsonResponse({
      ok: true,
      requestId,
      slaDays: SLA_DAYS,
      status: 'PENDING_VERIFICATION',
    })

  // A filled honeypot means a bot. Answer exactly like a real request so the
  // bot learns nothing, but never touch D1 or send a notification.
  if (hasHoneypot(parsed.body)) {
    return accepted()
  }

  const email = normalizeEmail(parsed.body.email)

  if (email === null) {
    return errorResponse('INVALID_EMAIL', 400)
  }

  if (!readBoolean(parsed.body.confirmedPermanent)) {
    return errorResponse('CONSENT_REQUIRED', 400)
  }

  const { role, invalid } = resolveRole(parsed.body.role)

  if (invalid) {
    return errorResponse('INVALID_ROLE', 400)
  }

  const familyName = readOptionalText(parsed.body.familyName, 120)

  if (familyName.tooLong) {
    return errorResponse('FIELD_TOO_LONG', 400)
  }

  if (!hasDatabase(env)) {
    logEvent('error', 'deletion.database_unbound')
    return serviceUnconfigured()
  }

  const locale = resolveLocale(parsed.body.locale)
  // One clock read keeps the stored SLA exactly seven days after the record;
  // a second read lands a millisecond later and makes the pair inexact.
  const createdAt = new Date()
  const createdAtIso = createdAt.toISOString()
  const slaDueAt = addDaysIso(SLA_DAYS, createdAt)

  try {
    await env.DB.prepare(INSERT_DELETION_REQUEST)
      .bind(
        requestId,
        email,
        familyName.value,
        role,
        1,
        locale,
        slaDueAt,
        createdAtIso,
      )
      .run()
  } catch (error) {
    logEvent('error', 'deletion.write_failed', {
      message: error instanceof Error ? error.message : String(error),
    })
    return errorResponse('SERVER_ERROR', 500)
  }

  dispatchNotification(env, context, {
    event: 'deletion.requested',
    recordId: requestId,
    locale,
    email,
  })

  return accepted()
}
