import { useId } from 'react'
import { Link } from 'react-router'

import { site } from '../../site'
import { ballSeams } from '../lib/ball'
import { cx } from '../lib/cx'

/**
 * Het logo-icoon: donkergroen vlak, geelgroene bal, donkergroene naden.
 * De naden blijven binnen de bal; de lijnbreedte schaalt met de straal.
 */
export function BallMark({ className, badge = true }: { className?: string; badge?: boolean }) {
  const clipId = `ball-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const radius = badge ? 9.4 : 13.6
  const [leftSeam, rightSeam] = ballSeams(radius)

  return (
    <svg viewBox="0 0 32 32" className={cx('size-8', className)} aria-hidden focusable="false">
      {badge ? <rect width="32" height="32" rx="8" fill="#0a2a1d" /> : null}
      <circle cx="16" cy="16" r={radius} fill="#d7e56a" />
      <defs>
        <clipPath id={clipId}>
          <circle cx="16" cy="16" r={radius - 0.2} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`} fill="none" stroke="#0a2a1d" strokeWidth={radius * 0.165} strokeLinecap="round">
        <path d={leftSeam} />
        <path d={rightSeam} />
      </g>
    </svg>
  )
}

/**
 * Woordmerk: de tennisbal als logo naast "Tennisschool" en de naam.
 * De bal maakt de lange naam herkenbaar op klein formaat.
 */
export function Brand({ tone = 'default' }: { tone?: 'default' | 'light' }) {
  const light = tone === 'light'

  return (
    <Link
      to="/"
      className="group inline-flex min-w-0 items-center gap-3 rounded-full py-1"
      aria-label={`Tennisschool ${site.name} · naar de homepage`}
    >
      <BallMark
        badge={!light}
        className="shrink-0 transition-transform duration-200 ease-out group-hover:-rotate-6"
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cx(
            'text-[9px] font-semibold uppercase tracking-[0.16em]',
            light ? 'text-white/55' : 'text-faint',
          )}
        >
          Tennisschool
        </span>
        <span
          className={cx(
            'mt-[6px] max-w-[52vw] truncate font-display text-[16px] font-bold tracking-[-0.03em] sm:max-w-none',
            light ? 'text-white' : 'text-ink',
          )}
        >
          {site.name}
        </span>
      </span>
    </Link>
  )
}
