import { Link } from 'react-router'
import { ArrowRight, CalendarCheck, Mail, Settings2 } from 'lucide-react'

import { isPlaceholder, site } from '../../../site'
import { STATUS_LABELS, MESSAGE_STATUS_LABELS } from '../../../shared/types'
import { useAdminOverview } from '../../lib/api'
import { PageMeta } from '../../components/PageMeta'
import { buttonClass, StatusPill, Tag } from '../../components/ui'
import { dateLong, dateTime } from '../../lib/format'

export function AdminOverview() {
  const overview = useAdminOverview()
  const data = overview.data

  const pendingConfig = [
    isPlaceholder(site.name) ? 'naam van de school' : null,
    isPlaceholder(site.region) ? 'plaats of regio' : null,
    isPlaceholder(site.email) ? 'e-mailadres' : null,
    isPlaceholder(site.phone) ? 'telefoonnummer' : null,
    isPlaceholder(site.address) ? 'adres' : null,
  ].filter(Boolean)

  return (
    <>
      <PageMeta title="Beheer" />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[clamp(1.8rem,3.4vw,2.4rem)] font-semibold tracking-[-0.038em]">Overzicht</h1>
          <p className="mt-1.5 text-[13.5px] text-muted">Aanvragen, berichten en het aanbod in één oogopslag.</p>
        </div>
        <Link to="/beheer/aanvragen" className={buttonClass('dark', 'md')}>
          Naar aanvragen
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      {pendingConfig.length > 0 ? (
        <div className="mt-6 flex items-start gap-3 rounded-card border border-dashed border-line-strong bg-surface px-4 py-3.5 text-[13px]">
          <Settings2 className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
          <div>
            <p className="font-medium text-ink">Bedrijfsgegevens nog invullen</p>
            <p className="mt-0.5 text-muted">
              Op de website staan nog invulvelden voor {pendingConfig.join(', ')}. Vul ze aan in{' '}
              <code className="rounded bg-paper-deep px-1 py-0.5 text-[12px]">src/site.ts</code> zodat ze overal verschijnen.
            </p>
          </div>
        </div>
      ) : null}

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Nieuwe aanvragen', value: data?.counts.nieuw, to: '/beheer/aanvragen', tone: 'clay' as const },
          { label: 'In behandeling', value: data?.counts.in_behandeling, to: '/beheer/aanvragen', tone: 'neutral' as const },
          { label: 'Bevestigd', value: data?.counts.bevestigd, to: '/beheer/aanvragen', tone: 'court' as const },
          { label: 'Nieuwe berichten', value: data?.messages.nieuw, to: '/beheer/berichten', tone: 'clay' as const },
        ].map((stat) => (
          <Link
            key={stat.label}
            to={stat.to}
            className="group rounded-card border border-line bg-surface p-4 transition-colors hover:border-line-strong"
          >
            <p className="text-[11.5px] uppercase tracking-[0.1em] text-faint">{stat.label}</p>
            <p className="mt-2 font-display text-[30px] font-semibold leading-none tabular tracking-[-0.03em] text-ink">
              {overview.isLoading ? '-' : (stat.value ?? 0)}
            </p>
            <Tag tone={stat.tone} className="mt-3">
              {stat.tone === 'clay' ? 'Actie nodig' : stat.tone === 'court' ? 'Afgerond' : 'Loopt'}
            </Tag>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <section aria-labelledby="recent-titel">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="recent-titel" className="font-display text-[18px] font-semibold tracking-[-0.03em]">
              Laatste aanvragen
            </h2>
            <Link to="/beheer/aanvragen" className="text-[12.5px] font-medium text-clay hover:text-clay-deep">
              Alles bekijken
            </Link>
          </div>

          <div className="mt-3 overflow-hidden rounded-card border border-line bg-surface">
            {overview.isLoading ? (
              <div className="space-y-3 p-4">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="h-14 animate-pulse rounded bg-paper-deep" />
                ))}
              </div>
            ) : (data?.recent.length ?? 0) === 0 ? (
              <div className="px-5 py-10 text-center">
                <CalendarCheck className="mx-auto size-5 text-faint" aria-hidden />
                <p className="mt-3 text-[13.5px] font-medium text-ink">Nog geen aanvragen</p>
                <p className="mt-1 text-[12.5px] text-muted">
                  Zodra iemand een training of inschrijving aanvraagt, verschijnt die hier.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {data?.recent.map((request) => (
                  <li key={request.id}>
                    <Link
                      to={`/beheer/aanvragen/${request.id}`}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-paper/60"
                    >
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 text-[13.5px] font-medium text-ink">
                          {request.studentName}
                          <span className="text-[11.5px] font-normal text-faint tabular">{request.reference}</span>
                        </p>
                        <p className="mt-0.5 truncate text-[12.5px] text-muted">
                          {request.programmeTitle} · {request.preferredDate ? dateLong(request.preferredDate) : 'geen datum'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusPill status={request.status} label={STATUS_LABELS[request.status]} />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section aria-labelledby="berichten-titel">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="berichten-titel" className="font-display text-[18px] font-semibold tracking-[-0.03em]">
              Berichten
            </h2>
            <Link to="/beheer/berichten" className="text-[12.5px] font-medium text-clay hover:text-clay-deep">
              Alles bekijken
            </Link>
          </div>

          <div className="mt-3 overflow-hidden rounded-card border border-line bg-surface">
            {(data?.latestMessages.length ?? 0) === 0 ? (
              <div className="px-5 py-10 text-center">
                <Mail className="mx-auto size-5 text-faint" aria-hidden />
                <p className="mt-3 text-[13.5px] font-medium text-ink">Geen berichten</p>
                <p className="mt-1 text-[12.5px] text-muted">Contactberichten van de website komen hier binnen.</p>
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {data?.latestMessages.map((message) => (
                  <li key={message.id} className="px-4 py-3.5">
                    <p className="truncate text-[13px] font-medium text-ink">{message.subject}</p>
                    <p className="mt-0.5 text-[12px] text-muted">
                      {message.name} · {dateTime(message.createdAt)}
                    </p>
                    <div className="mt-2">
                      <StatusPill status={message.status} label={MESSAGE_STATUS_LABELS[message.status]} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-4 rounded-card border border-line bg-surface p-4">
            <p className="text-[11.5px] uppercase tracking-[0.1em] text-faint">Aanbod</p>
            <p className="mt-2 text-[13px] text-muted">
              {data?.programmes.published ?? 0} van {data?.programmes.total ?? 0} trainingen staan online.
            </p>
            <Link
              to="/beheer/trainingen"
              className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-clay hover:text-clay-deep"
            >
              Trainingen beheren
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}
