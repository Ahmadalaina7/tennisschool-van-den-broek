import { COACHES, LOCATIONS, PROGRAMMES } from '../shared/catalog'
import { id } from './db'

/**
 * Startcontent voor een lege database: het aanbod, de trainer en de locatie.
 *
 * De inhoud zelf staat in src/shared/catalog.ts, zodat de statische build voor
 * Plesk precies hetzelfde aanbod kan tonen zonder API.
 *
 * De seed draait één keer per database (meta: content_seed) en schrijft nooit over
 * wat daarna in het beheer is aangepast, behalve bij het aanbod, dat per slug
 * wordt bijgewerkt zolang de seedversie wijzigt.
 */
const SEED_VERSION = 'live-2026-11-22-gebied'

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
  const trainer = COACHES[0]
  if (trainer?.bio) {
    await db
      .prepare('UPDATE coaches SET bio = ?, updated_at = ? WHERE name = ?')
      .bind(trainer.bio, Date.now(), trainer.name)
      .run()
  }
  const area = LOCATIONS[0]
  if (area) {
    await db
      .prepare(
        `UPDATE locations
         SET name = ?, address = ?, access_note = ?, updated_at = ?
         WHERE name = ?`,
      )
      .bind(
        area.name,
        area.address,
        area.accessNote,
        Date.now(),
        'Tennisbanen Vlissingen en Oost-Souburg',
      )
      .run()
  }

  await db
    .prepare('INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
    .bind('content_seed', SEED_VERSION)
    .run()
}
