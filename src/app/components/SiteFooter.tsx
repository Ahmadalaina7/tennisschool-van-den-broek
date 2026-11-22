import { useT } from '../../i18n/core'
import { Link } from '../../i18n/router'
import { ArrowUpRight } from 'lucide-react'

import { nav, site, telHref, whatsappHref } from '../../site'
import { Brand } from './Brand'
import { PlaceholderNotice, WhatsAppIcon } from './ui'

export function SiteFooter() {
  const t = useT()
  return (
    <footer className="on-dark mt-16 border-t-[3px] border-orange bg-court-deep text-[#f4efe6]">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
        <div className="max-w-sm">
          <Brand tone="light" />
          <p className="mt-5 text-[14px] leading-[1.7]">            {t(site.slogan)}</p>
          <p className="mt-3 text-[13px] leading-[1.7] text-paper/60">
            {t(site.role)}. {t(site.promise)}
          </p>
          <Link
            to="/aanvragen?type=proefles&programme=priveles"
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-gold/50 px-4 py-2 text-[13px] font-medium text-paper transition-colors duration-150 hover:border-gold hover:text-ball"
          >
            {t('Plan je training')}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        <div>
          <h2 className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-gold-bright">{t('Pagina’s')}</h2>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="transition-colors duration-150 hover:text-paper">
                  {t(item.label)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/aanvragen" className="transition-colors duration-150 hover:text-paper">
                {t('Plan je training')}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-gold-bright">{t('Contact')}</h2>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li>
              <PlaceholderNotice value={site.email} className="text-paper" />
            </li>
            <li>
              <a href={telHref} className="transition-colors duration-150 hover:text-paper">
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-ball"
              >
                <WhatsAppIcon className="size-3.5" aria-hidden />
                WhatsApp
              </a>
            </li>
            <li className="text-paper/80">
              {site.address}
              <br />
              {site.postalCity}
            </li>
            <li className="pt-2 text-paper/60">{t(site.region)}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-[12.5px] text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Tennisschool {site.name} · KvK <PlaceholderNotice value={site.chamberOfCommerce} />
          </p>
          <nav aria-label={t('Juridisch')} className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="transition-colors duration-150 hover:text-paper">
              {t('Privacyverklaring')}
            </Link>
            <Link to="/faq" className="transition-colors duration-150 hover:text-paper">
              {t('Veelgestelde vragen')}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
