import type { Level, MessageInput, RequestInput, RequestType } from './types'

export type Errors = Record<string, string>

export type Validated<T> = { ok: true; value: T } | { ok: false; errors: Errors }

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i
const PHONE = /^[0-9+()\s.-]{6,25}$/

export const EXPERIENCE_OPTIONS = [
  { value: 'nog_nooit', label: 'Nog nooit tennis gespeeld' },
  { value: 'beginnend', label: 'Net begonnen' },
  { value: 'gemiddeld', label: 'Speel al een tijdje' },
  { value: 'gevorderd', label: 'Ervaren speler' },
] as const

export const COURT_OPTIONS = [
  { value: 'binnen', label: 'Binnenbaan (overdekt)' },
  { value: 'buiten', label: 'Buitenbaan' },
  { value: 'geen_voorkeur', label: 'Geen voorkeur' },
] as const

export const SLOT_OPTIONS = [
  { value: 'ochtend', label: 'Ochtend' },
  { value: 'middag', label: 'Middag' },
  { value: 'avond', label: 'Avond' },
  { value: 'geen_voorkeur', label: 'Geen voorkeur' },
] as const

export const REQUEST_TYPES: Record<RequestType, { label: string; short: string; blurb: string }> = {
  proefles: {
    label: 'Plan je training',
    short: 'Training',
    blurb: 'Een training op de baan die jij kiest.',
  },
  inschrijving: {
    label: 'Inschrijven voor een training',
    short: 'Inschrijving',
    blurb: 'Direct een plek aanvragen in een van de trainingen.',
  },
}

export function clean(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : ''
}

export function cleanMultiline(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').trim() : ''
}

export function isEmail(value: string): boolean {
  return EMAIL.test(value)
}

