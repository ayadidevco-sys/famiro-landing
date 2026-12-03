import { Component, type ErrorInfo, type ReactNode } from 'react'
import { useLocale } from '@/context/LocaleContext'
import type { ErrorCopy } from '@/i18n'

interface RenderErrorBoundaryProps {
  children: ReactNode
  copy: ErrorCopy
}

interface RenderErrorBoundaryState {
  failed: boolean
}

class RenderErrorBoundary extends Component<
  RenderErrorBoundaryProps,
  RenderErrorBoundaryState
> {
  state: RenderErrorBoundaryState = { failed: false }

  static getDerivedStateFromError(): RenderErrorBoundaryState {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(
      'Famiro page failed to render',
      error,
      info.componentStack,
    )
  }

  render() {
    if (!this.state.failed) {
      return this.props.children
    }

    const { copy } = this.props

    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-16 text-on-surface">
        <section
          role="alert"
          aria-labelledby="render-error-heading"
          className="w-full max-w-xl space-y-4 rounded-lg border border-outline bg-surface p-6 text-center shadow-card lg:p-8"
        >
          <h1
            id="render-error-heading"
            className="text-headline-lg text-on-surface"
          >
            {copy.heading}
          </h1>
          <p className="text-pretty text-body-md text-on-surface-variant">
            {copy.body}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-label-lg text-on-primary shadow-card transition-colors duration-state hover:bg-primary-deep"
          >
            {copy.reloadCta}
          </button>
        </section>
      </div>
    )
  }
}

export function AppErrorBoundary({ children }: { children: ReactNode }) {
  const { t } = useLocale()

  return <RenderErrorBoundary copy={t.error}>{children}</RenderErrorBoundary>
}
