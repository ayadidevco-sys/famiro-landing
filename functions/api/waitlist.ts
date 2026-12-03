import {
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
  nowIso,
  readJsonBody,
  resolveLocale,
  serviceUnconfigured,
  type FamiroPagesFunction,
} from './_shared'

const UPSERT_WAITLIST_LEAD = `
  INSERT INTO waitlist_leads (id, email_normalized, locale, created_at, updated_at)
  VALUES (?, ?, ?, ?, ?)
  ON CONFLICT (email_normalized) DO UPDATE SET
    locale = excluded.locale,
    updated_at = excluded.updated_at
`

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

  // A filled honeypot means a bot. Answer exactly like a real signup so the
  // bot learns nothing, but never touch D1 or send a notification.
  if (hasHoneypot(parsed.body)) {
    return jsonResponse({ ok: true, status: 'registered' })
  }

  const email = normalizeEmail(parsed.body.email)

  if (email === null) {
    return errorResponse('INVALID_EMAIL', 400)
  }

  if (!hasDatabase(env)) {
    logEvent('error', 'waitlist.database_unbound')
    return serviceUnconfigured()
  }

  const locale = resolveLocale(parsed.body.locale)
  const recordId = createId('lead')
  const timestamp = nowIso()

  try {
    await env.DB.prepare(UPSERT_WAITLIST_LEAD)
      .bind(recordId, email, locale, timestamp, timestamp)
      .run()
  } catch (error) {
    logEvent('error', 'waitlist.write_failed', {
      message: error instanceof Error ? error.message : String(error),
    })
    return errorResponse('SERVER_ERROR', 500)
  }

  dispatchNotification(env, context, {
    event: 'waitlist.registered',
    recordId,
    locale,
    email,
  })

  return jsonResponse({ ok: true, status: 'registered' })
}
