# Stitch Screen Analysis: Famiro Landing Page (Desktop)

**Source HTML:** `F:\famiro\stitch-export\assets\web_screen\famiro_landing_page_desktop.html`  
**Target Workspace:** `F:\famiro\landing_page`  
**Route:** `/` (Responsive Web — Desktop & Mobile)  
**Contract Reference:** `landing_page/AGENTS.md` + `famiro_design_system.md`

---

## 1. Page Hierarchy & Component Tree

```text
LandingPage (/) — Warm Alabaster canvas (#FAF8F5)
├── StickyNavbar (64px height, bg-background/90 backdrop-blur-md, border-b outline)
│   ├── BrandLink (#top, Stitch-generated Famiro logo lockup, w-32 h-10)
│   ├── PrimaryNav (hidden on mobile, md:flex: "How it works", "Features", "Privacy", "FAQ")
│   └── RightControls (LanguageDropdown [FR/EN/ES/PT/IT/DE] + "Get early access" pill CTA)
├── Main (#top)
│   ├── 1. HeroSection (max-w-6xl, 12-col grid, py-32px/48px)
│   │   ├── LeftColumn (col-span-6, gap-24px)
│   │   │   ├── AndroidBadge (bg-primary-container, ph-shield-check duotone, "Private family rides on Android")
│   │   │   ├── DisplayHeadline (h1, "Every ride claimed. Every arrival confirmed.")
│   │   │   ├── Subheadline (max-w-prose <= 65ch)
│   │   │   ├── CtaRow ("Join Android early access" primary pill + "See how it works" outlined pill)
│   │   │   └── QuietFactRow (users-three + eye-slash + heart duotone icons)
│   │   └── RightColumn (col-span-6, famiro-hero-glow ambient radial wash)
│   │       ├── PhoneFrameMockup (bg-on-surface frame, "Family Rides" / "Martin Family", Pending "Soccer Match" card, route, note chip, 2 buttons)
│   │       └── FloatingConfirmationPill (bg-success-container, ph-check-circle duotone, "Dad's got this. Pickup at 13:30.")
│   ├── 2. FrictionVsFamiroStrip (max-w-6xl, 3-col grid, gap-24px)
│   │   ├── Card 1: ph-chat-circle-slash (bg-secondary-container) — "No buried messages in the family chat"
│   │   ├── Card 2: ph-user-check (bg-primary-container) — "One clear driver per ride"
│   │   └── Card 3: ph-heart (bg-success-container) — "Confirmed drop-off"
│   ├── 3. HowItWorksSection (#how-it-works, max-w-7xl, 4-col grid, gap-16px)
│   │   ├── Step 01: ph-users-three — "Set up your family circle"
│   │   ├── Step 02: ph-map-pin-line — "Child sends a request"
│   │   ├── Step 03: ph-car-profile — "First parent to accept claims it"
│   │   └── Step 04: ph-bell-ringing — "Reminders and arrival check"
│   ├── 4. FeatureBentoGrid (#features, max-w-6xl, 12-col asymmetric 2-row grid)
│   │   ├── WideCard 1 (col-span-7): "Built for every household" (Mom / Dad · Driving / Step-parent / Grandpa chips)
│   │   ├── Card 2 (col-span-5): "Local pickup reminders" (-6h, -3h, -1h, -15 min pills)
│   │   ├── Card 3 (col-span-5): "Automatic backup handoff" (bg-error-container alert + "I've got it" button)
│   │   └── WideCard 4 (col-span-7): "Warm end-of-trip notes" (bg-success-container + soft-clay dot)
│   ├── 5. PrivacyBand (#privacy, max-w-6xl, bg-surface-subtle rounded-xl, 3-col grid)
│   │   ├── Pillar 1: ph-shield-check — "Creator-approved members only"
│   │   ├── Pillar 2: ph-lock-simple — "Closed private circle"
│   │   └── Pillar 3: ph-eye-slash — "Zero background GPS" + links to /privacy & /delete-account
│   ├── 6. FaqAccordion (#faq, max-w-3xl, divide-y outline)
│   │   └── 4 expandable items (AGENTS.md requires 5 — see Discrepancy #1)
│   └── 7. FinalSignupBanner (#early-access, max-w-6xl, famiro-banner-gradient #355070 -> #283E58)
│       ├── LeftBrandBlock (64x64 adaptive app icon + headline + subcopy)
│       └── WaitlistForm (#early-email input + "Notify me on Google Play" warm secondary CTA)
└── Footer (bg-background, border-t outline)
    ├── LeftBrand (Stitch logo lockup + "Calm coordination for every family ride.")
    └── RightLinks (/privacy, /delete-account, /terms, mailto:hello@famiro.app, 6-lang bar, copyright)
```

