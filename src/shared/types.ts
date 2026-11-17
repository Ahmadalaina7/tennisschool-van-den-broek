export type Audience = 'jeugd' | 'volwassenen' | 'scholen' | 'bedrijven' | 'alle'
export type Level = 'beginner' | 'gevorderd' | 'alle'
export type Format = 'groep' | 'prive' | 'duo' | 'clinic' | 'kamp' | 'proefles'

export type RequestType = 'proefles' | 'inschrijving'
export type RequestStatus = 'nieuw' | 'in_behandeling' | 'bevestigd' | 'afgewezen' | 'geannuleerd'
export type MessageStatus = 'nieuw' | 'in_behandeling' | 'afgehandeld'
/** Voorkeur van de klant: overdekte baan, buitenbaan of geen voorkeur. */
export type CourtType = 'binnen' | 'buiten' | 'geen_voorkeur'

export interface Programme {
  id: string
  slug: string
  title: string
  audience: Audience
  level: Level
  format: Format
  summary: string
  description: string
  /** Vaste trainingstijden, bijvoorbeeld "Woensdag 16:00–17:00 · zaterdag 10:00–11:00". */
  schedule: string | null
  durationMin: number | null
  priceCents: number | null
  priceNote: string | null
  sortOrder: number
  published: boolean
  createdAt: number
  updatedAt: number
}

export interface Coach {
  id: string
  name: string
  role: string | null
  bio: string | null
  qualifications: string | null
  published: boolean
  sortOrder: number
}

export interface Location {
  id: string
  name: string
  address: string | null
  city: string | null
  postcode: string | null
  accessNote: string | null
  published: boolean
  sortOrder: number
}

export interface Participant {
  name: string
  age: number | null
  /** Waarde uit EXPERIENCE_OPTIONS. */
  experience: string | null
}

export interface ParticipantInput {
  name: string
  age: string
  experience: string
}

export interface LessonRequest {
  id: string
  reference: string
  type: RequestType
  programmeId: string | null
  programmeTitle: string
  studentName: string
  studentAge: number | null
  experience: string | null
  /** Iedereen die meedoet; studentName/studentAge zijn de eerste deelnemer. */
  participants: Participant[]
  /** Baan of locatie die de klant zelf opgaf; mag leeg zijn. */
  locationId: string | null
  locationName: string | null
  /** Binnen- of buitenbaan; null als de klant geen voorkeur opgaf. */
  courtType: CourtType | null
  preferredDate: string | null
  preferredSlot: string | null
  message: string | null
  contactName: string
  contactEmail: string
  contactPhone: string | null
  isGuardian: boolean
  status: RequestStatus
  adminNote: string | null
  /** Of het seintje aan de trainer aankwam; null als er niets is geprobeerd. */
  trainerMailStatus: 'sent' | 'failed' | null
  createdAt: number
  updatedAt: number
  decidedAt: number | null
}

export interface RequestEvent {
  id: string
  requestId: string
  fromStatus: RequestStatus | null
  toStatus: RequestStatus
  note: string | null
  actorEmail: string | null
  createdAt: number
}

export interface ContactMessage {
  id: string
  reference: string
  name: string
  email: string
  phone: string | null
  subject: string
  body: string
  status: MessageStatus
  createdAt: number
  handledAt: number | null
}

export interface PublicContent {
  programmes: Programme[]
  coaches: Coach[]
  locations: Location[]
}

export interface Me {
  user: { sub: string; name: string; email: string }
  admin: boolean
}

export interface AuthStatus {
  mode: 'freebuff' | 'development' | 'off'
  database: boolean
}

export interface AdminOverview {
  counts: Record<RequestStatus, number>
  messages: Record<MessageStatus, number>
  programmes: { total: number; published: number }
  recent: LessonRequest[]
  latestMessages: ContactMessage[]
}

/** Uitkomst van de bevestigingsmail die na een aanvraag wordt verstuurd. */
export type ConfirmationEmail = 'sent' | 'unavailable' | 'failed'

export interface RequestInput {
  type: RequestType
  /** Taal van de bezoeker; bepaalt de taal van de bevestigingsmail. */
  locale?: 'nl' | 'en' | 'de'
  programmeId: string | null
  /** Titel van de gekozen training; de statische variant heeft geen database om die op te zoeken. */
  programmeTitle?: string
  participants: ParticipantInput[]
  /** Waar de klant wil trainen: vrije tekst, mag leeg blijven. */
  locationName: string
  /** Waarde uit COURT_OPTIONS. */
  courtType: string
  preferredDate: string
  preferredSlot: string
  message: string
  contactName: string
  contactEmail: string
  contactPhone: string
  isGuardian: boolean
  privacyAccepted: boolean
}

export interface MessageInput {
  name: string
  email: string
  phone: string
  subject: string
  body: string
  privacyAccepted: boolean
}

export interface ProgrammeInput {
  title: string
  audience: Audience
  level: Level
  format: Format
  summary: string
  description: string
  schedule: string
  durationMin: string
  priceEuros: string
  priceNote: string
  published: boolean
}

export interface CoachInput {
  name: string
  role: string
  bio: string
  qualifications: string
  published: boolean
}

export interface LocationInput {
  name: string
  address: string
  city: string
  postcode: string
  accessNote: string
  published: boolean
}

export const AUDIENCE_LABELS: Record<Audience, string> = {
  jeugd: 'Jeugd',
  volwassenen: 'Volwassenen',
  scholen: 'Scholen',
  bedrijven: 'Bedrijven',
  alle: 'Alle leeftijden',
}

export const LEVEL_LABELS: Record<Level, string> = {
  beginner: 'Beginners',
  gevorderd: 'Gevorderden',
  alle: 'Alle niveaus',
}

export const FORMAT_LABELS: Record<Format, string> = {
  groep: 'Groepstraining',
  prive: 'Privétraining',
  duo: 'Duotraining',
  clinic: 'Clinic',
  kamp: 'Kamp',
  proefles: 'Losse training',
}

export const STATUS_LABELS: Record<RequestStatus, string> = {
  nieuw: 'Nieuw',
  in_behandeling: 'In behandeling',
  bevestigd: 'Bevestigd',
  afgewezen: 'Afgewezen',
  geannuleerd: 'Geannuleerd',
}

export const MESSAGE_STATUS_LABELS: Record<MessageStatus, string> = {
  nieuw: 'Nieuw',
  in_behandeling: 'In behandeling',
  afgehandeld: 'Afgehandeld',
}

export const COURT_LABELS: Record<string, string> = {
  binnen: 'Binnenbaan (overdekt)',
  buiten: 'Buitenbaan',
  geen_voorkeur: 'Geen voorkeur',
}

export const SLOT_LABELS: Record<string, string> = {
  ochtend: 'Ochtend',
  middag: 'Middag',
  avond: 'Avond',
  geen_voorkeur: 'Geen voorkeur',
}
