---

description: "Task list for Famiro Landing Page & Web Compliance Site implementation"
---

# Tasks: Famiro Landing Page & Web Compliance Site

**Input**: Design documents from `F:\famiro\landing_page\`

**Prerequisites**: `landing_page/plan.md` (required), `landing_page/spec.md` (required for user stories), `landing_page/research.md`, `landing_page/data-model.md`, `landing_page/contracts/`

**Tests**: Automated Constitution quality-gate tests (6-locale parity, copy honesty, component a11y, and Pages Functions contracts) are included in the Polish phase per `landing_page/plan.md`.

**Organization**: Tasks are grouped by user story (`US1`–`US5`) to enable independent implementation and testing of each increment.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (`[US1]`, `[US2]`, `[US3]`, `[US4]`, `[US5]`)
- Exact project-relative file paths (`landing_page/...`) are included in every task description

## Path Conventions

- **Frontend & Static Build**: `landing_page/src/`, `landing_page/public/`, `landing_page/scripts/`
- **Cloudflare Pages Functions & D1**: `landing_page/functions/api/`, `landing_page/migrations/`, `landing_page/wrangler.toml`
- **Automated Verification**: `landing_page/tests/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize Vite + React 19 + TypeScript + Tailwind CSS + Wrangler workspace in `landing_page/` and sync brand/icon assets from `stitch-export/assets/`.

