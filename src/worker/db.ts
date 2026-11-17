import type { MiddlewareHandler } from 'hono'

import type { AppContext } from './env'
import { seedContent } from './seed'

// Schema staat bij de Worker: D1 heeft op Freebuff Sites geen migratietool, dus
// tabellen worden bij de eerste request van een isolate aangemaakt (één batch
// IF NOT EXISTS). Nieuwe kolommen of tabellen onderaan toevoegen; bestaande
// statements niet meer wijzigen zodra er data in productie staat.
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS programmes (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    audience TEXT NOT NULL DEFAULT 'alle',
    level TEXT NOT NULL DEFAULT 'alle',
    format TEXT NOT NULL DEFAULT 'groep',
    summary TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    schedule TEXT,
    duration_min INTEGER,
    price_cents INTEGER,
    price_note TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    published INTEGER NOT NULL DEFAULT 1,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS programmes_published ON programmes(published, sort_order)`,
  `CREATE TABLE IF NOT EXISTS coaches (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT,
    bio TEXT,
    qualifications TEXT,
    published INTEGER NOT NULL DEFAULT 1,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS locations (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    address TEXT,
    city TEXT,
    postcode TEXT,
    access_note TEXT,
    published INTEGER NOT NULL DEFAULT 1,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS requests (
    id TEXT PRIMARY KEY,
    reference TEXT NOT NULL UNIQUE,
    type TEXT NOT NULL,
    programme_id TEXT,
    programme_title TEXT NOT NULL,
    student_name TEXT NOT NULL,
    student_age INTEGER,
    experience TEXT,
    preferred_date TEXT,
    preferred_slot TEXT,
    message TEXT,
    contact_name TEXT NOT NULL,
    contact_email TEXT NOT NULL,
    contact_phone TEXT,
    is_guardian INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'nieuw',
    admin_note TEXT,
    privacy_accepted_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    decided_at INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS requests_status ON requests(status, created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS requests_email ON requests(contact_email, created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS request_events (
    id TEXT PRIMARY KEY,
    request_id TEXT NOT NULL,
    from_status TEXT,
    to_status TEXT NOT NULL,
    note TEXT,
    actor_email TEXT,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS request_events_request ON request_events(request_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    reference TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT NOT NULL,
    body TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'nieuw',
    admin_note TEXT,
    created_at INTEGER NOT NULL,
    handled_at INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS messages_status ON messages(status, created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS submission_log (
    key TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS submission_log_key ON submission_log(key, created_at)`,
]

let ready: Promise<void> | undefined
let seeded = false

/** Kolommen die later zijn toegevoegd; bestaande databases krijgen ze erbij. */
const COLUMNS = [
  'ALTER TABLE programmes ADD COLUMN schedule TEXT',
  'ALTER TABLE requests ADD COLUMN participants TEXT',
  'ALTER TABLE requests ADD COLUMN location_id TEXT',
  'ALTER TABLE requests ADD COLUMN location_name TEXT',
  'ALTER TABLE requests ADD COLUMN court_type TEXT',
  'ALTER TABLE requests ADD COLUMN trainer_mail_status TEXT',
]

export function ensureSchema(db: D1Database): Promise<void> {
  ready ??= db
    .batch(SCHEMA.map((sql) => db.prepare(sql)))
    .then(async () => {
      for (const sql of COLUMNS) {
        try {
          await db.prepare(sql).run()
        } catch (error) {
          if (!/duplicate column name/i.test(String(error))) throw error
        }
      }
    })
    .then(
      () => undefined,
      (error) => {
        ready = undefined
        throw error
      },
    )
  return ready
}

/** Verwijdert oude rate-limitregels; één keer per isolate is genoeg. */
async function cleanSubmissionLog(db: D1Database) {
  await db.prepare('DELETE FROM submission_log WHERE created_at < ?').bind(now() - 86_400_000).run()
}

/** Rejecteert vroeg met een duidelijke melding als de database ontbreekt. */
export const requireDb: MiddlewareHandler<AppContext> = async (c, next) => {
  const db = c.env.DB
  if (!db) {
    return c.json(
      {
        error: 'database_missing',
        message: 'Er is nog geen database gekoppeld. Voeg D1-storage met de naam DB toe en deploy opnieuw.',
      },
      503,
    )
  }
  await ensureSchema(db)
  try {
    await seedContent(db)
  } catch (error) {
    // Volgende request probeert het opnieuw in plaats van stil door te gaan
    // met een half gevulde database.
    throw error
  }
  if (!seeded) {
    seeded = true
    void cleanSubmissionLog(db)
  }
  c.set('db', db)
  await next()
}

export const id = () => crypto.randomUUID()
export const now = () => Date.now()

export function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return base || `training-${Math.random().toString(36).slice(2, 7)}`
}

export function reference(prefix: string): string {
  const stamp = new Date().toISOString().slice(2, 10).replace(/-/g, '')
  const random = Array.from(crypto.getRandomValues(new Uint8Array(3)))
    .map((byte) => byte.toString(36).padStart(2, '0'))
    .join('')
    .slice(0, 4)
    .toUpperCase()
  return `${prefix}-${stamp}-${random}`
}

type Row = Record<string, unknown>
const text = (value: unknown) => (value === null || value === undefined ? null : String(value))
const num = (value: unknown, fallback = 0) => (value === null || value === undefined ? fallback : Number(value))

export function mapProgramme(row: Row) {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    audience: String(row.audience) as 'jeugd' | 'volwassenen' | 'scholen' | 'bedrijven' | 'alle',
    level: String(row.level) as 'beginner' | 'gevorderd' | 'alle',
    format: String(row.format) as 'groep' | 'prive' | 'duo' | 'clinic' | 'kamp' | 'proefles',
    summary: String(row.summary ?? ''),
    description: String(row.description ?? ''),
    schedule: text(row.schedule),
    durationMin: row.duration_min === null || row.duration_min === undefined ? null : num(row.duration_min),
    priceCents: row.price_cents === null || row.price_cents === undefined ? null : num(row.price_cents),
    priceNote: text(row.price_note),
    sortOrder: num(row.sort_order),
    published: Boolean(row.published),
    createdAt: num(row.created_at),
    updatedAt: num(row.updated_at),
  }
}

export function mapCoach(row: Row) {
  return {
    id: String(row.id),
    name: String(row.name),
    role: text(row.role),
    bio: text(row.bio),
    qualifications: text(row.qualifications),
    published: Boolean(row.published),
    sortOrder: num(row.sort_order),
  }
}

export function mapLocation(row: Row) {
  return {
    id: String(row.id),
    name: String(row.name),
    address: text(row.address),
    city: text(row.city),
    postcode: text(row.postcode),
    accessNote: text(row.access_note),
    published: Boolean(row.published),
    sortOrder: num(row.sort_order),
  }
}

/** Deelnemers staan als JSON op de aanvraag; oude rijen vallen terug op de losse kolommen. */
function mapParticipants(row: Row) {
  const raw = text(row.participants)
  if (raw) {
    try {
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((entry, index) => {
          const person = (typeof entry === 'object' && entry !== null ? entry : {}) as Row
          // De eerste deelnemer volgt de losse kolommen, zodat een correctie in het
          // beheer meteen zichtbaar is; de rest komt uit de JSON-lijst.
          if (index === 0) {
            return {
              name: String(row.student_name ?? person.name ?? ''),
              age: row.student_age === null || row.student_age === undefined ? null : num(row.student_age),
              experience: text(row.experience) ?? text(person.experience),
            }
          }
          return {
            name: String(person.name ?? ''),
            age: person.age === null || person.age === undefined || person.age === '' ? null : num(person.age),
            experience: text(person.experience),
          }
        })
      }
    } catch {
      /* valt terug op de losse kolommen hieronder */
    }
  }
  return [
    {
      name: String(row.student_name ?? ''),
      age: row.student_age === null || row.student_age === undefined ? null : num(row.student_age),
      experience: text(row.experience),
    },
  ]
}

export function mapRequest(row: Row) {
  return {
    id: String(row.id),
    reference: String(row.reference),
    type: String(row.type) as 'proefles' | 'inschrijving',
    programmeId: text(row.programme_id),
    programmeTitle: String(row.programme_title),
    studentName: String(row.student_name),
    studentAge: row.student_age === null || row.student_age === undefined ? null : num(row.student_age),
    experience: text(row.experience),
    participants: mapParticipants(row),
    locationId: text(row.location_id),
    locationName: text(row.location_name),
    courtType: text(row.court_type) as 'binnen' | 'buiten' | 'geen_voorkeur' | null,
    preferredDate: text(row.preferred_date),
    preferredSlot: text(row.preferred_slot),
    message: text(row.message),
    contactName: String(row.contact_name),
    contactEmail: String(row.contact_email),
    contactPhone: text(row.contact_phone),
    isGuardian: Boolean(row.is_guardian),
    status: String(row.status) as 'nieuw' | 'in_behandeling' | 'bevestigd' | 'afgewezen' | 'geannuleerd',
    adminNote: text(row.admin_note),
    trainerMailStatus: (text(row.trainer_mail_status) as 'sent' | 'failed' | null) ?? null,
    createdAt: num(row.created_at),
    updatedAt: num(row.updated_at),
    decidedAt: row.decided_at === null || row.decided_at === undefined ? null : num(row.decided_at),
  }
}

export function mapEvent(row: Row) {
  return {
    id: String(row.id),
    requestId: String(row.request_id),
    fromStatus: text(row.from_status) as 'nieuw' | 'in_behandeling' | 'bevestigd' | 'afgewezen' | 'geannuleerd' | null,
    toStatus: String(row.to_status) as 'nieuw' | 'in_behandeling' | 'bevestigd' | 'afgewezen' | 'geannuleerd',
    note: text(row.note),
    actorEmail: text(row.actor_email),
    createdAt: num(row.created_at),
  }
}

export function mapMessage(row: Row) {
  return {
    id: String(row.id),
    reference: String(row.reference),
    name: String(row.name),
    email: String(row.email),
    phone: text(row.phone),
    subject: String(row.subject),
    body: String(row.body),
    status: String(row.status) as 'nieuw' | 'in_behandeling' | 'afgehandeld',
    createdAt: num(row.created_at),
    handledAt: row.handled_at === null || row.handled_at === undefined ? null : num(row.handled_at),
  }
}

export async function listAll<T>(statement: D1PreparedStatement): Promise<T[]> {
  const result = await statement.all<T>()
  return result.results ?? []
}

export async function firstOf<T>(statement: D1PreparedStatement): Promise<T | null> {
  return (await statement.first<T>()) ?? null
}
