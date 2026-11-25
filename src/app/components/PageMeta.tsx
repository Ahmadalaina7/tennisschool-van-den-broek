import { useEffect } from 'react'
import { useLocation } from 'react-router'

import { splitLang, useLang } from '../../i18n/core'
import { site } from '../../site'
import { applyHead } from '../lib/seo'
import { breadcrumbsLd, jsonLd, organizationLd, websiteLd } from '../lib/structured'

export type HeadEntry = {
  title: string
  description?: string
  /** Pad zonder taalvoorvoegsel. */
  rest: string
}

/**
 * De laatst gezette head-gegevens. Bij het prerenderen leest het bouwscript
 * deze waarde direct na het renderen uit; in de browser blijft het ongebruikt.
 */
export const headStore: { current: HeadEntry | null } = { current: null }

/** Leest de head-gegevens zonder dat TypeScript de waarde tussentijds versmalt. */
export function readHead(): HeadEntry | null {
  return headStore.current
}

export function PageMeta({ title, description }: { title: string; description?: string }) {
  const { pathname } = useLocation()
  const lang = useLang()
  const { rest } = splitLang(pathname)
  // Staat de school al in de titel, dan blijft die staan; anders komt hij erachter.
  const fullTitle = /tennisschool/i.test(title) ? title : `${title} · Tennisschool ${site.name}`

  headStore.current = { title: fullTitle, description, rest }

  useEffect(() => {
    applyHead({ title: fullTitle, description, rest, lang })
    document.documentElement.lang = lang
  }, [fullTitle, description, rest, lang])

  const graph: unknown[] = [organizationLd(lang), websiteLd(lang)]
  if (rest !== '/') graph.push(breadcrumbsLd({ rest, title, lang }))

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />
}
