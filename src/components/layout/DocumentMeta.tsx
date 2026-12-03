import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLocale } from '@/context/LocaleContext'
import type { MetaCopy } from '@/i18n'

type MetaKey = keyof MetaCopy

const ROUTE_META: Record<string, MetaKey> = {
  '/': 'home',
  '/privacy': 'privacy',
  '/delete-account': 'deleteAccount',
  '/terms': 'terms',
}

function resolveMetaKey(pathname: string): MetaKey {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  return ROUTE_META[normalized] ?? 'notFound'
}

/**
 * Keeps <html lang>, <title>, and the meta description in sync with the
 * active locale and the current route. Rendered inside the router and the
 * locale provider so both client navigation and locale switches update them.
 */
export function DocumentMeta() {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = t.meta[resolveMetaKey(pathname)]

    document.documentElement.lang = locale
    document.title = meta.title

    let description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )

    if (description === null) {
      description = document.createElement('meta')
      description.setAttribute('name', 'description')
      document.head.appendChild(description)
    }

    description.setAttribute('content', meta.description)
  }, [locale, pathname, t])

  return null
}
