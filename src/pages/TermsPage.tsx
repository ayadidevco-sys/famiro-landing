import { Link } from 'react-router-dom'
import { PageShell } from '@/components/layout/PageShell'
import { FamiroIcon } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'

export function TermsPage() {
  const { t } = useLocale()
  const copy = t.terms

  return (
    <PageShell>
      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 lg:space-y-8 lg:px-6 lg:py-12">
        <header className="max-w-prose space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-container px-4 py-2 text-on-primary-container">
            <FamiroIcon name="user-check-duotone" className="h-5 w-5" />
            <span className="text-label-sm">{copy.badge}</span>
          </span>

          <h1 className="text-display-lg-mobile text-on-surface sm:text-display-lg">
            {copy.heading}
          </h1>

          <p className="text-label-sm text-on-surface-variant">
            {copy.lastUpdated}
          </p>

          <p className="text-pretty text-body-lg text-on-surface-variant">
            {copy.intro}
          </p>
        </header>

        <div className="rounded-lg border border-outline bg-surface p-5 shadow-card lg:p-6">
          <div className="space-y-6">
            {copy.sections.map((section, index) => {
              const headingId = `terms-section-${index}`

              return (
                <section
                  key={section.title}
                  aria-labelledby={headingId}
                  className="max-w-prose space-y-2"
                >
                  <h2
                    id={headingId}
                    className="text-headline-md text-on-surface"
                  >
                    {section.title}
                  </h2>
                  <p className="text-body-md text-on-surface-variant">
                    {section.body}
                  </p>
                </section>
              )
            })}
          </div>
        </div>

        <nav
          aria-label={t.nav.legalNavLabel}
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <Link
            to="/privacy"
            className="inline-flex min-h-11 items-center text-label-lg text-primary underline decoration-outline underline-offset-4 transition-colors duration-state hover:text-primary-deep"
          >
            {t.footer.privacyLink}
          </Link>
          <Link
            to="/delete-account"
            className="inline-flex min-h-11 items-center text-label-lg text-on-surface-variant underline decoration-outline underline-offset-4 transition-colors duration-state hover:text-on-surface"
          >
            {t.footer.deleteAccountLink}
          </Link>
        </nav>
      </div>
    </PageShell>
  )
}
