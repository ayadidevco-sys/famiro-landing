# Quickstart & Validation Guide: Famiro Landing Page (`F:\famiro\landing_page`)

**Date**: 2026-12-02  
**Spec**: [spec.md](file:///F:/famiro/landing_page/spec.md) | **Data Model**: [data-model.md](file:///F:/famiro/landing_page/data-model.md) | **API Contracts**: [api-contracts.md](file:///F:/famiro/landing_page/contracts/api-contracts.md) | **UI Contract**: [routes-and-ui-contract.md](file:///F:/famiro/landing_page/contracts/routes-and-ui-contract.md)

---

## 1. Prerequisites

- **Node.js**: `v20+` (`v24.21.0` verified locally)
- **npm**: `v10+` (`12.2.3` verified locally)
- **Cloudflare Wrangler**: `v4+` (`npx wrangler --version` -> `4.170.0` verified locally)
- **Source Assets Available in Parent Workspace**:
  - `F:\famiro\famiro_design_system.md`
  - `F:\famiro\stitch-export\assets\web_screen\`
  - `F:\famiro\stitch-export\assets\icons\web\{colored,currentColor}\`

---

## 2. Local Setup & Build Commands

Run all commands from `F:\famiro\landing_page`:

```powershell
Set-Location "F:\famiro\landing_page"

# 1. Install dependencies
npm install

# 2. Extract/sync local brand images & 22 Phosphor SVG pairs from ../stitch-export/assets
npm run sync-assets

# 3. Typecheck (includes compile-time 6-language TranslationSchema check) & lint
npm run typecheck
npm run lint

# 4. Run automated unit, i18n, copy-honesty, and API function tests
npm test

# 5. Build production bundle + pre-render static HTML routes (/ , /privacy, /delete-account, /terms, 404.html)
npm run build
```

**Expected Build Output (`dist/`)**:
- `dist/index.html`
- `dist/privacy.html`
- `dist/delete-account.html`
- `dist/terms.html`
- `dist/404.html`
- `dist/_headers`
- `dist/images/famiro-logo-{128,256,384}.png`, `dist/images/famiro-app-icon-{64,96,128,192}.png`

Routes are flat (`privacy.html`, not `privacy/index.html`): Cloudflare Pages only answers `/privacy` with `200 OK` when a sibling HTML file exists, otherwise it redirects to `/privacy/`.

---

## 3. Local Cloudflare Pages + D1 End-to-End Preview

```powershell
Set-Location "F:\famiro\landing_page"

# Initialize local D1 SQLite tables (waitlist_leads & deletion_requests)
npx wrangler d1 execute famiro-web-db --local --file=./migrations/0001_init.sql

# Start Cloudflare Pages local runtime (serves static dist/ + /functions/api/*)
npx wrangler pages dev dist --d1 DB=famiro-web-db --port 8788
```

---

## 4. End-to-End Verification Scenarios

1. **Static Route & `404` Status Verification**:
   - Request `http://localhost:8788/`, `/privacy`, `/delete-account`, and `/terms` -> each returns `200 OK` with pre-rendered HTML content visible even before client JS executes.
   - Request `http://localhost:8788/nonexistent-page` -> returns HTTP `404` with the branded Famiro `404` page.
2. **Waitlist & Account Deletion Form API Verification**:
   - Submit a valid email in `/#early-access` -> `POST /api/waitlist` returns `200 OK` (`{"ok":true,"status":"registered"}`) and displays inline confirmation.
   - Submit `/delete-account` Option 2 without checking confirmation -> blocked with localized validation message; check confirmation and submit -> `POST /api/delete-account` returns `200 OK` with `requestId` and `slaDays: 7`, persisting row in local D1 `deletion_requests`.
3. **Six-Language Parity & Copy Guardrail Check**:
   - Switch through `FR`, `EN`, `ES`, `PT`, `IT`, and `DE` via both header dropdown and footer pills across all routes -> `<html lang>`, `<title>`, `<meta name="description">`, and 100% of visible labels translate immediately with zero missing keys, zero em/en dashes, zero emojis, and zero iOS/GPS claims.
4. **Theme Polarity & Responsive Viewport Audit**:
   - Toggle Light (`#FAF8F5`) and Dark (`#161B22`) modes and inspect at `375px`, `768px`, `1024px`, and `1440px` -> zero horizontal overflow, `>= 44x44px` tap targets, `2px` focus rings, `colored/` SVGs in Light mode and `currentColor/` SVGs in Dark mode, and WCAG AA (`>= 4.5:1`) contrast.

---

## 5. Cloudflare Pages Deployment

```powershell
# Create production D1 database once in Cloudflare account (if not created)
npx wrangler d1 create famiro-web-db
# Update database_id in wrangler.toml, apply remote migration, and deploy:
npx wrangler d1 execute famiro-web-db --remote --file=./migrations/0001_init.sql
npx wrangler pages deploy dist --project-name famiro-landing
```
