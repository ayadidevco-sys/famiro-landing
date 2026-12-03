/**
 * Pre-renders every public route into dist/ so Cloudflare Pages serves
 * semantic HTML with the right status code before client JavaScript runs.
 *
 * Expects:
 *   dist/index.html          client build output (used as the HTML template)
 *   dist-ssr/entry-server.js SSR build exporting render() and metaFor()
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const projectRoot = fileURLToPath(new URL('..', import.meta.url))
const distDir = path.join(projectRoot, 'dist')
const ssrEntry = path.join(projectRoot, 'dist-ssr', 'entry-server.js')

const { render, metaFor } = await import(pathToFileURL(ssrEntry).href)

const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

// Flat `<route>.html` output is what makes Cloudflare Pages answer `/privacy`
// with a 200; a `privacy/index.html` folder would 308 to `/privacy/` instead.
const routes = [
  { url: '/', out: 'index.html' },
  { url: '/privacy', out: 'privacy.html' },
  { url: '/delete-account', out: 'delete-account.html' },
  { url: '/terms', out: 'terms.html' },
  { url: '/not-found', out: '404.html' },
]

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function applyMeta(html, meta) {
  const title = escapeHtml(meta.title)
  const description = escapeHtml(meta.description)

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${description}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${title}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${description}" />`,
    )
}

for (const route of routes) {
  const markup = render(route.url)
  const html = applyMeta(
    template.replace(
      '<div id="root"></div>',
      `<div id="root">${markup}</div>`,
    ),
    metaFor(route.url),
  )
  const target = path.join(distDir, route.out)

  await writeFile(target, html, 'utf8')

  console.log(
    `prerendered ${route.url} -> dist/${route.out} (${(html.length / 1024).toFixed(1)} kB)`,
  )
}
