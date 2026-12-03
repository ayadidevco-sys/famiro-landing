# Cloudflare Pages Functions API Contracts

**Date**: 2026-12-02  
**Runtime**: Cloudflare Pages Functions (`landing_page/functions/api/`)  
**Storage Binding**: Cloudflare D1 (`env.DB`) + optional `env.NOTIFICATION_WEBHOOK_URL`

---

## 1. `POST /api/waitlist`

Registers an email address for the Famiro Android Google Play early-access waitlist from `/#early-access`.

### Request

- **Method**: `POST`
- **Headers**: `Content-Type: application/json`, `Accept: application/json`
- **Body**:
  ```json
  {
    "email": "parent@example.com",
    "locale": "fr",
    "honeypot": ""
  }
  ```

### Validation Rules

1. `email`: Required string, trimmed length `5..254`, valid email format (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`).
2. `locale`: Optional string; defaults to `"en"` if omitted or outside `["fr", "en", "es", "pt", "it", "de"]`.
3. `honeypot`: Optional string; if non-empty, return `200 OK` `{ "ok": true }` immediately without writing to D1.

### Responses

- **`200 OK`** (Created or idempotent existing signup):
  ```json
  {
    "ok": true,
    "status": "registered"
  }
  ```
- **`400 Bad Request`** (Validation failure):
  ```json
  {
    "ok": false,
    "errorCode": "INVALID_EMAIL"
  }
  ```
- **`405 Method Not Allowed`**: Returned for non-`POST`/`OPTIONS` verbs (`Allow: POST, OPTIONS`).
- **`500 Internal Server Error`**:
  ```json
  {
    "ok": false,
    "errorCode": "SERVER_ERROR"
  }
  ```

---

## 2. `POST /api/delete-account`

Submits a permanent Famiro account and server data deletion request for users without the Android app installed (`/delete-account` Option 2, Google Play `account_deletion` compliance).

### Request

- **Method**: `POST`
- **Headers**: `Content-Type: application/json`, `Accept: application/json`
- **Body**:
  ```json
  {
    "email": "parent@example.com",
    "familyName": "Famille Martin",
    "role": "PARENT",
    "confirmedPermanent": true,
    "locale": "fr",
    "honeypot": ""
  }
  ```

### Validation Rules

1. `email`: Required string, trimmed length `5..254`, valid email format.
2. `confirmedPermanent`: Required boolean, MUST strictly equal `true` (`400 CONSENT_REQUIRED` otherwise).
3. `familyName`: Optional string; trimmed, max `120` chars (`null` if blank).
4. `role`: Optional string; `"PARENT" | "CHILD" | ""` (`null` if empty; `400 INVALID_ROLE` if any other value).
5. `locale`: Optional string in `["fr", "en", "es", "pt", "it", "de"]` (defaults to `"en"`).
6. `honeypot`: Optional string; if non-empty, return fake `200 OK` without persisting.

### Responses

- **`200 OK`**:
  ```json
  {
    "ok": true,
    "requestId": "req_9c4e2f1a-...",
    "slaDays": 7,
    "status": "PENDING_VERIFICATION"
  }
  ```
- **`400 Bad Request`**:
  ```json
  {
    "ok": false,
    "errorCode": "INVALID_EMAIL"
  }
  ```
  *(Possible `errorCode` values: `INVALID_EMAIL`, `CONSENT_REQUIRED`, `INVALID_ROLE`, `FIELD_TOO_LONG`, `INVALID_JSON`)*
- **`405 Method Not Allowed`**: Returned for non-`POST`/`OPTIONS` verbs (`Allow: POST, OPTIONS`).
- **`500 Internal Server Error`**:
  ```json
  {
    "ok": false,
    "errorCode": "SERVER_ERROR"
  }
  ```

---

## 3. Cloudflare Bindings & D1 Migration Contract

- **Wrangler Config (`landing_page/wrangler.toml`)**:
  - `pages_build_output_dir = "dist"`
  - `compatibility_date = "2025-01-01"` (or current Cloudflare Workers compatibility date)
  - `[[d1_databases]]`: `binding = "DB"`, `database_name = "famiro-web-db"`
  - Optional secret/var: `NOTIFICATION_WEBHOOK_URL` (when set, `POST /api/delete-account` and `POST /api/waitlist` send a non-blocking `ctx.waitUntil(...)` JSON alert so compliance admins are notified immediately).
  - Graceful local fallback: If `env.DB` is unbound in a preview environment without D1 configured, functions log a structured warning in dev mode or return `503 SERVICE_UNCONFIGURED` in production rather than throwing an unhandled exception.
