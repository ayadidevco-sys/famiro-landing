import { Link } from 'react-router-dom'
import { FamiroIcon, type IconName } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'

const PILLAR_STYLES: Array<{ icon: IconName; tone: string }> = [
  { icon: 'shield-check-duotone', tone: 'text-primary' },
  { icon: 'lock-simple-duotone', tone: 'text-primary' },
  { icon: 'eye-slash-duotone', tone: 'text-success' },
]

export function PrivacyBand() {
  const { t } = useLocale()
  const { privacyBand } = t.home

  return (
    <section id="privacy" className="scroll-mt-20 py-8 lg:py-12">
      <div className="mx-auto w-full max-w-6xl px-4 lg:px-6">
        <div className="space-y-6 rounded-xl border border-outline bg-surface-subtle p-6 lg:p-8">
          <div className="max-w-prose space-y-1">
            <h2 className="text-headline-lg text-on-surface">
              {privacyBand.heading}
            </h2>
            <p className="text-body-lg text-on-surface-variant">
              {privacyBand.subtitle}
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {privacyBand.pillars.map((pillar, index) => {
              const style = PILLAR_STYLES[index]

              return (
                <li key={pillar.title} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-outline bg-surface">
                    <FamiroIcon name={style.icon} className={`h-5 w-5 ${style.tone}`} />
                  </span>
                  <div>
                    <h3 className="text-title-md text-on-surface">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-body-md text-on-surface-variant">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-outline pt-4">
            <Link
              to="/privacy"
              className="inline-flex min-h-11 items-center text-label-lg text-primary underline decoration-outline underline-offset-4 transition-colors duration-state hover:text-primary-deep"
            >
              {privacyBand.privacyCta}
            </Link>
            <Link
              to="/delete-account"
              className="inline-flex min-h-11 items-center text-label-lg text-on-surface-variant underline decoration-outline underline-offset-4 transition-colors duration-state hover:text-on-surface"
            >
              {privacyBand.deleteAccountCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
