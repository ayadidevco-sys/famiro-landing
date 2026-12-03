/**
 * Shared POST helper for the two public forms.
 *
 * A slow or stalled network must not leave a submit button spinning forever,
 * and a rejected request has to keep the server's error code so the form can
 * point at the right field instead of blaming the connection for everything.
 */
export type ApiErrorCode =
  | 'INVALID_JSON'
  | 'INVALID_EMAIL'
  | 'CONSENT_REQUIRED'
  | 'INVALID_ROLE'
  | 'FIELD_TOO_LONG'
  | 'SERVICE_UNCONFIGURED'
  | 'SERVER_ERROR'

export type SubmitResult =
  | { ok: true }
  | { ok: false; errorCode: ApiErrorCode | null }

const REQUEST_TIMEOUT_MS = 15_000

const ERROR_CODES: ReadonlySet<string> = new Set([
  'INVALID_JSON',
  'INVALID_EMAIL',
  'CONSENT_REQUIRED',
  'INVALID_ROLE',
  'FIELD_TOO_LONG',
  'SERVICE_UNCONFIGURED',
  'SERVER_ERROR',
])

function isErrorCode(value: unknown): value is ApiErrorCode {
  return typeof value === 'string' && ERROR_CODES.has(value)
}

function readErrorCode(payload: unknown): ApiErrorCode | null {
  if (typeof payload !== 'object' || payload === null) {
    return null
  }

  const code = (payload as { errorCode?: unknown }).errorCode

  return isErrorCode(code) ? code : null
}

function readOk(payload: unknown): boolean {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    (payload as { ok?: unknown }).ok === true
  )
}

export async function postJson(
  endpoint: string,
  body: Record<string, unknown>,
): Promise<SubmitResult> {
  const timeout =
    typeof AbortSignal.timeout === 'function'
      ? AbortSignal.timeout(REQUEST_TIMEOUT_MS)
      : undefined

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify(body),
      signal: timeout,
    })

    const payload: unknown = await response.json().catch(() => null)

    if (response.ok && readOk(payload)) {
      return { ok: true }
    }

    return { ok: false, errorCode: readErrorCode(payload) }
  } catch {
    // Offline, timed out, or blocked. The visitor can try again.
    return { ok: false, errorCode: null }
  }
}
