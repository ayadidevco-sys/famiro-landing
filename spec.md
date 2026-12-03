# Feature Specification: Famiro Landing Page & Web Compliance Site

**Feature Branch**: `001-famiro-landing-page`

**Created**: 2026-12-02

**Status**: Draft

**Input**: User description: "i want to create this website using F:\famiro\landing_page\stitch-analysis and the design in F:\famiro\stitch-export\assets\web_screen and the icons in F:\famiro\stitch-export\assets\icons\web , the website i will deploy it on cloudflare as page ,"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Prospective Family Discovers Famiro & Joins Android Waitlist (Priority: P1)

A parent visiting the public website (`/`) immediately understands how Famiro coordinates closed family rides on Android without group chat chaos or location surveillance, explores the workflow, features, privacy guarantees, and 5 frequently asked questions, and submits their email address to join the Google Play early-access waitlist.

**Why this priority**: Converting visiting families into early-access waitlist signups while accurately communicating the Android-only MVP scope is the primary marketing goal of the website.

**Independent Test**: Open `/` on both mobile (`375px`) and desktop (`1440px`), inspect all 7 content bands (Hero with static Android phone preview, 3 Friction comparison cards, 4-step How It Works, 4-card Feature Bento grid, 3-pillar Privacy band, 5-item FAQ accordion, Final Google Play waitlist banner), expand/collapse FAQ questions, and submit a valid email in the early-access form.

**Acceptance Scenarios**:

1. **Given** a visitor loads `/`, **When** they view the hero and feature sections, **Then** they see only real Android MVP capabilities (closed creator-approved family circles, child ride requests, first-parent claim, local reminders `-6h/-3h/-1h/-15 min`, backup handoff, end-of-trip notes), zero iOS/App Store badges, zero live GPS claims, and zero fabricated ratings or testimonials.
2. **Given** a visitor reaches the FAQ section, **When** they activate each question trigger via click/tap or keyboard Enter/Space, **Then** all 5 required questions (including live location privacy and account/data deletion) expand and collapse cleanly with accurate state indicators.
3. **Given** a visitor enters a valid email address in the early-access waitlist form and submits, **When** the submission completes, **Then** they receive clear inline confirmation without leaving the page or exposing sensitive error traces.

---

### User Story 2 - Google Play Reviewer & Parent Audits Privacy & Data Safety (Priority: P1)

A Google Play policy reviewer or privacy-conscious parent navigates to `/privacy` from the top navigation bar, the landing page privacy band, or the footer to inspect Famiro's plain-language privacy commitments, the visual Google Play Data Safety summary table, encryption and retention guarantees, Android permissions rationale, and a direct link to account deletion.

**Why this priority**: A publicly reachable, accurate Privacy Policy route matching Google Play Data Safety disclosures is mandatory for Google Play app submission and launch approval.

**Independent Test**: Navigate directly to `/privacy` and via links from `/` and footer; verify that all Data Safety categories (`Account info`, `Ride details`, `Device identifiers`), encryption/retention summary, 3 "What we never collect" guarantees, Android permission explanations, privacy contact email, and the `/delete-account` callout render clearly with no missing sections.

**Acceptance Scenarios**:

1. **Given** a reviewer opens `/privacy`, **When** they read the Google Play Data Safety summary, **Then** every collected data category (`USER_ACCOUNT`, `NAME`, `EMAIL`, `ADDRESS`, `USER_GENERATED_CONTENT`, `DEVICE_ID`), its purpose, and the summary stating encryption in transit, zero sale/ad sharing, and immediate/7-day deletion are clearly presented.
2. **Given** a parent checks what Famiro never collects, **When** they inspect the guarantee section and Android permissions block, **Then** it explicitly confirms zero background GPS tracking, zero ad SDKs/cross-app profiling, on-demand camera access solely for QR circle pairing, and optional reminder alarms.
3. **Given** a user wants to remove their data, **When** they activate the callout action at the bottom of `/privacy`, **Then** they navigate directly to `/delete-account`.

---

### User Story 3 - User Requests Permanent Account & Data Deletion (Priority: P1)

A family user (including someone who already uninstalled the Android app) visits `/delete-account` to follow clear instructions for instant in-app deletion or submit a permanent web account deletion request while viewing an unambiguous breakdown of what server records are permanently erased.

