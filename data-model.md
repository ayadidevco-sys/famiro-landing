# Data Model: Famiro Landing Page & Web Compliance Site

**Date**: 2026-12-02  
**Feature Directory**: `landing_page`  
**Spec**: [spec.md](file:///F:/famiro/landing_page/spec.md) | **Research**: [research.md](file:///F:/famiro/landing_page/research.md)

---

## 1. Client State & Localization Entities

### 1.1 `LocaleCode` & `TranslationSchema`

Represents the compile-time verified dictionary for all 6 supported European launch languages.

- **Supported Values (`LocaleCode`)**: `'fr' | 'en' | 'es' | 'pt' | 'it' | 'de'`
- **Persistence**:
  - URL override: `?lang=<LocaleCode>`
  - Browser storage key: `famiro-locale`
  - Fallback chain: URL `?lang` -> `localStorage['famiro-locale']` -> `navigator.language` 2-letter prefix -> `'en'`
- **Top-Level Structure (`TranslationSchema`)**:
  - `meta`: Per-route `{ title: string; description: string }` for `home`, `privacy`, `deleteAccount`, `terms`, `notFound`
  - `nav`: `{ brandAriaLabel, howItWorks, features, privacy, faq, earlyAccessCta, languageLabel, themeToggleLight, themeToggleDark }`
  - `footer`: `{ tagline, privacyLink, deleteAccountLink, termsLink, contactLabel, copyright, languageSectionLabel }`
  - `home`:
    - `hero`: `{ badge, headline, subheadline, primaryCta, secondaryCta, quietFacts: [string, string, string], phoneMockup: {...}, floatingConfirmPill: string }`
    - `frictionCards`: Tuple of 3 `{ title, description }` items
    - `howItWorks`: `{ heading, subtitle, steps: [Step1, Step2, Step3, Step4] }`
    - `featuresBento`: `{ heading, subtitle, householdCard, remindersCard, handoffCard, warmNotesCard }`
    - `privacyBand`: `{ heading, subtitle, pillars: [Pillar1, Pillar2, Pillar3], privacyCta, deleteAccountCta }`
    - `faq`: `{ heading, items: [Faq1, Faq2, Faq3, Faq4, Faq5] }` *(strictly 5 items per `AGENTS.md`)*
    - `earlyAccess`: `{ heading, subtitle, emailPlaceholder, emailAriaLabel, submitCta, submittingLabel, successMessage, errorInvalidEmail, errorNetwork }`
  - `privacy`: `{ badge, heading, lastUpdated, intro, dataSafetyHeading, dataSafetyColumns, dataSafetyRows: [AccountRow, RideRow, DeviceRow], encryptionRetentionSummary, neverCollectHeading, neverCollectItems: [Item1, Item2, Item3], legalSections: [Infra, Children, Permissions, Contact], deleteCallout: { heading, body, cta } }`
  - `deleteAccount`: `{ badge, heading, intro, option1: { label, heading, steps: [Step1, Step2, Step3], guarantee }, option2: { label, heading, emailLabel, emailPlaceholder, familyNameLabel, familyNamePlaceholder, roleLabel, roleOptions: { unspecified, parent, child }, confirmCheckboxLabel, submitCta, submittingLabel, successMessage, timelineNote, validationErrors: {...} }, breakdown: { heading, columns, permanentlyDeletedRows, creatorNoteHeading, creatorNoteBody } }`
  - `terms`: `{ badge, heading, lastUpdated, intro, sections: [EligibilityAndCircle, AcceptableFamilyUse, RideCoordinationDisclaimer, AccountTermination, Contact] }`
  - `notFound`: `{ codeLabel, heading, body, backHomeCta, privacyLink, deleteAccountLink }`

**Validation Rules**:
- Zero missing or empty string values across all 6 locale modules.
- Zero em dashes (`—`), en dashes (`–`), structural emojis, iOS references, live GPS claims, or banned AI marketing buzzwords in any locale value.

---

### 1.2 `ThemePreference`

Controls Light Mode (`#FAF8F5` Warm Alabaster) vs. Dark Mode (`#161B22` Warm Dusk Charcoal).

- **Stored Values**: `'light' | 'dark'` (when explicitly toggled by user in `localStorage['famiro-theme']`), or unset (follows OS `prefers-color-scheme: dark`).
- **Resolved Runtime Polarity**: `'light' | 'dark'` applied via `html.dark` class on `document.documentElement`.
- **Side Effects**:
  - Updates CSS custom property token layer (`:root` vs `.dark`).
  - Switches `<FamiroIcon />` asset source between `colored/` SVGs (Light) and `currentColor/` SVGs with semantic dark ink tokens (Dark).

---

### 1.3 `IconAssetManifest`

Maps the 22 verified Phosphor SVG files from `F:\famiro\stitch-export\assets\icons\web\` (plus theme toggle icons) to strict semantic usage.

| Icon Key | File Name (`colored/` & `currentColor/`) | Weight | Light Ink | Dark Semantic Token |
| :--- | :--- | :---: | :---: | :--- |
| `globe-regular` | `ph-globe-regular.svg` | `regular` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `caret-down-regular` | `ph-caret-down-regular.svg` | `regular` | `#5B6573` | `dark-on-surface-variant` (`#AAB3C0`) |
| `plus-regular` | `ph-plus-regular.svg` | `regular` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `minus-regular` | `ph-minus-regular.svg` | `regular` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `backpack-regular` | `ph-backpack-regular.svg` | `regular` | `#5B6573` | `dark-on-surface-variant` (`#AAB3C0`) |
| `shield-check-duotone` | `ph-shield-check-duotone.svg` | `duotone` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `lock-simple-duotone` | `ph-lock-simple-duotone.svg` | `duotone` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `eye-slash-duotone` | `ph-eye-slash-duotone.svg` | `duotone` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `users-three-duotone` | `ph-users-three-duotone.svg` | `duotone` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `user-check-duotone` | `ph-user-check-duotone.svg` | `duotone` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `user-duotone` | `ph-user-duotone.svg` | `duotone` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `car-profile-duotone` | `ph-car-profile-duotone.svg` | `duotone` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `map-pin-line-duotone` | `ph-map-pin-line-duotone.svg` | `duotone` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `device-mobile-duotone` | `ph-device-mobile-duotone.svg` | `duotone` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `globe-duotone` | `ph-globe-duotone.svg` | `duotone` | `#355070` | `dark-primary` (`#8FB3D9`) |
| `clock-countdown-duotone` | `ph-clock-countdown-duotone.svg` | `duotone` | `#8F5A14` | `dark-warning` (`#E8B86B`) |
| `bell-ringing-duotone` | `ph-bell-ringing-duotone.svg` | `duotone` | `#8F5A14` | `dark-warning` (`#E8B86B`) |
| `check-circle-duotone` | `ph-check-circle-duotone.svg` | `duotone` | `#2B6B57` | `dark-success` (`#7CC9AE`) |
| `heart-duotone` | `ph-heart-duotone.svg` | `duotone` | `#B6573D` | `dark-secondary` (`#E38D73`) |
| `chat-circle-slash-duotone` | `ph-chat-circle-slash-duotone.svg` | `duotone` | `#B6573D` | `dark-secondary` (`#E38D73`) |
| `info-duotone` | `ph-info-duotone.svg` | `duotone` | `#9E3E48` | `dark-error` (`#E58B93`) |
| `trash-duotone` | `ph-trash-duotone.svg` | `duotone` | `#9E3E48` | `dark-error` (`#E58B93`) |

---

## 2. Serverless Persistence Entities (Cloudflare Pages Functions + D1)

### 2.1 `WaitlistLead` (`waitlist_leads`)

Stores prospective Android family early-access signups submitted from `/` (`#early-access`).

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` (UUID v4) | Primary Key | Unique lead identifier |
| `email_normalized` | `TEXT` | Unique, Not Null, `<= 254` chars | Trimmed, lowercased RFC 5322 email |
| `locale` | `TEXT` | Not Null, in `('fr','en','es','pt','it','de')` | Active UI locale at signup |
| `created_at` | `TEXT` (ISO-8601 UTC) | Not Null | First submission timestamp |
| `updated_at` | `TEXT` (ISO-8601 UTC) | Not Null | Last idempotent upsert timestamp |

**Validation & Behavior**:
- Duplicate submissions for an existing `email_normalized` succeed idempotently (`200 OK`) updating `locale` and `updated_at` without leaking whether an email was already registered.
- Honeypot field (`company_website`) MUST be empty; non-empty honeypot silently returns `200 OK` without persisting.

---

### 2.2 `AccountDeletionRequest` (`deletion_requests`)

Stores uninstalled-user account and data deletion requests submitted from `/delete-account` per Google Play `account_deletion` policy.

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` (UUID v4) | Primary Key | Public reference token returned to user |
| `email_normalized` | `TEXT` | Not Null, Indexed, `<= 254` chars | Trimmed, lowercased account email |
| `family_name` | `TEXT` | Nullable, `<= 120` chars | Optional family circle name |
| `role` | `TEXT` | Nullable, in `('PARENT','CHILD')` | Optional member role |
| `confirmed_permanent` | `INTEGER` (`1`) | Not Null, MUST equal `1` | Explicit permanent deletion checkbox consent |
| `locale` | `TEXT` | Not Null, in `('fr','en','es','pt','it','de')` | Active UI locale for verification email |
| `status` | `TEXT` | Not Null, default `'PENDING_VERIFICATION'` | Lifecycle state |
| `sla_due_at` | `TEXT` (ISO-8601 UTC) | Not Null (`created_at + 7 days`) | Mandatory 7-day erasure deadline |
| `created_at` | `TEXT` (ISO-8601 UTC) | Not Null | Submission timestamp |

**State Transitions**:
1. `PENDING_VERIFICATION`: Recorded on valid `POST /api/delete-account` submission (optional webhook/email notification triggered immediately).
2. `VERIFIED`: Ownership of `email_normalized` confirmed via email link/reply.
3. `COMPLETED`: Firebase Auth user, `users/{userId}`, `fcmTokens`, and personal family records permanently erased within 7 days (`sla_due_at`).
4. `REJECTED`: Unverified or no matching Famiro account found after verification window.
