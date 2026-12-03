import type { D1Database } from '@cloudflare/workers-types'
import { describe, expect, it } from 'vitest'
import type { Env } from '../functions/api/_shared'
import { onRequest as deleteAccountHandler } from '../functions/api/delete-account'
import { onRequest as waitlistHandler } from '../functions/api/waitlist'

interface DbCall {
  sql: string
  values: unknown[]
}

function createDb(options: { failOnRun?: boolean } = {}) {
  const calls: DbCall[] = []

  const db = {
    prepare(sql: string) {
      return {
        bind(...values: unknown[]) {
          return {
            run: async () => {
              if (options.failOnRun === true) {
                throw new Error('D1 write failed')
              }

              calls.push({ sql, values })
              return { success: true, meta: {} }
            },
          }
        },
      }
    },
  }

  return { calls, db: db as unknown as D1Database }
}

function createContext(request: Request, env: Env) {
  return {
    request,
    env,
    params: {},
    data: {},
    next: async () => new Response(null, { status: 404 }),
    functionPath: '/api/test',
    waitUntil: () => undefined,
    passThroughOnException: () => undefined,
  } as unknown as Parameters<typeof waitlistHandler>[0]
}

function postJson(path: string, body: unknown): Request {
  return new Request(`http://famiro.test${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

describe('POST /api/waitlist', () => {
  it('registers a normalized email with the resolved locale', async () => {
    const { calls, db } = createDb()
    const response = await waitlistHandler(
      createContext(
        postJson('/api/waitlist', {
          email: '  Parent@Example.com ',
          locale: 'fr',
        }),
        { DB: db },
      ),
    )

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({
      ok: true,
      status: 'registered',
    })
    expect(calls).toHaveLength(1)

    const [call] = calls
    expect(call?.sql).toContain('INSERT INTO waitlist_leads')
    expect(call?.values[0]).toMatch(/^lead_/)
    expect(call?.values[1]).toBe('parent@example.com')
    expect(call?.values[2]).toBe('fr')
    expect(call?.values[3]).toBe(call?.values[4])
  })

  it('falls back to en for an unsupported locale', async () => {
    const { calls, db } = createDb()
    const response = await waitlistHandler(
      createContext(
        postJson('/api/waitlist', { email: 'a@b.co', locale: 'xx' }),
        { DB: db },
      ),
    )

    expect(response.status).toBe(200)
    expect(calls[0]?.values[2]).toBe('en')
  })

  it('rejects an invalid email', async () => {
    const { calls, db } = createDb()
    const response = await waitlistHandler(
      createContext(postJson('/api/waitlist', { email: 'not-an-email' }), {
        DB: db,
      }),
    )

    expect(response.status).toBe(400)
    await expect(response.json()).resolves.toEqual({
      ok: false,
      errorCode: 'INVALID_EMAIL',
    })
    expect(calls).toHaveLength(0)
  })

  it('answers a honeypot submission without writing to D1', async () => {
    const { calls, db } = createDb()
    const response = await waitlistHandler(
      createContext(
        postJson('/api/waitlist', {
          email: 'bot@example.com',
          honeypot: 'gotcha',
        }),
        { DB: db },
      ),
    )

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({
      ok: true,
      status: 'registered',
    })
    expect(calls).toHaveLength(0)
  })

  it('rejects malformed JSON', async () => {
    const { db } = createDb()
    const response = await waitlistHandler(
      createContext(postJson('/api/waitlist', 'not json'), { DB: db }),
    )

    expect(response.status).toBe(400)
    await expect(response.json()).resolves.toMatchObject({
      errorCode: 'INVALID_JSON',
    })
  })

  it('allows only POST and OPTIONS', async () => {
    const { db } = createDb()
    const get = await waitlistHandler(
      createContext(new Request('http://famiro.test/api/waitlist'), { DB: db }),
    )
    expect(get.status).toBe(405)
    expect(get.headers.get('allow')).toBe('POST, OPTIONS')

    const options = await waitlistHandler(
      createContext(
        new Request('http://famiro.test/api/waitlist', { method: 'OPTIONS' }),
        { DB: db },
      ),
    )
    expect(options.status).toBe(204)
  })

  it('returns 503 when the D1 binding is missing', async () => {
    const response = await waitlistHandler(
      createContext(postJson('/api/waitlist', { email: 'a@b.co' }), {}),
    )

    expect(response.status).toBe(503)
    await expect(response.json()).resolves.toMatchObject({
      errorCode: 'SERVICE_UNCONFIGURED',
    })
  })

  it('returns 500 when the D1 write fails', async () => {
    const { db } = createDb({ failOnRun: true })
    const response = await waitlistHandler(
      createContext(postJson('/api/waitlist', { email: 'a@b.co' }), { DB: db }),
    )

    expect(response.status).toBe(500)
    await expect(response.json()).resolves.toMatchObject({
      errorCode: 'SERVER_ERROR',
    })
  })
})

describe('POST /api/delete-account', () => {
  const validBody = {
    email: ' Parent@Example.com ',
    familyName: ' Famille Martin ',
    role: 'PARENT',
    confirmedPermanent: true,
    locale: 'fr',
  }

  it('records a pending deletion request with a 7 day SLA', async () => {
    const { calls, db } = createDb()
    const response = await deleteAccountHandler(
      createContext(postJson('/api/delete-account', validBody), { DB: db }),
    )

    expect(response.status).toBe(200)
    const payload = (await response.json()) as {
      ok: boolean
      requestId: string
      slaDays: number
      status: string
    }

    expect(payload.ok).toBe(true)
    expect(payload.requestId).toMatch(/^req_/)
    expect(payload.slaDays).toBe(7)
    expect(payload.status).toBe('PENDING_VERIFICATION')

    expect(calls).toHaveLength(1)
    const [call] = calls
    expect(call?.sql).toContain('INSERT INTO deletion_requests')
    expect(call?.values[0]).toBe(payload.requestId)
    expect(call?.values[1]).toBe('parent@example.com')
    expect(call?.values[2]).toBe('Famille Martin')
    expect(call?.values[3]).toBe('PARENT')
    expect(call?.values[4]).toBe(1)
    expect(call?.values[5]).toBe('fr')

    const slaDueAt = Date.parse(String(call?.values[6]))
    const createdAt = Date.parse(String(call?.values[7]))

    expect(slaDueAt - createdAt).toBe(7 * 24 * 60 * 60 * 1000)
  })

  it('requires explicit permanent-deletion consent', async () => {
    const { calls, db } = createDb()
    const response = await deleteAccountHandler(
      createContext(
        postJson('/api/delete-account', {
          ...validBody,
          confirmedPermanent: false,
        }),
        { DB: db },
      ),
    )

    expect(response.status).toBe(400)
    await expect(response.json()).resolves.toEqual({
      ok: false,
      errorCode: 'CONSENT_REQUIRED',
    })
    expect(calls).toHaveLength(0)
  })

  it('rejects an unknown role', async () => {
    const { db } = createDb()
    const response = await deleteAccountHandler(
      createContext(
        postJson('/api/delete-account', { ...validBody, role: 'GRANDPARENT' }),
        { DB: db },
      ),
    )

    expect(response.status).toBe(400)
    await expect(response.json()).resolves.toMatchObject({
      errorCode: 'INVALID_ROLE',
    })
  })

  it('rejects a family name longer than 120 characters', async () => {
    const { db } = createDb()
    const response = await deleteAccountHandler(
      createContext(
        postJson('/api/delete-account', {
          ...validBody,
          familyName: 'x'.repeat(121),
        }),
        { DB: db },
      ),
    )

    expect(response.status).toBe(400)
    await expect(response.json()).resolves.toMatchObject({
      errorCode: 'FIELD_TOO_LONG',
    })
  })

  it('answers a honeypot submission without writing to D1', async () => {
    const { calls, db } = createDb()
    const response = await deleteAccountHandler(
      createContext(
        postJson('/api/delete-account', {
          ...validBody,
          honeypot: 'gotcha',
        }),
        { DB: db },
      ),
    )

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toMatchObject({
      ok: true,
      slaDays: 7,
    })
    expect(calls).toHaveLength(0)
  })

  it('allows only POST and OPTIONS', async () => {
    const { db } = createDb()
    const response = await deleteAccountHandler(
      createContext(
        new Request('http://famiro.test/api/delete-account'),
        { DB: db },
      ),
    )

    expect(response.status).toBe(405)
  })
})
