import { Link, NavLink } from 'react-router-dom'
import { useLocale } from '@/context/LocaleContext'
import { LOCALE_CODES, LOCALE_META, hasDictionary } from '@/i18n'
import { cn } from '@/lib/cn'

const footerLinkBase =
  'inline-flex min-h-11 min-w-11 items-center rounded-md text-body-md transition-colors duration-state'

const footerLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    footerLinkBase,
    isActive
      ? 'font-semibold text-on-surface underline decoration-primary decoration-2 underline-offset-4'
      : 'text-on-surface-variant hover:text-on-surface hover:underline',
  )

const footerMailClass = cn(
  footerLinkBase,
  'text-on-surface-variant hover:text-on-surface hover:underline',
)

export function Footer() {
  const { locale, setLocale, t } = useLocale()

  return (
    <footer className="border-t border-outline bg-surface-subtle">
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              to="/"
              aria-label={t.nav.brandAriaLabel}
              className="inline-flex h-11 items-center rounded-md"
            >
              <span className="block h-10 w-32 overflow-hidden">
                <img
                  src="/images/famiro-logo-256.png"
                  srcSet="/images/famiro-logo-128.png 128w, /images/famiro-logo-256.png 256w, /images/famiro-logo-384.png 384w"
                  sizes="128px"
                  alt=""
                  width={256}
                  height={88}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-body-md text-on-surface-variant">
              {t.footer.tagline}
            </p>
            <p className="mt-6 text-label-sm text-on-surface-variant">
              {t.footer.copyright}
            </p>
          </div>

          <nav aria-label={t.nav.footerNavLabel} className="flex flex-col items-start">
            <NavLink to="/privacy" className={footerLinkClass}>
              {t.footer.privacyLink}
            </NavLink>
            <NavLink to="/delete-account" className={footerLinkClass}>
              {t.footer.deleteAccountLink}
            </NavLink>
            <NavLink to="/terms" className={footerLinkClass}>
              {t.footer.termsLink}
            </NavLink>
            <a href="mailto:privacy@famiro.app" className={footerMailClass}>
              {t.footer.contactLabel}
            </a>
          </nav>

          <div>
            <h2 className="text-label-sm text-on-surface-variant">
              {t.footer.languageSectionLabel}
            </h2>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {LOCALE_CODES.map((code) => {
                const selected = code === locale
                const available = hasDictionary(code)

                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLocale(code)}
                    aria-pressed={selected}
                    aria-disabled={!available}
                    disabled={!available}
                    aria-label={LOCALE_META[code].label}
                    className={cn(
                      'inline-flex min-h-11 items-center justify-center rounded-full border px-2 text-label-sm uppercase tracking-wide transition-colors duration-state',
                      selected
                        ? 'border-primary bg-primary-container text-on-primary-container'
                        : 'border-outline bg-surface text-on-surface-variant hover:bg-background hover:text-on-surface',
                      !available &&
                        'cursor-not-allowed border-outline text-on-surface-variant opacity-50 hover:bg-surface',
                    )}
                  >
                    {code}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
