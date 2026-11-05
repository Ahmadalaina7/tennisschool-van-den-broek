import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router'
import { ArrowRight, Menu, X } from 'lucide-react'

import { nav, site, telHref, whatsappHref } from '../../site'
import { cx } from '../lib/cx'
import { Brand } from './Brand'
import { buttonClass, WhatsAppIcon } from './ui'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 6)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header
      className={cx(
        'sticky top-0 z-40 border-b transition-[border-color,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]',
        scrolled ? 'border-line bg-paper/95' : 'border-transparent bg-paper',
      )}
    >
      <span
        aria-hidden
        className="scroll-progress absolute inset-x-0 bottom-0 h-px bg-gold"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="container-page flex h-[76px] items-center justify-between gap-6">
        <Brand />

        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cx(
                  'border-b-2 py-2 text-[13.5px] font-extrabold tracking-[-0.01em] normal-case transition-colors duration-150',
                  isActive ? 'border-orange text-court' : 'border-transparent text-court hover:text-court',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/contact"
            className="hidden rounded-full px-3 py-2 text-[13px] font-medium text-muted transition-colors duration-200 hover:text-ink md:inline-flex lg:hidden"
          >
            Contact
          </Link>
          <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md', 'max-sm:hidden')}>
            Plan je tennisles
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-paper-deep lg:hidden"
            aria-label="Menu openen"
            aria-expanded={open}
            aria-controls="mobiel-menu"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Buiten de header plaatsen: backdrop-filter maakt van de header een
          containing block, waardoor een fixed menu na scrollen in de header
          werd opgesloten en niet meer opende. */}
      {open
        ? createPortal(
        <div
          id="mobiel-menu"
          className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="container-page flex h-[76px] shrink-0 items-center justify-between">
            <Brand />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-paper-deep"
              aria-label="Menu sluiten"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <nav aria-label="Hoofdnavigatie" className="container-page flex-1 overflow-y-auto pb-8">
            <ul className="border-t border-line">
              {[{ href: '/', label: 'Home' }, ...nav].map((item) => (
                <li key={item.href} className="border-b border-line">
                  <NavLink
                    to={item.href}
                    end={item.href === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cx(
                        'flex items-center justify-between py-4 text-[21px] font-display font-semibold tracking-[-0.03em] transition-colors duration-200',
                        isActive ? 'text-clay' : 'text-ink',
                      )
                    }
                  >
                    {item.label}
                    <ArrowRight className="size-4 text-faint" aria-hidden />
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3">
              <Link
                to="/aanvragen?type=proefles"
                onClick={() => setOpen(false)}
                className={buttonClass('primary', 'lg', 'w-full')}
              >
                Plan je tennisles
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                to="/aanvragen?type=inschrijving"
                onClick={() => setOpen(false)}
                className={buttonClass('secondary', 'lg', 'w-full')}
              >
                Inschrijven voor een les
              </Link>
            </div>

            <p className="mt-6 text-[13px] text-muted">{site.membershipNote}</p>

            <dl className="mt-6 space-y-2 text-[13.5px] text-muted">
              <div className="flex gap-2">
                <dt className="w-20 shrink-0 text-faint">E-mail</dt>
                <dd className="break-all">{site.email}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-20 shrink-0 text-faint">Telefoon</dt>
                <dd>
                  <a href={telHref} className="transition-colors duration-150 hover:text-ink">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-20 shrink-0 text-faint">WhatsApp</dt>
                <dd>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-ink"
                  >
                    <WhatsAppIcon className="size-3.5" aria-hidden />
                    Stuur een berichtje
                  </a>
                </dd>
              </div>
            </dl>
          </nav>
        </div>,
        document.body,
        )
        : null}
    </header>
  )
}
