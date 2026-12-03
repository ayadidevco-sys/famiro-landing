# Stitch Screen Analysis: Famiro Delete Account (/delete-account)

**Source HTML:** `F:\famiro\stitch-export\assets\web_screen\famiro_delete_account_delete_account.html`  
**Target Workspace:** `F:\famiro\landing_page`  
**Route:** `/delete-account` (Responsive Web — Desktop & Mobile)  
**Contract Reference:** `landing_page/AGENTS.md` + `famiro_design_system.md` + Google Play `account_deletion` policy

---

## 1. Page Hierarchy & Component Tree

```text
DeleteAccountPage (/delete-account) — Warm Alabaster canvas (#FAF8F5)
├── SharedStickyNavbar (64px, bg-background/90 backdrop-blur-md, border-b outline)
│   ├── BrandLink (/, Stitch logo lockup)
│   ├── PrimaryNav ("How it works" /#how-it-works, "Features" /#features, "Privacy" /privacy, "FAQ" /#faq)
│   └── RightControls (LanguageDropdown [FR/EN/ES/PT/IT/DE] + "Get early access" /#early-access)
├── Main (max-w-5xl, py-32px/48px, space-y-32px)
│   ├── 1. PageHeader (max-w-prose)
│   │   ├── BadgePill (bg-error-container #F9EAEC, ph-trash duotone #9E3E48, "Google Play Data Erasure")
│   │   ├── H1 ("Delete your Famiro account and data")
│   │   └── IntroCopy ("Delete instantly in the Famiro Android app, or submit a web deletion request below...")
│   ├── 2. TwoOptionGrid (grid-cols-1 lg:grid-cols-2, gap-24px)
│   │   ├── Card A — Option 1: Delete Instantly in the Android App (bg-surface rounded-lg 20px)
│   │   │   ├── Header (bg-primary-container squircle + ph-device-mobile duotone + "Option 1 · Instant")
│   │   │   ├── NumberedSteps (<ol>, 3 bg-background rounded-md 14px cards with #355070 circular step badges 1–3)
│   │   │   └── InstantGuaranteeBanner (bg-success-container + ph-check-circle duotone)
│   │   └── Card B — Option 2: Request Deletion on the Web (bg-surface rounded-lg 20px)
│   │       ├── Header (bg-error-container squircle + ph-globe duotone + "Option 2 · Without the app")
│   │       ├── DeletionRequestForm (#delete-request-form)
│   │       │   ├── EmailInput (required, bg-surface-subtle #F3EFEA, rounded-md 14px, min-h-12 48px)
│   │       │   ├── OptionalRow (2-col: FamilyName text input + Role select [Parent / Child])
│   │       │   ├── ConfirmationCheckbox (required, w-5 h-5, "I understand this permanently deletes...")
│   │       │   └── SubmitCTA (w-full min-h-12 rounded-full bg-error #9E3E48, "Request permanent account deletion")
│   │       ├── SuccessBanner (#delete-success-msg, bg-success-container, hidden until submit)
│   │       └── TimelineNote (bg-surface-subtle + ph-clock-countdown duotone, "...within 7 days.")
│   └── 3. WhatGetsDeletedCard (bg-surface, rounded-lg 20px, famiro-shadow)
│       ├── Heading ("What gets deleted")
│       └── DataBreakdownTable (overflow-x-auto: "Permanently deleted" + "Note for family creators")
└── SharedFooter (bg-background, border-t outline, logo, /privacy, /delete-account [active], /terms, Contact, 6-lang bar, copyright)
```

---

## 2. Colors, Inputs & Typography Audit

**Colors (48/48 tokens in `tailwind-config`, zero inline hexes, zero em/en dashes):**
- `bg-background` (`#FAF8F5`) — canvas, Option 1 step cards, footer
- `bg-surface` (`#FFFFFF`) — Option 1 card, Option 2 form card, Breakdown table card, focused input fill
- `bg-surface-subtle` (`#F3EFEA`) — recessed form inputs (`min-h-12` `48px`, `rounded-md` `14px` — matches `famiro_design_system.md` Input Field spec!), 7-day note strip
- `bg-primary` (`#355070`) / `bg-primary-container` (`#E6EEF6`) — Option 1 step numbers & mobile icon squircle
- `bg-error` (`#9E3E48`) / `bg-error-container` (`#F9EAEC`) / `text-on-error-container` — `"Google Play Data Erasure"` pill, Option 2 web icon squircle, `"Request permanent account deletion"` destructive CTA (`4.8:1+` contrast with `#FFFFFF`)
- `bg-success-container` (`#E4F2EC`) / `text-on-success-container` (`#2B6B57`) — instant deletion guarantee & form confirmation banner

**Typography:** Matches `famiro_design_system.md` (`display-lg` / `display-lg-mobile` for `H1`, `headline-md` for card/section headings, `title-md` for step & table titles, `body-lg` for intro & form inputs, `body-md` for descriptions, `label-lg` for submit button, `label-sm` for labels & banners, `tabular-nums` on step numbers `1–3`).

---

## 3. Icons & Assets Audit

- **Brand Assets (`<img>`):** Same `769 KB` base64 logo in navbar + external `lh3.googleusercontent.com` logo in footer → replace both with shared `public/images/famiro-logo.png`.
- **Phosphor Icons (7 unique, 100% present in `F:\famiro\assets\icons\web\`):**
  - `ph-globe` (regular) — Language dropdown
  - `ph-caret-down` (regular) — Language dropdown chevron
  - `ph-trash` (duotone) — `"Google Play Data Erasure"` badge
  - `ph-device-mobile` (duotone) — Option 1 header squircle
  - `ph-check-circle` (duotone) — Option 1 instant guarantee banner
  - `ph-globe` (duotone) — Option 2 header squircle
  - `ph-clock-countdown` (duotone) — 7-day completion note

---

## 4. Google Play Policy & `AGENTS.md` Compliance Gaps

| Severity | Finding | Fix Required in `F:\famiro\landing_page` |
| :---: | :--- | :--- |
| **Critical (Functional)** | **Form submission is static demo JS only** (lines 261–269) | Wire `#delete-request-form` to a real backend endpoint (e.g., Firebase HTTPS Cloud Function / API route) that emails a verification token before executing permanent erasure of Firebase Auth + Firestore records, and add `aria-live="polite"` loading/error states. |
| **High** | **Shared 6-language i18n & logo extraction** | Translate all form labels, validation messages, Option 1 steps, and Data Breakdown table into `fr`, `en`, `es`, `pt`, `it`, `de`; extract logo to `public/images/famiro-logo.png`. |
| **Medium** | **App UI wording mismatch in Option 1 Step 2** (line 89 vs. line 90) | Line 89 says `"Scroll to Privacy and Legal"`, while line 90 says `"Located in the Privacy and account section"` (and Android Screen 17 uses `"Privacy and account"`). Update Step 2 to `"Scroll to Privacy and account and tap 'Delete account'"`. |
| **Medium** | **Accessibility & focus rings** | Add `focus-visible:outline-primary` to navbar/footer links and `.lang-option` items; widen `#lang-menu` (`w-36`); add `role="status" aria-live="polite"` to `#delete-success-msg`; ensure the confirmation checkbox label has comfortable `min-h-11` (`44px`) hit target and `focus-visible:outline-error`. |
| **Low** | **Motion & Play Console URL check** | Replace `duration-200` with `120ms` (`duration-state-change`) + `prefers-reduced-motion`. Submit `https://famiro.app/delete-account` directly in Google Play Console's **App content → Data safety → Delete account URL** field. |
