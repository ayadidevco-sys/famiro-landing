# Stitch Screen Analysis: Famiro Privacy Policy (/privacy)

**Source HTML:** `F:\famiro\stitch-export\assets\web_screen\famiro_privacy_policy_privacy.html`  
**Target Workspace:** `F:\famiro\landing_page`  
**Route:** `/privacy` (Responsive Web — Desktop & Mobile)  
**Contract Reference:** `landing_page/AGENTS.md` + `famiro_design_system.md` + `google_play_aso_strategy_for_famiro.md`

---

## 1. Page Hierarchy & Component Tree

```text
PrivacyPage (/privacy) — Warm Alabaster canvas (#FAF8F5)
├── SharedStickyNavbar (64px, bg-background/90 backdrop-blur-md, border-b outline)
│   ├── BrandLink (/, Stitch logo lockup)
│   ├── PrimaryNav ("How it works" /#how-it-works, "Features" /#features, "Privacy" [active bg-primary-container], "FAQ" /#faq)
│   └── RightControls (LanguageDropdown [FR/EN/ES/PT/IT/DE] + "Get early access" /#early-access)
├── Main (max-w-5xl, py-32px/48px, space-y-32px)
│   ├── 1. PageHeader (max-w-prose)
│   │   ├── BadgePill (bg-primary-container, ph-shield-check duotone, "Privacy by Design")
│   │   ├── H1 ("Famiro Privacy Policy")
│   │   └── LastUpdated ("Last updated: December 2, 2026")
│   ├── 2. DataSafetySummaryCard (bg-surface, rounded-lg 20px, famiro-shadow)
│   │   ├── SectionHeading ("Google Play Data Safety summary")
│   │   └── ResponsiveTable (overflow-x-auto: Account Info, Ride Details, Device Identifiers)
│   ├── 3. NeverCollectCard (bg-success-container #E4F2EC, rounded-lg 20px, border-outline)
│   │   ├── HeaderRow (ph-eye-slash duotone + "What we never collect")
│   │   └── 3-ColumnGuaranteeGrid (bg-surface rounded-md 14px cards + ph-check-circle duotone)
│   ├── 4. LegalSectionsCard (bg-surface, rounded-lg 20px, famiro-shadow)
│   │   ├── 1. Infrastructure & Encryption (Firebase Auth, Firestore, FCM, HTTPS/TLS)
│   │   ├── 2. Children's Privacy (Creator-approved private circles, zero public profiles/strangers)
│   │   ├── 3. Permissions on Android (On-demand CAMERA for QR, optional SCHEDULE_EXACT_ALARM)
│   │   └── 4. Contact (mailto:privacy@famiro.app)
│   └── 5. DeleteAccountCalloutCard (bg-error-container #F9EAEC, rounded-lg 20px, flex-row CTA -> /delete-account)
└── SharedFooter (bg-background, border-t outline, logo, /privacy [active], /delete-account, /terms, Contact, 6-lang bar, copyright)
```

---

## 2. Colors & Typography Audit

**Colors (48/48 tokens in `tailwind-config`, zero inline hexes, zero em/en dashes):**
- `bg-background` (`#FAF8F5`) — page canvas, footer
- `bg-surface` (`#FFFFFF`) — Data Safety table card, Legal card, "Never collect" inner cards
- `bg-primary` (`#355070`) / `bg-primary-container` (`#E6EEF6`) — header CTA, active `"Privacy"` nav pill, `"Privacy by Design"` badge
- `bg-success-container` (`#E4F2EC`) / `text-on-success-container` / `text-success` (`#2B6B57`) — `"What we never collect"` band & check icons
- `bg-error` (`#9E3E48`) / `bg-error-container` (`#F9EAEC`) / `text-on-error` (`#FFFFFF`) — `"Go to Delete Account"` callout card & pill CTA
- `border-outline` (`#E8E3DC`), `text-on-surface` (`#232A34`), `text-on-surface-variant` (`#5B6573`)

**Typography:** Matches `famiro_design_system.md` (`display-lg` / `display-lg-mobile` for `H1`, `headline-md` for section titles, `title-md` for table categories, `body-md` inside `max-w-prose` `<= 65ch`, `label-sm` for badges & table headers).

---

## 3. Icons & Assets Audit

- **Brand Assets (`<img>`):** Same `769 KB` base64 logo in navbar + external `lh3.googleusercontent.com` logo in footer → replace both with shared `public/images/famiro-logo.png`.
- **Phosphor Icons (5 unique, 100% present in `F:\famiro\assets\icons\web\`):**
  - `ph-globe` (regular) — Language dropdown
  - `ph-caret-down` (regular) — Language dropdown chevron
  - `ph-shield-check` (duotone) — `"Privacy by Design"` badge
  - `ph-eye-slash` (duotone) — `"What we never collect"` header
  - `ph-check-circle` (duotone) — 3 non-collection guarantee cards

---

## 4. Google Play Policy & `AGENTS.md` Compliance Gaps

| Severity | Finding | Fix Required in `F:\famiro\landing_page` |
| :---: | :--- | :--- |
| **High** | **Shared 6-language i18n not wired** | Translate all Data Safety rows, "Never collect" points, legal sections (1–4), and Delete Account CTA across `fr`, `en`, `es`, `pt`, `it`, `de`, syncing `<html lang>`, `<title>`, and footer switcher. |
| **High** | **Navbar `769KB` base64 + external footer URL** | Serve local `public/images/famiro-logo.png` in shared `<Navbar />` and `<Footer />`. |
| **Medium** | **Missing explicit encryption/retention column in Data Safety table** | Add a 4th column or summary line under the Data Safety table explicitly stating: *"Encrypted in transit (HTTPS/TLS) • Never sold or shared for ads • Deleted immediately in-app or within 7 days via web request."* |
| **Medium** | **Missing `focus-visible` outlines on nav/footer/CTA links** | Navbar links (lines 14–17), header CTA (line 37), `"Go to Delete Account"` (line 162), `privacy@famiro.app` (line 149), and footer links lack `focus-visible:outline-primary` / `focus-visible:outline-error`. |
| **Medium** | **Contact email mismatch & motion tokens** | Landing page footer uses `hello@famiro.app` whereas `/privacy` and `/delete-account` footers use `privacy@famiro.app` (intentional or standardize on `privacy@famiro.app` for compliance pages). Switch `duration-200` to `120ms` (`duration-state-change`) + `prefers-reduced-motion`. |
| **Low** | **Play Console exact-alarm transparency** | Section 3 already covers on-demand `CAMERA` and optional `SCHEDULE_EXACT_ALARM` cleanly — keep this exact wording when publishing to Google Play. |
