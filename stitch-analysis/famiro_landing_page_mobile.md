# Stitch Screen Analysis: Famiro Landing Page (Mobile)

**Source HTML:** `F:\famiro\stitch-export\assets\web_screen\famiro_landing_page_mobile.html`  
**Target Workspace:** `F:\famiro\landing_page`  
**Route:** `/` (`375px`–`767px` Mobile Responsive Breakpoints)  
**Contract Reference:** `landing_page/AGENTS.md` + `famiro_design_system.md` + `landing_page/stitch-analysis/famiro_landing_page_desktop.md`

---

## 1. Diff Against `famiro_landing_page_desktop.html`

A line-by-line comparison confirms **`738 / 744` lines (`99.2%`) are byte-for-byte identical** between `famiro_landing_page_mobile.html` and `famiro_landing_page_desktop.html`. Both Stitch exports share one unified responsive mobile-first DOM across all 7 `<main>` sections and `<footer>`.

The **only 6 differing lines** are the Stitch frame height wrapper and **5 mobile header (`Navbar.tsx`) sizing/visibility classes**:

| Element | `famiro_landing_page_mobile.html` (`< 640px`) | `famiro_landing_page_desktop.html` | Unified Responsive Rule for `Navbar.tsx` (`T035`) |
| :--- | :--- | :--- | :--- |
| Root frame wrapper | `min-h-[884px]` | `min-h-[1024px]` | `min-h-screen` (already handled in `PageShell.tsx`) |
| Header inner flex gap | `gap-gutter-sm` (`8px`) | `gap-gutter-md` (`16px`) | `gap-2 sm:gap-4` (`gap-gutter-sm sm:gap-gutter-md`) |
| Brand logo wrapper | `w-28 h-9` (`112×36px`) | `w-32 h-10` (`128×40px`) | `h-9 w-28 sm:h-10 sm:w-32` |
| Right controls gap | `gap-gutter-xs sm:gap-gutter-sm` (`4px` -> `8px`) | `gap-gutter-sm` (`8px`) | `gap-1 sm:gap-2` (`gap-gutter-xs sm:gap-gutter-sm`) |
| `#lang-toggle` button | `gap-1 min-h-11 px-3` | `gap-1.5 min-h-11 px-gutter-md` | `min-h-11 gap-1 px-3 sm:gap-1.5 sm:px-4` |
| `"Get early access"` CTA | **Visible on mobile:** `inline-flex min-h-11 px-4 text-label-sm whitespace-nowrap` | `inline-flex min-h-11 px-gutter-md sm:px-gutter-lg text-label-sm sm:text-label-lg` | Keep accessible on mobile without `375px` overflow (see §2 below) |

---

## 2. Mobile Header (`375px`) Width Budget & Navigation Access (`T035`)

In `famiro_landing_page_mobile.html`:
- Primary `<nav>` (`How it works`, `Features`, `Privacy`, `FAQ`) has `hidden md:flex` (hidden below `768px`).
- The original Stitch mobile HTML had **no Dark Mode toggle button** (`44×44px`) and only tested short English `"Get early access"`.
- With our Spec (`FR-004` + `FR-011` + `FR-013`), `Navbar.tsx` also includes a `44×44px` Light/Dark toggle and longer localized CTAs (`"Vorabzugang sichern"`, `"Obter acesso antecipado"`).

**Required Responsive Header Pattern in `T035` (`Navbar.tsx`)**:
1. **Top Bar (`< md` / `375px`):**
   - Left: Stitch logo (`h-9 w-28 sm:h-10 sm:w-32`, `min-h-11` hit target).
   - Right (`gap-1 sm:gap-2`): `#lang-toggle` (`min-h-11 px-3`), `ThemeToggle` (`44×44px`), and an accessible `44×44px` **Mobile Menu `<button aria-expanded>`** (`md:hidden`) so `375px` never overflows horizontally in any of the 6 languages (`375px - 32px padding = 343px` budget vs `112px + 64px + 44px + 44px + gaps = 288px` — `55px` safe breathing room).
   - From `sm:` (`>= 640px`) or inside the mobile menu drawer on `< sm`, display the primary `"Get early access"` pill CTA (`min-h-11 px-4 sm:px-6 text-label-sm sm:text-label-lg whitespace-nowrap`).
2. **Collapsible Mobile Navigation Drawer (`md:hidden`):**
   - Exposes `How it works` (`/#how-it-works`), `Features` (`/#features`), `Privacy` (`/privacy`), `FAQ` (`/#faq`), and the prominent full-width `"Get early access"` pill CTA (`/#early-access`, `min-h-12`) with `>= 44px` touch rows, `Escape` close, and auto-close on link tap.

---

## 3. Mobile Section Layout Checklist (`375px` — Already Shared with Desktop HTML)

All 7 `<main>` sections in `famiro_landing_page_mobile.html` use these exact mobile-first classes (verify during `US1` `T015`–`T022` & `US4` `T035`):

- **Hero (`HeroSection.tsx`):** `py-gutter-xl lg:py-section`, `grid-cols-1 lg:grid-cols-12`, `text-display-lg-mobile lg:text-display-lg` (`28/36px` mobile), stacked full-width CTAs (`w-full sm:w-auto min-h-12`), phone preview `p-gutter-md sm:p-gutter-lg`, and confirmation pill flowing inline below the phone on mobile (`mt-gutter-md sm:mt-0 sm:absolute sm:-bottom-3 sm:-left-4`) so it never clips at `375px`.
- **Friction Strip (`FrictionCards.tsx`):** `grid-cols-1 md:grid-cols-3 gap-gutter-lg`.
- **How It Works (`HowItWorks.tsx`):** `grid-cols-1 md:grid-cols-4 gap-gutter-md` inside `max-w-6xl`.
- **Feature Bento (`FeatureBento.tsx`):** `grid-cols-1 lg:grid-cols-12 gap-gutter-lg`, wrapping caregiver chips and `-6h/-3h/-1h/-15 min` pills (`flex-wrap`).
- **Privacy Band (`PrivacyBand.tsx`):** `p-gutter-lg lg:p-gutter-xl`, `grid-cols-1 md:grid-cols-3 gap-gutter-lg`.
- **FAQ (`FaqAccordion.tsx`):** `5` semantic `<button aria-expanded>` items (`min-h-14`, `shrink-0` +/- icon).
- **Early Access Banner (`EarlyAccessBanner.tsx`):** `flex-col lg:flex-row`, form `w-full lg:w-auto flex-col sm:flex-row items-stretch sm:items-center`, full-width `min-h-12 rounded-md` email input and `min-h-12 rounded-full` submit CTA on `< 640px`.
- **Footer (`Footer.tsx`):** `flex-col md:flex-row items-start md:items-center`, wrapping links (`min-h-11`) and interactive 6-language `<button>` bar.