---

## 2. Colors Audit & Design System Mapping

**Result: 48/48 tokens present in `<script id="tailwind-config">`, zero hardcoded inline hex colors in `<body>`.**

| HTML Token / Class | Hex | `famiro_design_system.md` Token | Status | Usage in Screen |
| :--- | :---: | :--- | :---: | :--- |
| `bg-background` | `#FAF8F5` | `background` | ✅ Match | Page body, navbar (`bg-background/90`), phone screen, footer, email input |
| `bg-surface` | `#FFFFFF` | `surface` | ✅ Match | Ride cards, step cards, bento cards, FAQ, outlined buttons |
| `bg-surface-subtle` | `#F3EFEA` | `surface-subtle` | ✅ Match | Note chip, Grandpa chip, `#privacy` container, footer lang pill, hover fills |
| `border-outline` / `divide-outline` | `#E8E3DC` | `outline` | ✅ Match | `1px` card hairlines, button borders, dotted route line, FAQ dividers |
| `text-on-surface` / `bg-on-surface` | `#232A34` | `on-surface` | ✅ Match | Headings, primary body, phone bezel frame |
| `text-on-surface-variant` | `#5B6573` | `on-surface-variant` | ✅ Match | Nav links, subheadlines, card descriptions, footer links |
| `bg-primary` / `text-primary` | `#355070` | `primary` | ✅ Match | Nav/Hero CTAs, `"I've got it"` buttons, focus outlines, duotone icons |
| `hover:bg-primary-deep` | `#283E58` | `primary-deep` | ✅ Match | Button hover & final banner gradient stop (`#355070` → `#283E58`) |
| `bg-primary-container` / `text-on-primary-container` | `#E6EEF6` / `#283E58` | `primary-container` / `on-primary-container` | ✅ Match | Hero Android badge, `"Martin Family"` pill, `-6h/-3h` chips, icon squircles |
| `bg-secondary` / `text-on-secondary` | `#B6573D` / `#FFFFFF` | `secondary` / `on-secondary` | ✅ Match | `"Notify me on Google Play"` CTA (`4.75:1` WCAG AA) |
| `bg-secondary-container` / `text-on-secondary-container` | `#FCECE5` / `#7A3826` | `secondary-container` / `on-secondary-container` | ✅ Match | Step 02 & Friction Card 1 icon squircles, Step-parent chip |
| `bg-soft-clay` / `ring-soft-clay` | `#DF8366` | `soft-clay` | ✅ Match | Destination route dot, end-of-trip accent dot, email input focus ring |
| `bg-success-container` / `text-on-success-container` | `#E4F2EC` / `#2B6B57` | `success-container` / `on-success-container` | ✅ Match | Floating `"Dad's got this"` pill, `"Dropped off"` card, Step 04 squircle |
| `bg-warning-container` / `text-on-warning-container` | `#FCF1DC` / `#8F5A14` | `warning-container` / `on-warning-container` | ✅ Match | `"Pending"` badge, `-1h` & `-15 min` reminder chips |
| `bg-error-container` / `text-on-error-container` | `#F9EAEC` / `#9E3E48` | `error-container` / `on-error-container` | ✅ Match | `"The other parent can't make it"` alert strip |
| `dark-*` (18 tokens) | `#161B22`–`#421F24` | `dark-*` | ⚠️ Defined, unused | Present in `tailwind-config`, but no `dark:` classes or theme toggle used in HTML yet |

*(Note: `cancelled` `#5B6573` and `cancelled-container` `#EFECE7` are defined in `tailwind-config` and correctly not needed on the public landing page.)*

---

## 3. Typography Audit

All 9 font-size tokens and both font families (`Plus Jakarta Sans` + `Inter`) match `famiro_design_system.md` 1-to-1:

