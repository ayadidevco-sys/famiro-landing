import type { D1Database, EventContext, PagesFunction } from '@cloudflare/workers-types'

export const SUPPORTED_LOCALES = ['fr', 'en', 'es', 'pt', 'it', 'de'] as const

export type LocaleCode = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: LocaleCode = 'en'

export interface Env {
  DB?: D1Database
  NOTIFICATION_WEBHOOK_URL?: string
}

export type PagesContext = EventContext<Env, string, Record<string, unknown>>

export type FamiroPagesFunction = PagesFunction<Env>

export type JsonBody = Record<string, unknown>

export type ApiErrorCode =
  | 'INVALID_JSON'
  | 'INVALID_EMAIL'
  | 'CONSENT_REQUIRED'
  | 'INVALID_ROLE'
  | 'FIELD_TOO_LONG'
  | 'SERVICE_UNCONFIGURED'
  | 'SERVER_ERROR'

const JSON_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
} as const

export function jsonResponse(
  payload: unknown,
  status = 200,
  headers: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...JSON_HEADERS, ...headers },
  })
}

export function errorResponse(errorCode: ApiErrorCode, status: number): Response {
  return jsonResponse({ ok: false, errorCode }, status)
}

export function handleOptions(): Response {
  return new Response(null, {
    status: 204,
    headers: { allow: 'POST, OPTIONS', 'cache-control': 'no-store' },
  })
}

export function methodNotAllowed(): Response {
  return jsonResponse({ ok: false, errorCode: 'METHOD_NOT_ALLOWED' }, 405, {
    allow: 'POST, OPTIONS',
  })
}

export async function readJsonBody(
  request: Request,
): Promise<{ ok: true; body: JsonBody } | { ok: false; response: Response }> {
  let parsed: unknown

  try {
    parsed = await request.json()
  } catch {
    return { ok: false, response: errorResponse('INVALID_JSON', 400) }
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return { ok: false, response: errorResponse('INVALID_JSON', 400) }
  }

  return { ok: true, body: parsed as JsonBody }
}

export interface TrimmedString {
  value: string
  tooLong: boolean
}

export function readTrimmed(value: unknown, maxLength: number): TrimmedString {
  if (typeof value !== 'string') {
    return { value: '', tooLong: false }
  }

  const trimmed = value.trim()
  return { value: trimmed, tooLong: trimmed.length > maxLength }
}

export function readOptionalText(
  value: unknown,
  maxLength: number,
): { value: string | null; tooLong: boolean } {
  const { value: trimmed, tooLong } = readTrimmed(value, maxLength)
  return { value: trimmed.length > 0 ? trimmed : null, tooLong }
}

export function readBoolean(value: unknown): boolean {
  return value === true
}

export function hasHoneypot(body: JsonBody): boolean {
  for (const field of ['honeypot', 'company_website']) {
    const raw = body[field]
    if (typeof raw === 'string' && raw.trim().length > 0) {
      return true
    }
  }

  return false
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null
  }

  const email = value.trim().toLowerCase()

  if (email.length < 5 || email.length > 254) {
    return null
  }

  if (!EMAIL_PATTERN.test(email)) {
    return null
  }

  return email
}

export function isLocaleCode(value: unknown): value is LocaleCode {
  return (
    typeof value === 'string' &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  )
}

export function resolveLocale(value: unknown): LocaleCode {
  return isLocaleCode(value) ? value : DEFAULT_LOCALE
}

export type MemberRole = 'PARENT' | 'CHILD'

export function resolveRole(
  value: unknown,
): { role: MemberRole | null; invalid: boolean } {
  if (value === undefined || value === null || value === '') {
    return { role: null, invalid: false }
  }

  if (value === 'PARENT' || value === 'CHILD') {
    return { role: value, invalid: false }
  }

  return { role: null, invalid: true }
}

export function nowIso(): string {
  return new Date().toISOString()
}

export function addDaysIso(days: number, from = new Date()): string {
  return new Date(from.getTime() + days * 24 * 60 * 60 * 1000).toISOString()
}

export function createId(prefix: string): string {
  return `${prefix}_${crypto.randomUUID()}`
}

export interface NotificationPayload {
  event: 'waitlist.registered' | 'deletion.requested'
  recordId: string
  locale: LocaleCode
  email: string
}

export function logEvent(
  level: 'info' | 'warn' | 'error',
  event: string,
  details: Record<string, unknown> = {},
): void {
  const line = JSON.stringify({ level, event, ...details })

  if (level === 'error') {
    console.error(line)
  } else if (level === 'warn') {
    console.warn(line)
  } else {
    console.log(line)
  }
}

export function dispatchNotification(
  env: Env,
  ctx: PagesContext,
  payload: NotificationPayload,
): void {
  const endpoint = env.NOTIFICATION_WEBHOOK_URL

  if (!endpoint) {
    return
  }

  const body = JSON.stringify({ ...payload, sentAt: nowIso() })

  ctx.waitUntil(
    fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body,
    })
      .then(() => undefined)
      .catch((error: unknown) => {
        logEvent('warn', 'notification.dispatch_failed', {
          message: error instanceof Error ? error.message : String(error),
        })
      }),
  )
}

export function hasDatabase(env: Env): env is Env & { DB: D1Database } {
  return env.DB !== undefined && env.DB !== null
}

export function serviceUnconfigured(): Response {
  return errorResponse('SERVICE_UNCONFIGURED', 503)
}
