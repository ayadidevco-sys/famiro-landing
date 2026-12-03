import { Link } from 'react-router-dom'
import { PageShell } from '@/components/layout/PageShell'
import { FamiroIcon } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'

export function NotFoundPage() {
  const { t } = useLocale()
  const copy = t.notFound

  return (
    <PageShell>
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 py-16 lg:py-24">
        <div className="w-full max-w-xl space-y-5 rounded-xl border border-outline bg-surface p-6 text-center shadow-card lg:p-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-container px-4 py-2 text-on-primary-container">
            <FamiroIcon name="info-duotone" className="h-5 w-5" />
            <span className="text-label-sm tabular-nums">{copy.codeLabel}</span>
          </span>

          <h1 className="text-display-lg-mobile text-on-surface sm:text-display-lg">
            {copy.heading}
          </h1>

          <p className="mx-auto max-w-prose text-pretty text-body-lg text-on-surface-variant">
            {copy.body}
          </p>

          <div className="flex flex-col items-stretch gap-2 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <Link
              to="/"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full bg-primary px-6 text-label-lg text-on-primary shadow-card transition-colors duration-state hover:bg-primary-deep"
            >
              {copy.backHomeCta}
            </Link>
            <Link
              to="/privacy"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-outline bg-surface px-5 text-label-lg text-on-surface transition-colors duration-state hover:bg-surface-subtle"
            >
              {copy.privacyLink}
            </Link>
            <Link
              to="/delete-account"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-outline bg-surface px-5 text-label-lg text-on-surface transition-colors duration-state hover:bg-surface-subtle"
            >
              {copy.deleteAccountLink}
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
