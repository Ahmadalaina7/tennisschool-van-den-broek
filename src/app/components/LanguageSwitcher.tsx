import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Check, ChevronDown } from 'lucide-react'

import { LANGS, localizePath, splitLang, useLang, useT } from '../../i18n/core'
import { cx } from '../lib/cx'

/**
 * Wisselt tussen Nederlands, Engels en Duits op dezelfde pagina. De keuze staat
 * in de URL (/en/aanbod), zodat een bezoeker de link kan delen of bewaren.
 * Het menu sluit met Escape of een klik ernaast en houdt de toetsenbordfocus
 * binnen de lijst met talen.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const lang = useLang()
  const t = useT()
  const { pathname, search } = useLocation()
  const { rest } = splitLang(pathname)
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const current = LANGS.find((item) => item.code === lang) ?? LANGS[0]

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={wrapRef} className={cx('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={t('Taal: {language}', { language: current.label })}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-surface pr-2 pl-3 text-[11.5px] font-bold tracking-[0.02em] text-ink transition-colors duration-150 hover:border-line-strong hover:bg-paper-deep"
      >
        <span aria-hidden>{current.short}</span>
        <ChevronDown
          className={cx('size-3.5 text-muted transition-transform duration-150', open && 'rotate-180')}
          aria-hidden
        />
      </button>

      {open ? (
        <ul
          className="absolute right-0 z-50 mt-2 w-[168px] overflow-hidden rounded-field border border-line bg-surface p-1 shadow-lift"
          aria-label={t('Taal')}
        >
          {LANGS.map((item) => {
            const active = item.code === lang
            return (
              <li key={item.code}>
                <Link
                  to={`${localizePath(rest, item.code)}${search}`}
                  hrefLang={item.code}
                  lang={item.code}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'true' : undefined}
                  className={cx(
                    'flex items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-[13px] transition-colors duration-150',
                    active ? 'bg-court-tint font-medium text-court' : 'text-ink-soft hover:bg-paper-deep hover:text-ink',
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-5 text-[11px] font-bold tracking-[0.04em] text-faint" aria-hidden>
                      {item.short}
                    </span>
                    {item.label}
                  </span>
                  {active ? <Check className="size-3.5" aria-hidden /> : null}
                </Link>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
