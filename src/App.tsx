import { Route, Routes } from 'react-router-dom'
import { AppErrorBoundary } from '@/components/layout/AppErrorBoundary'
import { DocumentMeta } from '@/components/layout/DocumentMeta'
import { LocaleProvider } from '@/context/LocaleContext'
import { ThemeProvider } from '@/context/ThemeContext'
import { DeleteAccountPage } from '@/pages/DeleteAccountPage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { TermsPage } from '@/pages/TermsPage'

export default function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <AppErrorBoundary>
          <DocumentMeta />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/delete-account" element={<DeleteAccountPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AppErrorBoundary>
      </LocaleProvider>
    </ThemeProvider>
  )
}
