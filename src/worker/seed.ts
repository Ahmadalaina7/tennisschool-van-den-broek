import { id } from './db'

/**
 * Startcontent voor een lege database: het aanbod, de trainer en de locatie.
 *
 * De schoolgegevens komen uit het handelsregister (KvK 22031551) en de openbare
 * bedrijfsvermeldingen van Tennisschool R.W. van den Broek in Vlissingen. Tarieven
 * en trainingstijden zijn nog niet aangeleverd en staan daarom op "op aanvraag"; de
 * trainer vult ze aan in het beheer.
 *
 * De seed draait één keer per database (meta: content_seed) en schrijft nooit over
 * wat daarna in het beheer is aangepast, behalve bij het aanbod, dat per slug
 * wordt bijgewerkt zolang de seedversie wijzigt.
 */
const SEED_VERSION = 'live-2026-11-17-tenniskids-2'

type Starter = {
  slug: string
  title: string
  audience: 'jeugd' | 'volwassenen' | 'scholen' | 'bedrijven' | 'alle'
  level: 'beginner' | 'gevorderd' | 'alle'
  format: 'groep' | 'prive' | 'duo' | 'clinic' | 'kamp' | 'proefles'
  summary: string
  description: string
  schedule: string | null
  durationMin: number | null
  priceCents: number | null
  priceNote: string
  sortOrder: number
}

const PROGRAMMES: Starter[] = [
  {
    slug: 'tenniskids',
    title: 'Tenniskids',
    audience: 'jeugd',
    level: 'beginner',
    format: 'groep',
    summary: 'Kinderen van 6 tot 12 jaar leren spelenderwijs tennissen, in kleine groepen.',
    description:
      'Kinderen leren spelenderwijs tennis: balgevoel, coördinatie en de eerste slagen, met plezier op de baan als uitgangspunt. De indeling volgt leeftijd en niveau: rood (6 t/m 9 jaar), oranje (8 t/m 11 jaar) en groen (10 t/m 12 jaar). Een eigen racket is in het begin niet nodig.',
    schedule: null,
    durationMin: null,
    priceCents: null,
    priceNote: '',
    sortOrder: 10,
  },
  {
    slug: 'jeugdgroepen',
    title: 'Jeugdtraining',
    audience: 'jeugd',
    level: 'alle',
    format: 'groep',
    summary: 'Groep van 2 tot 4 voor jeugdspelers die verder willen groeien.',
    description:
      'Kinderen leren de basis van tennis in een vaste groep van 2 tot 4, ingedeeld naar leeftijd en speelniveau. Elke training begint bij wat je al kunt: grip, voetenwerk, balans en controle, en daarna puntjes spelen. Een eigen racket is in het begin niet nodig.',
    schedule: null,
    durationMin: null,
    priceCents: null,
    priceNote: '',
    sortOrder: 20,
  },
  {
    slug: 'volwassenengroepen',
    title: 'Volwassenengroepen',
    audience: 'volwassenen',
    level: 'alle',
    format: 'groep',
    summary: 'Groep van 2 tot 4. Veel spelen en gericht verbeteren, op jouw niveau.',
    description:
      'Rally’s, punten en wedstrijdsituaties staan voorop, met techniek als hulpmiddel. De trainer deelt in naar niveau, van net begonnen tot gevorderd, in een groep van 2 tot 4 zodat je veel ballen slaat.',
    schedule: null,
    durationMin: null,
    priceCents: null,
    priceNote: '',
    sortOrder: 30,
  },
  {
    slug: 'priveles',
    title: 'Privétraining',
    audience: 'alle',
    level: 'alle',
    format: 'prive',
    summary: 'Eén-op-één werken aan precies dat ene punt.',
    description:
      'Inhoud, tempo en duur stem je af met de trainer. Eén training om een slag onder de knie te krijgen, of een reeks om aan je hele spel te bouwen. Je krijgt feedback die past bij jouw spel, niet bij het gemiddelde van een groep.',
    schedule: null,
    durationMin: null,
    priceCents: null,
    priceNote: '',
    sortOrder: 5,
  },
  {
    slug: 'duo',
    title: 'Duotraining',
    audience: 'alle',
    level: 'alle',
    format: 'duo',
    summary: 'Met z’n tweeën werken aan jullie spel.',
    description:
      'Voor twee spelers die samen willen trainen: vrienden, een dubbelkoppel of ouder en kind. De trainer stemt tempo en inhoud op jullie af en boekt de baan die jullie kiezen.',
    schedule: null,
    durationMin: null,
    priceCents: null,
    priceNote: '',
    sortOrder: 40,
  },
  {
    slug: 'clinic',
    title: 'Clinic op maat',
    audience: 'alle',
    level: 'gevorderd',
    format: 'clinic',
    summary: 'Een training rond één thema, voor jullie eigen groep.',
    description:
      'Bijvoorbeeld opslag, netspel of dubbelspel. Voor teams, vrienden of collega’s: de trainer stemt inhoud, niveau en duur vooraf met jullie af, zodat iedereen met hetzelfde idee de baan af gaat.',
    schedule: null,
    durationMin: null,
    priceCents: null,
    priceNote: '',
    sortOrder: 50,
  },
  {
    slug: 'scholen',
    title: 'Scholen',
    audience: 'scholen',
    level: 'alle',
    format: 'groep',
    summary: 'Tennis op school, tijdens schooltijd of erna.',
    description:
      'De trainer komt naar de school of plant de training op een baan in de buurt. Groepsgrootte, leeftijd en tijdstip stemt hij af met de school.',
    schedule: null,
    durationMin: null,
    priceCents: null,
    priceNote: '',
    sortOrder: 60,
  },
  {
    slug: 'bedrijven',
    title: 'Bedrijfsuitje',
    audience: 'bedrijven',
    level: 'alle',
    format: 'clinic',
    summary: 'De trainer regelt een tennisuitje voor je team.',
    description:
      'Een clinic of een reeks trainingen voor collega’s. De trainer stemt niveau en duur af, reserveert de baan en geeft de training.',
    schedule: null,
    durationMin: null,
    priceCents: null,
    priceNote: '',
    sortOrder: 70,
  },
]

