import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { AlertCircle, ArrowLeft, Check, Trash2 } from 'lucide-react'

import type { LessonRequest, RequestStatus } from '../../../shared/types'
import { COURT_LABELS, STATUS_LABELS } from '../../../shared/types'
import { EXPERIENCE_OPTIONS, SLOT_OPTIONS } from '../../../shared/validation'
import { ApiError, useAdminRequest, useDeleteRequest, useUpdateRequest } from '../../lib/api'
import { PageMeta } from '../../components/PageMeta'
import { Button, Callout, SelectField, StatusPill, TextAreaField, TextField, Tag } from '../../components/ui'
import { dateLong, dateTime } from '../../lib/format'
import { cx } from '../../lib/cx'

type Draft = {
  status: RequestStatus
  adminNote: string
  studentName: string
  studentAge: string
  experience: string
  preferredDate: string
  preferredSlot: string
  contactName: string
  contactEmail: string
  contactPhone: string
}

function toDraft(request: LessonRequest): Draft {
  return {
    status: request.status,
    adminNote: request.adminNote ?? '',
    studentName: request.studentName,
    studentAge: request.studentAge === null ? '' : String(request.studentAge),
    experience: request.experience ?? '',
    preferredDate: request.preferredDate ?? '',
    preferredSlot: request.preferredSlot ?? '',
    contactName: request.contactName,
    contactEmail: request.contactEmail,
    contactPhone: request.contactPhone ?? '',
  }
}