**Why this priority**: Google Play's `account_deletion` policy requires a working, public web deletion pathway alongside in-app instructions before an app with user accounts can remain published.

**Independent Test**: Navigate directly to `/delete-account` and via footer/`/privacy` links; verify Option 1 displays accurate 3-step in-app instructions (`Profile` -> `Privacy and account` -> `Delete account`), submit Option 2's web deletion request form (email + confirmation checkbox + optional family name and role), and verify permanent deletion breakdown table visibility.

**Acceptance Scenarios**:

1. **Given** a user still has the Android app installed, **When** they read Option 1 on `/delete-account`, **Then** they see clear numbered steps (`Profile`, `Privacy and account` -> `Delete account`, confirm instant erasure) matching the Android app UI labels.
2. **Given** a visitor/user who uninstalled the app fills out the Option 2 web deletion form with an email and checks the permanent deletion confirmation box, **When** they submit the form, **Then** the request is validated and processed through the site's Cloudflare Pages serverless form handler (persisting/forwarding the verified request via configured bindings) and displays an accessible status confirmation noting verification and erasure within 7 days.
3. **Given** a user inspects "What gets deleted", **When** they read the breakdown table, **Then** they see clear treatment of account credentials, child/caregiver ride history, push tokens, and remaining family circle ownership notes.

---

### User Story 4 - Multilingual & Accessible Experience Across Devices & Brand Fidelity (Priority: P2)

Any European parent, child, or grandparent visits any route (`/`, `/privacy`, `/delete-account`) on a mobile phone (`375px`), tablet (`768px`), small laptop (`1024px`), or desktop (`1440px`), switches seamlessly among the 6 launch languages (`FR`, `EN`, `ES`, `PT`, `IT`, `DE`), navigates comfortably with keyboard or touch, and experiences the exact Soft Tactile Minimalism design, brand assets, and Phosphor vector icons.

**Why this priority**: Supporting all 6 launch languages, full responsive parity, and WCAG AA accessibility ensures compliance with Famiro's Constitution across all European launch markets.

**Independent Test**: Load each route at `375px`, `768px`, `1024px`, and `1440px`, switch languages from both the header dropdown and footer language bar across all 6 locales, tab through interactive controls, and check asset integrity, focus indicators, and contrast.

**Acceptance Scenarios**:

1. **Given** a visitor switches the active language (e.g., `EN` to `FR`, `ES`, `PT`, `IT`, or `DE`) via header dropdown or footer buttons, **When** the language changes, **Then** every visible text label, heading, FAQ, table cell, form label/message, page `<title>`, `<meta name="description">`, and document `lang` attribute updates immediately with zero untranslated fallback gaps.
2. **Given** a visitor browses any route on viewports from `375px` to `1440px`, **When** they scroll or interact with menus, forms, tables, and buttons, **Then** zero horizontal page overflow occurs and every interactive touch target measures at least `44x44px` with at least `8px` spacing between adjacent controls.
3. **Given** a visitor uses Light mode or switches between Light and Dark mode (via OS preference by default or manual Light/Dark theme toggle), **When** viewing brand marks and icons, **Then** exported local brand assets (zero oversized inline blobs or expiring external CDN image URLs), Warm Dusk Charcoal dark surfaces (`#161B22` base, never `#000000`), and the 22 verified Phosphor SVG icons (`colored/` in Light mode, `currentColor/` in Dark mode) render crisply with WCAG AA contrast (`>= 4.5:1`).

---

### User Story 5 - Legal Terms & Not-Found Fallback Navigation (Priority: P3)

A visitor clicking **Terms of Use** (`/terms`) in the shared footer reads clear, plain-language family service terms consistent with the Android MVP and `/privacy` layout, while any visitor landing on an unknown URL receives a branded, multilingual `404` page with direct links back to `/`, `/privacy`, and `/delete-account`.

**Why this priority**: Prevents dead footer links from Stitch templates and ensures unknown URLs on Cloudflare Pages fail gracefully without generic server error pages.

**Independent Test**: Navigate to `/terms` from the footer and navigate to a non-existent path such as `/unknown-route` across desktop (`1440px`) and mobile (`375px`) in multiple languages.

**Acceptance Scenarios**:

