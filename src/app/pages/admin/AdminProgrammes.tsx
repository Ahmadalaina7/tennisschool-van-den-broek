import { useState } from 'react'
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react'

import type { Audience, Format, Level, Programme, ProgrammeInput } from '../../../shared/types'
import { AUDIENCE_LABELS, FORMAT_LABELS, LEVEL_LABELS } from '../../../shared/types'
import { ApiError, useAdminProgrammes, useDeleteProgramme, useSaveProgramme } from '../../lib/api'
import { PageMeta } from '../../components/PageMeta'
import {
  Button,
  Checkbox,
  EmptyState,
  SelectField,
  Tag,
  TextAreaField,
  TextField,
} from '../../components/ui'
import { centToInput, euro } from '../../lib/format'

const BLANK: ProgrammeInput = {
  title: '',
  audience: 'alle',
  level: 'alle',
  format: 'groep',
  summary: '',
  description: '',
  schedule: '',
  durationMin: '',
  priceEuros: '',
  priceNote: '',
  published: true,
}

function toInput(programme: Programme): ProgrammeInput {
  return {
    title: programme.title,
    audience: programme.audience,
    level: programme.level,
    format: programme.format,
    summary: programme.summary,
    description: programme.description,
    schedule: programme.schedule ?? '',
    durationMin: programme.durationMin === null ? '' : String(programme.durationMin),
    priceEuros: centToInput(programme.priceCents),
    priceNote: programme.priceNote ?? '',
    published: programme.published,
  }
}