- [X] T001 Initialize `landing_page/package.json` with React 19, React Router 7, Vite 6, TypeScript 5, Tailwind CSS 3.4, Vitest, React Testing Library, `@cloudflare/workers-types`, and npm scripts (`dev`, `sync-assets`, `typecheck`, `lint`, `test`, `build`)
- [X] T002 [P] Configure TypeScript compiler options for client, SSR pre-render, and Cloudflare Pages Functions in `landing_page/tsconfig.json` and Vite build config in `landing_page/vite.config.ts`
- [X] T003 [P] Configure PostCSS in `landing_page/postcss.config.js` and ESLint rules in `landing_page/eslint.config.js`
- [X] T004 [P] Create Cloudflare Pages and D1 binding configuration (`pages_build_output_dir = "dist"`, `DB` binding `famiro-web-db`) in `landing_page/wrangler.toml` per `landing_page/contracts/api-contracts.md` §3
- [X] T005 Create asset extraction and sync script in `landing_page/scripts/sync-assets.mjs` to output `landing_page/public/images/famiro-logo.png`, `landing_page/public/images/famiro-app-icon.png`, `landing_page/public/icons/colored/*.svg`, and `landing_page/public/icons/currentColor/*.svg` from `stitch-export/assets/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core design-system tokens, D1 schema, shared Pages Function utilities, dual-mode Phosphor icon primitive, typed i18n schema + baseline English dictionary, and shared page shell that MUST be complete before user stories begin.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T006 Create Cloudflare D1 SQLite migration in `landing_page/migrations/0001_init.sql` defining `waitlist_leads` (`WaitlistLead.id`, `WaitlistLead.email_normalized`, `WaitlistLead.locale`, `WaitlistLead.created_at`, `WaitlistLead.updated_at` per `landing_page/data-model.md` §2.1) and `deletion_requests` (`AccountDeletionRequest.id`, `AccountDeletionRequest.email_normalized`, `AccountDeletionRequest.family_name`, `AccountDeletionRequest.role`, `AccountDeletionRequest.confirmed_permanent`, `AccountDeletionRequest.locale`, `AccountDeletionRequest.status`, `AccountDeletionRequest.sla_due_at`, `AccountDeletionRequest.created_at` per `landing_page/data-model.md` §2.2)
- [X] T007 [P] Implement shared Cloudflare Pages Functions request parser, validation helpers, honeypot check, D1 environment types, and optional `NOTIFICATION_WEBHOOK_URL` dispatcher in `landing_page/functions/api/_shared.ts` per `landing_page/contracts/api-contracts.md`
- [X] T008 [P] Define all 48 Light (`:root`) and Warm Dusk Charcoal Dark (`.dark`) CSS custom properties, font imports (`Plus Jakarta Sans` & `Inter`), ambient shadows, focus rings, and `@media (prefers-reduced-motion: reduce)` rules in `landing_page/src/styles/tokens.css` and map them in `landing_page/tailwind.config.ts` per `famiro_design_system.md`
- [X] T009 [P] Implement dual-variant Phosphor SVG component in `landing_page/src/components/ui/FamiroIcon.tsx` mapping all 22 icons (`IconAssetManifest` keys, `Weight`, `Light Ink`, and `Dark Semantic Token` per `landing_page/data-model.md` §1.3) plus theme toggle icons with `aria-hidden` / `aria-label` semantics
- [X] T010 Define strict `LocaleCode` and `TranslationSchema` (`TranslationSchema.meta`, `TranslationSchema.nav`, `TranslationSchema.footer`, `TranslationSchema.home`, `TranslationSchema.privacy`, `TranslationSchema.deleteAccount`, `TranslationSchema.terms`, `TranslationSchema.notFound` per `landing_page/data-model.md` §1.1) in `landing_page/src/i18n/types.ts`
- [X] T011 Populate baseline English dictionary satisfying `TranslationSchema` (and all copy-honesty constraints in `landing_page/data-model.md` §1.1) in `landing_page/src/i18n/locales/en.ts` and export locale registry in `landing_page/src/i18n/index.ts`
- [X] T012 [P] Create baseline `ThemeContext` (`ThemePreference` state per `landing_page/data-model.md` §1.2) in `landing_page/src/context/ThemeContext.tsx` and baseline `LocaleContext` (`LocaleCode` state per `landing_page/data-model.md` §1.1) in `landing_page/src/context/LocaleContext.tsx`
- [X] T013 Build shared sticky `Navbar`, `Footer`, and `PageShell` layout components in `landing_page/src/components/layout/Navbar.tsx`, `landing_page/src/components/layout/Footer.tsx`, and `landing_page/src/components/layout/PageShell.tsx` using `landing_page/public/images/famiro-logo.png`
- [X] T014 Create HTML entry shell in `landing_page/index.html`, route switch scaffold in `landing_page/src/App.tsx`, client hydration entry in `landing_page/src/main.tsx`, and SSR pre-render entry in `landing_page/src/entry-server.tsx`

**Checkpoint**: Foundation ready — User Stories `US1`, `US2`, `US3`, `US4`, and `US5` can now be implemented cleanly.

---

## Phase 3: User Story 1 - Prospective Family Discovers Famiro & Joins Android Waitlist (Priority: P1) 🎯 MVP

**Goal**: Deliver the responsive `/` landing page matching both `landing_page/stitch-analysis/famiro_landing_page_desktop.md` and `landing_page/stitch-analysis/famiro_landing_page_mobile.md` (with all Stitch audit fixes including 5 FAQ items, `max-w-6xl` alignment, `rounded-md` input radius, `375px` mobile stacking, and local assets) wired to `POST /api/waitlist`.

**Independent Test**: Run `wrangler pages dev` on `/`, verify all 7 sections at `375px` and `1440px`, toggle all 5 FAQ accordions via click and keyboard Enter/Space, and submit a valid email in `#early-access` to confirm `POST /api/waitlist` returns `200 OK` and renders inline confirmation.

### Implementation for User Story 1

