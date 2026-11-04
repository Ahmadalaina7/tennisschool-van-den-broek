import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

import type { Programme } from '../../shared/types'
import { AUDIENCE_LABELS, FORMAT_LABELS, LEVEL_LABELS } from '../../shared/types'
import { euro, duration } from '../lib/format'
import { Tag } from './ui'

export function ProgrammeCard({ programme }: { programme: Programme }) {
  const price = euro(programme.priceCents)
  const length = duration(programme.durationMin)

  return (
    <Link
      to={`/aanbod/${programme.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[15px] border border-line bg-surface p-5 shadow-soft transition-[transform,border-color,box-shadow] duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-lift sm:p-6"
    >
      <span
        aria-hidden
        className="absolute inset-x-5 top-0 h-px origin-left scale-x-0 bg-clay transition-transform duration-300 ease-out group-hover:scale-x-100 sm:inset-x-6"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone="court">{FORMAT_LABELS[programme.format]}</Tag>
        <span className="text-[11.5px] text-faint">
          {AUDIENCE_LABELS[programme.audience]} · {LEVEL_LABELS[programme.level]}
        </span>
      </div>

      <h3 className="mt-5 text-[20px] font-display font-semibold tracking-[-0.03em] text-ink">{programme.title}</h3>
      <p className="mt-2 text-[13.5px] leading-[1.65] text-muted">{programme.summary}</p>

      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <div>
          <span className="block text-[10.5px] uppercase tracking-[0.14em] text-faint">Tarief</span>
          <span className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-[17px] font-semibold tabular tracking-[-0.02em] text-ink">{price ?? 'Op aanvraag'}</span>
            {price && programme.priceNote ? (
              <span className="text-[12px] font-normal text-faint">{programme.priceNote}</span>
            ) : null}
          </span>
          {length ? <span className="mt-1 block text-[12px] text-faint">{length}</span> : null}
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-ink transition-[background-color,border-color,color,transform] duration-200 group-hover:border-clay group-hover:bg-clay group-hover:text-white">
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px" aria-hidden />
        </span>
      </div>
    </Link>
  )
}
