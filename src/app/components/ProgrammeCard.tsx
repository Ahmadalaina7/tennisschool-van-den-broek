import { ArrowUpRight } from 'lucide-react'

import { localizeProgramme } from '../../i18n/content'
import { useLang, useT } from '../../i18n/core'
import { Link } from '../../i18n/router'
import type { Programme } from '../../shared/types'
import { AUDIENCE_LABELS, FORMAT_LABELS, LEVEL_LABELS } from '../../shared/types'
import { euro, duration } from '../lib/format'
import { Tag } from './ui'

export function ProgrammeCard({ programme: source }: { programme: Programme }) {
  const lang = useLang()
  const t = useT()
  const programme = localizeProgramme(source, lang)
  const price = euro(programme.priceCents)
  const length = duration(programme.durationMin, lang)

  return (
    <Link
      to={`/aanbod/${programme.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-5 transition-[transform,border-color] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-gold sm:p-6"
    >
      <span
        aria-hidden
        className="absolute inset-x-5 top-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 sm:inset-x-6"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone="court">{t(FORMAT_LABELS[programme.format])}</Tag>
        <span className="text-[11.5px] text-faint">
          {t(AUDIENCE_LABELS[programme.audience])} · {t(LEVEL_LABELS[programme.level])}
        </span>
      </div>

      <h3 className="mt-5 text-[20px] font-display font-semibold tracking-[-0.03em] text-ink">{programme.title}</h3>
      <p className="mt-2 text-[13.5px] leading-[1.65] text-muted">{programme.summary}</p>

      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <div>
          {price ? (
            <>
              <span className="block text-[10.5px] uppercase tracking-[0.14em] text-faint">{t('Tarief')}</span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
                <span className="text-[17px] font-semibold tabular tracking-[-0.02em] text-ink">{price}</span>
                {programme.priceNote ? (
                  <span className="text-[12px] font-normal text-faint">{programme.priceNote}</span>
                ) : null}
              </span>
            </>
          ) : (
            <span className="text-[13px] font-medium text-court">{t('Bekijk deze training')}</span>
          )}
          {length ? <span className="mt-1 block text-[12px] text-faint">{length}</span> : null}
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-[background-color,border-color,color] duration-150 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px" aria-hidden />
        </span>
      </div>
    </Link>
  )
}
