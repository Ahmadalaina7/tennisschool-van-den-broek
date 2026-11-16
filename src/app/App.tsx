import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router'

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

export function App() {
  return (
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<Home />} />
            <Route path="aanbod" element={<Aanbod />} />
            <Route path="aanbod/:slug" element={<ProgrammeDetail />} />
            <Route path="aanvragen" element={<Aanvraag />} />
            <Route path="over-ons" element={<OverOns />} />
            <Route path="locaties" element={<Locaties />} />
            <Route path="faq" element={<Faq />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="visitekaartje" element={<Visitekaartje />} />

          <Route path="beheer" element={<AdminGate />}>
            <Route index element={<AdminOverview />} />
            <Route path="aanvragen" element={<AdminRequests />} />
            <Route path="aanvragen/:id" element={<AdminRequestDetail />} />
            <Route path="berichten" element={<AdminMessages />} />
            <Route path="trainingen" element={<AdminProgrammes />} />
            <Route path="trainers" element={<AdminCoaches />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
