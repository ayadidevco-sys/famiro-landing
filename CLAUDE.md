# CLAUDE.md — Famiro Landing Page

See `@AGENTS.md` for the full Famiro Landing Page & Web Compliance specification, 48-token Light/Dark color system, typography scale, 6-language localization rules, Google Play compliance routes, and verification checklist.

## Quick Execution Rules for Claude Code

1. **Single Source of Truth:** Follow `AGENTS.md` and `../famiro_design_system.md` strictly. Never introduce unapproved hex colors, fonts, or Tailwind defaults (`blue-600`, `red-600`, `gray-50`).
2. **Mandatory Routes:** Build and maintain all three routes with consistent sticky navbar, 6-language switcher (`FR`, `EN`, `ES`, `PT`, `IT`, `DE`), and footer:
   - `/` (Landing Page)
   - `/privacy` (Privacy Policy + Google Play Data Safety table)
   - `/delete-account` (Google Play Account Deletion instructions + web request form)
3. **Brand Assets & Icons:**
   - Always reuse the Stitch-generated Famiro adaptive app icon and horizontal logo lockup. Never draw a placeholder inline SVG logo.
   - Use **Phosphor Icons** (`@phosphor-icons/react` or local SVGs in `../assets/icons/web/`) only. Never use emojis as UI icons.
4. **Strict MVP Honesty:** Android only. Never mention iOS, live GPS tracking, recurring rides, or fake star ratings/testimonials.
5. **Copy Style:** Plain, warm sentence-case copy with no em/en dashes and no AI marketing buzzwords. Keep all UI copy externalized in 6-language i18n JSON/TS files.
6. **Before Finishing Any Change:**
   - Run the project typecheck, lint, and production build.
   - Verify `/`, `/privacy`, and `/delete-account` at `375px`, `768px`, `1024px`, and `1440px` for overflow, `44×44px` tap targets, visible focus rings, and 6-language switching.
