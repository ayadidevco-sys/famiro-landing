import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FamiroIcon, MoonGlyph, SunGlyph } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'
import { useTheme } from '@/context/ThemeContext'
import {
  LOCALE_CODES,
  LOCALE_META,
  hasDictionary,
  loadDictionary,
  type LocaleCode,
} from '@/i18n'
import { cn } from '@/lib/cn'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'inline-flex min-h-11 items-center rounded-md px-3 text-label-lg transition-colors duration-state',
    isActive
      ? 'bg-primary-container text-on-primary-container'
      : 'text-on-surface-variant hover:bg-surface-subtle hover:text-on-surface',
  )

const drawerLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex min-h-12 items-center rounded-md px-3 text-label-lg transition-colors duration-state',
    isActive
      ? 'bg-primary-container text-on-primary-container'
      : 'text-on-surface-variant hover:bg-surface-subtle hover:text-on-surface',
  )

function LanguageMenu() {
  const { locale, setLocale, t } = useLocale()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Language chunks are not part of the first payload, so opening the menu
  // starts them before the visitor commits to a choice.
  useEffect(() => {
    if (!open) {
      return
    }

    for (const code of LOCALE_CODES) {
      void loadDictionary(code)
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current !== null &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      return
    }

    const menu = menuRef.current

    if (menu === null) {
      return
    }

    const target =
      menu.querySelector<HTMLButtonElement>(
        '[role="menuitemradio"][aria-checked="true"]:not([disabled])',
      ) ??
      menu.querySelector<HTMLButtonElement>(
        '[role="menuitemradio"]:not([disabled])',
      )

    target?.focus()
  }, [open])

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>(
        '[role="menuitemradio"]:not([disabled])',
      ) ?? [],
    )

    if (items.length === 0) {
      return
    }

    const currentIndex = items.indexOf(
      document.activeElement as HTMLButtonElement,
    )

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      items[(currentIndex + 1) % items.length]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      items[(currentIndex - 1 + items.length) % items.length]?.focus()
    } else if (event.key === 'Home') {
      event.preventDefault()
      items[0]?.focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      items[items.length - 1]?.focus()
    }
  }

  const chooseLocale = (code: LocaleCode) => {
    setLocale(code)
    setOpen(false)
    buttonRef.current?.focus()
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        id="lang-toggle"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${t.nav.languageLabel}: ${LOCALE_META[locale].label}`}
        onClick={() => setOpen((current) => !current)}
        className="inline-flex min-h-11 items-center gap-1 rounded-full border border-outline bg-surface px-3 text-label-sm text-on-surface transition-colors duration-state hover:bg-surface-subtle sm:gap-1.5 sm:px-4"
      >
        <FamiroIcon name="globe-regular" className="h-4 w-4" />
        <span aria-hidden="true" className="font-semibold uppercase tracking-wide">
          {locale}
        </span>
        <FamiroIcon
          name="caret-down-regular"
          className={cn(
            'h-3 w-3 transition-transform duration-state motion-reduce:transition-none',
            open && 'rotate-180',
          )}
        />
      </button>

      {open ? (
        <div
          ref={menuRef}
          role="menu"
          aria-label={t.nav.languageLabel}
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 top-full z-50 mt-2 w-44 rounded-lg border border-outline bg-surface p-1 shadow-ambient animate-surface-in"
        >
          {LOCALE_CODES.map((code) => {
            const selected = code === locale
            const available = hasDictionary(code)

            return (
              <button
                key={code}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                aria-disabled={!available}
                disabled={!available}
                onClick={() => chooseLocale(code)}
                className={cn(
                  'flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-left text-body-md transition-colors duration-state',
                  selected
                    ? 'bg-primary-container font-semibold text-on-primary-container'
                    : 'text-on-surface hover:bg-surface-subtle',
                  !available &&
                    'cursor-not-allowed text-on-surface-variant opacity-50 hover:bg-transparent',
                )}
              >
                <span
                  aria-hidden="true"
                  className="w-6 text-label-sm font-semibold uppercase tracking-wide"
                >
                  {code}
                </span>
                <span>{LOCALE_META[code].label}</span>
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLocale()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const label =
    theme === 'dark' ? t.nav.themeToggleLight : t.nav.themeToggleDark

  // The saved theme is applied before hydration, so the pre-rendered light
  // label can outlive the client render. Write the correct action back once
  // hydration finishes so screen readers name the real next step.
  useEffect(() => {
    buttonRef.current?.setAttribute('aria-label', label)
  }, [label])

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      suppressHydrationWarning
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline bg-surface text-on-surface-variant transition-colors duration-state hover:bg-surface-subtle hover:text-on-surface"
    >
      <SunGlyph className="h-5 w-5 dark:hidden" />
      <MoonGlyph className="hidden h-5 w-5 dark:block" />
    </button>
  )
}

function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className="h-5 w-5"
    >
      {open ? (
        <>
          <line x1="64" y1="64" x2="192" y2="192" />
          <line x1="192" y1="64" x2="64" y2="192" />
        </>
      ) : (
        <>
          <line x1="40" y1="88" x2="216" y2="88" />
          <line x1="40" y1="128" x2="216" y2="128" />
          <line x1="40" y1="168" x2="216" y2="168" />
        </>
      )}
    </svg>
  )
}

export function Navbar() {
  const { t } = useLocale()
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!mobileOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        mobileButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-outline bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">
          <Link
            to="/"
            aria-label={t.nav.brandAriaLabel}
            className="flex h-11 items-center rounded-md"
          >
            <span className="block h-9 w-28 overflow-hidden sm:h-10 sm:w-32">
              <img
                src="/images/famiro-logo-256.png"
                srcSet="/images/famiro-logo-128.png 128w, /images/famiro-logo-256.png 256w, /images/famiro-logo-384.png 384w"
                sizes="(min-width: 640px) 128px, 112px"
                alt=""
                width={256}
                height={88}
                loading="eager"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </span>
          </Link>

          <nav
            aria-label={t.nav.primaryNavLabel}
            className="hidden items-center gap-1 lg:flex"
          >
            <a
              href="/#how-it-works"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-label-lg text-on-surface-variant transition-colors duration-state hover:bg-surface-subtle hover:text-on-surface"
            >
              {t.nav.howItWorks}
            </a>
            <a
              href="/#features"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-label-lg text-on-surface-variant transition-colors duration-state hover:bg-surface-subtle hover:text-on-surface"
            >
              {t.nav.features}
            </a>
            <NavLink to="/privacy" className={navLinkClass}>
              {t.nav.privacy}
            </NavLink>
            <a
              href="/#faq"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-label-lg text-on-surface-variant transition-colors duration-state hover:bg-surface-subtle hover:text-on-surface"
            >
              {t.nav.faq}
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageMenu />
          <ThemeToggle />
          <a
            href="/#early-access"
            className="hidden h-11 items-center whitespace-nowrap rounded-full bg-primary px-4 text-label-sm text-on-primary shadow-card transition-colors duration-state hover:bg-primary-deep sm:inline-flex sm:px-5 sm:text-label-lg"
          >
            {t.nav.earlyAccessCta}
          </a>
          <button
            ref={mobileButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={
              mobileOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel
            }
            onClick={() => setMobileOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline bg-surface text-on-surface transition-colors duration-state hover:bg-surface-subtle lg:hidden"
          >
            <MenuGlyph open={mobileOpen} />
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-outline bg-background lg:hidden"
        >
          <nav
            aria-label={t.nav.mobileNavLabel}
            className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3"
          >
            <a
              href="/#how-it-works"
              onClick={closeMobile}
              className="flex min-h-12 items-center rounded-md px-3 text-label-lg text-on-surface-variant transition-colors duration-state hover:bg-surface-subtle hover:text-on-surface"
            >
              {t.nav.howItWorks}
            </a>
            <a
              href="/#features"
              onClick={closeMobile}
              className="flex min-h-12 items-center rounded-md px-3 text-label-lg text-on-surface-variant transition-colors duration-state hover:bg-surface-subtle hover:text-on-surface"
            >
              {t.nav.features}
            </a>
            <NavLink
              to="/privacy"
              onClick={closeMobile}
              className={drawerLinkClass}
            >
              {t.nav.privacy}
            </NavLink>
            <a
              href="/#faq"
              onClick={closeMobile}
              className="flex min-h-12 items-center rounded-md px-3 text-label-lg text-on-surface-variant transition-colors duration-state hover:bg-surface-subtle hover:text-on-surface"
            >
              {t.nav.faq}
            </a>
            <a
              href="/#early-access"
              onClick={closeMobile}
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-5 text-label-lg text-on-primary shadow-card transition-colors duration-state hover:bg-primary-deep"
            >
              {t.nav.earlyAccessCta}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