- [X] T015 [P] [US1] Implement `HeroSection` (Android badge, display headline, CTA row, quiet fact row, static Android phone preview card, floating `"Dad's got this"` confirmation pill) in `landing_page/src/components/home/HeroSection.tsx`
- [X] T016 [P] [US1] Implement 3-card `FrictionCards` comparison strip in `landing_page/src/components/home/FrictionCards.tsx` and 4-step `HowItWorks` section (`max-w-6xl` aligned, `tabular-nums`) in `landing_page/src/components/home/HowItWorks.tsx`
- [X] T017 [P] [US1] Implement 12-column asymmetric 4-card `FeatureBento` grid (household chips, `-6h/-3h/-1h/-15 min` local reminder pills, backup handoff card, warm end-of-trip notes card) in `landing_page/src/components/home/FeatureBento.tsx`
- [X] T018 [P] [US1] Implement 3-pillar Warm Sand `PrivacyBand` with `/privacy` and `/delete-account` links in `landing_page/src/components/home/PrivacyBand.tsx`
- [X] T019 [P] [US1] Implement 5-question semantic `FaqAccordion` (`<button aria-expanded>`, keyboard Enter/Space support, including live location privacy and account deletion items) in `landing_page/src/components/home/FaqAccordion.tsx` per `landing_page/contracts/routes-and-ui-contract.md` §2.1
- [X] T020 [P] [US1] Implement `POST /api/waitlist` Cloudflare Pages Function in `landing_page/functions/api/waitlist.ts` enforcing `WaitlistLead.id`, `WaitlistLead.email_normalized`, `WaitlistLead.locale`, `WaitlistLead.created_at`, and `WaitlistLead.updated_at` per `landing_page/data-model.md` §2.1 and `landing_page/contracts/api-contracts.md` §1
- [X] T021 [US1] Implement `EarlyAccessBanner` (`#355070` -> `#283E58` gradient, local `famiro-app-icon.png`, `rounded-md` email input, honeypot field, `POST /api/waitlist` submission, `aria-live="polite"` feedback) in `landing_page/src/components/home/EarlyAccessBanner.tsx`
- [X] T022 [US1] Assemble all 7 landing sections in `landing_page/src/pages/HomePage.tsx` and wire route `/` in `landing_page/src/App.tsx`

**Checkpoint**: User Story 1 (`/`) is complete and independently testable end-to-end.

---

## Phase 4: User Story 2 - Google Play Reviewer & Parent Audits Privacy & Data Safety (Priority: P1)

**Goal**: Deliver the `/privacy` compliance page matching `landing_page/stitch-analysis/famiro_privacy_policy_privacy.md` and `landing_page/contracts/routes-and-ui-contract.md` §1–§2.

**Independent Test**: Navigate directly to `/privacy` and from `/` navbar/privacy-band/footer; verify the 6 Google Play PSL Data Safety categories, encryption/non-sale/7-day retention summary, 3 zero-collection guarantee cards, 4 legal sections (`privacy@famiro.app`), and direct `/delete-account` callout button.

### Implementation for User Story 2

- [X] T023 [US2] Implement `PrivacyPage` (Privacy by Design badge, Data Safety responsive table with encryption/retention summary, 3 `"What we never collect"` cards, 4 Firebase/Children/Permissions/Contact legal sections, and `/delete-account` error-container callout) in `landing_page/src/pages/PrivacyPage.tsx`
- [X] T024 [US2] Register `/privacy` route in `landing_page/src/App.tsx` and verify active navbar/footer link state and `privacy@famiro.app` compliance contact handling in `landing_page/src/components/layout/Navbar.tsx` and `landing_page/src/components/layout/Footer.tsx`

**Checkpoint**: User Stories 1 (`/`) and 2 (`/privacy`) are complete and independently testable.

---

## Phase 5: User Story 3 - User Requests Permanent Account & Data Deletion (Priority: P1)

**Goal**: Deliver the `/delete-account` compliance page and `POST /api/delete-account` serverless workflow satisfying Google Play's `account_deletion` policy per `landing_page/stitch-analysis/famiro_delete_account_delete_account.md`.

**Independent Test**: Open `/delete-account`, verify Option 1 (`Profile` -> `Privacy and account` -> `Delete account`), test Option 2 validation when email or confirmation checkbox is missing, submit a valid Option 2 request to `POST /api/delete-account`, verify `200 OK` (`slaDays: 7`) + `aria-live="polite"` banner, and inspect the `"What gets deleted"` table.

### Implementation for User Story 3

- [X] T025 [P] [US3] Implement `POST /api/delete-account` Cloudflare Pages Function in `landing_page/functions/api/delete-account.ts` enforcing `AccountDeletionRequest.id`, `AccountDeletionRequest.email_normalized`, `AccountDeletionRequest.family_name`, `AccountDeletionRequest.role`, `AccountDeletionRequest.confirmed_permanent`, `AccountDeletionRequest.locale`, `AccountDeletionRequest.status`, `AccountDeletionRequest.sla_due_at`, and `AccountDeletionRequest.created_at` per `landing_page/data-model.md` §2.2 and `landing_page/contracts/api-contracts.md` §2
- [X] T026 [US3] Implement `DeleteAccountPage` (Option 1 instant Android app steps with `"Privacy and account"` wording, Option 2 web deletion request form with `min-h-11` confirmation checkbox and `role="status" aria-live="polite"` confirmation banner, and `"What gets deleted"` breakdown table) in `landing_page/src/pages/DeleteAccountPage.tsx`
- [X] T027 [US3] Register `/delete-account` route in `landing_page/src/App.tsx` and verify cross-route links from `/`, `/privacy`, and `Footer.tsx`

