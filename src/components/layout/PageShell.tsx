import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { useLocale } from '@/context/LocaleContext'

interface PageShellProps {
  children: ReactNode
}

export function PageShell({ children }: PageShellProps) {
  const { t } = useLocale()

  return (
    <div className="flex min-h-dvh flex-col bg-background text-on-surface">
      <a
        href="#main-content"
        className="sr-only rounded-full bg-primary px-5 text-on-primary focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center"
      >
        {t.nav.skipToContent}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
