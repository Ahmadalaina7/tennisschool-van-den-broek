import { useId } from 'react'
import { Link } from 'react-router'

import { site } from '../../site'
import { ballSeams } from '../lib/ball'
import { cx } from '../lib/cx'

/**
 * Tennisbal: twee naden die op de omtrek beginnen en naar het midden buigen.
 * Binnen de omtrek geknipt, zodat de ronde uiteinden niet buiten de bal vallen.
 */
export function BallMark({ className, badge = true }: { className?: string; badge?: boolean }) {
  const clipId = `ball-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const radius = badge ? 9.2 : 15.3
  const [leftSeam, rightSeam] = ballSeams(radius)

  return (
    <svg viewBox="0 0 32 32" className={cx('size-8', className)} aria-hidden focusable="false">
      {badge ? <rect width="32" height="32" rx="9" fill="var(--color-court-deep)" /> : null}
      <circle cx="16" cy="16" r={radius} fill="var(--color-ball)" />
      {badge ? null : (
        <circle cx="16" cy="16" r={radius} fill="none" stroke="var(--color-court-deep)" strokeOpacity="0.18" strokeWidth="0.9" />
      )}
      <defs>
        <clipPath id={clipId}>
          <circle cx="16" cy="16" r={radius} />
        </clipPath>
      </defs>
      <g
        clipPath={`url(#${clipId})`}
        fill="none"
        stroke="var(--color-court-deep)"
        strokeOpacity="0.85"
        strokeWidth={badge ? 1.85 : 2.2}
        strokeLinecap="round"
      >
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
      className="group inline-flex min-w-0 items-center gap-2.5 rounded-full py-1"
      aria-label={`Tennisschool ${site.name} · naar de homepage`}
    >
      <BallMark
        badge={!light}
        className="shrink-0 transition-transform duration-200 ease-out group-hover:-rotate-6"
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cx(
            'text-[9.5px] font-medium uppercase tracking-[0.2em]',
            light ? 'text-white/55' : 'text-faint',
          )}
        >
          Tennisschool
        </span>
        <span
          className={cx(
            'mt-[5px] max-w-[52vw] truncate font-display text-[16px] font-semibold tracking-[-0.025em] sm:max-w-none',
            light ? 'text-white' : 'text-ink',
          )}
        >
          {site.name}
        </span>
      </span>
    </Link>
  )
}
