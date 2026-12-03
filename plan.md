# Implementation Plan: Famiro Landing Page & Web Compliance Site

**Branch**: `landing_page` | **Date**: 2026-12-02 | **Spec**: [spec.md](file:///F:/famiro/landing_page/spec.md)

**Input**: Feature specification from `landing_page/spec.md`

## Summary

Build and prepare for **Cloudflare Pages** deployment the responsive, 6-language Famiro marketing and Google Play compliance website in `F:\famiro\landing_page`, implementing `/`, `/privacy`, `/delete-account`, `/terms`, and a branded `404` page. The implementation uses **React 19 + TypeScript 5 + Vite 6 + Tailwind CSS v3.4** with build-time static route pre-rendering (`dist/{index,privacy/index,delete-account/index,terms/index,404}.html`), **Cloudflare Pages Functions + D1 SQLite** (`POST /api/waitlist`, `POST /api/delete-account`), compile-time verified 6-language dictionaries (`fr`, `en`, `es`, `pt`, `it`, `de`), Light + Warm Dusk Charcoal Dark Mode (OS default + persisted manual toggle), extracted Stitch brand images, and the 22 dual-variant (`colored/` + `currentColor/`) Phosphor SVGs from `F:\famiro\stitch-export\assets\icons\web\`.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js `v24.21.0` (`npm 12.2.3`)

**Primary Dependencies**: React 19, `react-dom` (client + server static pre-render), React Router 7, Vite 6, Tailwind CSS 3.4, `@cloudflare/workers-types`, Wrangler `4.170.0`

**Storage**: Cloudflare D1 SQLite (`env.DB`: `waitlist_leads` and `deletion_requests` tables) + browser `localStorage` (`famiro-locale`, `famiro-theme`)

**Testing**: Vitest + React Testing Library (components, 6-locale parity, copy guardrails, Pages Function handlers) + automated responsive/DOM verification across `375px`, `768px`, `1024px`, and `1440px`

**Target Platform**: Cloudflare Pages (global static edge CDN + Pages Functions Workers runtime; modern mobile & desktop browsers)

**Project Type**: Static-prerendered multi-route web application with co-located serverless Pages Functions (`web-app`)

**Performance Goals**: Instant static edge HTML response (`TTFB < 100ms`), `LCP < 1.8s` on 4G mobile (zero `769 KB` inline base64 bloat, zero external image CDN waterfall), `< 16ms` synchronous client locale/theme switching, zero CLS

**Constraints**: Strict adherence to 48 tokens in `famiro_design_system.md` (zero pure `#000000`, zero unapproved Tailwind palette defaults), zero emojis as UI icons, Android-only MVP honesty, `/humanizer` sentence-case copy (zero em/en dashes or AI buzzwords), WCAG AA (`>= 4.5:1`) in Light & Dark modes, `>= 44x44px` tap targets with `>= 8px` gaps, `prefers-reduced-motion` support

**Scale/Scope**: 5 routes (`/`, `/privacy`, `/delete-account`, `/terms`, `404`), 2 serverless endpoints (`POST /api/waitlist`, `POST /api/delete-account`), 6 languages (`fr`, `en`, `es`, `pt`, `it`, `de`), 22 dual-variant Stitch Phosphor SVGs + local Stitch logo/app icon

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Constitution Gate (`v1.0.0`) | Pre-Research Status | Post-Design Status | Verification Notes |
| :--- | :---: | :---: | :--- |
| **I. Design System & Token Fidelity** | PASS | PASS | All 48 Light & Warm Dusk Charcoal Dark tokens mapped in `src/styles/tokens.css` + `tailwind.config.ts`; default Tailwind palette colors excluded; `120ms`/`260ms`/`180ms` motion tokens (`transform`/`opacity` only) + `@media (prefers-reduced-motion: reduce)` enforced. |
| **II. Brand Assets & Vector Iconography** | PASS | PASS | Stitch horizontal logo lockup and adaptive app icon extracted locally to `public/images/`; all 22 verified Phosphor SVGs (`colored/` for Light, `currentColor/` for Dark) synced from `../stitch-export/assets/icons/web/`; theme toggle uses Phosphor `regular` (`1.75px`) Sun/Moon SVG; zero emojis; `aria-hidden` / `aria-label` enforced. |
| **III. Google Play Compliance & Privacy First** | PASS | PASS | Static pre-rendered `/`, `/privacy` (6 PSL categories + encryption/retention summary + zero GPS/ads), and `/delete-account` (Option 1 `Privacy and account` steps + Option 2 Pages Function D1 workflow with 7-day SLA + deletion breakdown) plus `/terms` and `404.html`. |
| **IV. Strict MVP Honesty & Calm Family Voice** | PASS | PASS | Android-only positioning; zero iOS badges, zero live GPS/recurring rides/ETA/analytics claims, zero fake social proof; automated Vitest copy test rejects em/en dashes, emojis, and banned AI buzzwords across all 6 locales. |
| **V. Six-Language Localization & Accessibility** | PASS | PASS | Compile-time `TranslationSchema` across `fr`, `en`, `es`, `pt`, `it`, `de`; syncs `<html lang>`, `<title>`, `<meta name="description">`, header menu (`w-36`), and footer `<button>` bar; `>= 44x44px` hit areas, `2px` focus rings, `<= 65ch` measure, `tabular-nums`, semantic `<button aria-expanded>` 5-item FAQ. |
| **Responsive & Build Quality Gates** | PASS | PASS | Zero horizontal overflow verified at `375px`, `768px`, `1024px`, and `1440px`; clean `tsc --noEmit`, lint, Vitest, and pre-rendered `dist/` build required before completion. |

## Project Structure

### Documentation (this feature)

```text
landing_page/
├── AGENTS.md                        # Project architecture & token contract
├── CLAUDE.md                        # Claude Code execution contract
├── spec.md                          # Feature specification (/speckit-specify)
├── plan.md                          # This implementation plan (/speckit-plan)
├── research.md                      # Phase 0 architectural decisions (/speckit-plan)
├── data-model.md                    # Phase 1 entities, i18n schema & D1 tables (/speckit-plan)
├── quickstart.md                    # Phase 1 setup, Wrangler dev & validation guide (/speckit-plan)
├── contracts/
│   ├── api-contracts.md             # POST /api/waitlist & POST /api/delete-account specs
│   └── routes-and-ui-contract.md    # Static pre-render map, Stitch fixes & _headers contract
├── checklists/
│   └── requirements.md              # Specification quality checklist
├── stitch-analysis/                 # Audited Stitch screen blueprints (/, /privacy, /delete-account)
└── tasks.md                         # Phase 2 task list (/speckit-tasks - created next)
```

### Source Code (`F:\famiro\landing_page`)

```text
landing_page/
├── index.html                       # Vite HTML shell + synchronous pre-paint theme script
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts               # Strict 48-token Famiro theme, 9 type scales, radii, motion
├── postcss.config.js
├── wrangler.toml                    # Cloudflare Pages config (pages_build_output_dir="dist", D1 DB)
├── migrations/
│   └── 0001_init.sql                # D1 schema: waitlist_leads & deletion_requests
├── scripts/
│   ├── sync-assets.mjs              # Extracts Stitch brand PNGs & syncs 22 colored/currentColor SVGs
│   └── prerender.mjs                # Emits dist/{index,privacy/index,delete-account/index,terms/index,404}.html
├── public/
│   ├── _headers                     # Security & caching headers for Cloudflare Pages
│   ├── images/
│   │   ├── famiro-logo.png          # Extracted Stitch horizontal logo lockup
│   │   └── famiro-app-icon.png      # Extracted Stitch adaptive app icon
│   └── icons/
│       ├── colored/                 # 22 Light-mode brand-tinted Phosphor SVGs
│       └── currentColor/            # 22 Dark-mode currentColor Phosphor SVGs
├── functions/
│   └── api/
│       ├── _shared.ts               # Validation helpers, D1 types, optional webhook notifier
│       ├── waitlist.ts              # POST /api/waitlist Cloudflare Pages Function
│       └── delete-account.ts        # POST /api/delete-account Cloudflare Pages Function
├── src/
│   ├── main.tsx                     # Client hydration / mount entry
│   ├── entry-server.tsx             # Static pre-render entry (StaticRouter)
│   ├── App.tsx                      # Route definitions (/, /privacy, /delete-account, /terms, *)
│   ├── styles/
│   │   └── tokens.css               # 48 Light (:root) & Dark (.dark) CSS variables + reduced-motion
│   ├── context/
│   │   ├── LocaleContext.tsx        # 6-language state, ?lang & localStorage sync, <head> meta updater
│   │   └── ThemeContext.tsx         # OS prefers-color-scheme + manual Light/Dark toggle state
│   ├── i18n/
│   │   ├── types.ts                 # Strict TranslationSchema & LocaleCode types
│   │   ├── index.ts                 # Locale registry & metadata
│   │   └── locales/
│   │       ├── fr.ts
│   │       ├── en.ts
│   │       ├── es.ts
│   │       ├── pt.ts
│   │       ├── it.ts
│   │       └── de.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── PageShell.tsx        # Shared sticky Navbar + main landmark + Footer
│   │   │   ├── Navbar.tsx           # Logo, nav links, w-36 6-lang dropdown, theme toggle, CTA
│   │   │   └── Footer.tsx           # Logo, /privacy, /delete-account, /terms, contact, 6-lang buttons
│   │   ├── ui/
│   │   │   └── FamiroIcon.tsx       # Dual-mode (colored vs currentColor + dark token) SVG component
│   │   └── home/
│   │       ├── HeroSection.tsx      # Left copy + static Android phone preview + floating pill
│   │       ├── FrictionCards.tsx    # 3-column friction vs Famiro strip
│   │       ├── HowItWorks.tsx       # 4-step grid (max-w-6xl aligned)
│   │       ├── FeatureBento.tsx     # 12-col asymmetric 4-card bento grid
│   │       ├── PrivacyBand.tsx      # Warm Sand 3-pillar trust card + compliance links
│   │       ├── FaqAccordion.tsx     # 5-item semantic <button aria-expanded> accordion
│   │       └── EarlyAccessBanner.tsx # Dusk gradient banner + adaptive icon + POST /api/waitlist form
│   └── pages/
│       ├── HomePage.tsx             # /
│       ├── PrivacyPage.tsx          # /privacy
│       ├── DeleteAccountPage.tsx    # /delete-account (Option 1 steps + Option 2 POST form + table)
│       ├── TermsPage.tsx            # /terms
│       └── NotFoundPage.tsx         # 404 fallback
└── tests/
    ├── i18n-and-copy.test.ts        # Verifies 6-locale parity, zero dashes/emojis/banned buzzwords
    ├── components.test.tsx          # FAQ aria-expanded, lang switching, theme toggle, form validation
    └── functions.test.ts            # Unit tests for /api/waitlist & /api/delete-account handlers
```

**Structure Decision**: Co-locating the Vite React frontend (`src/`, `public/`, `scripts/`) and Cloudflare Pages Functions (`functions/api/`, `migrations/`, `wrangler.toml`) directly inside `F:\famiro\landing_page` allows Cloudflare Pages to build static routes and deploy serverless `/api/*` endpoints from a single project directory without a separate backend repository.

## Complexity Tracking

No Constitution Check violations exist; all principles and quality gates are satisfied without exceptions.