**Checkpoint**: All three Google Play critical P1 stories (`/`, `/privacy`, `/delete-account`) work end-to-end.

---

## Phase 6: User Story 4 - Multilingual & Accessible Experience Across Devices & Brand Fidelity (Priority: P2)

**Goal**: Complete all 6 European launch languages (`fr`, `en`, `es`, `pt`, `it`, `de`), full client locale/meta synchronization, pre-paint OS + manual Light/Dark theme switching (`#FAF8F5` <-> `#161B22`), keyboard navigation, `>= 44x44px` hit areas, and responsive layout polish (`375px`–`1440px`).

**Independent Test**: Load every route at `375px`, `768px`, `1024px`, and `1440px`; switch across all 6 languages from both header `#lang-toggle` and footer buttons verifying `<html lang>`, `<title>`, `<meta name="description">`, and 100% translated copy; toggle Light and Dark mode verifying zero FOUC, `colored/` vs `currentColor/` Phosphor SVGs, `>= 44x44px` targets, and `2px` focus rings.

### Implementation for User Story 4

- [X] T028 [P] [US4] Author complete French dictionary satisfying `TranslationSchema` (`LocaleCode` `'fr'` per `landing_page/data-model.md` §1.1) in `landing_page/src/i18n/locales/fr.ts`
- [X] T029 [P] [US4] Author complete Spanish dictionary satisfying `TranslationSchema` (`LocaleCode` `'es'` per `landing_page/data-model.md` §1.1) in `landing_page/src/i18n/locales/es.ts`
- [X] T030 [P] [US4] Author complete Portuguese dictionary satisfying `TranslationSchema` (`LocaleCode` `'pt'` per `landing_page/data-model.md` §1.1) in `landing_page/src/i18n/locales/pt.ts`
- [X] T031 [P] [US4] Author complete Italian dictionary satisfying `TranslationSchema` (`LocaleCode` `'it'` per `landing_page/data-model.md` §1.1) in `landing_page/src/i18n/locales/it.ts`
- [X] T032 [P] [US4] Author complete German dictionary satisfying `TranslationSchema` (`LocaleCode` `'de'` per `landing_page/data-model.md` §1.1) in `landing_page/src/i18n/locales/de.ts`
- [X] T033 [US4] Register all 6 locales in `landing_page/src/i18n/index.ts` and upgrade `landing_page/src/context/LocaleContext.tsx` to resolve `?lang=` -> `localStorage['famiro-locale']` -> `navigator.language` -> `'en'` (`LocaleCode` rules per `landing_page/data-model.md` §1.1) while dynamically syncing `<html lang>`, `document.title`, and `<meta name="description">`
- [X] T034 [US4] Add synchronous pre-paint dark-mode initialization script to `landing_page/index.html` and finalize OS `prefers-color-scheme` + persisted manual Light/Dark toggle logic (`ThemePreference` per `landing_page/data-model.md` §1.2) in `landing_page/src/context/ThemeContext.tsx`
- [X] T035 [US4] Upgrade `landing_page/src/components/layout/Navbar.tsx` to reconcile all 5 mobile header differences in `landing_page/stitch-analysis/famiro_landing_page_mobile.md` (`h-9 w-28 sm:h-10 sm:w-32` logo, compact `gap-1 px-3` `#lang-toggle`, `w-36+` 6-language menu with `min-h-11` options and Escape/Arrow keyboard handling, `44x44px` Light/Dark toggle, and `< md` mobile navigation drawer + `"Get early access"` CTA with zero `375px` overflow) and `landing_page/src/components/layout/Footer.tsx` (interactive `<button>` 6-language pills and `focus-visible:outline-primary` links) per `landing_page/contracts/routes-and-ui-contract.md` §2.3

