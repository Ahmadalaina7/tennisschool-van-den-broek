import { useMemo, useState } from 'react'
import { ArrowRight, SlidersHorizontal } from 'lucide-react'

import { useT } from '../../i18n/core'
import { useLang } from '../../i18n/core'
import { Link } from '../../i18n/router'
import type { Audience, Format } from '../../shared/types'
import { site } from '../../site'
import { usePublicContent } from '../lib/api'
import { PageMeta } from '../components/PageMeta'
import { ProgrammeCard } from '../components/ProgrammeCard'
import { buttonClass, EmptyState } from '../components/ui'
import { cx } from '../lib/cx'
import { jsonLd, servicesLd } from '../lib/structured'

type AudienceFilter = 'alle' | Audience
type LevelFilter = 'alle' | 'beginner' | 'gevorderd'
type FormatFilter = 'alle' | Format

const AUDIENCE_OPTIONS: { value: AudienceFilter; label: string }[] = [
  { value: 'alle', label: 'Iedereen' },
  { value: 'jeugd', label: 'Jeugd' },
  { value: 'volwassenen', label: 'Volwassenen' },
  { value: 'scholen', label: 'Scholen' },
  { value: 'bedrijven', label: 'Bedrijven' },
]

const LEVEL_OPTIONS: { value: LevelFilter; label: string }[] = [
  { value: 'alle', label: 'Alle niveaus' },
  { value: 'beginner', label: 'Beginners' },
  { value: 'gevorderd', label: 'Gevorderden' },
]

const FORMAT_OPTIONS: { value: FormatFilter; label: string }[] = [
  { value: 'alle', label: 'Alle vormen' },
  { value: 'prive', label: 'Privé' },
  { value: 'duo', label: 'Duo' },
  { value: 'groep', label: 'Groep, 2 tot 4' },
  { value: 'clinic', label: 'Clinic' },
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
  const t = useT()
  return (
    <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
      <span className="text-[11.5px] uppercase tracking-[0.1em] text-faint sm:mr-1 sm:w-24 sm:shrink-0">{t(label)}</span>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={t(label)}>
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
            {t(option.label)}
          </button>
        ))}
      </div>
    </div>
  )
}

export function Aanbod() {
  const t = useT()
  const lang = useLang()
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
      }).sort((a, b) => Number(b.format === 'prive') - Number(a.format === 'prive') || a.sortOrder - b.sortOrder),
    [programmes, audience, level, format],
  )

  const filtersActive = audience !== 'alle' || level !== 'alle' || format !== 'alle'

  return (
    <>
      <PageMeta
        title={t('Privétraining en ander aanbod')}
        description={t('Privétraining bij tennisschool {name}, op de baan die jij kiest. Ook groepstraining, duo, clinics, en trainingen voor scholen en bedrijven.', { name: site.name })}
      />
      {programmes.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd([servicesLd(programmes, lang)]) }}
        />
      ) : null}

      <section className="container-page pt-10 sm:pt-14">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div className="max-w-[62ch]">
            <h1 className="font-display text-[clamp(2.1rem,4.6vw,3.3rem)] font-semibold leading-[1] tracking-[-0.042em]">
              {t('Privétraining, en de andere trainingen')}
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              {t('Privétraining staat bovenaan. Daarnaast tenniskids, jeugdtraining, volwassenengroepen, duo, clinic, scholen en bedrijven. Tarieven en indeling bevestigt de trainer na je aanvraag. De trainer boekt de baan.')}
            </p>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-line bg-paper-deep">
            <img
              src="/images/jeugdles.jpg"
              alt={t('Jeugdspelers oefenen samen op de tennisbaan')}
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
        <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
          <div className="flex items-center gap-2 pb-3 text-[12px] text-muted">
            <SlidersHorizontal className="size-3.5" aria-hidden />
            {t('Filter het aanbod')}
          </div>
          <div className="grid gap-3">
            <FilterRow label="Doelgroep" options={AUDIENCE_OPTIONS} value={audience} onChange={setAudience} />
            <FilterRow label="Niveau" options={LEVEL_OPTIONS} value={level} onChange={setLevel} />
            <FilterRow label="Vorm" options={FORMAT_OPTIONS} value={format} onChange={setFormat} />
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-3">
            <p className="text-[12.5px] text-muted" aria-live="polite">
              {content.isLoading ? t('Aanbod laden…') : `${filtered.length} ${t(filtered.length === 1 ? 'training' : 'trainingen')}`}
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
                {t('Filters wissen')}
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <section className="container-page mt-8" aria-label={t('Trainingen')}>
        <h2 className="sr-only">{t('Trainingen en trainingsvormen')}</h2>
        {content.isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-[250px] animate-pulse rounded-card border border-line bg-surface/70" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            title={t('Geen trainingen met deze filters')}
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
                {t('Toon alles')}
              </button>
            }
          >
            {t('Pas de filters aan of bekijk het volledige aanbod. Staat je vorm er niet tussen? Stuur een bericht; de trainer kijkt wat mogelijk is.')}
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
        <div className="rounded-2xl border border-line bg-paper-deep/50 px-6 py-8 sm:px-9 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold tracking-[-0.03em]">
                {t('Nog niet zeker welke training past?')}
              </h2>
              <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-muted">
                {t('Beschrijf voor wie de training is, of stuur een bericht. De trainer denkt mee over niveau en groepsindeling.')}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md')}>
                {t('Plan je training')}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/contact" className={buttonClass('secondary', 'md')}>
                {t('Stel je vraag')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
