import { useEffect, useRef, useState } from 'react'
import { Link } from '../../i18n/router'
import { useHref, useT } from '../../i18n/core'
import { AlertCircle, ArrowLeft, ArrowRight, CalendarDays, Check, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'

import type { MessageInput } from '../../shared/types'
import type { Errors } from '../../shared/validation'
import { validateMessage } from '../../shared/validation'
import { site, telHref, whatsappHref } from '../../site'
import { ApiError, submitMessage } from '../lib/api'
import { PageMeta } from '../components/PageMeta'
import {
  Button,
  buttonClass,
  Callout,
  Checkbox,
  PlaceholderNotice,
  TextAreaField,
  TextField,
  WhatsAppIcon,
} from '../components/ui'
import { cx } from '../lib/cx'

const EMPTY: MessageInput & { website: string } = {
  name: '',
  email: '',
  phone: '',
  subject: 'Bericht',
  body: '',
  privacyAccepted: false,
  website: '',
}

function subjectFromBody(body: string) {
  const line = body.trim().split('\n')[0]?.trim() ?? ''
  return (line || 'Bericht').slice(0, 120)
}

export function Contact() {
  const t = useT()
  const href = useHref()
  const [form, setForm] = useState<MessageInput & { website: string }>(EMPTY)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [reference, setReference] = useState<string | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const alertRef = useRef<HTMLDivElement>(null)

  /* Op mobiel staat de nieuwe stap onder de knop die je net indrukte. Zet de kop
     daarom bovenaan in beeld en in de focus, zodat je niet midden in het formulier
     belandt en een schermlezer de stap voorleest. */
  useEffect(() => {
    if (step === 0) return
    const frame = window.requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true })
      headingRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [step])

  const update = <K extends keyof MessageInput>(key: K, value: MessageInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const stepFields = step === 0 ? ['body'] : ['name', 'email', 'phone', 'privacyAccepted']
  const stepErrors = Object.fromEntries(Object.entries(errors).filter(([key]) => stepFields.includes(key)))

  function focusAlert() {
    window.requestAnimationFrame(() => {
      alertRef.current?.focus()
      alertRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    })
  }

  function applyErrors(next: Errors) {
    setErrors(next)
    const firstKey = Object.keys(next)[0]
    if (firstKey) {
      setStep(stepFields.includes(firstKey) ? step : 1)
      focusAlert()
    }
  }

  async function send() {
    const payload = { ...form, subject: subjectFromBody(form.body) }
    const result = validateMessage(payload)
    if (!result.ok) {
      applyErrors(result.errors)
      return
    }
    setSending(true)
    setServerError(null)
    try {
      const response = await submitMessage(payload)
      setReference(response.message.reference)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      if (error instanceof ApiError && error.errors) applyErrors(error.errors)
      else
        setServerError(
          error instanceof ApiError
            ? error.message
            : t('Je bericht kon niet worden verstuurd. Controleer je verbinding en probeer het opnieuw.'),
        )
    } finally {
      setSending(false)
    }
  }

  const tabs = [t('Je bericht'), t('Jouw gegevens')]

  return (
    <>
      <PageMeta
        title={t('Contact')}
        description={t(
          'Neem contact op met tennisschool {name}. Stel je vraag over trainingen, clinics, scholen of bedrijven.',
          { name: site.name },
        )}
      />

      <section className="container-page pt-10 sm:pt-14">
        <div className="max-w-[62ch]">
          <h1 className="font-display text-[clamp(2.1rem,4.6vw,3.2rem)] font-semibold leading-[1] tracking-[-0.042em]">
            {t('Stel je vraag')}
          </h1>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
            {t(
              'Vraag over het aanbod, een clinic voor een groep of iets anders? Stuur een bericht; je krijgt antwoord per e-mail of telefoon. Voor een training plan je direct een moment in de agenda.',
            )}
          </p>
        </div>
      </section>

      <section className="container-page mt-10">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
          <div>
            {reference ? (
              <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-court-tint px-3 py-1 text-[12px] font-medium text-court">
                  <CheckCircle2 className="size-3.5" aria-hidden />
                  {t('Bericht ontvangen')}
                </span>
                <h2 className="mt-4 font-display text-[clamp(1.5rem,2.8vw,2rem)] font-semibold tracking-[-0.035em]">
                  {t('Bedankt, je bericht staat bij de trainer.')}
                </h2>
                <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-muted">
                  {t(
                    'De trainer leest je bericht en neemt contact op via het opgegeven e-mailadres of telefoonnummer. Er is geen automatische bevestigingsmail verstuurd; bewaar je referentie.',
                  )}
                </p>
                <p className="mt-5 text-[11.5px] uppercase tracking-[0.12em] text-faint">{t('Referentie')}</p>
                <p className="font-display text-[24px] font-semibold tabular display-tracking-wide">{reference}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setReference(null)
                      setForm(EMPTY)
                      setStep(0)
                      setErrors({})
                    }}
                    className={buttonClass('secondary', 'md')}
                  >
                    {t('Nieuw bericht')}
                  </button>
                  <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md')}>
                    {t('Plan je training')}
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-card border border-line bg-surface p-5 sm:p-7">
                <div className="sm:hidden">
                  <div className="flex items-baseline justify-between gap-3 text-[12.5px]">
                    <span className="font-semibold text-ink">
                      {t('Stap {step} van {total}', { step: step + 1, total: 2 })} · {tabs[step]}
                    </span>
                    <span className="tabular text-faint">{step === 0 ? '50%' : '100%'}</span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full rounded-full bg-court transition-[width] duration-300 ease-out"
                      style={{ width: step === 0 ? '50%' : '100%' }}
                    />
                  </div>
                </div>

                <nav aria-label={t('Voortgang')} className="hidden sm:block">
                  <ol className="flex items-center gap-5 border-b border-line pb-4 text-[12.5px]">
                    {tabs.map((label, index) => (
                      <li key={label} aria-current={index === step ? 'step' : undefined}>
                        <button
                          type="button"
                          disabled={index > step}
                          onClick={() => index < step && setStep(index)}
                          className={cx(
                            'flex min-h-10 items-center gap-2 rounded-full px-1 py-1',
                            index === step ? 'font-semibold text-ink' : index < step ? 'text-muted hover:text-ink' : 'text-faint',
                          )}
                        >
                          <span
                            className={cx(
                              'grid size-5 place-items-center rounded-full border text-[11px] tabular',
                              index === step
                                ? 'border-court bg-court text-white'
                                : index < step
                                  ? 'border-court/30 bg-court-tint text-court'
                                  : 'border-line text-faint',
                            )}
                            aria-hidden
                          >
                            {index < step ? <Check className="size-3" /> : index + 1}
                          </span>
                          {label}
                        </button>
                      </li>
                    ))}
                  </ol>
                </nav>

                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-5 scroll-mt-28 font-display text-[20px] font-semibold tracking-[-0.03em] outline-none"
                >
                  {step === 0 ? t('Schrijf je vraag') : t('Hoe kan de trainer je bereiken?')}
                </h2>

                {Object.keys(stepErrors).length > 0 ? (
                  <div
                    ref={alertRef}
                    tabIndex={-1}
                    role="alert"
                    className="mt-4 scroll-mt-28 rounded-field border border-clay/30 bg-clay-tint/60 px-4 py-3 text-[13px] text-clay-deep outline-none"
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
                  <div className="mt-4">
                    <Callout tone="warn">{serverError}</Callout>
                  </div>
                ) : null}

                {step === 0 ? (
                  <div className="mt-5 space-y-5">
                    <TextAreaField
                      id="body"
                      label={t('Je bericht')}
                      required
                      value={form.body}
                      onChange={(event) => update('body', event.target.value)}
                      error={errors.body ? t(errors.body) : undefined}
                      hint={t(
                        'Minimaal 10 tekens, maximaal 2000. Vermeld bij een clinic het aantal deelnemers en de gewenste periode.',
                      )}
                      maxLength={2000}
                      rows={6}
                    />
                  </div>
                ) : (
                  <div className="mt-5 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField
                        id="name"
                        label={t('Naam')}
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) => update('name', event.target.value)}
                        error={errors.name ? t(errors.name) : undefined}
                      />
                      <TextField
                        id="email"
                        label={t('E-mailadres')}
                        required
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(event) => update('email', event.target.value)}
                        error={errors.email ? t(errors.email) : undefined}
                      />
                    </div>
                    <TextField
                      id="phone"
                      label={t('Telefoonnummer')}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(event) => update('phone', event.target.value)}
                      error={errors.phone ? t(errors.phone) : undefined}
                      hint={t('Optioneel.')}
                    />
                    <div className="rounded-field border border-line bg-paper/60 p-4 text-[13px]">
                      <p className="text-[11.5px] uppercase tracking-[0.12em] text-faint">{t('Je bericht')}</p>
                      <p className="mt-2 line-clamp-4 whitespace-pre-line leading-relaxed text-muted">{form.body || '-'}</p>
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-medium text-clay hover:text-clay-deep"
                      >
                        <ArrowLeft className="size-3" aria-hidden />
                        {t('Aanpassen')}
                      </button>
                    </div>
                    <Checkbox
                      id="contact-privacy"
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
                      checked={form.privacyAccepted}
                      onChange={(event) => update('privacyAccepted', event.target.checked)}
                      error={errors.privacyAccepted ? t(errors.privacyAccepted) : undefined}
                    />
                  </div>
                )}

                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="website-message">Website</label>
                  <input
                    id="website-message"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(event) => setForm((prev) => ({ ...prev, website: event.target.value }))}
                  />
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className={cx(
                      'inline-flex min-h-10 items-center gap-1.5 rounded-full px-2 text-[13px] font-medium',
                      step === 0 ? 'invisible' : 'text-muted hover:text-ink',
                    )}
                  >
                    <ArrowLeft className="size-3.5" aria-hidden />
                    {t('Vorige')}
                  </button>
                  {step === 0 ? (
                    <Button
                      size="md"
                      onClick={() => {
                        const nextErrors: Errors = {}
                        if (form.body.trim().length < 10) {
                          nextErrors.body = t('Schrijf je vraag in minimaal 10 tekens.')
                        }
                        setErrors(nextErrors)
                        if (Object.keys(nextErrors).length > 0) {
                          focusAlert()
                          return
                        }
                        setStep(1)
                      }}
                    >
                      {t('Verder')}
                      <ArrowRight className="size-4" aria-hidden />
                    </Button>
                  ) : (
                    <Button size="lg" onClick={send} loading={sending}>
                      {sending ? t('Versturen…') : t('Bericht versturen')}
                      {!sending ? <ArrowRight className="size-4" aria-hidden /> : null}
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <div className="rounded-card border border-line bg-surface p-5">
              <h2 className="text-[13px] font-medium text-ink">{t('Direct contact')}</h2>
              <dl className="mt-4 space-y-4 text-[13.5px]">
                <div className="flex gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
                  <div>
                    <dt className="text-[11.5px] text-faint">{t('E-mail')}</dt>
                    <dd className="mt-0.5 break-all text-ink">
                      <PlaceholderNotice value={site.email} />
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
                  <div>
                    <dt className="text-[11.5px] text-faint">{t('Telefoon')}</dt>
                    <dd className="mt-0.5 text-ink">
                      <a href={telHref} className="transition-colors duration-150 hover:text-clay">
                        {site.phone}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
                  <div>
                    <dt className="text-[11.5px] text-faint">WhatsApp</dt>
                    <dd className="mt-0.5 text-ink">
                      <a
                        href={whatsappHref()}
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors duration-150 hover:text-clay"
                      >
                        {t('Stuur een berichtje')}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
                  <div>
                    <dt className="text-[11.5px] text-faint">{t('Werkgebied')}</dt>
                    <dd className="mt-0.5 text-ink">
                      <PlaceholderNotice value={t(site.region)} />
                    </dd>
                  </div>
                </div>
              </dl>
              <p className="mt-4 border-t border-line pt-3 text-[12.5px] leading-relaxed text-muted">{t(site.responsePromise)}</p>
            </div>

            <div className="rounded-card border border-court/20 bg-court-tint/50 p-5">
              <div className="flex items-center gap-2 text-[12px] font-medium text-court">
                <CalendarDays className="size-3.5" aria-hidden />
                {t('Direct een training aanvragen')}
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                {t(
                  'Geef in het aanvraagformulier door met hoeveel personen je komt, wie er meespeelt en waar je wilt trainen. De trainer boekt de baan.',
                )}
              </p>
              <Link to="/aanvragen?type=proefles" className={buttonClass('dark', 'md', 'mt-4 w-full')}>
                {t('Naar het formulier')}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
