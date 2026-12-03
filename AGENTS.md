# AGENTS.md — Famiro Landing Page & Web Compliance Site

This file defines the architecture, design tokens, brand rules, Google Play compliance requirements, and verification gates for **`F:\famiro\landing_page`**.

---

## 1. Project Purpose & Required Routes

Famiro (*Family / Famille* + *Route / Go*) is a private Android family ride-coordination app. This web project serves two purposes:
1. Convert families to the Android Google Play launch / early-access waitlist.
2. Host mandatory public **Google Play Policy** compliance pages linked from Google Play Console and from inside the Android app.

### Required Routes (Desktop & Mobile Responsive)
| Route | Purpose | Key Requirements |
| :--- | :--- | :--- |
| `/` | Main Landing Page | Sticky nav, Hero + static Android phone preview, 3 friction-vs-Famiro cards, 4-step How It Works, Bento Feature Grid, Privacy & Data Control band, 5-question FAQ accordion, Final Google Play waitlist banner, Footer |
| `/privacy` | Privacy Policy & Data Safety | Plain-language Privacy Policy + visual Data Safety table matching Google Play PSL taxonomy (`USER_ACCOUNT`, `NAME`, `EMAIL`, `ADDRESS`, `USER_GENERATED_CONTENT`, `DEVICE_ID`), Firebase Auth/Firestore/FCM disclosure, zero background GPS / zero ads, link to `/delete-account` |
| `/delete-account` | Account & Data Deletion | Mandatory for Google Play `account_deletion` policy: (1) In-app deletion steps (`Profile > Delete account`), (2) Web deletion request form for uninstalled users (email + confirmation checkbox + 7-day verification/erasure note), (3) Transparent list of permanently deleted server records |

### Strict MVP Scope Guardrails
- **Android only:** Do NOT display iOS / App Store badges or claim iPhone support.
- **No unbuilt features:** Do NOT claim live GPS tracking, background location monitoring, recurring rides, automatic travel time calculation, multi-family switching, or parent analytics/statistics.
- **No fabricated social proof:** Do NOT invent star ratings, download counts, press logos, or fake user testimonials.

---

## 2. Source-of-Truth References

Always read and align with these parent workspace files and assets before building or editing pages:
- **Final Design System:** `../famiro_design_system.md` (48 Light & Dark tokens, 9 typography levels, spacing, shapes, motion)
- **Brand Identity & 6-Language Taglines:** `../famiro_brand_identity.md`
- **Stitch Web Prompts (Prompt 1 & 1B):** `../google_stitch_design_prompts_for_famiro.md`
- **Google Play ASO & Compliance Details:** `../google_play_aso_strategy_for_famiro.md`
- **Downloaded Web SVG Icons (22 Phosphor SVGs):** `../assets/icons/web/`
- **Stitch Reference Project (`17425316806806948484`):**
  - `Famiro Landing Page (Desktop)` (`node_1915365841779629336`)
  - `Famiro Landing Page (Mobile)` (`node_7631117700506201677`)
  - `Famiro — Delete Account (/delete-account)` (`node_18316942484001781426`)
  - `Famiro — Privacy Policy (/privacy)` (`node_17388706469969945845`)

---

## 3. Design System Tokens (`../famiro_design_system.md`)

**Visual Style:** *Soft Tactile Minimalism* — warm alabaster canvas, crisp porcelain cards with soft diffused shadows, rounded organic geometry, and WCAG AA (`>= 4.5:1`) contrast.