**Checkpoint**: Full 6-language parity, Light/Dark theme switching, and WCAG AA keyboard/touch ergonomics are active across all routes.

---

## Phase 7: User Story 5 - Legal Terms & Not-Found Fallback Navigation (Priority: P3)

**Goal**: Deliver the dedicated `/terms` Terms of Use page (eliminating Stitch footer dead links) and the branded multilingual `404` fallback page for unmatched Cloudflare Pages URLs.

**Independent Test**: Navigate to `/terms` from the shared footer across all 6 languages and Light/Dark modes, and request an unmatched URL (e.g. `/unknown-route`) to verify the branded `404` fallback renders recovery links to `/`, `/privacy`, and `/delete-account`.

### Implementation for User Story 5

- [X] T036 [P] [US5] Implement `TermsPage` (eligibility & closed circle rules, acceptable family use, ride coordination disclaimer, account termination link to `/delete-account`, contact) in `landing_page/src/pages/TermsPage.tsx`
- [X] T037 [P] [US5] Implement `NotFoundPage` (Soft Tactile Minimalism `404` card with primary CTA to `/` and secondary links to `/privacy` and `/delete-account`) in `landing_page/src/pages/NotFoundPage.tsx`
- [X] T038 [US5] Wire `/terms` and wildcard `*` (`NotFoundPage`) routes in `landing_page/src/App.tsx`

**Checkpoint**: All 5 application routes (`/`, `/privacy`, `/delete-account`, `/terms`, `404`) are complete across all 6 languages and both themes.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Build-time static HTML pre-rendering for Cloudflare Pages, security/caching headers, automated Constitution compliance test suite, and end-to-end quickstart verification.

- [X] T039 [P] Implement build-time static route pre-renderer in `landing_page/scripts/prerender.mjs` generating flat `dist/index.html`, `dist/privacy.html`, `dist/delete-account.html`, `dist/terms.html`, and `dist/404.html` per `landing_page/contracts/routes-and-ui-contract.md` §1
- [X] T040 [P] Create Cloudflare Pages security and asset caching rules in `landing_page/public/_headers` per `landing_page/contracts/routes-and-ui-contract.md` §3
- [X] T041 [P] Add automated 6-locale completeness and `/humanizer` + MVP-honesty guardrail tests (asserting zero missing keys, zero em/en dashes, zero emojis, zero iOS/GPS claims, zero banned buzzwords) in `landing_page/tests/i18n-and-copy.test.ts`
- [X] T042 [P] Add unit tests for `POST /api/waitlist` and `POST /api/delete-account` validation, honeypot, and D1 persistence contracts in `landing_page/tests/functions.test.ts`
- [X] T043 [P] Add component accessibility and interaction tests (5-item FAQ `aria-expanded`, language switching, Light/Dark toggle, deletion checkbox gating) in `landing_page/tests/components.test.tsx`
- [X] T044 Execute end-to-end validation per `landing_page/quickstart.md` (`npm run sync-assets`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, D1 local migration, and `wrangler pages dev` route/viewport/404 check) and run `graphify update .` if `graphify-out/` exists

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1: T001–T005)**: No dependencies — starts immediately (`T002`–`T004` run in parallel after `T001`).
- **Foundational (Phase 2: T006–T014)**: Depends on Phase 1 — **BLOCKS all user stories** (`T006`–`T010` run in parallel; `T011`–`T014` assemble base i18n, contexts, and layout shell).
- **User Story Phases (Phases 3–7)**: All depend on Phase 2 completion:
  - **US1 (Phase 3, P1)**: Independent after Phase 2.
  - **US2 (Phase 4, P1)**: Independent after Phase 2.
  - **US3 (Phase 5, P1)**: Independent after Phase 2.
  - **US4 (Phase 6, P2)**: Can author `fr/es/pt/it/de` dictionaries (`T028`–`T032`) in parallel as soon as `T010`–`T011` finish; finalizes full 6-locale & Light/Dark UX across all pages.
  - **US5 (Phase 7, P3)**: Independent after Phase 2.
