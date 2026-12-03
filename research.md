# Phase 0 Research: Famiro Landing Page & Web Compliance Site

**Date**: 2026-12-02  
**Feature Directory**: `landing_page`  
**Spec**: [spec.md](file:///F:/famiro/landing_page/spec.md)

## 1. Frontend Architecture & Static Route Generation on Cloudflare Pages

- **Decision**: Build with **React 19 + TypeScript 5 + Vite 6 + Tailwind CSS v3.4**, paired with a lightweight **build-time static pre-render step (`react-dom/server`)** outputting static HTML files per route (`dist/index.html`, `dist/privacy/index.html`, `dist/delete-account/index.html`, `dist/terms/index.html`, and `dist/404.html`).
- **Rationale**:
  1. Aligns directly with the component decomposition in `landing_page/stitch-analysis/` (`Navbar.tsx`, `HeroSection.tsx`, etc.) and `landing_page/AGENTS.md`.
  2. Pre-rendering each route into its own static HTML file guarantees Google Play automated policy crawlers (`/privacy`, `/delete-account`) receive complete, semantic `200 OK` HTML immediately without waiting for client JavaScript execution.
  3. Generating `dist/404.html` without a wildcard SPA rewrite enables Cloudflare Pages' native `404 Not Found` status handling for unknown URLs while preserving client hydration and instant interactive switching.
- **Alternatives considered**:
  - *Client-only SPA with `/* /index.html 200` rewrite*: Rejected because unknown URLs return HTTP `200` instead of `404`, and non-JS compliance link checkers see an empty `<div id="root"></div>`.
  - *Next.js (`@cloudflare/next-on-pages` / OpenNext)*: Rejected as unnecessary edge-SSR complexity and bundle overhead for a 5-route static + 2-endpoint marketing and compliance site.
  - *Plain multi-page HTML + vanilla JS*: Rejected because synchronizing 6-language dictionaries, shared header/footer state, accessible accordions, and Light/Dark mode across 5 pages creates brittle duplication.

## 2. Cloudflare Pages Functions Form Architecture (`POST /api/waitlist` & `POST /api/delete-account`)

- **Decision**: Implement native **Cloudflare Pages Functions** in `landing_page/functions/api/waitlist.ts` and `landing_page/functions/api/delete-account.ts` backed by a **Cloudflare D1 SQLite binding (`DB`)** (with optional webhook/email notification forwarding via `NOTIFICATION_WEBHOOK_URL` / `RESEND_API_KEY` environment secrets), honeypot field anti-spam check, per-IP rate limiting headers, and strict server-side schema validation.
- **Rationale**:
  1. Pages Functions live inside the same `landing_page/` project (`functions/` directory) and deploy atomically with static assets on Cloudflare Pages—zero separate Worker repo required.
  2. Cloudflare D1 provides durable, queryable SQL storage (`waitlist_leads` and `deletion_requests` tables) on Cloudflare's free tier so no waitlist lead or mandatory 7-day Google Play account deletion request is ever lost, while optional webhook/email env vars forward alerts to `privacy@famiro.app` or Firebase admin workflows.
  3. Local end-to-end verification works offline via `npx wrangler pages dev dist` with local D1 SQLite persistence.
- **Alternatives considered**:
  - *Cloudflare KV only*: Rejected as primary store because listing/auditing chronological 7-day deletion SLAs is simpler and strongly consistent in D1 SQLite tables.
  - *Third-party form SaaS*: Rejected to uphold Famiro's strict privacy-by-design posture (avoiding unnecessary third-party trackers or external processors for sensitive deletion requests).

## 3. Six-Language Localization (`fr`, `en`, `es`, `pt`, `it`, `de`)

- **Decision**: Implement a strongly typed TypeScript i18n dictionary architecture (`src/i18n/types.ts` + `src/i18n/locales/{fr,en,es,pt,it,de}.ts`) where English (`en.ts`) defines the strict `TranslationSchema` type and every other locale file MUST satisfy `satisfies TranslationSchema` at compile time. Active locale resolves in order: `?lang=` query parameter -> `localStorage.getItem('famiro-locale')` -> `navigator.language` prefix match -> `'fr'`/`'en'` fallback (`'en'` default for initial static HTML pre-render, instant client sync).
- **Rationale**:
  1. TypeScript `satisfies TranslationSchema` makes missing or mistyped translation keys a **compile-time build error**, guaranteeing 100% key parity across all 6 languages (`SC-003`).
  2. Synchronously updates `document.documentElement.lang`, `document.title`, `<meta name="description">`, header dropdown, and interactive footer language pills in a single state transition with zero network waterfall.
- **Alternatives considered**:
  - *Runtime JSON fetching (`i18next-http-backend`)*: Rejected because total text across 5 pages × 6 languages is ~45 KB gzipped (~10–12 KB) and bundling typed dictionaries avoids layout shift or loading spinners when switching languages.
  - *Subpath routing (`/fr/privacy`, `/de/delete-account`)*: Keep canonical clean URLs (`/`, `/privacy`, `/delete-account`, `/terms`) as primary Google Play Console URLs while supporting `?lang=fr` deep links so a single URL works in Play Console across locales.

## 4. Design System Tokens, Light/Dark Polarity & FOUC Prevention

- **Decision**: Encode all **48 tokens** from `famiro_design_system.md` as semantic CSS custom properties in `src/styles/tokens.css` (`:root` for Light Mode `#FAF8F5` Warm Alabaster; `.dark` for Dark Mode `#161B22` Warm Dusk Charcoal) mapped into `tailwind.config.ts` (`class` dark mode strategy). Inject a minimal inline `<script>` in `<head>` to apply `.dark` before first paint based on `localStorage.getItem('famiro-theme') ?? prefers-color-scheme: dark`, paired with an accessible `44x44px` Light/Dark toggle button in the sticky navbar.
- **Rationale**:
  1. Mapping semantic CSS variables (`--color-background`, `--color-surface`, `--color-primary`, etc.) to Tailwind classes (`bg-background`, `text-on-surface`, `border-outline`) allows a single set of component classes to adapt automatically between Light and Dark modes without duplicating `dark:` prefixes on every element, while keeping raw token names available when needed.
  2. Inline head script eliminates white flash (FOUC) for dark-mode visitors on static Cloudflare Pages loads.
  3. Enforces zero pure `#000000` surfaces and strictly prohibits default Tailwind palette colors (`blue-600`, `gray-50`, `red-600`).
- **Alternatives considered**:
  - *Media-query-only Tailwind `darkMode: 'media'`*: Rejected because Specification `FR-004` requires both OS default detection AND a manual user override toggle persisted across routes.

## 5. Brand Assets & Dual-Variant Phosphor Icon Pipeline

- **Decision**:
  1. Copy all **22 verified SVGs** from `F:\famiro\stitch-export\assets\icons\web\colored\` and `F:\famiro\stitch-export\assets\icons\web\currentColor\` into `landing_page/src/assets/icons/colored/` and `landing_page/src/assets/icons/currentColor/` (plus add `ph-sun-regular.svg` / `ph-moon-regular.svg` ONLY if needed or reuse existing theme/Phosphor stroke geometry? **Important**: Constitution Principle II restricts UI icons to Phosphor Icons — `@phosphor-icons/react` or the 22 verified SVGs. Using `@phosphor-icons/react` ONLY if needed or rendering the 22 verified local SVGs via a typed `<Icon />` component; for the theme toggle we can use `@phosphor-icons/react` `Sun`/`Moon` `regular` weight or clean Phosphor `Sun`/`Moon` SVG glyphs matching `1.75px` stroke, while using the 22 exported SVGs verbatim for all Stitch elements).
  2. Extract the clean Stitch Famiro horizontal logo lockup and adaptive app icon from `F:\famiro\stitch-export\assets\` (decoding the crisp lossless PNG lockup from `famiro_landing_page_desktop.html` `img[0]` and optimizing `famiro_adaptive_app_icon.jpeg` / PNG into `public/images/famiro-logo.png` and `public/images/famiro-app-icon.png`), eliminating the `769 KB` inline base64 string and external `lh3.googleusercontent.com` links.
- **Rationale**:
  1. Guarantees zero external CDN dependencies, fast LCP on Cloudflare's edge, and 100% visual fidelity to Stitch exports.
  2. In Light Mode, `<FamiroIcon />` renders the `colored/` SVG with exact baked-in brand/duotone tints; in Dark Mode (`.dark`), `<FamiroIcon />` switches to the `currentColor/` SVG colored with the corresponding Warm Dusk Charcoal semantic token (`#8FB3D9`, `#E38D73`, `#7CC9AE`, `#E8B86B`, `#E58B93`, `#AAB3C0`) so every icon maintains WCAG AA contrast on `#1E2530` / `#27303E` dark containers.
- **Alternatives considered**:
  - *Keeping inline `data:image/png;base64` (`769 KB`) in navbar*: Rejected due to HTML payload bloat on every route.
  - *CSS `filter: invert()` on colored SVGs in Dark Mode*: Rejected because hue inversion distorts Famiro's calibrated Dusk Blue and Soft Clay palette, whereas `stitch-export/assets/icons/web/currentColor/` was specifically exported for Dark Mode.

## 6. Testing & Verification Strategy

- **Decision**: Use **Vitest + React Testing Library** for unit/component/i18n/form validation tests, **Cloudflare Wrangler / Miniflare** unit tests for `/api/waitlist` and `/api/delete-account` handlers, and **Playwright** (or automated headless viewport/DOM audit script) to verify `375px`, `768px`, `1024px`, and `1440px` zero-overflow, `>= 44x44px` hit areas, Light/Dark contrast, keyboard focus rings, and 5-route pre-rendered HTML output.
- **Rationale**: Directly automates every gate in Constitution `Quality Gates & Verification Workflow` and `landing_page/AGENTS.md` §7.
- **Alternatives considered**:
  - *Manual browser inspection only*: Rejected because 6 locales × 5 routes × 4 viewports × 2 themes requires repeatable automated checks.
