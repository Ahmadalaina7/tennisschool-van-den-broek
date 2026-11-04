import { useState } from 'react'
import { Check, Mail, Search, Trash2 } from 'lucide-react'

import type { ContactMessage, MessageStatus } from '../../../shared/types'
import { MESSAGE_STATUS_LABELS } from '../../../shared/types'
import { ApiError, useAdminMessages, useDeleteMessage, useUpdateMessage } from '../../lib/api'
import { PageMeta } from '../../components/PageMeta'
import { EmptyState, StatusPill, Tag } from '../../components/ui'
import { dateTime } from '../../lib/format'
import { cx } from '../../lib/cx'

function MessageCard({ message }: { message: ContactMessage }) {
  const update = useUpdateMessage()
  const remove = useDeleteMessage()
  const [status, setStatus] = useState<MessageStatus>(message.status)
  const [note, setNote] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [fatal, setFatal] = useState<string | null>(null)

  async function save() {
    setFatal(null)
    try {
      await update.mutateAsync({ id: message.id, status, adminNote: note })
      setNotice('Opgeslagen')
      window.setTimeout(() => setNotice(null), 3000)
    } catch (error) {
      setFatal(error instanceof ApiError ? error.message : 'Opslaan lukte niet.')
    }
  }

  return (
    <li className="rounded-card border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-[14.5px] font-medium text-ink">{message.subject}</h2>
            <StatusPill status={message.status} label={MESSAGE_STATUS_LABELS[message.status]} />
          </div>
          <p className="mt-1 text-[12.5px] text-muted">
            {message.name} ·{' '}
            <a href={`mailto:${message.email}`} className="underline underline-offset-2">
              {message.email}
            </a>
            {message.phone ? (
              <>
                {' · '}
                <a href={`tel:${message.phone.replace(/[^0-9+]/g, '')}`} className="underline underline-offset-2">
                  {message.phone}
                </a>
              </>
            ) : null}
          </p>
          <p className="mt-0.5 text-[11.5px] tabular text-faint">
            {message.reference} · {dateTime(message.createdAt)}
          </p>
        </div>
        {confirming ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => remove.mutate(message.id)}
              disabled={remove.isPending}
              className="inline-flex h-8 items-center gap-1 rounded-[7px] bg-clay px-2.5 text-[12px] font-medium text-white"
            >
              <Trash2 className="size-3" aria-hidden />
              Verwijderen
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="h-8 rounded-[7px] border border-line px-2.5 text-[12px]">
              Annuleer
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="grid size-8 place-items-center rounded-[7px] text-faint hover:text-clay"
            aria-label="Bericht verwijderen"
          >
            <Trash2 className="size-3.5" aria-hidden />
          </button>
        )}
      </div>

      <p className="mt-3 whitespace-pre-line border-t border-line pt-3 text-[13.5px] leading-relaxed text-ink-soft">{message.body}</p>

      <div className="mt-4 flex flex-wrap items-end gap-2 border-t border-line pt-3">
        <div>
          <label htmlFor={`status-${message.id}`} className="text-[11px] uppercase tracking-[0.1em] text-faint">
            Status
          </label>
          <select
            id={`status-${message.id}`}
            value={status}
            onChange={(event) => setStatus(event.target.value as MessageStatus)}
            className="field-input mt-1 h-9 min-w-[150px] py-0 text-[12.5px]"
          >
            {Object.entries(MESSAGE_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="min-w-[180px] flex-1">
          <label htmlFor={`note-${message.id}`} className="text-[11px] uppercase tracking-[0.1em] text-faint">
            Interne notitie
          </label>
          <input
            id={`note-${message.id}`}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Bijv. beantwoord op 12 november"
            className="field-input mt-1 h-9 py-0 text-[12.5px]"
          />
        </div>
        <button
          type="button"
          onClick={save}
          disabled={update.isPending}
          className="inline-flex h-9 items-center gap-1.5 rounded-field bg-ink px-3.5 text-[12.5px] font-medium text-white disabled:opacity-60"
        >
          <Check className="size-3.5" aria-hidden />
          {update.isPending ? 'Bezig…' : 'Opslaan'}
        </button>
        {notice ? <span className="text-[12px] font-medium text-court">{notice}</span> : null}
        {fatal ? <span className="text-[12px] font-medium text-clay-deep">{fatal}</span> : null}
      </div>
    </li>
  )
}

export function AdminMessages() {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState<MessageStatus | ''>('')
  const messages = useAdminMessages({ q, status })
  const items = messages.data?.items ?? []

  return (
    <>
      <PageMeta title="Berichten" />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[clamp(1.8rem,3.4vw,2.4rem)] font-semibold tracking-[-0.038em]">Berichten</h1>
          <p className="mt-1.5 text-[13.5px] text-muted">Contactberichten van de website. Alleen zichtbaar binnen het beheer.</p>
        </div>
        <span className="text-[12.5px] text-muted">{items.length} berichten</span>
      </div>

      <div className="mt-6 grid gap-3 rounded-card border border-line bg-surface p-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <label htmlFor="zoek-bericht" className="text-[11.5px] uppercase tracking-[0.1em] text-faint">
            Zoeken
          </label>
          <div className="relative mt-1.5">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" aria-hidden />
            <input
              id="zoek-bericht"
              type="search"
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Naam, e-mail, onderwerp of referentie"
              className="field-input pl-9"
            />
          </div>
        </div>
        <div>
          <label htmlFor="status-bericht" className="text-[11.5px] uppercase tracking-[0.1em] text-faint">
            Status
          </label>
          <select
            id="status-bericht"
            value={status}
            onChange={(event) => setStatus(event.target.value as MessageStatus | '')}
            className="field-input mt-1.5 min-w-[170px]"
          >
            <option value="">Alle statussen</option>
            {Object.entries(MESSAGE_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        {messages.isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className={cx('h-40 animate-pulse rounded-card border border-line bg-surface')} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            title={q || status ? 'Geen berichten met deze filters' : 'Nog geen berichten'}
            action={
              q || status ? (
                <button
                  type="button"
                  onClick={() => {
                    setQ('')
                    setStatus('')
                  }}
                  className="rounded-field border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium"
                >
                  Filters wissen
                </button>
              ) : undefined
            }
          >
            {q || status ? 'Pas de zoekopdracht of status aan.' : 'Berichten van het contactformulier komen hier automatisch binnen.'}
          </EmptyState>
        ) : (
          <ul className="space-y-3">
            {items.map((message) => (
              <MessageCard key={message.id} message={message} />
            ))}
          </ul>
        )}
      </div>

      <p className="mt-6 flex items-start gap-2 text-[12px] text-faint">
        <Mail className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        <Tag>Tip</Tag>
        Er wordt geen automatische e-mail verstuurd; beantwoord berichten vanuit je eigen e-mailprogramma.
      </p>
    </>
  )
}
