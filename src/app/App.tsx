import type { ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router'

import { LangProvider, langPrefix, type Lang } from '../i18n/core'
import { SiteLayout } from './components/SiteLayout'
import { Aanbod } from './pages/Aanbod'
import { Aanvraag } from './pages/Aanvraag'
import { Contact } from './pages/Contact'
import { Faq } from './pages/Faq'
import { Home } from './pages/Home'
import { Locaties } from './pages/Locaties'
import { NotFound } from './pages/NotFound'
import { OverOns } from './pages/OverOns'
import { Privacy } from './pages/Privacy'
import { ProgrammeDetail } from './pages/ProgrammeDetail'
import { Visitekaartje } from './pages/Visitekaartje'
import { AdminCoaches } from './pages/admin/AdminCoaches'
import { AdminGate } from './pages/admin/AdminGate'
import { AdminMessages } from './pages/admin/AdminMessages'
import { AdminOverview } from './pages/admin/AdminOverview'
import { AdminProgrammes } from './pages/admin/AdminProgrammes'
import { AdminRequestDetail } from './pages/admin/AdminRequestDetail'
import { AdminRequests } from './pages/admin/AdminRequests'

const client = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false, staleTime: 15_000 },
  },
})

/** Alle publieke pagina's, gedeeld door de drie taalgroepen. */
const PAGES: { path: string; element: ReactNode }[] = [
  { path: '/', element: <Home /> },
  { path: '/aanbod', element: <Aanbod /> },
  { path: '/aanbod/:slug', element: <ProgrammeDetail /> },
  { path: '/aanvragen', element: <Aanvraag /> },
  { path: '/over-ons', element: <OverOns /> },
  { path: '/locaties', element: <Locaties /> },
  { path: '/faq', element: <Faq /> },
  { path: '/privacy', element: <Privacy /> },
  { path: '/contact', element: <Contact /> },
]

function LangShell({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <SiteLayout />
    </LangProvider>
  )
}

/**
 * Eén taalgroep: Nederlands op "/", Engels op "/en" en Duits op "/de". De paden
 * van de pagina's zijn relatief, zodat dezelfde lijst drie keer werkt.
 */
function siteGroup(lang: Lang) {
  const prefix = langPrefix(lang)
  return (
    <Route key={lang} path={prefix || '/'} element={<LangShell lang={lang} />}>
      {PAGES.map((page) =>
        page.path === '/' ? (
          <Route key={page.path} index element={page.element} />
        ) : (
          <Route key={page.path} path={page.path.slice(1)} element={page.element} />
        ),
      )}
      <Route path="*" element={<NotFound />} />
    </Route>
  )
}

/** De volledige routetabel, zonder router eromheen: ook bruikbaar bij het prerenderen. */
export function AppRoutes() {
  return (
    <Routes>
          <Route path="/visitekaartje" element={<Visitekaartje />} />

          <Route path="/beheer" element={<AdminGate />}>
            <Route index element={<AdminOverview />} />
            <Route path="aanvragen" element={<AdminRequests />} />
            <Route path="aanvragen/:id" element={<AdminRequestDetail />} />
            <Route path="berichten" element={<AdminMessages />} />
            <Route path="trainingen" element={<AdminProgrammes />} />
            <Route path="trainers" element={<AdminCoaches />} />
          </Route>

      {(['nl', 'en', 'de'] as Lang[]).map((lang) => siteGroup(lang))}
    </Routes>
  )
}

export function App() {
  return (
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  )
}
