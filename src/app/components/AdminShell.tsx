import { Link, NavLink, Outlet } from 'react-router'
import { ArrowUpRight, CalendarCheck, GraduationCap, LayoutDashboard, Mail, Users } from 'lucide-react'

import { useAuthStatus, useMe } from '../lib/api'
import { isPlaceholder, site } from '../../site'
import { cx } from '../lib/cx'
import { BallMark } from './Brand'

const ITEMS = [
  { to: '/beheer', label: 'Overzicht', icon: LayoutDashboard, end: true },
  { to: '/beheer/aanvragen', label: 'Aanvragen', icon: CalendarCheck },
  { to: '/beheer/berichten', label: 'Berichten', icon: Mail },
  { to: '/beheer/trainingen', label: 'Trainingen', icon: GraduationCap },
  { to: '/beheer/trainers', label: 'Trainers', icon: Users },
]

export function AdminShell() {
  const me = useMe()
  const auth = useAuthStatus()

  return (
    <div className="min-h-dvh bg-paper">
      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <div className="container-page">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link to="/beheer" className="flex items-center gap-2.5" aria-label="Naar het beheeroverzicht">
              <BallMark className="size-6" />
              <span className="flex flex-col leading-none">
                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-faint">Beheer</span>
                <span className="mt-0.5 font-display text-[15px] font-semibold tracking-[-0.03em]">
                  {isPlaceholder(site.name) ? 'Tennisschool' : site.name}
                </span>
              </span>
            </Link>

            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="hidden items-center gap-1.5 text-[12.5px] text-muted transition-colors hover:text-ink sm:inline-flex"
              >
                Bekijk de website
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
              {me.data ? (
                <div className="flex items-center gap-2">
                  <span className="hidden max-w-[220px] truncate rounded-[6px] border border-line bg-surface px-2 py-1 text-[12px] text-muted md:inline-block">
                    {me.data.user.email}
                  </span>
                  {auth.data?.mode === 'freebuff' ? (
                    <form method="post" action="/auth/freebuff/signout">
                      <button
                        type="submit"
                        className="rounded-[6px] px-2 py-1 text-[12px] font-medium text-muted transition-colors hover:text-clay"
                      >
                        Uitloggen
                      </button>
                    </form>
                  ) : (
                    <span className="rounded-[6px] border border-dashed border-line-strong px-2 py-1 text-[11.5px] text-faint">
                      Lokaal
                    </span>
                  )}
                </div>
              ) : null}
            </div>
          </div>

          <nav aria-label="Beheernavigatie" className="-mx-1 overflow-x-auto pb-2 no-scrollbar">
            <ul className="flex min-w-max items-center gap-1 px-1">
              {ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      cx(
                        'flex items-center gap-2 rounded-[8px] px-3 py-2 text-[13px] font-medium transition-colors duration-150',
                        isActive ? 'bg-ink text-white' : 'text-muted hover:bg-paper-deep hover:text-ink',
                      )
                    }
                  >
                    <item.icon className="size-4" aria-hidden />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="container-page py-8 sm:py-10">
        <Outlet />
      </main>
    </div>
  )
}

export function NoAccess({ email, message }: { email?: string; message?: string }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-paper px-6 py-16">
      <div className="w-full max-w-md">
        <BallMark className="size-8" />
        <h1 className="mt-5 font-display text-[26px] font-semibold tracking-[-0.035em]">Geen toegang tot het beheer</h1>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">
          {message ?? 'Dit account is niet aangemerkt als beheerder van de tennisschool.'}
        </p>
        {email ? (
          <p className="mt-3 rounded-field border border-line bg-surface px-3 py-2 text-[12.5px] text-muted">
            Ingelogd als <strong className="font-medium text-ink">{email}</strong>
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/" className="rounded-field bg-ink px-4 py-2.5 text-[13.5px] font-medium text-white">
            Terug naar de website
          </Link>
          <form method="post" action="/auth/freebuff/signout">
            <button type="submit" className="rounded-field border border-line-strong bg-surface px-4 py-2.5 text-[13.5px] font-medium">
              Ander account gebruiken
            </button>
          </form>
        </div>
        <p className="mt-6 text-[12.5px] leading-relaxed text-faint">
          Toegang wordt per e-mailadres of account-ID ingesteld in de omgevingsvariabelen ADMIN_EMAILS of ADMIN_SUBS.
        </p>
      </div>
    </div>
  )
}