1. **Given** a visitor activates `/terms` from the shared footer, **When** the page loads, **Then** a dedicated Terms of Use page renders in the active language using the Soft Tactile Minimalism layout, Phosphor icons, sticky navbar, and footer.
2. **Given** a visitor requests any nonexistent route on Cloudflare Pages, **When** the fallback page loads, **Then** a styled `404` Not Found page renders in the active language with a primary link back to `/` and secondary links to `/privacy` and `/delete-account`.

---

### Edge Cases

- What happens when a visitor accesses an unknown route or sub-path on Cloudflare Pages (e.g., `/typo`)? Cloudflare Pages serves the dedicated branded `404` page styled in Soft Tactile Minimalism with 6-language copy and direct navigation back to `/`, `/privacy`, and `/delete-account`.
- What happens when a visitor submits either the early-access waitlist form or web deletion request form with an empty/malformed email address or without checking the required deletion confirmation box? Inline accessible validation feedback appears in the active language without losing entered values.
- What happens when a visitor accesses `/privacy` or `/delete-account` directly via URL from Google Play Store Console rather than navigating from `/`? Cloudflare Pages serves the exact route cleanly (`200 OK`, no broken relative asset paths, shared navbar and footer intact).
- What happens when a visitor has `prefers-reduced-motion: reduce` enabled in their operating system? Non-essential transitions and motion effects are suppressed cleanly.
- What happens when viewport width narrows to `375px` around the header language menu, Data Safety table, or "What gets deleted" table? Controls wrap or scroll cleanly within contained table containers without triggering whole-page horizontal scrolling.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The website MUST publish and serve clean routes compatible with Cloudflare Pages hosting: `/` (Main Landing Page), `/privacy` (Privacy Policy & Data Safety), `/delete-account` (Account & Data Deletion), `/terms` (Terms of Use), and a branded `404` fallback page for unmatched URLs, plus consistent navigation links across all routes (`/#how-it-works`, `/#features`, `/#faq`, `/#early-access`).
- **FR-002**: The `/terms` route MUST follow the same Soft Tactile Minimalism layout, Phosphor vector icons, shared sticky navbar/footer, Android-only MVP honesty rules, and 6-language localization as `/privacy`, while the `404` route MUST display a clear multilingual recovery path back to `/`, `/privacy`, and `/delete-account`.
- **FR-003**: Every page MUST visually adhere to the Stitch web screen designs (`stitch-export/assets/web_screen/`) reconciled with `landing_page/stitch-analysis/` and `famiro_design_system.md`, preserving Soft Tactile Minimalism colors, typography (`Plus Jakarta Sans` and `Inter`), spacing rhythm (`4px`/`8px`), corner radii (`20px` cards, `14px` inputs, `9999px` pill CTAs/badges), ambient shadows, and alignment (`max-w-6xl` containers on `/` including the How It Works band).
- **FR-004**: The website MUST support both Light Mode and Warm Dusk Charcoal Dark Mode (`#161B22` base, never `#000000`), defaulting to the visitor's OS `prefers-color-scheme` preference and providing an accessible manual Light/Dark theme toggle across all routes (`44x44px` hit target, persisted preference), pairing `colored/` Phosphor SVGs in Light Mode and `currentColor/` Phosphor SVGs in Dark Mode from `stitch-export/assets/icons/web/`.
- **FR-005**: Brand imagery MUST use locally packaged, optimized Famiro horizontal logo lockup and adaptive app icon files derived from `stitch-export/assets/`, eliminating embedded huge base64 strings and external expiring CDN image links.
- **FR-006**: All UI icons MUST use the 22 verified Phosphor vector icons in `stitch-export/assets/icons/web/` (regular `1.75px` stroke for controls/nav; duotone inside `16%–20%` tinted squircles for feature badges and status banners), with zero emojis used as structural icons, `aria-hidden="true"` on decorative icons, and descriptive `aria-label` attributes on icon-only controls.
- **FR-007**: The landing page (`/`) MUST render all 5 FAQ questions required by project governance (adding the live location tracking question alongside the 4 exported Stitch questions) inside a keyboard-accessible semantic accordion (`button` triggers with `aria-expanded` state updates).
- **FR-008**: The privacy page (`/privacy`) MUST present the Google Play Data Safety summary covering all 6 PSL categories, include an explicit encryption/non-sale/retention summary (`HTTPS/TLS`, never sold or shared for ads, immediate in-app or 7-day web deletion), list the 3 zero-collection guarantees, explain Android permissions (`CAMERA` on-demand for QR pairing, optional exact-alarm reminders), and link directly to `/delete-account`.
- **FR-009**: The account deletion page (`/delete-account`) MUST display Option 1 in-app steps (`Profile` -> `Privacy and account` -> `Delete account`), Option 2 web deletion request form (required email, optional family name & role, required permanent deletion confirmation checkbox, 7-day completion note), and the "What gets deleted" breakdown table.
- **FR-010**: Both the early-access waitlist form (`/`) and web account deletion form (`/delete-account`) MUST submit `POST` requests to Cloudflare Pages serverless functions (validating inputs, recording/forwarding submissions via configured Cloudflare bindings, and returning structured status responses), while displaying accessible client validation errors and `aria-live="polite"` confirmation messages.
- **FR-011**: The entire website across all routes MUST support all 6 launch languages (`fr`, `en`, `es`, `pt`, `it`, `de`) via externalized localized content, synchronizing the header dropdown, interactive footer language selector buttons, document `lang` attribute, page `<title>`, and `<meta name="description">`.
- **FR-012**: All user-facing copy across all 6 languages MUST enforce strict Android MVP honesty (no iOS badges, no live GPS/background tracking, no recurring rides, no automatic ETA, no multi-family switching, no parent analytics, no fabricated ratings/testimonials) and follow warm sentence-case family prose rules with zero em dashes, en dashes, or AI marketing buzzwords.
- **FR-013**: All routes MUST meet WCAG AA contrast (`>= 4.5:1`), `<= 65ch` prose line length, `tabular-nums` alignment on times/step numbers, minimum `44x44px` interactive tap targets with `>= 8px` spacing (including language dropdown options and footer links), visible `2px` focus rings, and zero horizontal overflow across `375px`, `768px`, `1024px`, and `1440px` viewports.

