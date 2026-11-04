import { useState } from 'react'
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react'

import type { Coach, CoachInput } from '../../../shared/types'
import { ApiError, useAdminCoaches, useDeleteCoach, useSaveCoach } from '../../lib/api'
import { PageMeta } from '../../components/PageMeta'
import { Button, Checkbox, EmptyState, Tag, TextAreaField, TextField } from '../../components/ui'
import { initials } from '../../lib/format'

const BLANK: CoachInput = { name: '', role: '', bio: '', qualifications: '', published: true }

export function AdminCoaches() {
  const coaches = useAdminCoaches()
  const save = useSaveCoach()
  const remove = useDeleteCoach()
  const [editing, setEditing] = useState<string | 'new' | null>(null)
  const [values, setValues] = useState<CoachInput>(BLANK)
  const [sortOrder, setSortOrder] = useState('0')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [fatal, setFatal] = useState<string | null>(null)
  const [confirming, setConfirming] = useState<string | null>(null)

  const startNew = () => {
    setValues(BLANK)
    setSortOrder(String((coaches.data?.items.length ?? 0) * 10 + 10))
    setEditing('new')
    setErrors({})
  }

  const startEdit = (coach: Coach) => {
    setValues({
      name: coach.name,
      role: coach.role ?? '',
      bio: coach.bio ?? '',
      qualifications: coach.qualifications ?? '',
      published: coach.published,
    })
    setSortOrder(String(coach.sortOrder))
    setEditing(coach.id)
    setErrors({})
  }

  const set = <K extends keyof CoachInput>(key: K, value: CoachInput[K]) => setValues((prev) => ({ ...prev, [key]: value }))

  async function submit() {
    setFatal(null)
    try {
      await save.mutateAsync({ id: editing === 'new' ? undefined : (editing ?? undefined), values, sortOrder: Number(sortOrder) || 0 })
      setEditing(null)
    } catch (error) {
      if (error instanceof ApiError) {
        setErrors(error.errors ?? {})
        setFatal(error.errors ? 'Controleer de gemarkeerde velden.' : error.message)
      } else setFatal('Opslaan lukte niet.')
    }
  }

  return (
    <>
      <PageMeta title="Trainers beheren" />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[clamp(1.8rem,3.4vw,2.4rem)] font-semibold tracking-[-0.038em]">Trainers</h1>
          <p className="mt-1.5 text-[13.5px] text-muted">Alleen gecontroleerde profielen. Voeg niemand toe zonder toestemming.</p>
        </div>
        <Button variant="dark" onClick={startNew}>
          <Plus className="size-4" aria-hidden />
          Nieuwe trainer
        </Button>
      </div>

      {fatal ? <div className="mt-5 rounded-field border border-clay/30 bg-clay-tint/60 px-4 py-2.5 text-[13px] text-clay-deep">{fatal}</div> : null}

      {editing ? (
        <section className="mt-6 rounded-card border border-line bg-surface p-5">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-display text-[17px] font-semibold tracking-[-0.025em]">
              {editing === 'new' ? 'Nieuwe trainer' : 'Trainer bewerken'}
            </h2>
            <button type="button" onClick={() => setEditing(null)} className="rounded p-1 text-faint hover:text-ink" aria-label="Sluiten">
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <div className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-[1.3fr_1fr_0.5fr]">
              <TextField id="coachName" label="Naam" required value={values.name} onChange={(event) => set('name', event.target.value)} error={errors.name} />
              <TextField id="coachRole" label="Rol" value={values.role} onChange={(event) => set('role', event.target.value)} hint="Bijv. hoofdtrainer." />
              <TextField id="coachOrder" label="Volgorde" type="number" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} />
            </div>
            <TextAreaField id="coachBio" label="Biografie" value={values.bio} onChange={(event) => set('bio', event.target.value)} hint="Maximaal 1200 tekens. Alleen feiten die de trainer heeft bevestigd." maxLength={1200} rows={5} />
            <TextAreaField id="coachQualifications" label="Kwalificaties" value={values.qualifications} onChange={(event) => set('qualifications', event.target.value)} hint="Bijv. opleiding of licentie. Maximaal 600 tekens." maxLength={600} />
            <Checkbox id="coachPublished" label="Online zetten" checked={values.published} onChange={(event) => set('published', event.target.checked)} />
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
            <Button onClick={submit} loading={save.isPending}>
              <Check className="size-4" aria-hidden />
              Opslaan
            </Button>
            <button type="button" onClick={() => setEditing(null)} className="text-[13px] font-medium text-muted hover:text-ink">
              Annuleren
            </button>
          </div>
        </section>
      ) : null}

      <div className="mt-6">
        {(coaches.data?.items.length ?? 0) === 0 && !coaches.isLoading ? (
          <EmptyState title="Nog geen trainers" action={<Button onClick={startNew}>Trainer toevoegen</Button>}>
            Zonder profielen toont de website een neutrale tekst in plaats van verzonnen namen.
          </EmptyState>
        ) : (
          <ul className="space-y-2">
            {coaches.data?.items.map((coach) => (
              <li key={coach.id} className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-surface p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-court-tint text-[12px] font-semibold text-court" aria-hidden>
                    {initials(coach.name)}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-[14px] font-medium text-ink">{coach.name}</h2>
                      <Tag tone={coach.published ? 'court' : 'neutral'}>{coach.published ? 'Online' : 'Concept'}</Tag>
                    </div>
                    <p className="truncate text-[12.5px] text-muted">{coach.role ?? 'Geen rol opgegeven'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {confirming === coach.id ? (
                    <>
                      <button type="button" onClick={() => remove.mutate(coach.id, { onSuccess: () => setConfirming(null) })} className="h-8 rounded-[7px] bg-clay px-2.5 text-[12px] font-medium text-white">
                        Zeker weten
                      </button>
                      <button type="button" onClick={() => setConfirming(null)} className="h-8 rounded-[7px] border border-line px-2.5 text-[12px]">
                        Annuleer
                      </button>
                    </>
                  ) : (
                    <>
                      <button type="button" onClick={() => startEdit(coach)} className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-line px-2.5 text-[12px] font-medium hover:border-line-strong">
                        <Pencil className="size-3" aria-hidden />
                        Bewerken
                      </button>
                      <button type="button" onClick={() => setConfirming(coach.id)} className="grid size-8 place-items-center rounded-[7px] text-faint hover:text-clay" aria-label={`${coach.name} verwijderen`}>
                        <Trash2 className="size-3.5" aria-hidden />
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
