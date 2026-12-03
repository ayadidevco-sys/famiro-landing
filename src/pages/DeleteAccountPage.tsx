import { useEffect, useRef, useState, type FormEvent } from 'react'
import { PageShell } from '@/components/layout/PageShell'
import { FamiroIcon } from '@/components/ui/FamiroIcon'
import { useLocale } from '@/context/LocaleContext'
import { postJson, type ApiErrorCode } from '@/lib/submit-form'

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'
type ErrorKind = 'email' | 'consent' | 'network'
type RoleValue = '' | 'PARENT' | 'CHILD'

// Which field an API rejection belongs to. Anything else is a generic failure.
const ERROR_FIELD_BY_CODE: Partial<Record<ApiErrorCode, ErrorKind>> = {
  INVALID_EMAIL: 'email',
  CONSENT_REQUIRED: 'consent',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldClass =
  'min-h-12 w-full rounded-md border border-outline bg-surface-subtle px-3 text-body-lg text-on-surface placeholder:text-on-surface-variant'
const labelClass = 'block text-label-sm text-on-surface-variant'

export function DeleteAccountPage() {
  const { locale, t } = useLocale()
  const copy = t.deleteAccount
  const [email, setEmail] = useState('')
  const [familyName, setFamilyName] = useState('')
  const [role, setRole] = useState<RoleValue>('')
  const [confirmed, setConfirmed] = useState(false)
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
    email: copy.option2.validationErrors.email,
    consent: copy.option2.validationErrors.consent,
    network: copy.option2.validationErrors.network,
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

    if (!confirmed) {
      setState('error')
      setErrorKind('consent')
      return
    }

    const honeypot = new FormData(form).get('company_website')

    setState('submitting')
    setErrorKind(null)

    const result = await postJson('/api/delete-account', {
      email: trimmedEmail,
      familyName: familyName.trim(),
      role,
      confirmedPermanent: confirmed,
      locale,
      honeypot: typeof honeypot === 'string' ? honeypot : '',
    })

    if (result.ok) {
      setState('success')
      setEmail('')
      setFamilyName('')
      setRole('')
      setConfirmed(false)
      form.reset()
      return
    }

    setState('error')
    setErrorKind(
      result.errorCode === null
        ? 'network'
        : (ERROR_FIELD_BY_CODE[result.errorCode] ?? 'network'),
    )
  }

  return (
    <PageShell>
      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 lg:space-y-8 lg:px-6 lg:py-12">
        <header className="max-w-prose space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-error-container px-4 py-2 text-error">
            <FamiroIcon name="trash-duotone" className="h-5 w-5" />
            <span className="text-label-sm">{copy.badge}</span>
          </span>

          <h1 className="text-display-lg-mobile text-on-surface sm:text-display-lg">
            {copy.heading}
          </h1>

          <p className="text-pretty text-body-lg text-on-surface-variant">
            {copy.intro}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section
            aria-labelledby="option-1-heading"
            className="space-y-5 rounded-lg border border-outline bg-surface p-5 shadow-card lg:p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-squircle bg-primary-container">
                <FamiroIcon
                  name="device-mobile-duotone"
                  className="h-5 w-5"
                />
              </span>
              <span className="text-label-sm text-on-surface-variant">
                {copy.option1.label}
              </span>
            </div>

            <h2
              id="option-1-heading"
              className="text-headline-md text-on-surface"
            >
              {copy.option1.heading}
            </h2>

            <ol className="space-y-3">
              {copy.option1.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex items-start gap-3 rounded-md border border-outline bg-background p-4"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-label-sm tabular-nums text-on-primary"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-title-md text-on-surface">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-body-md text-on-surface-variant">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="flex items-start gap-3 rounded-md bg-success-container p-3 text-label-sm text-success">
              <FamiroIcon
                name="check-circle-duotone"
                className="mt-0.5 h-5 w-5 shrink-0"
              />
              <span>{copy.option1.guarantee}</span>
            </p>
          </section>

          <section
            aria-labelledby="option-2-heading"
            className="space-y-5 rounded-lg border border-outline bg-surface p-5 shadow-card lg:p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-squircle bg-error-container">
                <FamiroIcon name="globe-duotone" className="h-5 w-5" />
              </span>
              <span className="text-label-sm text-on-surface-variant">
                {copy.option2.label}
              </span>
            </div>

            <h2
              id="option-2-heading"
              className="text-headline-md text-on-surface"
            >
              {copy.option2.heading}
            </h2>

            {state === 'success' ? (
              <div
                ref={successRef}
                id="delete-success-msg"
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className="flex items-start gap-3 rounded-md bg-success-container p-4"
              >
                <FamiroIcon
                  name="check-circle-duotone"
                  className="mt-0.5 h-5 w-5 shrink-0"
                />
                <p className="text-body-md text-success">
                  {copy.option2.successMessage}
                </p>
              </div>
            ) : (
              <form
                id="delete-request-form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label htmlFor="delete-email" className={labelClass}>
                    {copy.option2.emailLabel}
                  </label>
                  <input
                    id="delete-email"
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
                    placeholder={copy.option2.emailPlaceholder}
                    aria-invalid={errorKind === 'email'}
                    aria-describedby={
                      errorKind === 'email' ? 'delete-form-error' : undefined
                    }
                    className={fieldClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="delete-family-name" className={labelClass}>
                      {copy.option2.familyNameLabel}
                    </label>
                    <input
                      id="delete-family-name"
                      name="familyName"
                      type="text"
                      autoComplete="organization"
                      value={familyName}
                      onChange={(event) => setFamilyName(event.target.value)}
                      placeholder={copy.option2.familyNamePlaceholder}
                      className={fieldClass}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="delete-role" className={labelClass}>
                      {copy.option2.roleLabel}
                    </label>
                    <select
                      id="delete-role"
                      name="role"
                      value={role}
                      onChange={(event) =>
                        setRole(event.target.value as RoleValue)
                      }
                      className={`${fieldClass} appearance-none`}
                    >
                      <option value="">
                        {copy.option2.roleOptions.unspecified}
                      </option>
                      <option value="PARENT">
                        {copy.option2.roleOptions.parent}
                      </option>
                      <option value="CHILD">
                        {copy.option2.roleOptions.child}
                      </option>
                    </select>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
                >
                  <label htmlFor="delete-company-website">Company website</label>
                  <input
                    id="delete-company-website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <label
                  htmlFor="delete-confirm"
                  className="flex min-h-11 items-start gap-3 rounded-md p-2 text-body-md text-on-surface"
                >
                  <input
                    id="delete-confirm"
                    name="confirmedPermanent"
                    type="checkbox"
                    checked={confirmed}
                    onChange={(event) => {
                      setConfirmed(event.target.checked)
                      clearError()
                    }}
                    aria-describedby={
                      errorKind === 'consent' ? 'delete-form-error' : undefined
                    }
                    className="mt-0.5 h-5 w-5 shrink-0 rounded-sm accent-primary"
                  />
                  <span>{copy.option2.confirmCheckboxLabel}</span>
                </label>

                <button
                  type="submit"
                  disabled={state === 'submitting'}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-error px-6 text-label-lg text-on-primary transition-opacity duration-state hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
                >
                  {state === 'submitting'
                    ? copy.option2.submittingLabel
                    : copy.option2.submitCta}
                </button>

                {state === 'error' && errorMessage !== null ? (
                  <p
                    id="delete-form-error"
                    role="alert"
                    className="text-label-sm text-error"
                  >
                    {errorMessage}
                  </p>
                ) : null}
              </form>
            )}

            <p className="flex items-start gap-3 rounded-md bg-surface-subtle p-3 text-label-sm text-on-surface-variant">
              <FamiroIcon
                name="clock-countdown-duotone"
                className="mt-0.5 h-5 w-5 shrink-0"
              />
              <span>{copy.option2.timelineNote}</span>
            </p>
          </section>
        </div>

        <section
          aria-labelledby="delete-breakdown-heading"
          className="space-y-4 rounded-lg border border-outline bg-surface p-5 shadow-card lg:p-6"
        >
          <h2
            id="delete-breakdown-heading"
            className="text-headline-md text-on-surface"
          >
            {copy.breakdown.heading}
          </h2>

          <div className="overflow-x-auto rounded-md">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <caption className="sr-only">{copy.breakdown.heading}</caption>
              <thead>
                <tr className="border-b border-outline">
                  {copy.breakdown.columns.map((column) => (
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
                {copy.breakdown.permanentlyDeletedRows.map((row) => (
                  <tr
                    key={row.category}
                    className="border-b border-outline align-top last:border-b-0"
                  >
                    <th
                      scope="row"
                      className="px-3 py-4 text-title-md text-on-surface"
                    >
                      {row.category}
                    </th>
                    <td className="px-3 py-4 text-body-md text-on-surface-variant">
                      {row.behavior}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="max-w-prose space-y-1 rounded-md bg-surface-subtle p-4">
            <h3 className="text-title-md text-on-surface">
              {copy.breakdown.creatorNoteHeading}
            </h3>
            <p className="text-body-md text-on-surface-variant">
              {copy.breakdown.creatorNoteBody}
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