| Element | HTML Class | Size / Line Height / Tracking / Weight | `famiro_design_system.md` Token | Status |
| :--- | :--- | :--- | :--- | :---: |
| Hero `<h1>` | `font-display text-display-lg-mobile lg:text-display-lg` | `28/36px` → `36/44px`, `-0.02em`, `700` | `display-lg-mobile` / `display-lg` | ✅ Match |
| Section `<h2>` | `font-headline text-headline-lg` | `24/32px`, `-0.015em`, `700` | `headline-lg` | ✅ Match |
| Card / Mockup `<h2>`/`<h3>` | `font-headline text-headline-md` | `18/24px`, `-0.01em`, `600` | `headline-md` | ✅ Match |
| Privacy / FAQ `<h3>`/`<span>` | `font-title text-title-md` | `16/22px`, `-0.01em`, `600` | `title-md` | ✅ Match |
| Hero & Banner subcopy | `font-body text-body-lg` | `15/22px`, `0px`, `400` | `body-lg` | ✅ Match |
| Card body & FAQ answers | `font-body text-body-md` | `14/20px`, `0px`, `400` | `body-md` | ✅ Match |
| Nav links & Primary CTAs | `font-label text-label-lg` | `15/20px`, `0px`, `600` | `label-lg` | ✅ Match |
| Badges, chips, phone buttons | `font-label text-label-sm` | `12/16px`, `0.01em`, `600` | `label-sm` | ✅ Match |
| Times & Step numbers | `.tabular-nums` | `font-variant-numeric: tabular-nums` | `tnum` rule | ✅ Match |

---

## 4. Buttons & Interactive Controls Audit

| Element | Type | Tap Target (`>= 44px`) | Focus Ring (`2px #355070`) | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Navbar Logo (`<a>`) | Brand link | `min-h-11` (`44px`) | ✅ `focus-visible:outline-primary` | Uses `data:image/png;base64` (`769KB`) |
| Nav Links (4) | Anchor pills | `min-h-11` (`44px`) | ✅ `focus-visible:outline-primary` | Clean |
| `#lang-toggle` | Dropdown button | `min-h-11` (`44px`) | ✅ `focus-visible:outline-primary` | Menu container `w-28` (`112px`) is tight for `PT · Português` |
| `.lang-option` (6) | Dropdown items | `py-2` (~`32px`) | ⚠️ No explicit `min-h-11` / focus ring | Increase to `min-h-11` or `40px` + keyboard arrow nav |
| `"Get early access"` / Hero CTAs | Pill `<a>` CTAs | `min-h-11` / `min-h-12` (`44px`/`48px`) | ✅ `focus-visible:outline-primary` | Clean |
| Phone mockup buttons (3) | Preview `<button>` | `min-h-11` (`44px`) | ⚠️ Missing `focus-visible:outline` | Static preview; add `aria-hidden` or focus ring |
| FAQ Triggers (4) | Accordion `<button>` | `min-h-14` (`56px`) | ✅ `focus-visible:outline-primary` | Semantic `aria-expanded`; missing 5th FAQ item |
| `#early-email` | Email `<input>` | `min-h-12` (`48px`) | ✅ `ring-2 ring-soft-clay` | Uses `rounded-full` instead of `rounded-md` (`14px`) |
| `"Notify me on Google Play"` | Submit `<button>` | `min-h-12` (`48px`) | ✅ `focus-visible:outline-on-primary` | Uses `bg-secondary` (`#B6573D`) |
| Footer Links (4) | Text `<a>` | `min-h-11` (`44px`) | ⚠️ Missing `focus-visible:outline` | Add `focus-visible:outline-primary` |
| Footer Language Bar (6) | `<span>` pills | Non-interactive | ❌ Not clickable | Should be `<button>` elements synced to i18n state |

---

## 5. Icons & Visual Assets Audit

### Brand Assets (`<img>`)
- `img[0]` (Navbar logo): `769 KB` inline `data:image/png;base64` (`w-32 h-10 object-cover scale-125`).
- `img[1]` & `img[2]` (Phone app bar `w-8 h-8` & Final banner `w-16 h-16`): External `https://lh3.googleusercontent.com/aida/...` URL (Famiro adaptive app icon).
- `img[3]` (Footer logo): External `https://lh3.googleusercontent.com/aida/...` URL (Famiro horizontal logo lockup).
- **Action for `landing_page/` build:** Extract `img[0]`/`img[3]` and `img[1]`/`img[2]` into local `public/images/famiro-logo.png` and `public/images/famiro-app-icon.png` so there is zero `769KB` base64 bloat and zero risk of expiring Google CDN links.