- **Polish (Phase 8: T039–T044)**: Depends on Phases 3–7 (`T039`–`T043` run in parallel before final gate `T044`).

### User Story Dependency Graph

```text
Phase 1 (Setup)
   └──► Phase 2 (Foundational)
           ├──► Phase 3: US1 - Landing Page & Waitlist (P1, 🎯 MVP)
           ├──► Phase 4: US2 - Privacy & Data Safety (P1)
           ├──► Phase 5: US3 - Delete Account & Erasure Form (P1)
           ├──► Phase 6: US4 - 6-Language i18n, Dark Mode & A11y Polish (P2)
           └──► Phase 7: US5 - Terms of Use & 404 Fallback (P3)
                   └──► Phase 8 (Pre-render, _headers, Tests & Quickstart Verification)
```

### Parallel Opportunities

- **Setup**: `T002`, `T003`, `T004` run in parallel.
- **Foundational**: `T006`, `T007`, `T008`, `T009`, `T010` touch disjoint files and run in parallel.
- **US1**: `T015`, `T016`, `T017`, `T018`, `T019`, `T020` all build separate section/API files and run in parallel before `T021`–`T022`.
- **US3**: `T025` (`functions/api/delete-account.ts`) and `T026` (`DeleteAccountPage.tsx`) can be authored in parallel before `T027`.
- **US4**: All 5 non-English locale dictionaries (`T028` `fr.ts`, `T029` `es.ts`, `T030` `pt.ts`, `T031` `it.ts`, `T032` `de.ts`) run simultaneously in parallel.
- **US5**: `T036` (`TermsPage.tsx`) and `T037` (`NotFoundPage.tsx`) run in parallel.
- **Polish**: `T039`, `T040`, `T041`, `T042`, `T043` run in parallel before `T044`.

---

## Parallel Example: User Story 1 & User Story 4

```bash
# Parallel batch inside User Story 1 (after Phase 2):
Task T015: "Implement HeroSection in landing_page/src/components/home/HeroSection.tsx"
Task T016: "Implement FrictionCards & HowItWorks in landing_page/src/components/home/FrictionCards.tsx and HowItWorks.tsx"
Task T017: "Implement FeatureBento in landing_page/src/components/home/FeatureBento.tsx"
Task T018: "Implement PrivacyBand in landing_page/src/components/home/PrivacyBand.tsx"
Task T019: "Implement 5-item FaqAccordion in landing_page/src/components/home/FaqAccordion.tsx"
Task T020: "Implement POST /api/waitlist in landing_page/functions/api/waitlist.ts"

# Parallel batch inside User Story 4 (5 European translations simultaneously):
Task T028: "Author French dictionary in landing_page/src/i18n/locales/fr.ts"
Task T029: "Author Spanish dictionary in landing_page/src/i18n/locales/es.ts"
Task T030: "Author Portuguese dictionary in landing_page/src/i18n/locales/pt.ts"
Task T031: "Author Italian dictionary in landing_page/src/i18n/locales/it.ts"
Task T032: "Author German dictionary in landing_page/src/i18n/locales/de.ts"
```

---

## Implementation Strategy

### MVP First (Google Play Launch Baseline)

1. Complete **Phase 1: Setup** (`T001`–`T005`) and **Phase 2: Foundational** (`T006`–`T014`).
2. Complete **Phase 3: User Story 1** (`T015`–`T022`) — delivers functional `/` + waitlist signup MVP.
3. Add **Phase 4 (`US2`: `/privacy`)** and **Phase 5 (`US3`: `/delete-account`)** to satisfy all mandatory Google Play Console URLs.

### Full Multilingual & Cloudflare Pages Production Delivery

4. Complete **Phase 6 (`US4`)** to activate all 6 languages (`fr`, `en`, `es`, `pt`, `it`, `de`) and OS + manual Light/Dark theming.
5. Complete **Phase 7 (`US5`)** to ship `/terms` and the branded `404` fallback.
6. Complete **Phase 8 (`Polish`)** to pre-render static HTML routes, lock Cloudflare `_headers`, run Vitest + Wrangler verification, and prepare `dist/` for `wrangler pages deploy`.
