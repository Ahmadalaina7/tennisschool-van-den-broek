import { Link, useLocation } from 'react-router'

import { LANGS, localizePath, splitLang, useLang, useT } from '../../i18n/core'
import { cx } from '../lib/cx'

/**
 * Wisselt tussen Nederlands, Engels en Duits op dezelfde pagina. De keuze staat
 * in de URL (/en/aanbod), zodat een bezoeker de link kan delen of bewaren.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const lang = useLang()
  const t = useT()
  const { pathname, search } = useLocation()
  const { rest } = splitLang(pathname)

  return (
    <nav aria-label={t('Taal')} className={cx('flex items-center gap-0.5', className)}>
      {LANGS.map((item) => {
        const active = item.code === lang
        return (
          <Link
            key={item.code}
            to={`${localizePath(rest, item.code)}${search}`}
            hrefLang={item.code}
            lang={item.code}
            aria-current={active ? 'true' : undefined}
            aria-label={item.label}
            className={cx(
              'inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-[11.5px] font-bold tracking-[0.02em] transition-colors duration-150',
              active ? 'bg-court text-white' : 'text-muted hover:bg-paper-deep hover:text-ink',
            )}
          >
            {item.short}
          </Link>
        )
      })}
    </nav>
  )
}