### Key Entities

- **Localized Page Content Dictionary**: Represents the complete set of translated UI strings, metadata (`title`, `description`), FAQ pairs, privacy disclosures, deletion instructions, and validation messages keyed by locale (`fr`, `en`, `es`, `pt`, `it`, `de`).
- **Early-Access Waitlist Lead**: Represents a prospective Android user's waitlist submission (email address, active locale, submission timestamp).
- **Web Account Deletion Request**: Represents an uninstalled user's deletion request required for Google Play compliance (account email address, optional family circle name, optional role `Parent` or `Child`, permanent deletion acknowledgment, active locale, submission timestamp).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Visitors can reach and navigate cleanly between `/`, `/privacy`, `/delete-account`, and `/terms` directly or via navigation/footer links when deployed on Cloudflare Pages, while invalid URLs serve the branded `404` page, with zero broken links or missing local brand/icon assets.
- **SC-002**: Zero horizontal page overflow and 100% of interactive targets (`>= 44x44px` tap area, visible keyboard focus indicators) pass inspection at `375px`, `768px`, `1024px`, and `1440px` viewports across every route.
- **SC-003**: Switching between all 6 languages (`fr`, `en`, `es`, `pt`, `it`, `de`) translates 100% of visible UI text, form feedback, document `lang`, and page metadata cleanly within one user interaction with zero untranslated keys.
- **SC-004**: Pre-launch audit confirms 100% compliance with Famiro's brand & MVP honesty rules: zero iOS mentions, zero unbuilt feature claims, zero fabricated social proof, zero structural emojis, zero em/en dashes, and 100% WCAG AA (`>= 4.5:1`) text contrast.
- **SC-005**: Every Google Play compliance element—Privacy Policy Data Safety disclosures (`privacy@famiro.app` contact), 5 FAQ items, and both in-app and web account deletion pathways—completes end-to-end user verification cleanly on desktop and mobile.

## Assumptions

- The website workspace resides at `F:\famiro\landing_page`, inheriting shared workspace design tokens, assets, and compliance rules from parent directory `F:\famiro`.
- Deployment target is **Cloudflare Pages** configured for the `F:\famiro\landing_page` directory with clean URL routing across sub-routes (`/privacy`, `/delete-account`).
- Standardizing compliance footer contact email to `privacy@famiro.app` on compliance routes (`/privacy`, `/delete-account`) and `hello@famiro.app` on `/` (or unified per contact preference) is acceptable unless explicitly overridden.