export function AdminProgrammes() {
  const programmes = useAdminProgrammes()
  const save = useSaveProgramme()
  const remove = useDeleteProgramme()
  const [editing, setEditing] = useState<string | 'new' | null>(null)
  const [values, setValues] = useState<ProgrammeInput>(BLANK)
  const [sortOrder, setSortOrder] = useState('0')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [fatal, setFatal] = useState<string | null>(null)
  const [confirming, setConfirming] = useState<string | null>(null)

  const startNew = () => {
    const next = (programmes.data?.items.length ?? 0) * 10 + 10
    setValues(BLANK)
    setSortOrder(String(next))
    setEditing('new')
    setErrors({})
    setFatal(null)
  }

  const startEdit = (programme: Programme) => {
    setValues(toInput(programme))
    setSortOrder(String(programme.sortOrder))
    setEditing(programme.id)
    setErrors({})
    setFatal(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const close = () => {
    setEditing(null)
    setErrors({})
    setFatal(null)
  }

  const set = <K extends keyof ProgrammeInput>(key: K, value: ProgrammeInput[K]) => setValues((prev) => ({ ...prev, [key]: value }))

  async function submit() {
    setFatal(null)
    try {
      await save.mutateAsync({ id: editing === 'new' ? undefined : (editing ?? undefined), values, sortOrder: Number(sortOrder) || 0 })
      close()
    } catch (error) {
      if (error instanceof ApiError) {
        setErrors(error.errors ?? {})
        setFatal(error.errors ? 'Controleer de gemarkeerde velden.' : error.message)
      } else setFatal('Opslaan lukte niet. Probeer het opnieuw.')
    }
  }

  async function destroy(id: string) {
    try {
      await remove.mutateAsync(id)
      setConfirming(null)
      if (editing === id) close()
    } catch (error) {
      setFatal(error instanceof ApiError ? error.message : 'Verwijderen lukte niet.')
    }
  }

  return (
    <>
      <PageMeta title="Trainingen beheren" />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[clamp(1.8rem,3.4vw,2.4rem)] font-semibold tracking-[-0.038em]">Trainingen</h1>
          <p className="mt-1.5 text-[13.5px] text-muted">
            Wat hier online staat, verschijnt op de website en in het aanvraagformulier.
          </p>
        </div>
        <Button variant="dark" onClick={startNew}>
          <Plus className="size-4" aria-hidden />
          Nieuwe training
        </Button>
      </div>

      {fatal ? <div className="mt-5 rounded-field border border-clay/30 bg-clay-tint/60 px-4 py-2.5 text-[13px] text-clay-deep">{fatal}</div> : null}

      {editing ? (
        <section className="mt-6 rounded-card border border-line bg-surface p-5">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-display text-[17px] font-semibold tracking-[-0.025em]">
              {editing === 'new' ? 'Nieuwe training' : 'Training bewerken'}
            </h2>
            <button type="button" onClick={close} className="rounded p-1 text-faint hover:text-ink" aria-label="Editor sluiten">
              <X className="size-4" aria-hidden />
            </button>
          </div>

          <div className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-[1.4fr_0.6fr]">
              <TextField
                id="title"
                label="Titel"
                required
                value={values.title}
                onChange={(event) => set('title', event.target.value)}
                error={errors.title}
              />
              <TextField
                id="sortOrder"
                label="Volgorde"
                type="number"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
                hint="Lager getal staat eerder."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <SelectField
                id="audience"
                label="Doelgroep"
                value={values.audience}
                onChange={(event) => set('audience', event.target.value as Audience)}
                error={errors.audience}
              >
                {Object.entries(AUDIENCE_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </SelectField>
              <SelectField
                id="level"
                label="Niveau"
                value={values.level}
                onChange={(event) => set('level', event.target.value as Level)}
                error={errors.level}
              >
                {Object.entries(LEVEL_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </SelectField>
              <SelectField
                id="format"
                label="Vorm"
                value={values.format}
                onChange={(event) => set('format', event.target.value as Format)}
                error={errors.format}
              >
                {Object.entries(FORMAT_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </SelectField>
            </div>

            <TextField
              id="summary"
              label="Korte samenvatting"
              required
              value={values.summary}
              onChange={(event) => set('summary', event.target.value)}
              error={errors.summary}
              hint="Eén regel, zichtbaar op de kaart. 5 tot 200 tekens."
              maxLength={200}
            />

            <TextAreaField
              id="description"
              label="Beschrijving"
              required
              value={values.description}
              onChange={(event) => set('description', event.target.value)}
              error={errors.description}
              hint="10 tot 2000 tekens. Alinea's mogen met een enterscheiding."
              maxLength={2000}
              rows={6}
            />

            <TextAreaField
              id="schedule"
              label="Trainingstijden"
              value={values.schedule}
              onChange={(event) => set('schedule', event.target.value)}
              error={errors.schedule}
              hint="Bijv. “Woensdag 16:00–17:00 · zaterdag 10:00–11:00”. Leeg = nog geen vaste tijden."
              maxLength={300}
              rows={2}
            />

            <div className="grid gap-4 sm:grid-cols-3">
              <TextField
                id="durationMin"
                label="Duur in minuten"
                type="number"
                min={15}
                max={600}
                value={values.durationMin}
                onChange={(event) => set('durationMin', event.target.value)}
                error={errors.durationMin}
                hint="Optioneel."
              />
              <TextField
                id="priceEuros"
                label="Tarief in euro"
                inputMode="decimal"
                value={values.priceEuros}
                onChange={(event) => set('priceEuros', event.target.value)}
                error={errors.priceEuros}
                hint="Laat leeg als het tarief nog niet vaststaat."
              />
              <TextField
                id="priceNote"
                label="Tarief-toelichting"
                value={values.priceNote}
                onChange={(event) => set('priceNote', event.target.value)}
                error={errors.priceNote}
                hint="Bijv. per training of per seizoen."
              />
            </div>

            <Checkbox
              id="published"
              label="Online zetten"
              description="Uit = niet zichtbaar op de website en niet te kiezen in het formulier."
              checked={values.published}
              onChange={(event) => set('published', event.target.checked)}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
            <Button onClick={submit} loading={save.isPending}>
              <Check className="size-4" aria-hidden />
              Opslaan
            </Button>
            <button type="button" onClick={close} className="text-[13px] font-medium text-muted hover:text-ink">
              Annuleren
            </button>
          </div>
        </section>
      ) : null}

      <div className="mt-6">
        {programmes.isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-20 animate-pulse rounded-card border border-line bg-surface" />
            ))}
          </div>
        ) : (programmes.data?.items.length ?? 0) === 0 ? (
          <EmptyState title="Nog geen trainingen" action={<Button onClick={startNew}>Eerste training toevoegen</Button>}>
            Voeg een training toe om hem op de website te tonen.
          </EmptyState>
        ) : (
          <ul className="space-y-2">
            {programmes.data?.items.map((programme) => (
              <li key={programme.id} className="rounded-card border border-line bg-surface p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-[14.5px] font-medium text-ink">{programme.title}</h2>
                      <Tag tone={programme.published ? 'court' : 'neutral'}>{programme.published ? 'Online' : 'Concept'}</Tag>
                    </div>
                    <p className="mt-1 text-[12.5px] text-muted">
                      {FORMAT_LABELS[programme.format]} · {AUDIENCE_LABELS[programme.audience]} ·{' '}
                      {LEVEL_LABELS[programme.level]} · {euro(programme.priceCents) ?? 'tarief op aanvraag'}
                    </p>
                    <p className="mt-1 line-clamp-1 text-[12.5px] text-faint">{programme.summary}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {confirming === programme.id ? (
                      <>
                        <button
                          type="button"
                          onClick={() => destroy(programme.id)}
                          disabled={remove.isPending}
                          className="inline-flex h-8 items-center gap-1 rounded-[7px] bg-clay px-2.5 text-[12px] font-medium text-white"
                        >
                          <Trash2 className="size-3" aria-hidden />
                          Zeker weten
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirming(null)}
                          className="h-8 rounded-[7px] border border-line px-2.5 text-[12px]"
                        >
                          Annuleer
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => startEdit(programme)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-line px-2.5 text-[12px] font-medium text-ink hover:border-line-strong"
                        >
                          <Pencil className="size-3" aria-hidden />
                          Bewerken
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirming(programme.id)}
                          className="grid size-8 place-items-center rounded-[7px] text-faint hover:text-clay"
                          aria-label={`${programme.title} verwijderen`}
                        >
                          <Trash2 className="size-3.5" aria-hidden />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
