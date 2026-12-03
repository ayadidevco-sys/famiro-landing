import { FamiroIcon, type IconName } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'

interface FrictionStyle {
  icon: IconName
  squircle: string
}

const FRICTION_STYLES: FrictionStyle[] = [
  {
    icon: 'chat-circle-slash-duotone',
    squircle: 'bg-secondary-container text-secondary',
  },
  {
    icon: 'user-check-duotone',
    squircle: 'bg-primary-container text-primary',
  },
  {
    icon: 'check-circle-duotone',
    squircle: 'bg-success-container text-success',
  },
]

export function FrictionCards() {
  const { t } = useLocale()

  return (
    <section className="py-8 lg:py-12">
      <div className="mx-auto w-full max-w-6xl px-4 lg:px-6">
        <ul className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {t.home.frictionCards.map((card, index) => {
            const style = FRICTION_STYLES[index]

            return (
              <li
                key={card.title}
                className="flex h-full flex-col gap-4 rounded-lg border border-outline bg-surface p-6 shadow-card"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-md ${style.squircle}`}
                >
                  <FamiroIcon name={style.icon} className="h-6 w-6" />
                </span>
                <h2 className="text-balance font-display text-headline-md text-on-surface">
                  {card.title}
                </h2>
                <p className="text-pretty text-body-md text-on-surface-variant">
                  {card.description}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
