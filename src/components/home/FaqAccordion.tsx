import { useState } from 'react'
import { FamiroIcon } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'

export function FaqAccordion() {
  const { t } = useLocale()
  const { faq } = t.home
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-20 py-8 lg:py-12">
      <div className="mx-auto w-full max-w-3xl space-y-6 px-4 lg:px-6">
        <h2 className="text-center text-headline-lg text-on-surface">
          {faq.heading}
        </h2>

        <div className="divide-y divide-outline overflow-hidden rounded-xl border border-outline bg-surface shadow-card">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index
            const triggerId = `faq-trigger-${index}`
            const panelId = `faq-panel-${index}`

            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors duration-state hover:bg-surface-subtle"
                  >
                    <span className="text-title-md text-on-surface">
                      {item.question}
                    </span>
                    <FamiroIcon
                      name={isOpen ? 'minus-regular' : 'plus-regular'}
                      className="h-5 w-5 shrink-0"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  className="px-6 pb-5"
                >
                  <p className="max-w-prose text-body-md text-on-surface-variant">
                    {item.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