export function AdminRequestDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const detail = useAdminRequest(id)
  const update = useUpdateRequest()
  const remove = useDeleteRequest()
  const [draft, setDraft] = useState<Draft | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [notice, setNotice] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [fatal, setFatal] = useState<string | null>(null)

  const request = detail.data?.request

  useEffect(() => {
    if (request) {
      setDraft(toDraft(request))
      setErrors({})
    }
  }, [request?.id, request?.updatedAt])

  if (detail.isLoading) {
    return <div className="h-64 animate-pulse rounded-card border border-line bg-surface" />
  }

  if (detail.error || !request || !draft) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <h1 className="font-display text-[22px] font-semibold">Aanvraag niet gevonden</h1>
        <p className="mt-2 text-[13.5px] text-muted">De aanvraag is verwijderd of de link klopt niet.</p>
        <Link to="/beheer/aanvragen" className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-clay">
          <ArrowLeft className="size-3.5" aria-hidden />
          Terug naar aanvragen
        </Link>
      </div>
    )
  }

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((prev) => (prev ? { ...prev, [key]: value } : prev))

  async function save() {
    if (!draft || !id) return
    setErrors({})
    setFatal(null)
    setNotice(null)
    try {
      await update.mutateAsync({ id, patch: { ...draft } })
      setNotice('Wijzigingen opgeslagen.')
      window.setTimeout(() => setNotice(null), 4000)
    } catch (error) {
      if (error instanceof ApiError) {
        setErrors(error.errors ?? {})
        setFatal(error.errors ? 'Controleer de gemarkeerde velden.' : error.message)
      } else {
        setFatal('Opslaan lukte niet. Probeer het opnieuw.')
      }
    }
  }

  async function destroy() {
    if (!id) return
    try {
      await remove.mutateAsync(id)
      navigate('/beheer/aanvragen', { replace: true })
    } catch (error) {
      setFatal(error instanceof ApiError ? error.message : 'Verwijderen lukte niet.')
    }
  }

  return (
    <>
      <PageMeta title={`Aanvraag ${request.reference}`} />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            to="/beheer/aanvragen"
            className="inline-flex items-center gap-1.5 text-[12.5px] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Alle aanvragen
          </Link>
          <h1 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.1rem)] font-semibold tracking-[-0.035em]">
            {request.studentName}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-[12px] tabular text-faint">{request.reference}</span>
            <StatusPill status={request.status} label={STATUS_LABELS[request.status]} />
            <Tag tone={request.type === 'proefles' ? 'clay' : 'court'}>
              {request.type === 'proefles' ? 'Training' : 'Inschrijving'}
            </Tag>
            {request.participants.length > 1 ? <Tag>{request.participants.length} personen</Tag> : null}
            {request.isGuardian ? <Tag>Ouder/verzorger</Tag> : null}
          </div>
        </div>
        <p className="text-[12px] text-faint">Ontvangen {dateTime(request.createdAt)}</p>
      </div>

      {fatal ? (
        <div className="mt-5">
          <Callout tone="warn">{fatal}</Callout>
        </div>
      ) : null}
      {notice ? (
        <div className="mt-5 flex items-center gap-2 rounded-field border border-court/25 bg-court-tint/70 px-4 py-2.5 text-[13px] text-court-deep">
          <Check className="size-4" aria-hidden />
          {notice}
        </div>
      ) : null}

      {request.trainerMailStatus === 'failed' ? (
        <div className="mt-5">
          <Callout tone="warn">
            <strong>Het seintje per e-mail is niet verstuurd.</strong> De mailkoppeling gaf een fout, dus je hebt
            geen mail over deze aanvraag ontvangen. Pak de aanvraag hier handmatig op: mail of bel de bezoeker.
          </Callout>
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-6">
          <section className="rounded-card border border-line bg-surface p-5">
            <h2 className="text-[13px] font-medium text-ink">Aanvraag</h2>
            <dl className="mt-3 divide-y divide-line text-[13px]">
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-muted">Training</dt>
                <dd className="text-right font-medium text-ink">{request.programmeTitle}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-muted">Voorkeursdag</dt>
                <dd className="text-right font-medium capitalize text-ink">{dateLong(request.preferredDate)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-muted">Voorkeursmoment</dt>
                <dd className="text-right font-medium text-ink">
                  {SLOT_OPTIONS.find((slot) => slot.value === request.preferredSlot)?.label ?? 'Geen voorkeur'}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="shrink-0 text-muted">Aantal personen</dt>
                <dd className="text-right font-medium text-ink">{request.participants.length}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="shrink-0 text-muted">Baan</dt>
                <dd className="text-right font-medium text-ink">{request.locationName ?? 'Niet opgegeven'}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="shrink-0 text-muted">Binnen of buiten</dt>
                <dd className="text-right font-medium text-ink">
                  {request.courtType ? (COURT_LABELS[request.courtType] ?? request.courtType) : 'Niet opgegeven'}
                </dd>
              </div>
              {request.decidedAt ? (
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-muted">Besloten op</dt>
                  <dd className="text-right font-medium text-ink">{dateTime(request.decidedAt)}</dd>
                </div>
              ) : null}
            </dl>
            <div className="mt-4 border-t border-line pt-3">
              <p className="text-[11.5px] uppercase tracking-[0.1em] text-faint">Deelnemers</p>
              <ul className="mt-2 space-y-2">
                {request.participants.map((person, index) => (
                  <li key={`${person.name}-${index}`} className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
                    <span className="font-medium text-ink">{person.name}</span>
                    <span className="text-muted">
                      {person.age ? `${person.age} jaar · ` : ''}
                      {EXPERIENCE_OPTIONS.find((option) => option.value === person.experience)?.label ?? 'Onbekend'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            {request.message ? (
              <div className="mt-3 rounded-field border border-line bg-paper/60 p-3">
                <p className="text-[11.5px] uppercase tracking-[0.1em] text-faint">Toelichting van de bezoeker</p>
                <p className="mt-1.5 whitespace-pre-line text-[13px] leading-relaxed text-ink-soft">{request.message}</p>
              </div>
            ) : null}
          </section>

          <section className="rounded-card border border-line bg-surface p-5">
            <h2 className="text-[13px] font-medium text-ink">Contactpersoon</h2>
            <dl className="mt-3 space-y-2.5 text-[13px]">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Naam</dt>
                <dd className="text-right text-ink">{request.contactName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">E-mail</dt>
                <dd className="break-all text-right text-ink">
                  <a href={`mailto:${request.contactEmail}`} className="underline underline-offset-2">
                    {request.contactEmail}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Telefoon</dt>
                <dd className="text-right text-ink">
                  {request.contactPhone ? (
                    <a href={`tel:${request.contactPhone.replace(/[^0-9+]/g, '')}`} className="underline underline-offset-2">
                      {request.contactPhone}
                    </a>
                  ) : (
                    '-'
                  )}
                </dd>
              </div>
            </dl>
            <p className="mt-3 border-t border-line pt-3 text-[12px] text-faint">
              Deze gegevens zijn alleen zichtbaar binnen het beheer. Deel ze niet buiten de school.
            </p>
          </section>

          <section className="rounded-card border border-line bg-surface p-5">
            <h2 className="text-[13px] font-medium text-ink">Gegevens corrigeren</h2>
            <p className="mt-1 text-[12.5px] text-muted">
              Pas hier fouten aan; zo blijven er geen dubbele aanvragen ontstaan. Elke wijziging wordt vastgelegd.
            </p>
            <div className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="studentName"
                  label="Naam deelnemer 1"
                  value={draft.studentName}
                  onChange={(event) => set('studentName', event.target.value)}
                  error={errors.studentName}
                />
                <TextField
                  id="studentAge"
                  label="Leeftijd"
                  type="number"
                  min={3}
                  max={100}
                  value={draft.studentAge}
                  onChange={(event) => set('studentAge', event.target.value)}
                  error={errors.studentAge}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                  id="experience"
                  label="Speelervaring"
                  value={draft.experience}
                  onChange={(event) => set('experience', event.target.value)}
                  error={errors.experience}
                >
                  <option value="">Onbekend</option>
                  {EXPERIENCE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </SelectField>
                <SelectField
                  id="preferredSlot"
                  label="Voorkeursmoment"
                  value={draft.preferredSlot}
                  onChange={(event) => set('preferredSlot', event.target.value)}
                  error={errors.preferredSlot}
                >
                  <option value="">Niet opgegeven</option>
                  {SLOT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </SelectField>
              </div>
              <TextField
                id="preferredDate"
                label="Voorkeursdag"
                type="date"
                value={draft.preferredDate}
                onChange={(event) => set('preferredDate', event.target.value)}
                error={errors.preferredDate}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="contactName"
                  label="Naam contactpersoon"
                  value={draft.contactName}
                  onChange={(event) => set('contactName', event.target.value)}
                  error={errors.contactName}
                />
                <TextField
                  id="contactEmail"
                  label="E-mailadres"
                  type="email"
                  value={draft.contactEmail}
                  onChange={(event) => set('contactEmail', event.target.value)}
                  error={errors.contactEmail}
                />
              </div>
              <TextField
                id="contactPhone"
                label="Telefoonnummer"
                value={draft.contactPhone}
                onChange={(event) => set('contactPhone', event.target.value)}
                error={errors.contactPhone}
              />
            </div>
          </section>

          <section className="rounded-card border border-line bg-surface p-5">
            <h2 className="text-[13px] font-medium text-ink">Historie</h2>
            {detail.data?.events.length ? (
              <ol className="mt-3 space-y-3">
                {detail.data.events.map((event) => (
                  <li key={event.id} className="flex gap-3 text-[12.5px]">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-line-strong" aria-hidden />
                    <div>
                      <p className="text-ink">
                        {event.fromStatus ? `${STATUS_LABELS[event.fromStatus]} → ` : ''}
                        <strong className="font-medium">{STATUS_LABELS[event.toStatus]}</strong>
                      </p>
                      {event.note ? <p className="mt-0.5 text-muted">{event.note}</p> : null}
                      <p className="mt-0.5 text-faint">
                        {dateTime(event.createdAt)}
                        {event.actorEmail ? ` · ${event.actorEmail}` : ''}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 text-[12.5px] text-muted">Nog geen statuswijzigingen.</p>
            )}
          </section>
        </div>

        <aside className="space-y-4">
          <div className="sticky top-[132px] space-y-4">
            <section className="rounded-card border border-line bg-surface p-5">
              <h2 className="text-[13px] font-medium text-ink">Status en notitie</h2>
              <div className="mt-3 space-y-3">
                <SelectField
                  id="status"
                  label="Status"
                  value={draft.status}
                  onChange={(event) => set('status', event.target.value as RequestStatus)}
                  error={errors.status}
                >
                  {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </SelectField>
                <TextAreaField
                  id="adminNote"
                  label="Interne notitie"
                  value={draft.adminNote}
                  onChange={(event) => set('adminNote', event.target.value)}
                  error={errors.adminNote}
                  hint="Alleen zichtbaar in het beheer, niet op de website."
                  maxLength={2000}
                />
                <Button onClick={save} loading={update.isPending} className="w-full">
                  Wijzigingen opslaan
                </Button>
              </div>
              <div className="mt-4 flex items-start gap-2 border-t border-line pt-3 text-[12px] leading-relaxed text-faint">
                <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                Zet de status op “Bevestigd” pas als het moment met de bezoeker is afgestemd.
              </div>
            </section>

            <section className="rounded-card border border-line bg-surface p-5">
              <h2 className="text-[13px] font-medium text-ink">Verwijderen</h2>
              <p className="mt-1 text-[12px] leading-relaxed text-muted">
                Gebruik dit voor dubbele of ongeldige aanvragen. De gegevens worden definitief verwijderd.
              </p>
              {confirmDelete ? (
                <div className="mt-3 space-y-2">
                  <p className="text-[12.5px] font-medium text-clay-deep">Zeker weten? Dit kan niet ongedaan worden.</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={destroy}
                      disabled={remove.isPending}
                      className={cx(
                        'inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-field bg-clay px-3 text-[12.5px] font-medium text-white transition-colors hover:bg-clay-deep',
                        remove.isPending ? 'opacity-60' : '',
                      )}
                    >
                      <Trash2 className="size-3.5" aria-hidden />
                      {remove.isPending ? 'Bezig…' : 'Definitief verwijderen'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="h-9 rounded-field border border-line px-3 text-[12.5px] font-medium"
                    >
                      Annuleer
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted transition-colors hover:text-clay"
                >
                  <Trash2 className="size-3.5" aria-hidden />
                  Aanvraag verwijderen
                </button>
              )}
            </section>
          </div>
        </aside>
      </div>
    </>
  )
}
