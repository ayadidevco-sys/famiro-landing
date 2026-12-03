import { FamiroIcon } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'

export function FeatureBento() {
  const { t } = useLocale()
  const { featuresBento } = t.home
  const { householdCard, remindersCard, handoffCard, warmNotesCard } =
    featuresBento

  return (
    <section id="features" className="scroll-mt-20 py-8 lg:py-12">
      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 lg:px-6">
        <div className="max-w-prose space-y-2">
          <h2 className="text-headline-lg text-on-surface">
            {featuresBento.heading}
          </h2>
          <p className="text-body-lg text-on-surface-variant">
            {featuresBento.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="flex flex-col justify-between gap-6 rounded-xl border border-outline bg-surface p-6 shadow-card lg:col-span-7">
            <div className="space-y-1">
              <h3 className="font-display text-headline-md text-on-surface">
                {householdCard.title}
              </h3>
              <p className="max-w-prose text-body-md text-on-surface-variant">
                {householdCard.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-outline bg-background p-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-container px-3 py-1.5 text-label-sm text-on-primary-container">
                <FamiroIcon name="user-duotone" className="h-4 w-4" />
                {householdCard.chips[0]}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-label-sm text-on-primary">
                <FamiroIcon name="car-profile-duotone" className="h-4 w-4" />
                {householdCard.chips[1]}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary-container px-3 py-1.5 text-label-sm text-on-secondary-container">
                <FamiroIcon name="user-duotone" className="h-4 w-4" />
                {householdCard.chips[2]}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-subtle px-3 py-1.5 text-label-sm text-on-surface">
                <FamiroIcon name="user-duotone" className="h-4 w-4" />
                {householdCard.chips[3]}
              </span>
            </div>
          </article>

          <article className="flex flex-col justify-between gap-6 rounded-xl border border-outline bg-surface p-6 shadow-card lg:col-span-5">
            <div className="space-y-1">
              <h3 className="font-display text-headline-md text-on-surface">
                {remindersCard.title}
              </h3>
              <p className="text-body-md text-on-surface-variant">
                {remindersCard.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {remindersCard.reminders.map((reminder, index) => (
                <span
                  key={reminder}
                  className={`rounded-full px-3.5 py-2 text-label-sm tabular-nums ${
                    index < 2
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-warning-container text-warning'
                  }`}
                >
                  {reminder}
                </span>
              ))}
            </div>
          </article>

          <article className="flex flex-col justify-between gap-6 rounded-xl border border-outline bg-surface p-6 shadow-card lg:col-span-5">
            <div className="space-y-1">
              <h3 className="font-display text-headline-md text-on-surface">
                {handoffCard.title}
              </h3>
              <p className="text-body-md text-on-surface-variant">
                {handoffCard.description}
              </p>
            </div>

            <div className="space-y-2 rounded-lg border border-outline bg-background p-4">
              <p className="flex items-center gap-2 rounded-md bg-error-container px-3 py-2 text-label-sm text-error">
                <FamiroIcon name="info-duotone" className="h-4 w-4" />
                {handoffCard.notification}
              </p>
              <p className="flex min-h-11 w-full items-center justify-center rounded-full bg-primary text-label-sm text-on-primary">
                {handoffCard.action}
              </p>
            </div>
          </article>

          <article className="flex flex-col justify-between gap-6 rounded-xl border border-outline bg-surface p-6 shadow-card lg:col-span-7">
            <div className="space-y-1">
              <h3 className="font-display text-headline-md text-on-surface">
                {warmNotesCard.title}
              </h3>
              <p className="max-w-prose text-body-md text-on-surface-variant">
                {warmNotesCard.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-outline bg-success-container p-4">
              <div className="flex items-center gap-2">
                <FamiroIcon
                  name="check-circle-duotone"
                  className="h-6 w-6"
                />
                <div>
                  <p className="text-label-sm text-success">
                    {warmNotesCard.status}
                  </p>
                  <p className="text-body-md text-on-surface">
                    {warmNotesCard.note}
                  </p>
                </div>
              </div>
              <span className="h-3 w-3 rounded-full bg-soft-clay" />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
