import { site } from '../site'
import type { ConfirmationEmail, Participant } from '../shared/types'
import type { Env } from './env'

/**
 * Bevestigingsmail na een aanvraag.
 *
 * Versturen gaat via de HTTP-API van Resend, zodat er geen SDK of Node-runtime
 * nodig is. Zonder RESEND_API_KEY verstuurt de site niets en zegt de bevestiging
 * op het scherm dat er geen mail is verstuurd; lokaal werkt alles dus gewoon.
 */

export type MailLocale = 'nl' | 'en' | 'de'

export type RequestMail = {
  reference: string
  type: 'proefles' | 'inschrijving'
  programmeTitle: string
  participants: Participant[]
  locationName: string | null
  courtType: string | null
  preferredDate: string | null
  preferredSlot: string | null
  contactName: string
  contactEmail: string
  locale: string
}

export function normalizeLocale(value: unknown): MailLocale {
  const code = typeof value === 'string' ? value.toLowerCase().slice(0, 2) : ''
  return code === 'en' || code === 'de' ? code : 'nl'
}

const COPY: Record<
  MailLocale,
  {
    subject: (reference: string) => string
    greeting: (name: string) => string
    intro: string
    reference: string
    kind: string
    training: string
    who: string
    court: string
    day: string
    slot: string
    nextTitle: string
    next: string
    questions: string
    kinds: Record<'proefles' | 'inschrijving', string>
    courts: Record<string, string>
    slots: Record<string, string>
    none: string
  }
> = {
  nl: {
    subject: (reference) => `Je aanvraag ${reference} is ontvangen`,
    greeting: (name) => `Hallo ${name},`,
    intro: 'Je aanvraag is binnen bij de tennisschool. Hieronder staat wat je hebt doorgegeven.',
    reference: 'Aanvraagnummer',
    kind: 'Soort',
    training: 'Training',
    who: 'Deelnemer',
    court: 'Baan',
    day: 'Voorkeursdag',
    slot: 'Voorkeursmoment',
    nextTitle: 'Wat gebeurt er nu?',
    next: `De trainer bekijkt je aanvraag en neemt binnen één werkdag contact op over de indeling, de baan en het definitieve moment. Je voorkeursdag is nog geen bevestigde afspraak.`,
    questions: `Vragen? Antwoord op deze e-mail of bel ${site.phone}. Noem je aanvraagnummer erbij.`,
    kinds: { proefles: 'Training', inschrijving: 'Inschrijving' },
    courts: { binnen: 'Binnenbaan (overdekt)', buiten: 'Buitenbaan', geen_voorkeur: 'Geen voorkeur' },
    slots: { ochtend: 'Ochtend', middag: 'Middag', avond: 'Avond', geen_voorkeur: 'Geen voorkeur' },
    none: 'Nog niet bekend',
  },
  en: {
    subject: (reference) => `Your request ${reference} has been received`,
    greeting: (name) => `Hello ${name},`,
    intro: 'Your request has arrived at the tennis school. Below is what you sent us.',
    reference: 'Request number',
    kind: 'Type',
    training: 'Training',
    who: 'Participant',
    court: 'Court',
    day: 'Preferred day',
    slot: 'Preferred time',
    nextTitle: 'What happens next?',
    next: 'The coach reviews your request and contacts you within one working day about the group, the court and the final time. Your preferred day is not a confirmed appointment yet.',
    questions: `Questions? Reply to this email or call ${site.phone}. Mention your request number.`,
    kinds: { proefles: 'Training', inschrijving: 'Enrolment' },
    courts: { binnen: 'Indoor court', buiten: 'Outdoor court', geen_voorkeur: 'No preference' },
    slots: { ochtend: 'Morning', middag: 'Afternoon', avond: 'Evening', geen_voorkeur: 'No preference' },
    none: 'Not known yet',
  },
  de: {
    subject: (reference) => `Deine Anfrage ${reference} ist eingegangen`,
    greeting: (name) => `Hallo ${name},`,
    intro: 'Deine Anfrage ist bei der Tennisschule eingegangen. Unten steht, was du übermittelt hast.',
    reference: 'Anfragenummer',
    kind: 'Art',
    training: 'Training',
    who: 'Teilnehmer',
    court: 'Platz',
    day: 'Wunschtag',
    slot: 'Wunschzeit',
    nextTitle: 'Wie geht es weiter?',
    next: 'Der Trainer prüft deine Anfrage und meldet sich innerhalb eines Werktags zu Einteilung, Platz und endgültigem Termin. Dein Wunschtag ist noch keine bestätigte Verabredung.',
    questions: `Fragen? Antworte auf diese E-Mail oder rufe ${site.phone} an. Nenne dabei deine Anfragenummer.`,
    kinds: { proefles: 'Training', inschrijving: 'Anmeldung' },
    courts: { binnen: 'Hallenplatz', buiten: 'Außenplatz', geen_voorkeur: 'Keine Präferenz' },
    slots: { ochtend: 'Morgen', middag: 'Nachmittag', avond: 'Abend', geen_voorkeur: 'Keine Präferenz' },
    none: 'Noch nicht bekannt',
  },
}