/** YYYY-MM-DD in de lokale kalender, zonder tijdzone-verschuiving. */
export function toDateValue(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function parseDateValue(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  if (date.getMonth() !== Number(match[2]) - 1 || date.getDate() !== Number(match[3])) return null
  return date
}

export function startOfToday(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

export const MAX_PARTICIPANTS = 6

export type ValidatedParticipant = { name: string; age: number | null; experience: string }

export function validateRequest(input: RequestInput): Validated<{
  type: RequestType
  programmeId: string
  participants: ValidatedParticipant[]
  locationName: string
  courtType: string
  preferredDate: string
  preferredSlot: string
  message: string | null
  contactName: string
  contactEmail: string
  contactPhone: string | null
  isGuardian: boolean
  privacyAccepted: boolean
}> {
  const errors: Errors = {}
  const type = input.type === 'inschrijving' ? 'inschrijving' : input.type === 'proefles' ? 'proefles' : null
  if (!type) errors.type = 'Kies of je een training wilt plannen of je wilt inschrijven.'

  const programmeId = clean(input.programmeId)
  if (!programmeId) errors.programmeId = 'Kies een training uit het aanbod.'

  const list = Array.isArray(input.participants) ? input.participants : []
  const participants: ValidatedParticipant[] = []
  if (list.length === 0) errors.participants = 'Geef aan met hoeveel personen je komt tennissen.'
  else if (list.length > MAX_PARTICIPANTS) {
    errors.participants = `Vul maximaal ${MAX_PARTICIPANTS} personen in; voor een grotere groep kun je contact opnemen.`
  }
  list.slice(0, MAX_PARTICIPANTS).forEach((person, index) => {
    const name = clean(person?.name)
    if (name.length < 2) errors[`participants.${index}.name`] = 'Vul de naam van deze persoon in.'
    else if (name.length > 80) errors[`participants.${index}.name`] = 'Gebruik maximaal 80 tekens.'

    const rawAge = clean(person?.age)
    let age: number | null = null
    if (!rawAge) {
      errors[`participants.${index}.age`] = 'Vul de leeftijd in.'
    } else {
      const parsed = Number(rawAge)
      if (!Number.isInteger(parsed) || parsed < 3 || parsed > 100) {
        errors[`participants.${index}.age`] = 'Vul een leeftijd tussen 3 en 100 jaar in.'
      } else {
        age = parsed
      }
    }

    const experience = clean(person?.experience)
    if (!EXPERIENCE_OPTIONS.some((option) => option.value === experience)) {
      errors[`participants.${index}.experience`] = 'Kies de speelervaring van deze persoon.'
    }

    participants.push({ name, age, experience })
  })

  // De school heeft geen vaste trainingslocatie: de klant geeft zelf een baan of plaats door.
  const locationName = cleanMultiline(input.locationName)
  if (locationName.length > 160) errors.locationName = 'Gebruik maximaal 160 tekens voor de baan of locatie.'

  // Binnen of buiten: de klant mag ook geen voorkeur opgeven.
  const courtType = clean(input.courtType) || 'geen_voorkeur'
  if (!COURT_OPTIONS.some((option) => option.value === courtType)) {
    errors.courtType = 'Kies een binnenbaan, een buitenbaan of geen voorkeur.'
  }

  const preferredDate = clean(input.preferredDate)
  const parsedDate = parseDateValue(preferredDate)
  if (!preferredDate) {
    errors.preferredDate = 'Kies een gewenste startdatum in de agenda.'
  } else if (!parsedDate) {
    errors.preferredDate = 'Deze datum bestaat niet. Kies een datum in de agenda.'
  } else if (parsedDate.getTime() < startOfToday().getTime()) {
    errors.preferredDate = 'Kies een datum vanaf vandaag.'
  } else {
    const max = startOfToday()
    max.setDate(max.getDate() + 120)
    if (parsedDate.getTime() > max.getTime()) errors.preferredDate = 'Kies een datum binnen vier maanden.'
  }

  const preferredSlot = clean(input.preferredSlot)
  if (!SLOT_OPTIONS.some((option) => option.value === preferredSlot)) {
    errors.preferredSlot = 'Kies een voorkeursmoment of "Geen voorkeur".'
  }

  const message = cleanMultiline(input.message)
  if (message.length > 1000) errors.message = 'Gebruik maximaal 1000 tekens.'

  const contactName = clean(input.contactName)
  if (contactName.length < 2) errors.contactName = 'Vul de naam van de contactpersoon in.'
  else if (contactName.length > 80) errors.contactName = 'Gebruik maximaal 80 tekens.'

  const contactEmail = clean(input.contactEmail).toLowerCase()
  if (!contactEmail) errors.contactEmail = 'Vul een e-mailadres in.'
  else if (!isEmail(contactEmail) || contactEmail.length > 160) errors.contactEmail = 'Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.'

  const contactPhone = clean(input.contactPhone)
  if (contactPhone && !PHONE.test(contactPhone)) {
    errors.contactPhone = 'Vul een telefoonnummer met alleen cijfers, spaties of een +.'
  }

  const isGuardian = Boolean(input.isGuardian)
  if (participants.some((person) => person.age !== null && person.age < 18) && !isGuardian) {
    errors.isGuardian = 'Vul de gegevens van een ouder of verzorger in voor een deelnemer onder 18 jaar.'
  }

  if (!input.privacyAccepted) errors.privacyAccepted = 'Je moet akkoord gaan met de privacyverklaring.'

  if (Object.keys(errors).length > 0 || !type) return { ok: false, errors }

  return {
    ok: true,
    value: {
      type,
      programmeId,
      participants,
      locationName,
      courtType,
      preferredDate,
      preferredSlot,
      message: message || null,
      contactName,
      contactEmail,
      contactPhone: contactPhone || null,
      isGuardian,
      privacyAccepted: true,
    },
  }
}

export function validateMessage(input: MessageInput): Validated<{
  name: string
  email: string
  phone: string | null
  subject: string
  body: string
}> {
  const errors: Errors = {}
  const name = clean(input.name)
  if (name.length < 2) errors.name = 'Vul je naam in.'
  else if (name.length > 80) errors.name = 'Gebruik maximaal 80 tekens.'

  const email = clean(input.email).toLowerCase()
  if (!email) errors.email = 'Vul een e-mailadres in.'
  else if (!isEmail(email) || email.length > 160) errors.email = 'Vul een geldig e-mailadres in.'

  const phone = clean(input.phone)
  if (phone && !PHONE.test(phone)) errors.phone = 'Vul een telefoonnummer met alleen cijfers, spaties of een +.'

  const subject = clean(input.subject)
  if (subject.length < 3) errors.subject = 'Waar gaat je bericht over?'
  else if (subject.length > 120) errors.subject = 'Gebruik maximaal 120 tekens.'

  const body = cleanMultiline(input.body)
  if (body.length < 10) errors.body = 'Schrijf je vraag in minimaal 10 tekens.'
  else if (body.length > 2000) errors.body = 'Gebruik maximaal 2000 tekens.'

  if (!input.privacyAccepted) errors.privacyAccepted = 'Je moet akkoord gaan met de privacyverklaring.'

  if (Object.keys(errors).length > 0) return { ok: false, errors }
  return { ok: true, value: { name, email, phone: phone || null, subject, body } }
}

export const LEVEL_VALUES: Level[] = ['beginner', 'gevorderd', 'alle']
