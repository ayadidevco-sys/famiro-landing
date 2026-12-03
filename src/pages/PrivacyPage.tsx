import { Link } from 'react-router-dom'
import { PageShell } from '@/components/layout/PageShell'
import { FamiroIcon, type IconName } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'

const RETENTION_ICONS: [IconName, IconName, IconName] = [
  'lock-simple-duotone',
  'shield-check-duotone',
  'trash-duotone',
]

export function PrivacyPage() {
  const { t } = useLocale()
  const copy = t.privacy

  const retentionItems = [
    copy.retentionSummary.encryption,
    copy.retentionSummary.noSale,
    copy.retentionSummary.retention,
  ]

  return (
    <PageShell>
      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 lg:space-y-8 lg:px-6 lg:py-12">
        <header className="max-w-prose space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-container px-4 py-2 text-on-primary-container">
            <FamiroIcon name="shield-check-duotone" className="h-5 w-5" />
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

        <section
          aria-labelledby="data-safety-heading"
          className="rounded-lg border border-outline bg-surface p-5 shadow-card lg:p-6"
        >
          <h2
            id="data-safety-heading"
            className="text-headline-lg text-on-surface"
          >
            {copy.dataSafetyHeading}
          </h2>

          <div
            role="region"
            aria-label={copy.dataSafetyTableRegionLabel}
            tabIndex={0}
            className="mt-4 overflow-x-auto rounded-md"
          >
            <table className="w-full min-w-[38rem] border-collapse text-left">
              <caption className="sr-only">{copy.dataSafetyHeading}</caption>
              <thead>
                <tr className="border-b border-outline">
                  {copy.dataSafetyColumns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="whitespace-nowrap px-3 py-2 text-label-sm text-on-surface-variant"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.dataSafetyRows.map((row) => (
                  <tr
                    key={row.code}
                    className="border-b border-outline align-top last:border-b-0"
                  >
                    <th scope="row" className="px-3 py-4">
                      <span className="block text-title-md text-on-surface">
                        {row.dataType}
                      </span>
                      <span className="mt-1 block break-all text-label-sm text-on-surface-variant">
                        {row.code}
                      </span>
                    </th>
                    <td className="px-3 py-4 text-body-md text-on-surface-variant">
                      {row.examples}
                    </td>
                    <td className="px-3 py-4 text-body-md text-on-surface-variant">
                      {row.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-4 grid gap-2 md:grid-cols-3">
            {retentionItems.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-md bg-surface-subtle p-3"
              >
                <FamiroIcon
                  name={RETENTION_ICONS[index]}
                  className="mt-0.5 h-5 w-5"
                />
                <span className="text-label-sm text-on-surface-variant">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="never-collect-heading"
          className="rounded-lg border border-outline bg-success-container p-5 lg:p-6"
        >
          <div className="flex items-center gap-2">
            <FamiroIcon
              name="eye-slash-duotone"
              className="h-6 w-6 text-success"
            />
            <h2
              id="never-collect-heading"
              className="text-headline-md text-success"
            >
              {copy.neverCollectHeading}
            </h2>
          </div>

          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {copy.neverCollectItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-md border border-outline bg-surface p-4"
              >
                <FamiroIcon
                  name="check-circle-duotone"
                  className="mt-0.5 h-5 w-5"
                />
                <span className="text-body-md text-on-surface">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-6 rounded-lg border border-outline bg-surface p-5 shadow-card lg:p-6">
          <div className="space-y-6">
            {copy.legalSections.map((section, index) => {
              const headingId = `legal-section-${index}`
              const isContact = index === copy.legalSections.length - 1

              return (
                <section
                  key={section.title}
                  aria-labelledby={headingId}
                  className="max-w-prose space-y-2"
                >
                  <h3
                    id={headingId}
                    className="text-headline-md text-on-surface"
                  >
                    {section.title}
                  </h3>
                  <p className="text-body-md text-on-surface-variant">
                    {section.body}
                  </p>

                  {isContact ? (
                    <a
                      href={`mailto:${copy.contactEmail}`}
                      className="inline-flex min-h-11 items-center rounded-md text-label-lg text-primary underline decoration-outline underline-offset-4 transition-colors duration-state hover:text-primary-deep"
                    >
                      {copy.contactEmail}
                    </a>
                  ) : null}
                </section>
              )
            })}
          </div>
        </div>

        <section
          aria-labelledby="delete-callout-heading"
          className="rounded-lg border border-outline bg-error-container p-5 lg:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-prose space-y-1">
              <h2
                id="delete-callout-heading"
                className="text-headline-md text-error"
              >
                {copy.deleteCallout.heading}
              </h2>
              <p className="text-body-md text-on-surface">
                {copy.deleteCallout.body}
              </p>
            </div>

            <Link
              to="/delete-account"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-error px-5 text-label-lg text-on-primary transition-opacity duration-state hover:opacity-90"
            >
              {copy.deleteCallout.cta}
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
