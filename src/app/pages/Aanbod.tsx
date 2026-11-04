import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, SlidersHorizontal } from 'lucide-react'

import type { Audience, Format } from '../../shared/types'
import { site } from '../../site'
import { usePublicContent } from '../lib/api'
import { PageMeta } from '../components/PageMeta'
import { ProgrammeCard } from '../components/ProgrammeCard'
import { buttonClass, EmptyState } from '../components/ui'
import { cx } from '../lib/cx'

type AudienceFilter = 'alle' | Audience
type LevelFilter = 'alle' | 'beginner' | 'gevorderd'
type FormatFilter = 'alle' | Format

const AUDIENCE_OPTIONS: { value: AudienceFilter; label: string }[] = [
  { value: 'alle', label: 'Iedereen' },
  { value: 'jeugd', label: 'Jeugd' },
  { value: 'volwassenen', label: 'Volwassenen' },
]

const LEVEL_OPTIONS: { value: LevelFilter; label: string }[] = [
  { value: 'alle', label: 'Alle niveaus' },
  { value: 'beginner', label: 'Beginners' },
  { value: 'gevorderd', label: 'Gevorderden' },
]

const FORMAT_OPTIONS: { value: FormatFilter; label: string }[] = [
  { value: 'alle', label: 'Alle vormen' },
  { value: 'groep', label: 'Groep' },
  { value: 'prive', label: 'Privé' },
  { value: 'proefles', label: 'Losse les' },
  { value: 'clinic', label: 'Clinic' },
  { value: 'kamp', label: 'Kamp' },
]

function FilterRow<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 w-24 shrink-0 text-[11.5px] uppercase tracking-[0.1em] text-faint">{label}</span>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={cx(
              'h-10 rounded-full border px-3.5 text-[12.5px] font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96]',
              value === option.value
                ? 'border-court bg-court text-white'
                : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function Aanbod() {
  const content = usePublicContent()
  const [audience, setAudience] = useState<AudienceFilter>('alle')
  const [level, setLevel] = useState<LevelFilter>('alle')
  const [format, setFormat] = useState<FormatFilter>('alle')

  const programmes = content.data?.programmes ?? []
  const filtered = useMemo(
    () =>
      programmes.filter((programme) => {
        const audienceMatch =
          audience === 'alle' || programme.audience === audience || programme.audience === 'alle'
        const levelMatch = level === 'alle' || programme.level === level || programme.level === 'alle'
        const formatMatch = format === 'alle' || programme.format === format
        return audienceMatch && levelMatch && formatMatch
      }),
    [programmes, audience, level, format],
  )

  const filtersActive = audience !== 'alle' || level !== 'alle' || format !== 'alle'

  return (
    <>
      <PageMeta
        title="Lessen en aanbod"
        description={`Bekijk het lesaanbod van tennisschool ${site.name}: jeugdlessen, volwassenenlessen, privélessen, clinics, kampen en losse lessen.`}
      />

      <section className="container-page pt-10 sm:pt-14">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div className="max-w-[62ch]">
            <p className="eyebrow">Aanbod</p>
            <h1 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.3rem)] font-semibold leading-[1] tracking-[-0.042em]">
              Lessen voor jeugd en volwassenen
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Van de eerste kennismaking tot gericht werken aan je spel. Bij elke les zie je wat erbij hoort; tarieven,
              lestijden en de indeling bevestigt de trainer na je aanvraag. De school boekt de baan.
            </p>
          </div>
          <figure className="overflow-hidden rounded-[24px] border border-line bg-paper-deep shadow-soft">
            <img
              src="/images/jeugdles.jpg"
              alt="Jeugdspelers oefenen samen op de tennisbaan"
              width={1200}
              height={797}
              className="h-[200px] w-full object-cover sm:h-[240px]"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="container-page mt-10">
        <div className="rounded-[15px] border border-line bg-surface/70 p-4 shadow-soft sm:p-5">
          <div className="flex items-center gap-2 pb-3 text-[12px] text-muted">
            <SlidersHorizontal className="size-3.5" aria-hidden />
            Filter het aanbod
          </div>
          <div className="grid gap-3">
            <FilterRow label="Doelgroep" options={AUDIENCE_OPTIONS} value={audience} onChange={setAudience} />
            <FilterRow label="Niveau" options={LEVEL_OPTIONS} value={level} onChange={setLevel} />
            <FilterRow label="Vorm" options={FORMAT_OPTIONS} value={format} onChange={setFormat} />
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-3">
            <p className="text-[12.5px] text-muted" aria-live="polite">
              {content.isLoading ? 'Aanbod laden…' : `${filtered.length} ${filtered.length === 1 ? 'les' : 'lessen'}`}
            </p>
            {filtersActive ? (
              <button
                type="button"
                onClick={() => {
                  setAudience('alle')
                  setLevel('alle')
                  setFormat('alle')
                }}
                className="text-[12.5px] font-medium text-clay transition-colors hover:text-clay-deep"
              >
                Filters wissen
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <section className="container-page mt-8" aria-label="Lessen">
        <h2 className="sr-only">Lessen en lesvormen</h2>
        {content.isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-[250px] animate-pulse rounded-card border border-line bg-surface/70" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            title="Geen lessen met deze filters"
            action={
              <button
                type="button"
                onClick={() => {
                  setAudience('alle')
                  setLevel('alle')
                  setFormat('alle')
                }}
                className={buttonClass('secondary', 'md')}
              >
                Toon alles
              </button>
            }
          >
            Pas de filters aan of bekijk het volledige aanbod. Staat je vorm er niet tussen? Stuur een bericht; de school
            kijkt wat mogelijk is.
          </EmptyState>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((programme) => (
              <ProgrammeCard key={programme.id} programme={programme} />
            ))}
          </div>
        )}
      </section>

      <section className="container-page mt-16">
        <div className="rounded-[24px] border border-line bg-paper-deep/50 px-6 py-8 sm:px-9 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold tracking-[-0.03em]">
                Nog niet zeker welke les past?
              </h2>
              <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-muted">
                Plan een losse tennisles of beschrijf je situatie in het contactformulier. De school denkt mee over niveau en
                groepsindeling.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md')}>
                Plan je tennisles
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/contact" className={buttonClass('secondary', 'md')}>
                Stel je vraag
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
