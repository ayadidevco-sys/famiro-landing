import { FamiroIcon, type IconName } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'

interface StepStyle {
  icon: IconName
  squircle: string
}

const STEP_STYLES: StepStyle[] = [
  {
    icon: 'users-three-duotone',
    squircle: 'bg-primary-container text-primary',
  },
  {
    icon: 'map-pin-line-duotone',
    squircle: 'bg-secondary-container text-secondary',
  },
  {
    icon: 'car-profile-duotone',
    squircle: 'bg-primary-container text-primary',
  },
  {
    icon: 'bell-ringing-duotone',
    squircle: 'bg-success-container text-success',
  },
]

export function HowItWorks() {
  const { t } = useLocale()
  const { howItWorks } = t.home

  return (
    <section id="how-it-works" className="scroll-mt-20 py-8 lg:py-12">
      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 lg:px-6">
        <div className="max-w-prose space-y-2">
          <h2 className="text-headline-lg text-on-surface">
            {howItWorks.heading}
          </h2>
          <p className="text-body-lg text-on-surface-variant">
            {howItWorks.subtitle}
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {howItWorks.steps.map((step, index) => {
            const style = STEP_STYLES[index]

            return (
              <li
                key={step.number}
                className="flex flex-col gap-4 rounded-lg border border-outline bg-surface p-4 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-md ${style.squircle}`}
                  >
                    <FamiroIcon name={style.icon} className="h-6 w-6" />
                  </span>
                  <span className="text-label-sm tabular-nums text-on-surface-variant">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-label-lg text-on-surface">{step.title}</h3>
                <p className="text-pretty text-body-md text-on-surface-variant">
                  {step.description}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