const INTL_LOCALE: Record<MailLocale, string> = { nl: 'nl-NL', en: 'en-GB', de: 'de-DE' }

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Datum als "3 december 2026", zonder tijdzone-verschuiving. */
function formatDate(value: string | null, locale: MailLocale): string | null {
  const match = value ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(value) : null
  if (!match) return null
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])))
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(date)
}

function participantLine(participants: Participant[]): string {
  return participants
    .map((person) => {
      const age = person.age === null ? '' : ` (${person.age})`
      return `${person.name}${age}`
    })
    .join(', ')
}

/** Bouwt de bevestigingsmail; los van het versturen, zodat hij te controleren is. */
export function buildRequestConfirmation(mail: RequestMail): { subject: string; html: string; text: string } {
  const locale = normalizeLocale(mail.locale)
  const copy = COPY[locale]
  const day = formatDate(mail.preferredDate, locale)
  const rows: { label: string; value: string }[] = [
    { label: copy.reference, value: mail.reference },
    { label: copy.kind, value: copy.kinds[mail.type] },
    { label: copy.training, value: mail.programmeTitle },
    { label: copy.who, value: participantLine(mail.participants) },
    {
      label: copy.court,
      value: [
        mail.locationName || '',
        copy.courts[mail.courtType ?? 'geen_voorkeur'] ?? copy.courts.geen_voorkeur,
      ]
        .filter(Boolean)
        .join(' · '),
    },
    { label: copy.day, value: day ?? copy.none },
    { label: copy.slot, value: copy.slots[mail.preferredSlot ?? 'geen_voorkeur'] ?? copy.slots.geen_voorkeur },
  ]

  const text = [
    copy.greeting(mail.contactName),
    '',
    copy.intro,
    '',
    ...rows.map((row) => `${row.label}: ${row.value}`),
    '',
    copy.nextTitle,
    copy.next,
    '',
    copy.questions,
    '',
    site.slogan,
    `Tennisschool ${site.name}`,
    `${site.address}, ${site.postalCity}`,
    site.url,
  ].join('\n')

  const html = `<!doctype html>
<html lang="${locale}">
  <body style="margin:0;padding:0;background:#f2f4ee;color:#123f2d;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;">
    <div style="max-width:560px;margin:0 auto;padding:28px 18px 36px;">
      <p style="margin:0 0 18px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#5b6b5f;">TENNISSCHOOL</p>
      <div style="border-radius:24px;background:#ffffff;padding:26px 24px;border:1px solid #dfe4d8;">
        <h1 style="margin:0 0 14px;font-size:22px;line-height:1.25;color:#123f2d;">${escapeHtml(copy.subject(mail.reference))}</h1>
        <p style="margin:0 0 18px;font-size:15px;line-height:1.6;">${escapeHtml(copy.greeting(mail.contactName))}</p>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#3c4a3f;">${escapeHtml(copy.intro)}</p>
        <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rows
            .map(
              (row) => `<tr>
            <td style="padding:9px 12px 9px 0;color:#5b6b5f;vertical-align:top;white-space:nowrap;">${escapeHtml(row.label)}</td>
            <td style="padding:9px 0;font-weight:600;color:#123f2d;">${escapeHtml(row.value)}</td>
          </tr>`,
            )
            .join('\n          ')}
        </table>
        <div style="margin:22px 0 0;border-top:1px solid #e6eadd;padding-top:18px;">
          <p style="margin:0 0 6px;font-size:14px;font-weight:600;">${escapeHtml(copy.nextTitle)}</p>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#3c4a3f;">${escapeHtml(copy.next)}</p>
        </div>
        <p style="margin:18px 0 0;font-size:14px;line-height:1.6;color:#3c4a3f;">${escapeHtml(copy.questions)}</p>
      </div>
      <p style="margin:20px 4px 0;font-size:13px;line-height:1.6;color:#5b6b5f;">
        ${escapeHtml(site.slogan)}<br />
        Tennisschool ${escapeHtml(site.name)}<br />
        ${escapeHtml(site.address)}, ${escapeHtml(site.postalCity)}<br />
        <a href="${site.url}" style="color:#123f2d;">${escapeHtml(site.url.replace('https://', ''))}</a>
      </p>
    </div>
  </body>
</html>`

  return { subject: copy.subject(mail.reference), html, text }
}

/**
 * Verstuurt de bevestiging. Geeft terug wat er is gebeurd, zodat het scherm
 * eerlijk kan zeggen of er een mail onderweg is.
 */
export async function sendRequestConfirmation(env: Env, mail: RequestMail): Promise<ConfirmationEmail> {
  const key = env.RESEND_API_KEY?.trim()
  if (!key) return 'unavailable'

  const { subject, html, text } = buildRequestConfirmation(mail)
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: env.MAIL_FROM?.trim() || `Tennisschool ${site.name} <bevestiging@tennisschoolvandenbroek.nl>`,
        to: [mail.contactEmail],
        reply_to: site.email,
        subject,
        html,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) {
      const detail = (await response.text().catch(() => '')).slice(0, 300)
      console.error('Bevestigingsmail niet verstuurd', response.status, detail)
      return 'failed'
    }
    return 'sent'
  } catch (error) {
    console.error('Bevestigingsmail niet verstuurd', error)
    return 'failed'
  }
}
