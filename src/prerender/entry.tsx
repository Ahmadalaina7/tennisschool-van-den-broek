import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'

import { AppRoutes } from '../app/App'
import { headStore, readHead } from '../app/components/PageMeta'
import { site } from '../site'
import { PROGRAMMES } from '../shared/catalog'

/** Het publieke adres van de site; één bron voor de build en de pagina's. */
export const siteUrl = site.url

export type RenderedPage = {
  html: string
  title: string | null
  description: string | null
}

/**
 * Rendert één pagina naar HTML. De head-gegevens komen uit PageMeta, dat tijdens
 * het renderen in `headStore` bijhoudt wat er in de head hoort.
 */
export function renderPage(path: string): RenderedPage {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  headStore.current = null
  const html = renderToString(
    <QueryClientProvider client={client}>
      <StaticRouter location={path}>
        <AppRoutes />
      </StaticRouter>
    </QueryClientProvider>,
  )
  const head = readHead()
  return {
    html,
    title: head?.title ?? null,
    description: head?.description ?? null,
  }
}

/** De detailpagina's van het aanbod die als echt HTML-bestand klaargezet worden. */
export function detailPaths(): string[] {
  return PROGRAMMES.map((programme) => `/aanbod/${programme.slug}`)
}

/** Pad zonder taalvoorvoegsel, bijvoorbeeld /aanbod of /. */
export function restOf(path: string): string {
  const match = /^\/(en|de)(?:\/|$)/.exec(path)
  if (!match) return path || '/'
  return path.slice(match[1].length + 1) || '/'
}
