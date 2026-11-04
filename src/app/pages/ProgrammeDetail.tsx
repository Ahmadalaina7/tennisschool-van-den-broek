import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'

import { AUDIENCE_LABELS, FORMAT_LABELS, LEVEL_LABELS } from '../../shared/types'
import { usePublicContent } from '../lib/api'
import { PageMeta } from '../components/PageMeta'
import { ProgrammeCard } from '../components/ProgrammeCard'
import { buttonClass, Callout, Tag } from '../components/ui'
import { euro, duration } from '../lib/format'

export function ProgrammeDetail() {
  const { slug } = useParams()
  const content = usePublicContent()
  const programme = content.data?.programmes.find((item) => item.slug === slug)
  const others = (content.data?.programmes ?? []).filter((item) => item.slug !== slug).slice(0, 3)
  const price = euro(programme?.priceCents ?? null)
  const length = duration(programme?.durationMin ?? null)

  if (content.isLoading) {
    return (
      <div className="container-page pt-16">
        <div className="h-8 w-40 animate-pulse rounded bg-paper-deep" />
        <div className="mt-6 h-14 w-2/3 animate-pulse rounded bg-paper-deep" />
        <div className="mt-6 h-40 w-full animate-pulse rounded-card bg-surface/70" />
      </div>
    )
  }

  if (!programme) {
    return (
      <div className="container-page pt-16">
        <PageMeta title="Les niet gevonden" />
        <Tag tone="clay">Niet gevonden</Tag>
        <h1 className="mt-5 max-w-[24ch] font-display text-[clamp(1.9rem,4vw,2.8rem)] font-semibold tracking-[-0.04em]">
          Deze les is er niet meer.
        </h1>
        <p className="mt-3 max-w-[52ch] text-[14.5px] leading-relaxed text-muted">
          De les is aangepast of verwijderd. In het volledige aanbod zie je wat er nu wel is.
        </p>
        <Link to="/aanbod" className={buttonClass('primary', 'md', 'mt-6')}>
          Bekijk het aanbod
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    )
  }

  return (
    <>
      <PageMeta
        title={programme.title}
        description={`${programme.summary} ${AUDIENCE_LABELS[programme.audience]} · ${LEVEL_LABELS[programme.level]} · ${FORMAT_LABELS[programme.format]}.`}
      />

      <section className="container-page pt-8 sm:pt-10">
        <Link
          to="/aanbod"
          className="inline-flex min-h-10 items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Terug naar het aanbod
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Tag tone="court">{FORMAT_LABELS[programme.format]}</Tag>
              <Tag>{AUDIENCE_LABELS[programme.audience]}</Tag>
              <Tag>{LEVEL_LABELS[programme.level]}</Tag>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.1rem,4.8vw,3.2rem)] font-semibold leading-[1.01] tracking-[-0.042em]">
              {programme.title}
            </h1>
            <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft">{programme.summary}</p>

            <div className="mt-8 space-y-4 border-t border-line pt-8">
              {programme.description.split('\n').map((paragraph, index) => (
                <p key={index} className="prose-copy text-[14.5px]">
                  {paragraph}
                </p>
              ))}
            </div>

            {programme.schedule ? null : (
              <div className="mt-8">
                <Callout>
                  <strong className="font-medium text-ink">Nog geen vaste lestijd?</strong> In het aanvraagformulier geef je
                  een voorkeursdag en -moment door; de school bevestigt het definitieve moment en de indeling. De baan wordt
                  door de school geboekt, jij hoeft niets te reserveren.
                </Callout>
              </div>
            )}
          </div>

          <aside className="lg:pt-2">
            <div className="card-surface p-5 sm:p-6">
              <h2 className="text-[13px] font-medium text-ink">Praktisch</h2>
              <dl className="mt-4 divide-y divide-line text-[13.5px]">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted">Doelgroep</dt>
                  <dd className="text-right font-medium text-ink">{AUDIENCE_LABELS[programme.audience]}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted">Niveau</dt>
                  <dd className="text-right font-medium text-ink">{LEVEL_LABELS[programme.level]}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted">Vorm</dt>
                  <dd className="text-right font-medium text-ink">{FORMAT_LABELS[programme.format]}</dd>
                </div>
                {length ? (
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-muted">Duur</dt>
                    <dd className="text-right font-medium text-ink">{length}</dd>
                  </div>
                ) : null}
                {programme.schedule ? (
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="shrink-0 text-muted">Lestijden</dt>
                    <dd className="whitespace-pre-line text-right font-medium text-ink">{programme.schedule}</dd>
                  </div>
                ) : null}
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted">Tarief</dt>
                  <dd className="text-right font-medium text-ink">
                    {price ?? 'Op aanvraag'}
                    {programme.priceNote ? (
                      <span className="block text-[12px] font-normal text-faint">{programme.priceNote}</span>
                    ) : null}
                  </dd>
                </div>
              </dl>

              <Link
                to={`/aanvragen?type=inschrijving&programme=${programme.slug}`}
                className={buttonClass('primary', 'lg', 'mt-5 w-full')}
              >
                Inschrijven
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                to={`/aanvragen?type=proefles&programme=${programme.slug}`}
                className={buttonClass('secondary', 'md', 'mt-2 w-full')}
              >
                Plan een tennisles
              </Link>

              <ul className="mt-5 space-y-2 border-t border-line pt-4 text-[12.5px] text-muted">
                {[
                  'Geen lidmaatschap nodig',
                  'Aanvraag zonder account',
                  'Je ontvangt direct een aanvraagnummer',
                  'De trainer bevestigt het moment',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-court" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {others.length > 0 ? (
        <section className="container-page mt-20" aria-labelledby="ook-titel">
          <h2 id="ook-titel" className="font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.035em]">
            Ook interessant
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <ProgrammeCard key={item.id} programme={item} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
