import { useEffect, type ReactNode } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Phone } from 'lucide-react'

import { LANGS, localizePath, splitLang, useLang, useT } from '../../i18n/core'
import { Link } from '../../i18n/router'
import { site, telHref, whatsappHref } from '../../site'
import { LevelLift } from './LevelLift'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { buttonClass, WhatsAppIcon } from './ui'

function useScrollReset(rest: string) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [rest])
}

/** Zet de taal van het document en de hreflang-verwijzingen voor zoekmachines. */
function useDocumentLanguage(rest: string) {
  const lang = useLang()
  useEffect(() => {
    document.documentElement.lang = lang
    document.querySelectorAll('link[data-lang-alt]').forEach((node) => node.remove())
    const origin = window.location.origin
    const add = (code: string, path: string) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = code
      link.href = `${origin}${path}`
      link.dataset.langAlt = 'true'
      document.head.appendChild(link)
    }
    for (const item of LANGS) add(item.code, localizePath(rest, item.code))
    add('x-default', rest)
  }, [lang, rest])
}

/**
 * Op mobiel is er in de kop geen ruimte voor de aanvraagknop. Deze balk houdt
 * de belangrijkste actie binnen duimbereik. Op het aanvraag- en contactformulier
 * is die actie overbodig en verdwijnt de balk, net als in het beheer.
 */
function MobileCta({ rest }: { rest: string }) {
  const t = useT()
  if (rest.startsWith('/aanvragen') || rest.startsWith('/contact') || rest.startsWith('/beheer')) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
      <div className="mx-auto flex max-w-[520px] items-center gap-2">
        <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md', 'flex-1')}>
          {t('Plan je training')}
        </Link>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noreferrer"
          aria-label={t('Stuur een WhatsApp-bericht')}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white transition-colors duration-200 hover:bg-[#1da851]"
        >
          <WhatsAppIcon className="size-5" />
        </a>
        <a
          href={telHref}
          aria-label={t('Bel {phone}', { phone: site.phone })}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong bg-surface text-ink transition-colors duration-200 hover:border-court hover:text-court"
        >
          <Phone className="size-4" aria-hidden />
        </a>
      </div>
    </div>
  )
}

export function SiteLayout({ children }: { children?: ReactNode }) {
  const { pathname } = useLocation()
  const { rest } = splitLang(pathname)
  const t = useT()
  useScrollReset(rest)
  useDocumentLanguage(rest)

  return (
    <div className="flex min-h-dvh flex-col pb-[84px] sm:pb-0">
      <a
        href="#inhoud"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-field focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-white"
      >
        {t('Naar de inhoud')}
      </a>
      <SiteHeader />
      <LevelLift pathname={rest}>
        <main id="inhoud" className={rest === '/' ? 'flex-1' : 'page-glow flex-1'}>
          {children ?? <Outlet />}
        </main>
        <SiteFooter />
      </LevelLift>
      <MobileCta rest={rest} />
    </div>
  )
}
