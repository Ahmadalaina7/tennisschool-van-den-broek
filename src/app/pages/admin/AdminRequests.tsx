import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, CalendarCheck, Search } from 'lucide-react'

import type { RequestStatus, RequestType } from '../../../shared/types'
import { STATUS_LABELS } from '../../../shared/types'
import { SLOT_OPTIONS } from '../../../shared/validation'
import { useAdminRequests } from '../../lib/api'
import { PageMeta } from '../../components/PageMeta'
import { EmptyState, StatusPill, Tag } from '../../components/ui'
import { dateLong, dateTime } from '../../lib/format'

function useDebounced<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export function AdminRequests() {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState<RequestStatus | ''>('')
  const [type, setType] = useState<RequestType | ''>('')
  const debouncedQ = useDebounced(q)
  const requests = useAdminRequests({ q: debouncedQ, status, type })
  const items = requests.data?.items ?? []
  const filtersActive = Boolean(q || status || type)

  return (
    <>
      <PageMeta title="Aanvragen" />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[clamp(1.8rem,3.4vw,2.4rem)] font-semibold tracking-[-0.038em]">Aanvragen</h1>
          <p className="mt-1.5 text-[13.5px] text-muted">
            Trainingen en inschrijvingen. Alleen bevoegde medewerkers kunnen deze gegevens zien.
          </p>
        </div>
        <p className="text-[12.5px] text-muted" aria-live="polite">
          {requests.isLoading ? 'Laden…' : `${items.length} van ${requests.data?.total ?? 0}`}
        </p>
      </div>

      <div className="mt-6 grid gap-3 rounded-card border border-line bg-surface p-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <div>
          <label htmlFor="zoek" className="text-[11.5px] uppercase tracking-[0.1em] text-faint">
            Zoeken
          </label>
          <div className="relative mt-1.5">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" aria-hidden />
            <input
              id="zoek"
              type="search"
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Naam, e-mail, referentie of training"
              className="field-input pl-9"
            />
          </div>
        </div>
        <div>
          <label htmlFor="status" className="text-[11.5px] uppercase tracking-[0.1em] text-faint">
            Status
          </label>
          <select
            id="status"
            value={status}
            onChange={(event) => setStatus(event.target.value as RequestStatus | '')}
            className="field-input mt-1.5 min-w-[170px]"
          >
            <option value="">Alle statussen</option>
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="type" className="text-[11.5px] uppercase tracking-[0.1em] text-faint">
            Soort
          </label>
          <select
            id="type"
            value={type}
            onChange={(event) => setType(event.target.value as RequestType | '')}
            className="field-input mt-1.5 min-w-[150px]"
          >
            <option value="">Alles</option>
            <option value="proefles">Training</option>
            <option value="inschrijving">Inschrijving</option>
          </select>
        </div>
        {filtersActive ? (
          <button
            type="button"
            onClick={() => {
              setQ('')
              setStatus('')
              setType('')
            }}
            className="text-left text-[12.5px] font-medium text-clay hover:text-clay-deep sm:col-span-3"
          >
            Filters wissen
          </button>
        ) : null}
      </div>

      <div className="mt-4">
        {requests.isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-[86px] animate-pulse rounded-card border border-line bg-surface" />
            ))}
          </div>
        ) : requests.error ? (
          <EmptyState title="Aanvragen konden niet worden geladen">Ververs de pagina of probeer het later opnieuw.</EmptyState>
        ) : items.length === 0 ? (
          <EmptyState
            title={filtersActive ? 'Geen aanvragen met deze filters' : 'Nog geen aanvragen'}
            action={
              filtersActive ? (
                <button
                  type="button"
                  onClick={() => {
                    setQ('')
                    setStatus('')
                    setType('')
                  }}
                  className="rounded-field border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium"
                >
                  Toon alles
                </button>
              ) : (
                <Link
                  to="/aanvragen?type=proefles"
                  className="inline-flex items-center gap-1.5 rounded-field bg-ink px-4 py-2 text-[13px] font-medium text-white"
                >
                  Open het formulier
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              )
            }
          >
            {filtersActive
              ? 'Pas de zoekopdracht of status aan.'
              : 'Nieuwe aanvragen voor een training of inschrijving verschijnen hier automatisch.'}
          </EmptyState>
        ) : (
          <ul className="space-y-2">
            {items.map((request) => (
              <li key={request.id}>
                <Link
                  to={`/beheer/aanvragen/${request.id}`}
                  className="group block rounded-card border border-line bg-surface p-4 transition-[border-color,box-shadow] hover:border-line-strong hover:shadow-[0_12px_30px_-28px_rgba(13,20,17,0.6)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11.5px] tabular text-faint">{request.reference}</span>
                        <Tag tone={request.type === 'proefles' ? 'clay' : 'court'}>
                          {request.type === 'proefles' ? 'Training' : 'Inschrijving'}
                        </Tag>
                        {request.isGuardian ? <Tag>Ouder/verzorger</Tag> : null}
                        {request.trainerMailStatus === 'failed' ? <Tag tone="clay">Seintje mislukt</Tag> : null}
                      </div>
                      <p className="mt-1.5 text-[14.5px] font-medium text-ink">
                        {request.studentName}
                        {request.participants.length > 1 ? (
                          <span className="font-normal text-muted"> · {request.participants.length} personen</span>
                        ) : request.studentAge ? (
                          <span className="font-normal text-muted"> · {request.studentAge} jaar</span>
                        ) : null}
                      </p>
                      <p className="mt-0.5 truncate text-[12.5px] text-muted">
                        {request.programmeTitle} ·{' '}
                        {request.preferredDate ? dateLong(request.preferredDate) : 'datum onbekend'}
                        {request.preferredSlot
                          ? ` · ${SLOT_OPTIONS.find((slot) => slot.value === request.preferredSlot)?.label ?? request.preferredSlot}`
                          : ''}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <StatusPill status={request.status} label={STATUS_LABELS[request.status]} />
                      <span className="text-[11.5px] text-faint">{dateTime(request.createdAt)}</span>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5 text-[12px] text-muted">
                    <span className="truncate">{request.contactName} · {request.contactEmail}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-ink opacity-0 transition-opacity group-hover:opacity-100">
                      Openen
                      <ArrowRight className="size-3" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-6 flex items-start gap-2 text-[12px] text-faint">
        <CalendarCheck className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        Aanvragen worden alleen getoond na inloggen; ze staan nooit op een publieke pagina.
      </p>
    </>
  )
}
