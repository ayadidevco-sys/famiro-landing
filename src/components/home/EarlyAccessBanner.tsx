import { useEffect, useRef, useState, type FormEvent } from 'react'
import { FamiroIcon } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'
import { postJson } from '@/lib/submit-form'

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'
type ErrorKind = 'email' | 'network'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function EarlyAccessBanner() {
  const { locale, t } = useLocale()
  const copy = t.home.earlyAccess
  const [email, setEmail] = useState('')
  const [state, setState] = useState<SubmitState>('idle')
  const [errorKind, setErrorKind] = useState<ErrorKind | null>(null)
  const successRef = useRef<HTMLDivElement>(null)

  // The form is replaced by the confirmation, so move focus there instead of
  // dropping keyboard and screen reader users back on the page body.
  useEffect(() => {
    if (state === 'success') {
      successRef.current?.focus()
    }
  }, [state])

  const errorMessages: Record<ErrorKind, string> = {
    email: copy.errorInvalidEmail,
    network: copy.errorNetwork,
  }
  const errorMessage = errorKind === null ? null : errorMessages[errorKind]

  const clearError = () => {
    if (state !== 'error') {
      return
    }

    setState('idle')
    setErrorKind(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (state === 'submitting') {
      return
    }

    const form = event.currentTarget
    const trimmedEmail = email.trim()

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setState('error')
      setErrorKind('email')
      return
    }

    const honeypot = new FormData(form).get('company_website')

    setState('submitting')
    setErrorKind(null)

    const result = await postJson('/api/waitlist', {
      email: trimmedEmail,
      locale,
      honeypot: typeof honeypot === 'string' ? honeypot : '',
    })

    if (result.ok) {
      setState('success')
      setEmail('')
      form.reset()
      return
    }

    setState('error')
    setErrorKind(result.errorCode === 'INVALID_EMAIL' ? 'email' : 'network')
  }

  return (
    <section id="early-access" className="scroll-mt-20 py-8 lg:py-12">
      <div className="mx-auto w-full max-w-6xl px-4 lg:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-gradient-to-br from-primary to-primary-deep p-6 shadow-ambient lg:flex-row lg:items-center lg:p-8">
          <div className="flex items-start gap-4 sm:items-center">
            <span className="h-16 w-16 shrink-0 overflow-hidden rounded-lg shadow-float">
              <img
                src="/images/famiro-app-icon-128.png"
                srcSet="/images/famiro-app-icon-64.png 64w, /images/famiro-app-icon-96.png 96w, /images/famiro-app-icon-128.png 128w, /images/famiro-app-icon-192.png 192w"
                sizes="64px"
                alt=""
                width={128}
                height={128}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </span>
            <div className="space-y-1">
              <h2 className="text-headline-lg text-on-primary">
                {copy.heading}
              </h2>
              <p className="text-body-lg text-primary-container">
                {copy.subtitle}
              </p>
            </div>
          </div>

          {state === 'success' ? (
            <div
              ref={successRef}
              tabIndex={-1}
              role="status"
              aria-live="polite"
              className="flex w-full items-center gap-3 rounded-lg bg-surface p-4 lg:w-auto"
            >
              <FamiroIcon
                name="check-circle-duotone"
                className="h-6 w-6 shrink-0"
              />
              <p className="text-body-md text-on-surface">{copy.successMessage}</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="w-full lg:w-auto"
            >
              <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                <label htmlFor="early-email" className="sr-only">
                  {copy.emailLabel}
                </label>
                <input
                  id="early-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    clearError()
                  }}
                  placeholder={copy.emailPlaceholder}
                  aria-label={copy.emailAriaLabel}
                  aria-invalid={errorKind === 'email'}
                  aria-describedby={
                    errorMessage === null ? 'early-access-note' : 'early-access-error'
                  }
                  className="min-h-12 w-full rounded-md border border-outline bg-background px-4 text-body-lg text-on-surface placeholder:text-on-surface-variant sm:w-64 sm:min-w-0"
                />

                <div
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
                >
                  <label htmlFor="early-company-website">Company website</label>
                  <input
                    id="early-company-website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <button
                  type="submit"
                  disabled={state === 'submitting'}
                  className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-secondary px-6 text-label-lg text-on-secondary transition-opacity duration-state hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
                >
                  {state === 'submitting' ? copy.submittingLabel : copy.submitCta}
                </button>
              </div>

              {state === 'error' && errorMessage !== null ? (
                <p
                  id="early-access-error"
                  role="alert"
                  className="mt-2 text-label-sm text-on-primary"
                >
                  {errorMessage}
                </p>
              ) : (
                <p
                  id="early-access-note"
                  className="mt-2 text-label-sm text-primary-container"
                >
                  {copy.privacyNote}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
