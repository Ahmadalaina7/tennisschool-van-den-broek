import { LANGS, localizePath, type Lang } from '../../i18n/core'
import { site } from '../../site'

/** Absolute basis voor canonical-URL's, de sitemap en og:url. */
export const SITE_URL = site.url

/** De foto die meegaat als iemand de site deelt. */
export const OG_IMAGE_PATH = '/images/hero-tennis.jpg'

/** Zet een pad om naar een volledige URL zonder dubbele of ontbrekende slashes. */
export function absoluteUrl(path: string) {
  if (path === '/') return `${SITE_URL}/`
  return `${SITE_URL}${path.replace(/\/+$/, '')}`
}

/** Dezelfde pagina in alle drie de talen, plus x-default voor zoekmachines. */
export function alternates(rest: string): { hreflang: string; href: string }[] {
  const list: { hreflang: string; href: string }[] = LANGS.map((item) => ({
    hreflang: item.code as string,
    href: absoluteUrl(localizePath(rest, item.code as Lang)),
  }))
  list.push({ hreflang: 'x-default', href: absoluteUrl(rest) })
  return list
}

export type HeadInput = {
  /** Volledige paginatitel, inclusief de naam van de school. */
  title: string
  description?: string
  /** Pad zonder taalvoorvoegsel, bijvoorbeeld /aanbod. */
  rest: string
  /** De taal van de pagina, zodat de canonical het juiste voorvoegsel krijgt. */
  lang: Lang
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra?.hreflang
    ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
    : `link[rel="${rel}"]`
  let link = document.head.querySelector<HTMLLinkElement>(selector)
  if (!link) {
    link = document.createElement('link')
    link.rel = rel
    document.head.appendChild(link)
  }
  if (extra) for (const [key, value] of Object.entries(extra)) link.setAttribute(key, value)
  link.href = href
}

/**
 * Zet titel, beschrijving, canonical, hreflang en de deelgegevens in de head.
 * Dezelfde functie vult bij het bouwen de statische HTML, zodat zoekmachines
 * alles al in de bron vinden.
 */
export function applyHead({ title, description, rest, lang }: HeadInput) {
  const selfPath = localizePath(rest, lang)
  document.title = title
  if (description) {
    setMeta('name', 'description', description)
    setMeta('property', 'og:description', description)
  }
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:type', 'website')
  setMeta('property', 'og:site_name', `Tennisschool ${site.name}`)
  setMeta('property', 'og:url', absoluteUrl(selfPath))
  setMeta('property', 'og:locale', lang === 'nl' ? 'nl_NL' : lang === 'en' ? 'en_GB' : 'de_DE')
  setMeta('property', 'og:image', absoluteUrl(OG_IMAGE_PATH))
  setMeta('property', 'og:image:alt', `Tennisschool ${site.name}`)
  setMeta('property', 'og:image:type', 'image/jpeg')
  setMeta('property', 'og:image:width', '1600')
  setMeta('property', 'og:image:height', '1067')
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'twitter:title', title)
  if (description) setMeta('name', 'twitter:description', description)
  setMeta('name', 'twitter:image', absoluteUrl(OG_IMAGE_PATH))
  setMeta('name', 'twitter:image:alt', `Tennisschool ${site.name}`)
  setMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1')

  setLink('canonical', absoluteUrl(selfPath))
  // De statische build zet de hreflang-links al in de HTML; vervang ze zodat er
  // na het overnemen door de browser geen dubbele set ontstaat.
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove())
  for (const item of alternates(rest)) {
    let link = document.head.querySelector<HTMLLinkElement>(`link[data-lang-alt="${item.hreflang}"]`)
    if (!link) {
      link = document.createElement('link')
      link.rel = 'alternate'
      link.dataset.langAlt = item.hreflang
      document.head.appendChild(link)
    }
    link.hreflang = item.hreflang
    link.href = item.href
  }
}
