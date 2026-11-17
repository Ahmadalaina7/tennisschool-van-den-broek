import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Link } from '../../i18n/router'
import { localizeProgramme } from '../../i18n/content'
import { useHref, useLang, useT } from '../../i18n/core'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Info,
  Minus,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react'

import type { ConfirmationEmail, Participant, Programme, RequestInput } from '../../shared/types'
import { AUDIENCE_LABELS, COURT_LABELS, FORMAT_LABELS, LEVEL_LABELS } from '../../shared/types'
import type { Errors } from '../../shared/validation'
import {
  COURT_OPTIONS,
  EXPERIENCE_OPTIONS,
  MAX_PARTICIPANTS,
  REQUEST_TYPES,
  SLOT_OPTIONS,
  clean,
  validateRequest,
} from '../../shared/validation'
import { site } from '../../site'
import { ApiError, submitRequest, usePublicContent } from '../lib/api'
import { DatePicker } from '../components/DatePicker'
import { PageMeta } from '../components/PageMeta'
import { Button, buttonClass, Callout, Checkbox, SelectField, Tag, TextAreaField, TextField } from '../components/ui'
import { dateLong } from '../lib/format'
import { cx } from '../lib/cx'

const STEPS = [
  { label: 'Keuze', fields: ['type', 'programmeId'] },
  { label: 'Wie', fields: ['participants'] },
  { label: 'Moment', fields: ['locationName', 'courtType', 'preferredDate', 'preferredSlot'] },
  { label: 'Gegevens', fields: ['contactName', 'contactEmail', 'contactPhone', 'isGuardian', 'privacyAccepted', 'message'] },
] as const

/** Veld binnen deze stap? Deelnemerfouten heten `participants.0.name`. */
function inStep(fields: readonly string[], key: string) {
  return fields.some((field) => key === field || key.startsWith(`${field}.`))
}

const EMPTY_PERSON = { name: '', age: '', experience: '' }

const EMPTY_FORM: RequestInput & { website: string } = {
  type: 'proefles',
  programmeId: '',
  participants: [{ ...EMPTY_PERSON }],
  locationName: '',
  courtType: 'geen_voorkeur',
  preferredDate: '',
  preferredSlot: '',
  message: '',
  contactName: '',
  contactEmail: '',
  contactPhone: '',
  isGuardian: false,
  privacyAccepted: false,
  website: '',
}

type Receipt = {
  reference: string
  type: string
  programmeTitle: string
  studentName: string
  participants: Participant[]
  locationName: string | null
  courtType: string | null
  preferredDate: string | null
  preferredSlot: string | null
  contactEmail: string
  confirmationEmail: ConfirmationEmail
}

function StepChoices({
  programmes,
  form,
  update,
  errors,
}: {
  programmes: Programme[]
  form: RequestInput
  update: <K extends keyof RequestInput>(key: K, value: RequestInput[K]) => void
  errors: Errors
}) {
  const t = useT()
  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="text-[14px] font-medium text-ink">{t('Welke training?')}</legend>
        <p className="mt-1 text-[12.5px] text-faint">{t('Kies de trainingsvorm die je wilt proberen of volgen.')}</p>
        <div className="mt-3 grid gap-2.5">
          {programmes.map((programme) => {
            const active = form.programmeId === programme.id
            return (
              <label
                key={programme.id}
                className={cx(
                  'choice-card cursor-pointer rounded-field border p-3.5 transition-[border-color,background-color] duration-150',
                  active ? 'border-court bg-court-tint/40 shadow-[inset_0_0_0_1px_var(--color-court)]' : 'border-line bg-surface hover:border-line-strong',
                )}
              >
                <input
                  type="radio"
                  name="programmeId"
                  value={programme.id}
                  checked={active}
                  onChange={() => update('programmeId', programme.id)}
                  className="sr-only"
                />
                <span className="flex items-start justify-between gap-4">
                  <span className="min-w-0">
                    <span className="block text-[14px] font-medium text-ink">{programme.title}</span>
                    <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">{programme.summary}</span>
                    <span className="mt-2 flex flex-wrap gap-1.5">
                      <Tag>{t(FORMAT_LABELS[programme.format])}</Tag>
                      <Tag>{t(AUDIENCE_LABELS[programme.audience])}</Tag>
                      <Tag>{t(LEVEL_LABELS[programme.level])}</Tag>
                    </span>
                  </span>
                  <span
                    className={cx(
                      'mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full border',
                      active ? 'border-court bg-court text-white' : 'border-line-strong',
                    )}
                    aria-hidden
                  >
                    {active ? <Check className="size-3" /> : null}
                  </span>
                </span>
              </label>
            )
          })}
        </div>
        {errors.programmeId ? <p className="mt-2 text-[12.5px] font-medium text-clay-deep">{t(errors.programmeId)}</p> : null}
      </fieldset>
    </div>
  )
}