const COACHES: { name: string; role: string; bio: string | null; qualifications: string | null; sortOrder: number }[] = [
  {
    name: 'R.W. van den Broek',
    role: 'Tennistrainer en eigenaar',
    bio: null,
    qualifications: null,
    sortOrder: 10,
  },
]

const LOCATIONS: {
  name: string
  address: string | null
  city: string | null
  postcode: string | null
  accessNote: string | null
  sortOrder: number
}[] = [
  {
    name: 'Tennisbanen Vlissingen en Oost-Souburg',
    address: 'Vlissingen en Oost-Souburg',
    city: null,
    postcode: null,
    accessNote:
      'De trainingen worden gegeven op de tennisbanen in Vlissingen en Oost-Souburg. Bij de bevestiging van je training hoor je op welke baan je terechtkomt.',
    sortOrder: 10,
  },
]

async function seedProgrammes(db: D1Database) {
  const stamp = Date.now()
  await db.batch(
    PROGRAMMES.map((programme) =>
      db
        .prepare(
          `INSERT INTO programmes
            (id, slug, title, audience, level, format, summary, description, schedule,
             duration_min, price_cents, price_note, sort_order, published, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
           ON CONFLICT(slug) DO UPDATE SET
             title = excluded.title,
             audience = excluded.audience,
             level = excluded.level,
             format = excluded.format,
             summary = excluded.summary,
             description = excluded.description,
             schedule = excluded.schedule,
             duration_min = excluded.duration_min,
             price_cents = excluded.price_cents,
             price_note = excluded.price_note,
             sort_order = excluded.sort_order,
             updated_at = excluded.updated_at`,
        )
        .bind(
          id(),
          programme.slug,
          programme.title,
          programme.audience,
          programme.level,
          programme.format,
          programme.summary,
          programme.description,
          programme.schedule,
          programme.durationMin,
          programme.priceCents,
          programme.priceNote,
          programme.sortOrder,
          stamp,
          stamp,
        ),
    ),
  )
  await db
    .prepare('UPDATE programmes SET published = 0, updated_at = ? WHERE slug IN (?, ?)')
    .bind(stamp, 'tenniskamp', 'proefles')
    .run()
}

async function seedCoaches(db: D1Database) {
  const row = await db.prepare('SELECT COUNT(*) AS count FROM coaches').first<{ count: number }>()
  if (Number(row?.count ?? 0) > 0) return
  const stamp = Date.now()
  await db.batch(
    COACHES.map((coach) =>
      db
        .prepare(
          `INSERT INTO coaches (id, name, role, bio, qualifications, published, sort_order, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?)`,
        )
        .bind(id(), coach.name, coach.role, coach.bio, coach.qualifications, coach.sortOrder, stamp, stamp),
    ),
  )
}

async function seedLocations(db: D1Database) {
  const row = await db.prepare('SELECT COUNT(*) AS count FROM locations').first<{ count: number }>()
  if (Number(row?.count ?? 0) > 0) return
  const stamp = Date.now()
  await db.batch(
    LOCATIONS.map((location) =>
      db
        .prepare(
          `INSERT INTO locations (id, name, address, city, postcode, access_note, published, sort_order, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`,
        )
        .bind(
          id(),
          location.name,
          location.address,
          location.city,
          location.postcode,
          location.accessNote,
          location.sortOrder,
          stamp,
          stamp,
        ),
    ),
  )
}

export async function seedContent(db: D1Database) {
  const meta = await db
    .prepare('SELECT value FROM meta WHERE key = ?')
    .bind('content_seed')
    .first<{ value: string }>()
  if (meta?.value === SEED_VERSION) return

  await seedProgrammes(db)
  await seedCoaches(db)
  await seedLocations(db)

  await db
    .prepare('INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
    .bind('content_seed', SEED_VERSION)
    .run()
}
