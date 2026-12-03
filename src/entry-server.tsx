import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { en } from './i18n/locales/en'

type MetaKey = 'home' | 'privacy' | 'deleteAccount' | 'terms' | 'notFound'

const ROUTE_META: Record<string, MetaKey> = {
  '/': 'home',
  '/privacy': 'privacy',
  '/delete-account': 'deleteAccount',
  '/terms': 'terms',
}

/**
 * Static pre-render entry used by scripts/prerender.mjs during the build.
 * It renders each public route to semantic HTML for Cloudflare Pages.
 */
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}

/**
 * English metadata for a route, used by the pre-renderer so static HTML
 * carries the right title and description before the client hydrates.
 */
export function metaFor(url: string): { title: string; description: string } {
  return en.meta[ROUTE_META[url] ?? 'notFound']
}