function PeopleStep({
  form,
  update,
  errors,
}: {
  form: RequestInput
  update: <K extends keyof RequestInput>(key: K, value: RequestInput[K]) => void
  errors: Errors
}) {
  const t = useT()
  const count = form.participants.length
  const hasMinor = form.participants.some((person) => person.age !== '' && Number(person.age) < 18)

  function setCount(next: number) {
    const target = Math.min(MAX_PARTICIPANTS, Math.max(1, next))
    update(
      'participants',
      Array.from({ length: target }, (_, index) => form.participants[index] ?? { ...EMPTY_PERSON }),
    )
  }

  function patch(index: number, key: 'name' | 'age' | 'experience', value: string) {
    update(
      'participants',
      form.participants.map((person, position) => (position === index ? { ...person, [key]: value } : person)),
    )
  }

  function remove(index: number) {
    if (form.participants.length === 1) return
    update(
      'participants',
      form.participants.filter((_, position) => position !== index),
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-surface p-4 shadow-soft">
        <div>
          <p className="text-[13.5px] font-medium text-ink">{t('Met hoeveel personen komen jullie?')}</p>
          <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">
            {t('Vul per persoon naam, leeftijd en speelervaring in. Zo deelt de trainer jullie meteen goed in.')}
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-line bg-paper/70 p-1">
          <button
            type="button"
            onClick={() => setCount(count - 1)}
            disabled={count <= 1}
            className="grid size-10 place-items-center rounded-full text-ink transition-colors duration-150 hover:bg-surface disabled:opacity-35"
            aria-label={t('Eén persoon minder')}
          >
            <Minus className="size-3.5" aria-hidden />
          </button>
          <span className="min-w-8 text-center text-[15px] font-semibold tabular text-ink" aria-live="polite" aria-label={`${count}`}>
            <span key={count} className="animate-pop inline-block">
              {count}
            </span>
          </span>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            disabled={count >= MAX_PARTICIPANTS}
            className="grid size-10 place-items-center rounded-full text-ink transition-colors duration-150 hover:bg-surface disabled:opacity-35"
            aria-label={t('Eén persoon meer')}
          >
            <Plus className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      {errors.participants ? (
        <p className="flex items-center gap-1.5 text-[12.5px] font-medium text-clay-deep">
          <AlertCircle className="size-3.5" aria-hidden />
          {t(errors.participants)}
        </p>
      ) : null}

      <ul className="space-y-3">
        {form.participants.map((person, index) => (
          <li key={index} className="person-card rounded-card border border-line bg-surface p-4 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11.5px] uppercase tracking-[0.12em] text-faint">
                {t('Persoon {number}', { number: index + 1 })}
              </p>
              {form.participants.length > 1 ? (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="inline-flex min-h-10 items-center gap-1 rounded-full px-3 text-[12px] text-muted transition-colors duration-150 hover:bg-paper-deep hover:text-clay"
                >
                  <Trash2 className="size-3" aria-hidden />
                  {t('Verwijderen')}
                </button>
              ) : null}
            </div>
            <div className="mt-3 grid gap-4 sm:grid-cols-[1.5fr_0.5fr]">
              <TextField
                id={`participant-${index}-name`}
                label={t('Naam')}
                required
                autoComplete={index === 0 ? 'name' : 'off'}
                value={person.name}
                onChange={(event) => patch(index, 'name', event.target.value)}
                error={errors[`participants.${index}.name`] ? t(errors[`participants.${index}.name`]) : undefined}
              />
              <TextField
                id={`participant-${index}-age`}
                label={t('Leeftijd')}
                required
                type="number"
                inputMode="numeric"
                min={3}
                max={100}
                value={person.age}
                onChange={(event) => patch(index, 'age', event.target.value)}
                error={errors[`participants.${index}.age`] ? t(errors[`participants.${index}.age`]) : undefined}
              />
            </div>
            <div className="mt-4">
              <SelectField
                id={`participant-${index}-experience`}
                label={t('Speelervaring')}
                required
                value={person.experience}
                onChange={(event) => patch(index, 'experience', event.target.value)}
                error={errors[`participants.${index}.experience`] ? t(errors[`participants.${index}.experience`]) : undefined}
              >
                <option value="">{t('Kies een optie')}</option>
                {EXPERIENCE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {t(option.label)}
                  </option>
                ))}
              </SelectField>
            </div>
          </li>
        ))}
      </ul>

      {count < MAX_PARTICIPANTS ? (
        <button
          type="button"
          onClick={() => setCount(count + 1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line-strong px-4 py-2 text-[13px] font-medium text-muted transition-colors duration-200 hover:border-court hover:text-court"
        >
          <Plus className="size-3.5" aria-hidden />
          {t('Nog iemand toevoegen')}
        </button>
      ) : null}

      {hasMinor ? (
        <Callout>
          {t(
            'Je vult bij de laatste stap ook de naam van een ouder of verzorger in als contactpersoon. Van een deelnemer onder 18 jaar bewaren we geen geboortedatum of andere gevoelige gegevens.',
          )}
        </Callout>
      ) : null}
    </div>
  )
}

export function Aanvraag() {
  const t = useT()
  const lang = useLang()
  const href = useHref()
  const [params] = useSearchParams()
  const content = usePublicContent()
  const programmes = useMemo(
    () => (content.data?.programmes ?? []).map((programme) => localizeProgramme(programme, lang)),
    [content.data, lang],
  )
  const [form, setForm] = useState<RequestInput & { website: string }>(EMPTY_FORM)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Errors>({})
  const [attempted, setAttempted] = useState(false)
  const [sending, setSending] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [receipt, setReceipt] = useState<Receipt | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const initialised = useRef(false)

  const selectedProgramme = programmes.find((programme) => programme.id === form.programmeId)
  const isMinor = form.participants.some((person) => person.age !== '' && Number(person.age) < 18)

  useEffect(() => {
    if (initialised.current || programmes.length === 0) return
    initialised.current = true
    const slug = params.get('programme')
    const programme = programmes.find((item) => item.slug === slug)
    setForm((prev) => ({ ...prev, type: 'proefles', programmeId: programme?.id ?? prev.programmeId }))
  }, [params, programmes])

  useEffect(() => {
    if (!attempted) return
    const result = validateRequest(form)
    setErrors(result.ok ? {} : result.errors)
  }, [form, attempted, selectedProgramme?.audience])

  const update = <K extends keyof RequestInput>(key: K, value: RequestInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const stepErrors = useMemo(() => {
    const fields = STEPS[step].fields as readonly string[]
    return Object.fromEntries(Object.entries(errors).filter(([key]) => inStep(fields, key)))
  }, [errors, step])

  function focusForErrors() {
    window.requestAnimationFrame(() => {
      summaryRef.current?.focus()
      summaryRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    })
  }

  function goToStep(next: number) {
    setStep(next)
    setAttempted(false)
    setErrors({})
    window.requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true })
      headingRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    })
  }

  function next() {
    const result = validateRequest(form)
    if (!result.ok) {
      const fields = STEPS[step].fields as readonly string[]
      const hasStepError = Object.keys(result.errors).some((key) => inStep(fields, key))
      setAttempted(true)
      setErrors(result.errors)
      if (hasStepError) {
        focusForErrors()
        return
      }
    }
    goToStep(Math.min(step + 1, STEPS.length - 1))
  }

  function back() {
    goToStep(Math.max(step - 1, 0))
  }

  async function submit() {
    const result = validateRequest(form)
    if (!result.ok) {
      setAttempted(true)
      setErrors(result.errors)
      const firstKey = Object.keys(result.errors)[0]
      const targetStep = STEPS.findIndex((entry) => inStep(entry.fields as readonly string[], firstKey))
      if (targetStep >= 0 && targetStep !== step) setStep(targetStep)
      setAttempted(true)
      focusForErrors()
      return
    }

    setSending(true)
    setServerError(null)
    try {
      // De trainer houdt de Nederlandse naam van de training aan; alleen het
      // scherm van de bezoeker toont de vertaalde titel.
      const baseProgramme = content.data?.programmes.find((item) => item.id === form.programmeId)
      const response = await submitRequest({
        ...form,
        locale: lang,
        programmeTitle: baseProgramme?.title ?? selectedProgramme?.title ?? '',
      })
      setReceipt(response.request)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.errors) {
          setErrors(error.errors)
          setAttempted(true)
          const firstKey = Object.keys(error.errors)[0]
          const targetStep = STEPS.findIndex((entry) => inStep(entry.fields as readonly string[], firstKey))
          if (targetStep >= 0) setStep(targetStep)
          focusForErrors()
        } else {
          setServerError(error.message)
        }
      } else {
        setServerError(t('De aanvraag kon niet worden verstuurd. Controleer je verbinding en probeer het opnieuw.'))
      }
    } finally {
      setSending(false)
    }
  }

  if (receipt) {
    const courtLabel = receipt.courtType ? t(COURT_LABELS[receipt.courtType] ?? receipt.courtType) : t('Geen voorkeur')
    return (
      <div className="container-page pt-12 sm:pt-16">
        <PageMeta
          title={t('Aanvraag ontvangen')}
          description={t('Je aanvraag is opgeslagen bij de tennisschool.')}
        />
        <div className="mx-auto max-w-[640px]">
          <span className="inline-flex items-center gap-2 rounded-full bg-court-tint px-3 py-1 text-[12px] font-medium text-court">
            <CheckCircle2 className="success-mark size-3.5" aria-hidden />
            {t('Aanvraag ontvangen')}
          </span>
          <h1 className="mt-5 font-display text-[clamp(2rem,4.4vw,2.8rem)] font-semibold leading-[1.03] tracking-[-0.04em]">
            {t('Je aanvraag staat bij de trainer.')}
          </h1>
          <p className="mt-3 max-w-[54ch] text-[14.5px] leading-relaxed text-muted">
            {t(site.responsePromise)}{' '}
            {receipt.confirmationEmail === 'sent'
              ? t(
                  'Je krijgt een bevestiging per e-mail op {email}. Bewaar het nummer hieronder, dan kun je er altijd naar verwijzen.',
                  { email: receipt.contactEmail },
                )
              : t(
                  'Er is geen automatische bevestigingsmail verstuurd; bewaar het nummer hieronder, dan kun je er altijd naar verwijzen.',
                )}
          </p>

          <div className="mt-7 rounded-card border border-line bg-surface p-5 sm:p-6">
            <p className="text-[11.5px] uppercase tracking-[0.12em] text-faint">{t('Aanvraagnummer')}</p>
            <p className="mt-1 font-display text-[26px] font-semibold tabular display-tracking-wide text-ink">{receipt.reference}</p>
            <dl className="mt-5 divide-y divide-line border-t border-line text-[13.5px]">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-muted">{t('Soort')}</dt>
                <dd className="font-medium text-ink">
                  {t(REQUEST_TYPES[receipt.type === 'inschrijving' ? 'inschrijving' : 'proefles'].short)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-muted">{t('Training')}</dt>
                <dd className="text-right font-medium text-ink">{selectedProgramme?.title ?? receipt.programmeTitle}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="shrink-0 text-muted">
                  {receipt.participants.length === 1
                    ? t('Deelnemer')
                    : t('Deelnemers ({count})', { count: receipt.participants.length })}
                </dt>
                <dd className="text-right font-medium text-ink">
                  {receipt.participants.map((person) => person.name).join(', ')}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="shrink-0 text-muted">{t('Baan')}</dt>
                <dd className="text-right font-medium text-ink">{receipt.locationName ?? t('Nog niet bekend')}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="shrink-0 text-muted">{t('Binnen of buiten')}</dt>
                <dd className="text-right font-medium text-ink">{courtLabel}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-muted">{t('Voorkeursdag')}</dt>
                <dd className="text-right font-medium capitalize text-ink">{dateLong(receipt.preferredDate, lang)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-muted">{t('Voorkeursmoment')}</dt>
                <dd className="text-right font-medium text-ink">
                  {receipt.preferredSlot
                    ? t(SLOT_OPTIONS.find((option) => option.value === receipt.preferredSlot)?.label ?? 'Geen voorkeur')
                    : t('Geen voorkeur')}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-muted">{t('Contact')}</dt>
                <dd className="break-all text-right font-medium text-ink">{receipt.contactEmail}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-5">
            <Callout>
              {t(
                'Je gaf door waar je wilt spelen. De trainer stemt de baan af, boekt hem en bevestigt je plek, de indeling en de startdatum. Je hoort van hem per e-mail of telefoon.',
              )}
            </Callout>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/" className={buttonClass('primary', 'md')}>
              {t('Terug naar de homepage')}
            </Link>
            <Link to="/aanbod" className={buttonClass('secondary', 'md')}>
              {t('Bekijk het aanbod')}
            </Link>
            <button
              type="button"
              onClick={() => {
                setReceipt(null)
                setForm(EMPTY_FORM)
                setStep(0)
                setAttempted(false)
                setErrors({})
              }}
              className={buttonClass('ghost', 'md')}
            >
              {t('Nieuwe aanvraag')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  const summaries: Record<number, string> = {
    0: t('Kies de training die je wilt volgen.'),
    1: t('Zo kan de trainer de aanvraag goed beoordelen en de juiste training voorstellen.'),
    2: t('Geef door waar je wilt spelen en welke dag schikt. De trainer boekt de baan en bevestigt het moment.'),
    3: t('Deze gegevens gebruikt de trainer om contact met je op te nemen over de aanvraag.'),
  }

  return (
    <>
      <PageMeta
        title={t('Plan je training')}
        description={t(
          'Vraag online een training aan bij tennisschool {name}. Kies een training, geef een voorkeursdag door en laat je gegevens achter.',
          { name: site.name },
        )}
      />

      <div className="container-page pt-10 sm:pt-14">
        <div className="max-w-[62ch]">
          <Tag tone="court">{t('Aanvraag')}</Tag>
          <h1 className="mt-5 font-display text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1] tracking-[-0.042em]">
            {t('Plan je training')}
          </h1>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
            {t('Vier korte stappen. Je gegevens gaan alleen naar de trainer; er is geen account nodig.')}
          </p>
        </div>
      </div>

      <div className="container-page mt-8 pb-4">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <div>
            <div className="lg:hidden">
              <div className="flex items-baseline justify-between gap-3 text-[12.5px]">
                <span className="font-semibold text-ink">
                  {t('Stap {step} van {total}', { step: step + 1, total: STEPS.length })} · {t(STEPS[step].label)}
                </span>
                <span className="tabular text-faint">{Math.round(((step + 1) / STEPS.length) * 100)}%</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-court transition-[width] duration-300 ease-out"
                  style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                />
              </div>
            </div>

            <nav aria-label={t('Voortgang')} className="hidden lg:block">
              <ol className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line pb-4">
                {STEPS.map((entry, index) => {
                  const state = index === step ? 'current' : index < step ? 'done' : 'todo'
                  return (
                    <li key={entry.label} aria-current={state === 'current' ? 'step' : undefined}>
                      <button
                        type="button"
                        onClick={() => index < step && goToStep(index)}
                        disabled={index > step}
                        className={cx(
                          'group flex min-h-10 items-center gap-2 rounded-full px-2 py-2 text-[12.5px] transition-colors',
                          state === 'current' ? 'font-semibold text-ink' : state === 'done' ? 'text-muted hover:text-ink' : 'text-faint',
                          index > step ? 'cursor-default' : 'cursor-pointer',
                        )}
                      >
                        <span
                          className={cx(
                            'grid size-5 place-items-center rounded-full border text-[11px] tabular',
                            state === 'current'
                              ? 'border-court bg-court text-white'
                              : state === 'done'
                                ? 'border-court/30 bg-court-tint text-court'
                                : 'border-line text-faint',
                          )}
                          aria-hidden
                        >
                          {state === 'done' ? <Check className="size-3" /> : index + 1}
                        </span>
                        {t(entry.label)}
                      </button>
                    </li>
                  )
                })}
              </ol>
            </nav>

            <div className="mt-7">
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="font-display text-[clamp(1.4rem,2.6vw,1.8rem)] font-semibold tracking-[-0.03em] outline-none"
              >
                {step === 0
                  ? t('Wat wil je aanvragen?')
                  : step === 1
                    ? t('Wie komt er tennissen?')
                    : step === 2
                      ? t('Wanneer schikt het?')
                      : t('Jouw gegevens')}
              </h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{summaries[step]}</p>
            </div>

            {Object.keys(stepErrors).length > 0 ? (
              <div
                ref={summaryRef}
                tabIndex={-1}
                role="alert"
                className="mt-5 rounded-field border border-clay/30 bg-clay-tint/60 px-4 py-3 text-[13px] text-clay-deep outline-none"
              >
                <p className="flex items-center gap-1.5 font-medium">
                  <AlertCircle className="size-4" aria-hidden />
                  {t('Controleer deze velden')}
                </p>
                <ul className="mt-1.5 list-inside list-disc space-y-0.5">
                  {Object.values(stepErrors).map((message) => (
                    <li key={message}>{t(message)}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {serverError ? (
              <div className="mt-5">
                <Callout tone="warn">{t(serverError)}</Callout>
              </div>
            ) : null}

            <div className="mt-6">
              {step === 0 ? (
                programmes.length === 0 ? (
                  <div className="rounded-card border border-dashed border-line-strong px-5 py-8 text-[13.5px] text-muted">
                    {content.isLoading
                      ? t('Aanbod laden…')
                      : t('Er staat nog geen aanbod online. Neem contact op met de trainer om de mogelijkheden te bespreken.')}
                  </div>
                ) : (
                  <StepChoices programmes={programmes} form={form} update={update} errors={errors} />
                )
              ) : step === 1 ? (
                <PeopleStep form={form} update={update} errors={errors} />
              ) : step === 2 ? (
                <div className="space-y-6">
                  <div>
                    <TextField
                      id="locationName"
                      label={t('Waar wil je trainen?')}
                      value={form.locationName}
                      onChange={(event) => update('locationName', event.target.value)}
                      error={errors.locationName ? t(errors.locationName) : undefined}
                    />
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                      {t(
                        'Er is geen vaste trainingslocatie: je speelt waar jij wilt. Noem de vereniging, het park of alleen de plaats, bijvoorbeeld “Tennispark bij jou in de buurt”. Laat het leeg als je nog geen baan hebt, dan denkt de trainer mee.',
                      )}
                    </p>
                  </div>

                  <fieldset>
                    <legend className="text-[13px] font-medium text-ink">{t('Binnen of buiten trainen?')}</legend>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                      {t('Wil je de training op een overdekte baan? De trainer zoekt een binnenbaan in de buurt en boekt die.')}
                    </p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                      {COURT_OPTIONS.map((option) => {
                        const active = form.courtType === option.value
                        return (
                          <label
                            key={option.value}
                            className={cx(
                              'choice-card cursor-pointer rounded-field border px-3 py-2.5 text-center text-[13px] transition-[border-color,background-color,color] duration-150',
                              active
                                ? 'border-court bg-court text-white'
                                : 'border-line bg-surface text-ink-soft hover:border-line-strong',
                            )}
                          >
                            <input
                              type="radio"
                              name="courtType"
                              value={option.value}
                              checked={active}
                              onChange={() => update('courtType', option.value)}
                              className="sr-only"
                            />
                            {t(option.label)}
                          </label>
                        )
                      })}
                    </div>
                    {errors.courtType ? (
                      <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-clay-deep">
                        <AlertCircle className="size-3.5" aria-hidden />
                        {t(errors.courtType)}
                      </p>
                    ) : null}
                  </fieldset>

                  <div>
                    <p className="text-[13px] font-medium text-ink">{t('Voorkeursdag')}</p>
                    <div className="mt-2">
                      <DatePicker
                        value={form.preferredDate}
                        onChange={(value) => update('preferredDate', value)}
                        error={errors.preferredDate ? t(errors.preferredDate) : undefined}
                        describedBy={errors.preferredDate ? 'preferred-date-error' : undefined}
                      />
                    </div>
                    {errors.preferredDate ? (
                      <p id="preferred-date-error" className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-clay-deep">
                        <AlertCircle className="size-3.5" aria-hidden />
                        {t(errors.preferredDate)}
                      </p>
                    ) : null}
                  </div>

                  <fieldset>
                    <legend className="text-[13px] font-medium text-ink">{t('Voorkeursmoment')}</legend>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {SLOT_OPTIONS.map((option) => {
                        const active = form.preferredSlot === option.value
                        return (
                          <label
                            key={option.value}
                            className={cx(
                              'choice-card cursor-pointer rounded-field border px-3 py-2.5 text-center text-[13px] transition-[border-color,background-color,color] duration-150',
                              active
                                ? 'border-court bg-court text-white'
                                : 'border-line bg-surface text-ink-soft hover:border-line-strong',
                            )}
                          >
                            <input
                              type="radio"
                              name="preferredSlot"
                              value={option.value}
                              checked={active}
                              onChange={() => update('preferredSlot', option.value)}
                              className="sr-only"
                            />
                            {t(option.label)}
                          </label>
                        )
                      })}
                    </div>
                    {errors.preferredSlot ? (
                      <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-clay-deep">
                        <AlertCircle className="size-3.5" aria-hidden />
                        {t(errors.preferredSlot)}
                      </p>
                    ) : null}
                  </fieldset>

                  <Callout>
                    <span className="flex items-start gap-2">
                      <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                      {t(
                        'Je geeft door waar je wilt spelen. De trainer boekt de baan, jij hoeft niets te reserveren en betaalt vooraf niets; de trainer bevestigt het moment en laat weten waar je terechtkomt.',
                      )}
                    </span>
                  </Callout>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <TextField
                      id="contactName"
                      label={isMinor ? t('Naam ouder of verzorger') : t('Naam contactpersoon')}
                      required
                      autoComplete="name"
                      value={form.contactName}
                      onChange={(event) => update('contactName', event.target.value)}
                      error={errors.contactName ? t(errors.contactName) : undefined}
                    />
                    <TextField
                      id="contactEmail"
                      label={t('E-mailadres')}
                      required
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={form.contactEmail}
                      onChange={(event) => update('contactEmail', event.target.value)}
                      error={errors.contactEmail ? t(errors.contactEmail) : undefined}
                      hint={t('Hierop neemt de trainer contact op.')}
                    />
                  </div>
                  <TextField
                    id="contactPhone"
                    label={t('Telefoonnummer')}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.contactPhone}
                    onChange={(event) => update('contactPhone', event.target.value)}
                    error={errors.contactPhone ? t(errors.contactPhone) : undefined}
                    hint={t('Optioneel, handig als de trainer je snel wil bereiken.')}
                  />
                  <TextAreaField
                    id="message"
                    label={t('Toelichting')}
                    value={form.message}
                    onChange={(event) => update('message', event.target.value)}
                    error={errors.message ? t(errors.message) : undefined}
                    hint={t('Optioneel: iets over niveau, beschikbaarheid of een vraag. Maximaal 1000 tekens.')}
                    maxLength={1000}
                  />

                  {isMinor ? (
                    <Checkbox
                      id="isGuardian"
                      label={t('Ik ben de ouder of verzorger van deze leerling en mag deze aanvraag doen.')}
                      checked={form.isGuardian}
                      onChange={(event) => update('isGuardian', event.target.checked)}
                      error={errors.isGuardian ? t(errors.isGuardian) : undefined}
                    />
                  ) : null}

                  <Checkbox
                    id="privacyAccepted"
                    label={
                      <>
                        {t('Ik ga akkoord met de')}{' '}
                        <a
                          href={href('/privacy')}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-clay underline underline-offset-2"
                        >
                          {t('privacyverklaring')}
                        </a>
                        .
                      </>
                    }
                    description={t('Je gegevens worden alleen gebruikt om deze aanvraag te behandelen.')}
                    checked={form.privacyAccepted}
                    onChange={(event) => update('privacyAccepted', event.target.checked)}
                    error={errors.privacyAccepted ? t(errors.privacyAccepted) : undefined}
                  />

                  <div className="rounded-card border border-line bg-surface p-4">
                    <p className="text-[11.5px] uppercase tracking-[0.12em] text-faint">{t('Controleer je aanvraag')}</p>
                    <dl className="mt-3 space-y-2 text-[13px]">
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('Soort')}</dt>
                        <dd className="font-medium text-ink">{t(REQUEST_TYPES[form.type].short)}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('Training')}</dt>
                        <dd className="text-right font-medium text-ink">{selectedProgramme?.title ?? '-'}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('Wie')}</dt>
                        <dd className="text-right font-medium text-ink">
                          {form.participants.length === 1
                            ? `${clean(form.participants[0]?.name ?? '') || '-'}${
                                form.participants[0]?.age
                                  ? ` · ${t('{age} jaar', { age: form.participants[0].age })}`
                                  : ''
                              }`
                            : t('{count} personen', { count: form.participants.length })}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('Baan')}</dt>
                        <dd className="text-right font-medium text-ink">{clean(form.locationName) || '-'}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('Binnen of buiten')}</dt>
                        <dd className="text-right font-medium text-ink">{t(COURT_LABELS[form.courtType] ?? '-')}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('Voorkeursdag')}</dt>
                        <dd className="text-right font-medium capitalize text-ink">{dateLong(form.preferredDate, lang)}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('Moment')}</dt>
                        <dd className="text-right font-medium text-ink">
                          {form.preferredSlot
                            ? t(SLOT_OPTIONS.find((option) => option.value === form.preferredSlot)?.label ?? '-')
                            : '-'}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-3 flex flex-wrap gap-3 border-t border-line pt-3 text-[12.5px]">
                      <button type="button" onClick={() => goToStep(0)} className="inline-flex items-center gap-1 text-muted hover:text-ink">
                        <Pencil className="size-3" aria-hidden />
                        {t('Keuze')}
                      </button>
                      <button type="button" onClick={() => goToStep(1)} className="inline-flex items-center gap-1 text-muted hover:text-ink">
                        <Pencil className="size-3" aria-hidden />
                        {t('Wie')}
                      </button>
                      <button type="button" onClick={() => goToStep(2)} className="inline-flex items-center gap-1 text-muted hover:text-ink">
                        <Pencil className="size-3" aria-hidden />
                        {t('Moment')}
                      </button>
                    </div>
                  </div>

                  <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(event) => setForm((prev) => ({ ...prev, website: event.target.value }))}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
              <button
                type="button"
                onClick={back}
                disabled={step === 0 || sending}
                className={cx(
                  'inline-flex min-h-10 items-center gap-1.5 rounded-field px-3 py-2 text-[13px] font-medium transition-colors',
                  step === 0 ? 'invisible' : 'text-muted hover:text-ink',
                )}
              >
                <ArrowLeft className="size-3.5" aria-hidden />
                {t('Vorige')}
              </button>

              {step < STEPS.length - 1 ? (
                <Button variant="primary" size="lg" onClick={next} disabled={programmes.length === 0}>
                  {t('Verder')}
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
              ) : (
                <Button variant="primary" size="lg" onClick={submit} loading={sending}>
                  {sending ? t('Versturen…') : t('Aanvraag versturen')}
                  {!sending ? <ArrowRight className="size-4" aria-hidden /> : null}
                </Button>
              )}
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-card border border-line bg-surface p-5">
              <p className="text-[11.5px] uppercase tracking-[0.12em] text-faint">{t('Jouw aanvraag')}</p>
              <dl className="mt-4 space-y-3 text-[13px]">
                <div>
                  <dt className="text-faint">{t('Soort')}</dt>
                  <dd className="mt-0.5 font-medium text-ink">{t(REQUEST_TYPES[form.type].short)}</dd>
                </div>
                <div>
                  <dt className="text-faint">{t('Training')}</dt>
                  <dd className="mt-0.5 font-medium text-ink">{selectedProgramme?.title ?? t('Nog niet gekozen')}</dd>
                </div>
                <div>
                  <dt className="text-faint">{t('Deelnemers')}</dt>
                  <dd className="mt-0.5 font-medium text-ink">
                    {form.participants.length === 1
                      ? t('1 persoon')
                      : t('{count} personen', { count: form.participants.length })}
                  </dd>
                  {form.participants.some((person) => clean(person.name)) ? (
                    <dd className="mt-1 text-[12.5px] leading-relaxed text-muted">
                      {form.participants
                        .map((person) => clean(person.name))
                        .filter(Boolean)
                        .join(', ')}
                    </dd>
                  ) : null}
                </div>
                <div>
                  <dt className="text-faint">{t('Baan')}</dt>
                  <dd className="mt-0.5 font-medium text-ink">{clean(form.locationName) || t('Nog niet ingevuld')}</dd>
                </div>
                <div>
                  <dt className="text-faint">{t('Binnen of buiten')}</dt>
                  <dd className="mt-0.5 font-medium text-ink">{t(COURT_LABELS[form.courtType] ?? 'Geen voorkeur')}</dd>
                </div>
                <div>
                  <dt className="text-faint">{t('Voorkeursdag')}</dt>
                  <dd className="mt-0.5 font-medium capitalize text-ink">
                    {form.preferredDate ? dateLong(form.preferredDate, lang) : t('Nog niet gekozen')}
                  </dd>
                </div>
                <div>
                  <dt className="text-faint">{t('Moment')}</dt>
                  <dd className="mt-0.5 font-medium text-ink">
                    {form.preferredSlot
                      ? t(SLOT_OPTIONS.find((option) => option.value === form.preferredSlot)?.label ?? 'Nog niet gekozen')
                      : t('Nog niet gekozen')}
                  </dd>
                </div>
              </dl>
              <div className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-[12px] leading-relaxed text-muted">
                <CalendarDays className="mt-0.5 size-3.5 shrink-0 text-faint" aria-hidden />
                {t('Een voorkeur is geen bevestiging. De trainer neemt contact op over het definitieve moment.')}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
