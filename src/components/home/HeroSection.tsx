import { FamiroIcon, type IconName } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'

const QUIET_FACT_ICONS: IconName[] = [
  'users-three-duotone',
  'eye-slash-duotone',
  'heart-duotone',
]

function PhonePreview() {
  const { t } = useLocale()
  const phone = t.home.hero.phoneMockup

  return (
    <div aria-hidden="true" className="relative w-full max-w-md select-none">
      <div className="rounded-2xl bg-on-surface p-2 shadow-ambient dark:bg-outline">
        <div className="overflow-hidden rounded-xl bg-background">
          <div className="flex items-center justify-between px-4 pb-1 pt-2.5 text-on-surface-variant">
            <span className="text-label-sm tabular-nums">{phone.statusTime}</span>
            <span className="h-4 w-16 rounded-full bg-outline" />
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-on-surface-variant" />
              <span className="h-1.5 w-1.5 rounded-full bg-on-surface-variant" />
              <span className="h-2 w-4 rounded-[3px] border border-on-surface-variant">
                <span className="block h-full w-3/4 rounded-[2px] bg-on-surface-variant" />
              </span>
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-outline px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-md bg-primary-container">
                <img
                  src="/images/famiro-app-icon-64.png"
                  srcSet="/images/famiro-app-icon-64.png 64w, /images/famiro-app-icon-96.png 96w"
                  sizes="32px"
                  alt=""
                  width={64}
                  height={64}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full scale-110 object-cover"
                />
              </span>
              <span className="font-display text-headline-md text-on-surface">
                {phone.appTitle}
              </span>
            </div>
            <span className="rounded-full bg-primary-container px-2.5 py-1 text-label-sm text-on-primary-container">
              {phone.familyName}
            </span>
          </div>

          <div className="space-y-3 p-4">
            <article className="space-y-3 rounded-lg border border-outline bg-surface p-4 shadow-card">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display text-headline-md text-on-surface">
                    {phone.rideTitle}
                  </p>
                  <p className="text-body-md tabular-nums text-on-surface-variant">
                    {phone.rideTime}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-warning-container px-2.5 py-1 text-label-sm text-warning">
                  <FamiroIcon
                    name="clock-countdown-duotone"
                    className="h-4 w-4"
                  />
                  {phone.statusLabel}
                </span>
              </div>

              <div className="space-y-1 pl-1">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-body-md text-on-surface">
                    {phone.pickupPlace}
                  </span>
                </div>
                <div className="ml-1 h-4 border-l-2 border-dotted border-outline" />
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-soft-clay" />
                  <span className="text-body-md text-on-surface">
                    {phone.destinationPlace}
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-md bg-surface-subtle px-2 py-1.5 text-on-surface-variant">
                <FamiroIcon name="backpack-regular" className="h-4 w-4" />
                <span className="text-label-sm">{phone.noteText}</span>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <span className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-primary text-label-sm text-on-primary">
                  {phone.primaryAction}
                </span>
                <span className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-outline bg-surface text-label-sm text-on-surface">
                  {phone.secondaryAction}
                </span>
              </div>
            </article>
          </div>
        </div>
      </div>

      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-outline bg-success-container px-4 py-2.5 text-success sm:absolute sm:-bottom-3 sm:-left-4 sm:mt-0 sm:shadow-float">
        <FamiroIcon name="check-circle-duotone" className="h-5 w-5" />
        <span className="text-label-sm tabular-nums">
          {t.home.hero.floatingConfirmPill}
        </span>
      </div>
    </div>
  )
}

export function HeroSection() {
  const { t } = useLocale()
  const { hero } = t.home

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-32 -top-24 h-[26rem] w-[26rem] rounded-full bg-primary-container opacity-70 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-[22rem] w-[22rem] rounded-full bg-secondary-container opacity-60 blur-3xl" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 py-10 lg:grid-cols-12 lg:gap-8 lg:px-6 lg:py-16">
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-container px-4 py-2 text-on-primary-container">
            <FamiroIcon name="shield-check-duotone" className="h-5 w-5" />
            <span className="text-label-sm">{hero.badge}</span>
          </span>

          <h1 className="text-balance text-display-lg-mobile text-on-surface lg:text-display-lg">
            {hero.headline}
          </h1>

          <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">
            {hero.subheadline}
          </p>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <a
              href="#early-access"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-label-lg text-on-primary transition-colors duration-state hover:bg-primary-deep"
            >
              {hero.primaryCta}
            </a>
            <a
              href="#how-it-works"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-outline bg-surface px-6 text-label-lg text-on-surface transition-colors duration-state hover:bg-surface-subtle"
            >
              {hero.secondaryCta}
            </a>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
            {hero.quietFacts.map((fact, index) => (
              <li
                key={fact}
                className="inline-flex items-center gap-1 text-on-surface-variant"
              >
                <FamiroIcon
                  name={QUIET_FACT_ICONS[index]}
                  className="h-5 w-5"
                />
                <span className="text-label-sm">{fact}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center lg:col-span-6">
          <PhonePreview />
        </div>
      </div>
    </section>
  )
}
