import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'

import { AppRoutes } from '../app/App'
import { headStore, readHead } from '../app/components/PageMeta'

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

/** Pad zonder taalvoorvoegsel, bijvoorbeeld /aanbod of /. */
export function restOf(path: string): string {
  const match = /^\/(en|de)(?:\/|$)/.exec(path)
  if (!match) return path || '/'
  return path.slice(match[1].length + 1) || '/'
}