### Phosphor Vector Icons (Zero Emojis ✅)
Every icon matches `F:\famiro\assets\icons\web\`:
- **Regular (4 + 2 decorative mockup):** `ph-globe`, `ph-caret-down`, `ph-backpack`, `ph-minus`, `ph-plus` *(plus decorative phone status bar `ph-wifi-high`, `ph-battery-full`)*
- **Duotone (15):** `ph-shield-check`, `ph-users-three`, `ph-eye-slash`, `ph-heart`, `ph-clock-countdown`, `ph-check-circle`, `ph-chat-circle-slash`, `ph-user-check`, `ph-map-pin-line`, `ph-car-profile`, `ph-bell-ringing`, `ph-user`, `ph-info`, `ph-lock-simple`

*(Note: `ph-trash`, `ph-device-mobile`, and `ph-globe` duotone appear on `/delete-account`, bringing the full web icon set to the 22 SVGs already downloaded in `../assets/icons/web/`.)*

---

## 6. `AGENTS.md` Compliance & Fix List (Before Implementing `landing_page`)

| Severity | Finding | Fix Required in `F:\famiro\landing_page` |
| :---: | :--- | :--- |
| **High** | **FAQ has 4 questions instead of 5** (`AGENTS.md` §1) | Restore `"Does Famiro track my child's live location?"` alongside `"How can I delete my Famiro account and data?"` so all 5 FAQ items exist. |
| **High** | **i18n script only swaps `"EN"` button label** | Wire a complete 6-language dictionary (`fr`, `en`, `es`, `pt`, `it`, `de`) syncing `<html lang>`, `<title>`, `<meta name="description">`, navbar switcher, and footer switcher. |
| **High** | **Brand images use `769KB` base64 + expiring `lh3.googleusercontent.com` URLs** | Export both Stitch images to `public/images/famiro-logo.png` and `public/images/famiro-app-icon.png`. |
| **Medium** | **Em dashes (`—`) in prose** (HTML lines 304, 344, 476 + `<title>`) | Replace em dashes with commas/colons per `AGENTS.md` §6 (`/humanizer`): e.g. `"Supports 1 to N caregivers: parents, step-parents, and grandparents..."`. |
| **Medium** | **Motion tokens & `prefers-reduced-motion` unused** | Replace `duration-200` with `duration-state-change ease-state-change` (`120ms cubic-bezier(0.2, 0, 0, 1)`) and add `@media (prefers-reduced-motion: reduce)` CSS. |
| **Medium** | **Footer language pills & links** | Make footer language pills interactive `<button>` controls; add `focus-visible:outline-primary` to footer links and `.lang-option` items; widen `#lang-menu` from `w-28` to `w-36`. |
| **Low** | **Section max-width inconsistency & input radius** | `#how-it-works` uses `max-w-7xl` while all other bands use `max-w-6xl` (align to `max-w-6xl`); email input uses `rounded-full` instead of `rounded-md` (`14px` per `famiro_design_system.md`). |
| **Low** | **Footer links to `/terms`** | Ensure `/terms` is either implemented alongside `/`, `/privacy`, `/delete-account` or handled cleanly so there are zero 404s. |

---

## 7. Recommended `F:\famiro\landing_page` Component Decomposition

```text
landing_page/
├── public/images/
│   ├── famiro-logo.png               # Extracted from Stitch img[0]/img[3]
│   └── famiro-app-icon.png           # Extracted from Stitch img[1]/img[2]
├── src/
│   ├── i18n/                         # fr.json, en.json, es.json, pt.json, it.json, de.json
│   ├── components/
│   │   ├── Navbar.tsx                # Sticky header, Stitch logo, 6-lang dropdown, CTA
│   │   ├── HeroSection.tsx           # Left value copy + PhonePreviewCard + FloatingConfirmPill
│   │   ├── FrictionCards.tsx         # 3-column comparison strip
│   │   ├── HowItWorks.tsx            # 4-step grid (01–04)
│   │   ├── FeatureBento.tsx          # 12-col asymmetric bento (4 cards)
│   │   ├── PrivacyBand.tsx           # Warm Sand 3-pillar trust card + /privacy & /delete-account links
│   │   ├── FaqAccordion.tsx          # 5-question semantic <button aria-expanded> accordion
│   │   ├── EarlyAccessBanner.tsx     # #355070->#283E58 gradient + adaptive icon + waitlist form
│   │   └── Footer.tsx                # Logo, /privacy, /delete-account, /terms, 6-lang switcher
│   └── pages/ (or app/)
│       ├── index (/)                 # Landing page
│       ├── privacy (/privacy)        # From famiro_privacy_policy_privacy.html
│       └── delete-account (/delete-account) # From famiro_delete_account_delete_account.html
```