### Light Mode Tokens
| Role | Token | Hex | Usage |
| :--- | :--- | :---: | :--- |
| Background | `background` | `#FAF8F5` | Main canvas (Warm Alabaster) |
| Surface / Card | `surface` | `#FFFFFF` | Elevated cards & modals (Pure Porcelain) |
| Recessed Surface | `surface-subtle` | `#F3EFEA` | Inputs, note chips, privacy band (Warm Sand) |
| Outline | `outline` | `#E8E3DC` | `1px` card hairlines & secondary button borders (Silken Stone) |
| Ink Primary | `on-surface` | `#232A34` | Headings & primary copy (Soft Charcoal) |
| Ink Secondary | `on-surface-variant` | `#5B6573` | Subheadlines, timestamps, metadata (Muted Pebble) |
| Primary | `primary` | `#355070` | Primary buttons, nav CTA, active accents (Velvet Dusk Blue) |
| Primary Deep | `primary-deep` | `#283E58` | Hover states, banner gradient stop, `on-primary-container` |
| Primary Container | `primary-container` | `#E6EEF6` | Hero/feature soft badges, assigned status pill (Cloud Mist Blue) |
| Secondary / Warm CTA | `secondary` | `#B6573D` | Accessible warm CTA with `#FFFFFF` text (`4.75:1`, Warm Terracotta) |
| Secondary Container | `secondary-container` | `#FCECE5` | Warm feature squircles (`on-secondary-container`: `#7A3826`) |
| Soft Clay Accent | `soft-clay` | `#DF8366` | Logo arrival dot & destination route dot |
| Success (`DROPPED`) | `success` / `success-container` | `#2B6B57` / `#E4F2EC` | Confirmed arrival pills & guarantees |
| Warning (`PENDING`) | `warning` / `warning-container` | `#8F5A14` / `#FCF1DC` | Pending status & reminders (`warning-dot`: `#D49642`) |
| Error (`CLOSED` / Delete) | `error` / `error-container` | `#9E3E48` / `#F9EAEC` | Decline alerts & `/delete-account` destructive actions |
| Cancelled | `cancelled` / `cancelled-container` | `#5B6573` / `#EFECE7` | Neutral archived/cancelled states |

### Dark Mode Tokens (Warm Dusk Charcoal — never `#000000`)
- Surfaces: `#161B22` (`dark-background`), `#1E2530` (`dark-surface`), `#27303E` (`dark-surface-subtle`), `#343F50` (`dark-outline`)
- Ink: `#F2EFEA` (`dark-on-surface`), `#AAB3C0` (`dark-on-surface-variant`)
- Brand & Status: `#8FB3D9` (`dark-primary`, on `#13263B`), `#253A54` (`dark-primary-container`, on `#DCEAF8`), `#E38D73` (`dark-secondary`, on `#3C160C`), `#7CC9AE` / `#1B3B31` (success), `#E8B86B` / `#3D2E14` (warning), `#E58B93` / `#421F24` (error).

### Typography, Spacing, Shapes & Motion
- **Fonts:** `Plus Jakarta Sans` (SemiBold 600, Bold 700) for display/headings + `Inter` (Regular 400, Medium 500, SemiBold 600) for body/UI.
- **Scale:** `display-lg` `36/44px` (`-0.02em`), `display-lg-mobile` `28/36px` (`-0.02em`), `headline-lg` `24/32px` (`-0.015em`), `headline-md` `18/24px` (`-0.01em`), `title-md` `16/22px` (`-0.01em`), `body-lg` `15/22px`, `body-md` `14/20px`, `label-lg` `15/20px` (600), `label-sm` `12/16px` (600, `0.01em`).
- **Measure:** Keep prose blocks `<= 65ch` (`max-w-prose`) with `1.5` line height; use `tabular-nums` on times and countdowns.
- **Spacing:** `4px/8px` rhythm (`gutter-xs: 4px`, `gutter-sm: 8px`, `gutter-md: 16px`, `gutter-lg: 24px`, `gutter-xl: 32px`, `section: 48px`, `page-margin: 16px`).
- **Radii & Depth:** Cards `20px` (`rounded-lg`), inputs `14px` (`rounded-md`, zero shadow), modals/bento `24px` (`rounded-xl`), primary CTAs & pills `9999px` (`rounded-full`), feature icon squircles `12px–14px`. Card shadow: `0 4px 16px rgba(35, 42, 52, 0.05)` + `1px solid #E8E3DC`.
- **Motion:** `state-change` `120ms cubic-bezier(0.2, 0, 0, 1)`, `surface-enter` `260ms cubic-bezier(0.2, 0, 0, 1)`, `surface-exit` `180ms cubic-bezier(0.3, 0, 1, 1)`. Animate only `transform` and `opacity`; always honor `@media (prefers-reduced-motion: reduce)`.

