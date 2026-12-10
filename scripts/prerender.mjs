// Zet de vaste pagina's als echte HTML in dist/client, zodat titel, beschrijving,
// canonical en hreflang al in de bron staan. Daarna schrijft dit script ook
// robots.txt en sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { createRequire } from 'node:module'

import { build } from 'esbuild'

const root = fileURLToPath(new URL('..', import.meta.url))
const clientDir = join(root, 'dist', 'client')
const bundlePath = join(root, 'dist', 'prerender', 'entry.cjs')

// Worden gevuld uit src/site.ts, zodat het adres maar op één plek staat.
let SITE_URL = ''
let OG_IMAGE = ''
const LANGS = ['nl', 'en', 'de']
const FIXED_PATHS = ['/', '/aanbod', '/aanvragen', '/over-ons', '/locaties', '/faq', '/privacy', '/contact']

/** Pad van een pagina in een taal: Nederlands zonder voorvoegsel. */
function localized(rest, lang) {
  if (lang === 'nl') return rest
  return rest === '/' ? `/${lang}` : `/${lang}${rest}`
}

/** Waar de statische HTML van deze pagina komt te staan. */
function outputFile(rest, lang) {
  if (rest === '/') return lang === 'nl' ? 'index.html' : `${lang}/index.html`
  return lang === 'nl' ? `${rest.slice(1)}.html` : `${lang}${rest}.html`
}

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** Bouwt de head opnieuw op: taal, titel, beschrijving, canonical, hreflang en deelgegevens. */
function withHead(template, { lang, rest, path, title, description, noindex = false }) {
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
  const alternates = noindex
    ? []
    : LANGS.map(
        (code) => `    <link rel="alternate" hreflang="${code}" href="${SITE_URL}${localized(rest, code).replace(/\/$/, '') || '/'}" />`,
      )
  if (!noindex) alternates.push(`    <link rel="alternate" hreflang="x-default" href="${SITE_URL}${rest === '/' ? '/' : rest}" />`)

  const head = [
    `    <title>${escapeHtml(title ?? `Tennisschool R.W. van den Broek`)}</title>`,
    description ? `    <meta name="description" content="${escapeHtml(description)}" />` : '',
    `    <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}" />`,
    noindex ? '' : `    <link rel="canonical" href="${url}" />`,
    ...alternates,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:site_name" content="Tennisschool R.W. van den Broek" />`,
    `    <meta property="og:locale" content="${lang === 'nl' ? 'nl_NL' : lang === 'en' ? 'en_GB' : 'de_DE'}" />`,
    `    <meta property="og:title" content="${escapeHtml(title ?? '')}" />`,
    description ? `    <meta property="og:description" content="${escapeHtml(description)}" />` : '',
    noindex ? '' : `    <meta property="og:url" content="${url}" />`,
    `    <meta property="og:image" content="${OG_IMAGE}" />`,
    `    <meta property="og:image:secure_url" content="${OG_IMAGE}" />`,
    `    <meta property="og:image:type" content="image/jpeg" />`,
    `    <meta property="og:image:width" content="1600" />`,
    `    <meta property="og:image:height" content="1067" />`,
    `    <meta property="og:image:alt" content="Tennisschool R.W. van den Broek" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(title ?? '')}" />`,
    description ? `    <meta name="twitter:description" content="${escapeHtml(description)}" />` : '',
    `    <meta name="twitter:image" content="${OG_IMAGE}" />`,
    `    <meta name="twitter:image:alt" content="Tennisschool R.W. van den Broek" />`,
  ]
    .filter(Boolean)
    .join('\n')

  return template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/[ \t]*<title>[\s\S]*?<\/title>\n?/, '')
    .replace(/[ \t]*<meta\s+name="description"[\s\S]*?\/>\n?/, '')
    .replace(/[ \t]*<meta\s+property="og:[^"]*"[\s\S]*?\/>\n?/g, '')
    .replace('  </head>', `${head}\n  </head>`)
}

async function main() {
  await build({
    entryPoints: [join(root, 'src', 'prerender', 'entry.tsx')],
    outfile: bundlePath,
    bundle: true,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    mainFields: ['module', 'main'],
    target: 'node20',
    external: ['react', 'react-dom', 'react-dom/server', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
    logLevel: 'warning',
  })

  const require = createRequire(pathToFileURL(bundlePath))
  const { renderPage, detailPaths, siteUrl } = require(bundlePath)
  SITE_URL = siteUrl
  OG_IMAGE = `${SITE_URL}/images/hero-tennis.jpg`
  const DETAIL_PATHS = detailPaths()
  const ALL_PATHS = [...FIXED_PATHS, ...DETAIL_PATHS]
  const template = readFileSync(join(clientDir, 'index.html'), 'utf8')
  let count = 0

  const write = (file, html) => {
    const target = join(clientDir, file)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, html)
    count += 1
  }

  const rendered = new Map()

  for (const rest of ALL_PATHS) {
    for (const lang of LANGS) {
      const path = localized(rest, lang)
      const page = renderPage(path)
      rendered.set(path, page)
      const html = withHead(template, {
        lang,
        rest,
        path,
        title: page.title,
        description: page.description,
      }).replace('<div id="root"></div>', `<div id="root">${page.html}</div>`)
      write(outputFile(rest, lang), html)
    }
  }

  // De 404 krijgt een eigen bestand, zodat Apache hem met status 404 kan serveren.
  const notFound = renderPage('/geen-pagina')
  write(
    '404.html',
    withHead(template, {
      lang: 'nl',
      rest: '/',
      path: '/404',
      title: notFound.title,
      description: notFound.description,
      noindex: true,
    }).replace('<div id="root"></div>', `<div id="root">${notFound.html}</div>`),
  )

  // robots.txt
  writeFileSync(
    join(clientDir, 'robots.txt'),
    ['User-agent: *', 'Allow: /', 'Disallow: /beheer', 'Disallow: /api/', 'Disallow: /visitekaartje', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n'),
  )

  // sitemap.xml met de taalparen erin
  const today = new Date().toISOString().slice(0, 10)
  const urls = ALL_PATHS.map((rest) => {
    const links = LANGS.map(
      (code) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE_URL}${localized(rest, code).replace(/\/$/, '') || '/'}" />`,
    )
    links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${rest === '/' ? '/' : rest}" />`)
    return [
      '  <url>',
      `    <loc>${SITE_URL}${rest === '/' ? '/' : rest}</loc>`,
      ...links,
      `    <lastmod>${today}</lastmod>`,
      '    <changefreq>monthly</changefreq>',
      `    <priority>${rest === '/' ? '1.0' : DETAIL_PATHS.includes(rest) ? '0.7' : '0.8'}</priority>`,
      '  </url>',
    ].join('\n')
  })

  writeFileSync(
    join(clientDir, 'sitemap.xml'),
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      ...urls,
      '</urlset>',
      '',
    ].join('\n'),
  )

  console.log(`Geprerenderd: ${count} pagina's, plus robots.txt en sitemap.xml`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
