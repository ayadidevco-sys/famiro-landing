# Routes, Static Build & UI Compliance Contract

**Date**: 2026-12-02  
**Hosting Target**: Cloudflare Pages (`landing_page/dist`)

---

## 1. Static Pre-Rendered Route Map

Every public route MUST exist as a pre-rendered HTML entry in `dist/` so Cloudflare Pages serves immediate semantic HTML with proper HTTP status codes. Routes are emitted flat (`privacy.html`, not `privacy/index.html`) because Pages answers `/privacy` with a `308` to `/privacy/` when only a folder index exists:

| URL Path | Generated Build Artifact | HTTP Status | Purpose & Key Sections |
| :--- | :--- | :---: | :--- |
| `/` | `dist/index.html` | `200 OK` | Main Landing Page: Sticky Navbar, Hero + Static Android Mockup, 3 Friction Cards, 4-Step How It Works (`max-w-6xl`), 4-Card Bento Grid, 3-Pillar Privacy Band, **5-Item** FAQ Accordion, Final Waitlist Banner (`#early-access`), Footer |
| `/privacy` | `dist/privacy.html` | `200 OK` | Google Play Privacy Policy: Badge, H1 + Last Updated, Data Safety Table (6 PSL categories + encryption/non-sale/7-day summary), 3 Zero-Collection Guarantees, 4 Legal Sections (Firebase, Children, Android Permissions, `privacy@famiro.app`), `/delete-account` Callout |
| `/delete-account` | `dist/delete-account.html` | `200 OK` | Google Play Account Deletion: Badge, H1, Option 1 In-App Steps (`Profile` -> `Privacy and account` -> `Delete account`), Option 2 Web Deletion Form (`POST /api/delete-account`), What Gets Deleted Breakdown Table |
| `/terms` | `dist/terms.html` | `200 OK` | Terms of Use: Matches `/privacy` card architecture, Soft Tactile Minimalism tokens, Android-only MVP scope, and 6-language parity |
| `/*` (unmatched) | `dist/404.html` | `404 Not Found` | Native Cloudflare Pages `404.html` fallback with localized recovery CTA to `/` and compliance links (`/privacy`, `/delete-account`) |

---

## 2. Stitch Blueprint Reconciliation Contract

All discrepancies identified in `landing_page/stitch-analysis/` MUST be resolved in the built UI:

1. **5 FAQ Items on `/`**: Include `"Does Famiro track my child's live location?"` alongside the 4 Stitch questions, using `<button aria-expanded>` triggers.
2. **Local Brand Assets**: Replace `769 KB` inline base64 and external `lh3.googleusercontent.com` URLs with local `public/images/famiro-logo.png` and `public/images/famiro-app-icon.png`.
3. **Interactive Footer Language Bar & Wider Menu**: Footer language items MUST be `<button>` controls synced with header `#lang-toggle`; header dropdown width MUST be `>= 144px` (`w-36`) with `>= 44px` option height so `PT · Português` never truncates.
4. **Form Input Radius & Container Alignment**: Waitlist `#early-email` input MUST use `rounded-md` (`14px`) per `famiro_design_system.md`, and `#how-it-works` MUST align to `max-w-6xl` matching adjacent sections.
5. **Option 1 Step 2 Wording on `/delete-account`**: Use `"Privacy and account"` consistently (replacing `"Privacy and Legal"`).
6. **Data Safety Encryption & Retention Summary on `/privacy`**: Explicitly display encryption in transit (`HTTPS/TLS`), zero ad sharing/sale, and immediate in-app / 7-day web deletion alongside the PSL table.
7. **Motion & Reduced Motion**: Use `120ms cubic-bezier(0.2, 0, 0, 1)` (`state-change`), `260ms` (`surface-enter`), `180ms` (`surface-exit`), animating only `transform` and `opacity`, with `@media (prefers-reduced-motion: reduce)` disabling non-essential motion.

---

## 3. Security & Caching Headers (`public/_headers`)

Cloudflare Pages `public/_headers` MUST configure:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: geolocation=(), microphone=(), camera=()`
- Immutable long-term cache headers on hashed `/assets/*` bundles and clean revalidation on HTML documents.
