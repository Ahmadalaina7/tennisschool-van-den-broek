import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

import { nav, site } from '../../site'
import { Brand } from './Brand'
import { PlaceholderNotice } from './ui'

export function SiteFooter() {
  return (
    <footer className="on-dark mt-24 border-t border-white/10 bg-court-deep text-white/70">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
        <div className="max-w-sm">
          <Brand tone="light" />
          <p className="mt-5 text-[14px] leading-[1.7]">{site.tagline}</p>
          <p className="mt-3 text-[13px] leading-[1.7] text-white/55">
            {site.role}. {site.membershipNote}
          </p>
          <Link
            to="/aanvragen?type=proefles"
            className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors duration-200 hover:border-ball hover:text-ball"
          >
            Plan je tennisles
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        <div>
          <h2 className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/45">Pagina’s</h2>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="transition-colors duration-200 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/aanvragen" className="transition-colors duration-200 hover:text-white">
                Tennisles of inschrijving
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/45">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li>
              <PlaceholderNotice value={site.email} className="text-white/80" />
            </li>
            <li>
              <PlaceholderNotice value={site.phone} className="text-white/80" />
            </li>
            <li className="text-white/60">
              {site.address}
              <br />
              {site.postalCity}
            </li>
            <li className="pt-2 text-white/50">{site.region}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-[12.5px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Tennisschool {site.name} · KvK <PlaceholderNotice value={site.chamberOfCommerce} />
          </p>
          <nav aria-label="Juridisch" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="transition-colors duration-200 hover:text-white">
              Privacyverklaring
            </Link>
            <Link to="/faq" className="transition-colors duration-200 hover:text-white">
              Veelgestelde vragen
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