---

## 4. Brand Asset Lock & Icon Rules

1. **Exact Stitch Brand Assets Only:** Always use the exported Stitch-generated Famiro adaptive app icon and horizontal logo lockup in the sticky navbar, final sign-up banner, and footer across `/`, `/privacy`, and `/delete-account`. Never draw a crude inline SVG replacement logo.
2. **Phosphor Icons Only (Zero Emojis):** Use `@phosphor-icons/react` (or the 22 verified SVGs in `../assets/icons/web/`) exclusively — `duotone` inside tinted squircles for features/statuses and `regular` (`1.75px` stroke) for controls/navigation. Never use emojis (`🚗`, `⏰`, `🔒`) as UI icons.
3. **Icon Semantics:** Set `aria-hidden="true"` on decorative icons placed beside visible labels; provide descriptive `aria-label` on icon-only controls.

---

## 5. Localization (6 Launch Languages)

Support all **6 languages** cleanly across `/`, `/privacy`, and `/delete-account` via a structured i18n dictionary (never hardcode strings inside components):
- **French (`fr`)** — *Chaque trajet pris en charge. Chaque arrivée confirmée.*
- **English (`en`)** — *Every ride claimed. Every arrival confirmed.*
- **Spanish (`es`)** — *Cada viaje cubierto. Cada llegada confirmada.*
- **Portuguese (`pt`)** — *Cada trajeto assumido. Cada chegada confirmada.*
- **Italian (`it`)** — *Ogni tragitto preso in carico. Ogni arrivo confermato.*
- **German (`de`)** — *Jede Fahrt übernommen. Jede Ankunft bestätigt.*

Ensure the `<html lang="...">`, `<title>`, `<meta name="description">`, and visible language selector stay synchronized with the active locale.

---

## 6. Copy & Voice Rules (`/humanizer`)

- Write warm, direct, everyday family language in sentence case.
- Avoid em dashes (`—`), en dashes (`–`), forced triads, and AI marketing buzzwords (*effortless*, *elevate*, *seamless*, *game-changing*, *peace of mind* repetition, *showcase*, *robust*, *vibrant*).
- Use *ride*, *family circle*, *caregiver*, *pickup*, and *arrival*. Never use *fleet*, *dispatch*, or *tracking/surveillance* language.

---

## 7. Accessibility & Pre-Ship Verification Checklist

Before considering any page complete, verify:
- [ ] All 3 routes render cleanly: `/`, `/privacy`, and `/delete-account` (linked in Footer and Privacy section)
- [ ] Responsive layout verified with zero horizontal overflow at **`375px`**, **`768px`**, **`1024px`**, and **`1440px`**
- [ ] All interactive targets are `>= 44×44px` with `>= 8px` gaps
- [ ] Visible keyboard focus rings (`2px solid #355070`, `outline-offset: 2px`) on every link, button, input, language switcher, and FAQ toggle
- [ ] FAQ accordion uses semantic `<button aria-expanded>` and keyboard Enter/Space support
- [ ] All text meets WCAG AA (`>= 4.5:1`) in Light and Dark modes
- [ ] Zero emojis as structural icons; Stitch-generated Famiro logo/app icon used consistently
- [ ] All 6 languages (`fr`, `en`, `es`, `pt`, `it`, `de`) switch cleanly with no missing keys
- [ ] `@media (prefers-reduced-motion: reduce)` disables non-essential motion
- [ ] Build succeeds cleanly with zero TypeScript, lint, or console errors
