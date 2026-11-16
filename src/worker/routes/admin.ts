import { Hono } from 'hono'

import { EXPERIENCE_OPTIONS, SLOT_OPTIONS, clean, cleanMultiline, isEmail, parseDateValue } from '../../shared/validation'
import type { Errors } from '../../shared/validation'
import { adminEmails } from '../auth'
import {
  firstOf,
  id,
  listAll,
  mapCoach,
  mapEvent,
  mapLocation,
  mapMessage,
  mapProgramme,
  mapRequest,
  now,
  slugify,
} from '../db'
import type { AppContext } from '../env'

export const adminRoutes = new Hono<AppContext>()

const REQUEST_STATUSES = ['nieuw', 'in_behandeling', 'bevestigd', 'afgewezen', 'geannuleerd'] as const
const MESSAGE_STATUSES = ['nieuw', 'in_behandeling', 'afgehandeld'] as const
const AUDIENCES = ['jeugd', 'volwassenen', 'scholen', 'bedrijven', 'alle'] as const
const LEVELS = ['beginner', 'gevorderd', 'alle'] as const
const FORMATS = ['groep', 'prive', 'duo', 'clinic', 'kamp', 'proefles'] as const

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await request.json()
    return typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

function bool(value: unknown): boolean {
  return value === true || value === 'true' || value === 1 || value === '1'
}

function optionalText(value: unknown, max: number): string | null {
  const text = cleanMultiline(value)
  if (!text) return null
  return text.slice(0, max)
}

adminRoutes.get('/meta', (c) => {
  c.header('Cache-Control', 'private, no-store')
  return c.json({ admins: adminEmails(c.env), user: c.get('user').email })
})

adminRoutes.get('/overview', async (c) => {
  const db = c.get('db')
  const [statusRows, messageRows, programmeRows, recent, latestMessages] = await Promise.all([
    listAll<{ status: string; count: number }>(db.prepare('SELECT status, COUNT(*) AS count FROM requests GROUP BY status')),
    listAll<{ status: string; count: number }>(db.prepare('SELECT status, COUNT(*) AS count FROM messages GROUP BY status')),
    db.prepare('SELECT COUNT(*) AS total, SUM(published) AS published FROM programmes').first<{ total: number; published: number }>(),
    listAll<Record<string, unknown>>(db.prepare('SELECT * FROM requests ORDER BY created_at DESC LIMIT 6')),
    listAll<Record<string, unknown>>(db.prepare('SELECT * FROM messages ORDER BY created_at DESC LIMIT 4')),
  ])

  const counts = { nieuw: 0, in_behandeling: 0, bevestigd: 0, afgewezen: 0, geannuleerd: 0 } as Record<string, number>
  for (const row of statusRows) counts[row.status] = Number(row.count)
  const messages = { nieuw: 0, in_behandeling: 0, afgehandeld: 0 } as Record<string, number>
  for (const row of messageRows) messages[row.status] = Number(row.count)

  c.header('Cache-Control', 'private, no-store')
  return c.json({
    counts,
    messages,
    programmes: { total: Number(programmeRows?.total ?? 0), published: Number(programmeRows?.published ?? 0) },
    recent: recent.map(mapRequest),
    latestMessages: latestMessages.map(mapMessage),
  })
})

adminRoutes.get('/requests', async (c) => {
  const db = c.get('db')
  const status = c.req.query('status') ?? ''
  const type = c.req.query('type') ?? ''
  const q = clean(c.req.query('q') ?? '')

  const where: string[] = []
  const params: unknown[] = []
  if (REQUEST_STATUSES.includes(status as (typeof REQUEST_STATUSES)[number])) {
    where.push('status = ?')
    params.push(status)
  }
  if (type === 'proefles' || type === 'inschrijving') {
    where.push('type = ?')
    params.push(type)
  }
  if (q) {
    where.push('(reference LIKE ? OR student_name LIKE ? OR contact_name LIKE ? OR contact_email LIKE ? OR programme_title LIKE ?)')
    const like = `%${q}%`
    params.push(like, like, like, like, like)
  }
  const clause = where.length ? `WHERE ${where.join(' AND ')}` : ''

  const [rows, total] = await Promise.all([
    listAll<Record<string, unknown>>(
      db.prepare(`SELECT * FROM requests ${clause} ORDER BY created_at DESC LIMIT 200`).bind(...params),
    ),
    db.prepare(`SELECT COUNT(*) AS count FROM requests ${clause}`).bind(...params).first<{ count: number }>(),
  ])

  c.header('Cache-Control', 'private, no-store')
  return c.json({ items: rows.map(mapRequest), total: Number(total?.count ?? 0) })
})

adminRoutes.get('/requests/:id', async (c) => {
  const db = c.get('db')
  const row = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM requests WHERE id = ?').bind(c.req.param('id')))
  if (!row) return c.json({ error: 'not_found', message: 'Deze aanvraag bestaat niet meer.' }, 404)
  const events = await listAll<Record<string, unknown>>(
    db.prepare('SELECT * FROM request_events WHERE request_id = ? ORDER BY created_at').bind(c.req.param('id')),
  )
  c.header('Cache-Control', 'private, no-store')
  return c.json({ request: mapRequest(row), events: events.map(mapEvent) })
})

adminRoutes.patch('/requests/:id', async (c) => {
  const db = c.get('db')
  const existing = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM requests WHERE id = ?').bind(c.req.param('id')))
  if (!existing) return c.json({ error: 'not_found', message: 'Deze aanvraag bestaat niet meer.' }, 404)

  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'invalid_body', message: 'Ongeldige gegevens.' }, 400)

  const errors: Errors = {}
  const sets: string[] = []
  const params: unknown[] = []

  if (body.status !== undefined) {
    const status = clean(body.status)
    if (!REQUEST_STATUSES.includes(status as (typeof REQUEST_STATUSES)[number])) errors.status = 'Onbekende status.'
    else {
      sets.push('status = ?')
      params.push(status)
      sets.push('decided_at = ?')
      params.push(status === 'bevestigd' || status === 'afgewezen' ? now() : null)
    }
  }

  if (body.adminNote !== undefined) {
    sets.push('admin_note = ?')
    params.push(optionalText(body.adminNote, 2000))
  }

  if (body.studentName !== undefined) {
    const value = clean(body.studentName)
    if (value.length < 2 || value.length > 80) errors.studentName = 'Vul een naam van 2 tot 80 tekens in.'
    else {
      sets.push('student_name = ?')
      params.push(value)
    }
  }

  if (body.studentAge !== undefined) {
    const value = clean(body.studentAge)
    if (!value) {
      sets.push('student_age = ?')
      params.push(null)
    } else {
      const age = Number(value)
      if (!Number.isInteger(age) || age < 3 || age > 100) errors.studentAge = 'Leeftijd moet tussen 3 en 100 liggen.'
      else {
        sets.push('student_age = ?')
        params.push(age)
      }
    }
  }

  if (body.experience !== undefined) {
    const value = clean(body.experience)
    if (value && !EXPERIENCE_OPTIONS.some((option) => option.value === value)) errors.experience = 'Onbekende speelervaring.'
    else {
      sets.push('experience = ?')
      params.push(value || null)
    }
  }

  if (body.preferredDate !== undefined) {
    const value = clean(body.preferredDate)
    if (value && !parseDateValue(value)) errors.preferredDate = 'Gebruik een geldige datum (jjjj-mm-dd).'
    else {
      sets.push('preferred_date = ?')
      params.push(value || null)
    }
  }

  if (body.preferredSlot !== undefined) {
    const value = clean(body.preferredSlot)
    if (value && !SLOT_OPTIONS.some((option) => option.value === value)) errors.preferredSlot = 'Onbekend voorkeursmoment.'
    else {
      sets.push('preferred_slot = ?')
      params.push(value || null)
    }
  }

  if (body.contactName !== undefined) {
    const value = clean(body.contactName)
    if (value.length < 2 || value.length > 80) errors.contactName = 'Vul een naam van 2 tot 80 tekens in.'
    else {
      sets.push('contact_name = ?')
      params.push(value)
    }
  }

  if (body.contactEmail !== undefined) {
    const value = clean(body.contactEmail).toLowerCase()
    if (!isEmail(value)) errors.contactEmail = 'Vul een geldig e-mailadres in.'
    else {
      sets.push('contact_email = ?')
      params.push(value)
    }
  }

  if (body.contactPhone !== undefined) {
    const value = clean(body.contactPhone)
    if (value && !/^[0-9+()\s.-]{6,25}$/.test(value)) errors.contactPhone = 'Ongeldig telefoonnummer.'
    else {
      sets.push('contact_phone = ?')
      params.push(value || null)
    }
  }

  if (Object.keys(errors).length > 0) return c.json({ error: 'validation', errors }, 400)
  if (sets.length === 0) return c.json({ error: 'no_changes', message: 'Er zijn geen wijzigingen ontvangen.' }, 400)

  sets.push('updated_at = ?')
  params.push(now())
  params.push(c.req.param('id'))
  await db.prepare(`UPDATE requests SET ${sets.join(', ')} WHERE id = ?`).bind(...params).run()

  const nextStatus = body.status === undefined ? String(existing.status) : clean(body.status)
  const previousStatus = String(existing.status)
  if (nextStatus !== previousStatus) {
    await db
      .prepare('INSERT INTO request_events (id, request_id, from_status, to_status, note, actor_email, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(
        id(),
        c.req.param('id'),
        previousStatus,
        nextStatus,
        optionalText(body.statusNote, 500) ?? optionalText(body.adminNote, 500),
        c.get('user').email,
        now(),
      )
      .run()
  }

  const updated = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM requests WHERE id = ?').bind(c.req.param('id')))
  c.header('Cache-Control', 'private, no-store')
  return c.json({ request: mapRequest(updated ?? existing) })
})

adminRoutes.delete('/requests/:id', async (c) => {
  const db = c.get('db')
  await db.batch([
    db.prepare('DELETE FROM request_events WHERE request_id = ?').bind(c.req.param('id')),
    db.prepare('DELETE FROM requests WHERE id = ?').bind(c.req.param('id')),
  ])
  return c.json({ ok: true })
})

// Trainingen

adminRoutes.get('/programmes', async (c) => {
  const db = c.get('db')
  const rows = await listAll<Record<string, unknown>>(db.prepare('SELECT * FROM programmes ORDER BY sort_order, title'))
  c.header('Cache-Control', 'private, no-store')
  return c.json({ items: rows.map(mapProgramme) })
})

function parseProgramme(body: Record<string, unknown>) {
  const errors: Errors = {}
  const title = clean(body.title)
  if (title.length < 2 || title.length > 80) errors.title = 'Vul een titel van 2 tot 80 tekens in.'

  const audience = clean(body.audience)
  if (!AUDIENCES.includes(audience as (typeof AUDIENCES)[number])) errors.audience = 'Kies een doelgroep.'

  const level = clean(body.level)
  if (!LEVELS.includes(level as (typeof LEVELS)[number])) errors.level = 'Kies een niveau.'

  const format = clean(body.format)
  if (!FORMATS.includes(format as (typeof FORMATS)[number])) errors.format = 'Kies een vorm.'

  const summary = clean(body.summary)
  if (summary.length < 5 || summary.length > 200) errors.summary = 'Vul een korte samenvatting van 5 tot 200 tekens in.'

  const description = cleanMultiline(body.description)
  if (description.length < 10 || description.length > 2000) errors.description = 'Vul een beschrijving van 10 tot 2000 tekens in.'

  const schedule = cleanMultiline(body.schedule).slice(0, 300) || null

  const durationRaw = clean(body.durationMin)
  let durationMin: number | null = null
  if (durationRaw) {
    const value = Number(durationRaw)
    if (!Number.isInteger(value) || value < 15 || value > 600) errors.durationMin = 'Duur moet tussen 15 en 600 minuten liggen.'
    else durationMin = value
  }

  const priceRaw = clean(body.priceEuros).replace(',', '.')
  let priceCents: number | null = null
  if (priceRaw) {
    const value = Number(priceRaw)
    if (!Number.isFinite(value) || value < 0 || value > 10_000) errors.priceEuros = 'Vul een bedrag tussen 0 en 10.000 euro in.'
    else priceCents = Math.round(value * 100)
  }

  const priceNote = clean(body.priceNote).slice(0, 80) || null
  const sortOrder = Number(clean(body.sortOrder)) || 0

  if (Object.keys(errors).length > 0) return { ok: false as const, errors }
  return {
    ok: true as const,
    value: {
      title,
      audience,
      level,
      format,
      summary,
      description,
      schedule,
      durationMin,
      priceCents,
      priceNote,
      sortOrder: Math.round(sortOrder),
      published: body.published === undefined ? true : bool(body.published),
    },
  }
}

async function uniqueSlug(db: D1Database, title: string, ignoreId?: string): Promise<string> {
  const base = slugify(title)
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const candidate = attempt === 0 ? base : `${base}-${attempt + 1}`
    const clash = await firstOf<{ id: string }>(db.prepare('SELECT id FROM programmes WHERE slug = ?').bind(candidate))
    if (!clash || clash.id === ignoreId) return candidate
  }
  return `${base}-${Date.now().toString(36)}`
}

adminRoutes.post('/programmes', async (c) => {
  const db = c.get('db')
  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'invalid_body', message: 'Ongeldige gegevens.' }, 400)
  const parsed = parseProgramme(body)
  if (!parsed.ok) return c.json({ error: 'validation', errors: parsed.errors }, 400)

  const stamp = now()
  const rowId = id()
  const slug = await uniqueSlug(db, parsed.value.title)
  await db
    .prepare(
      `INSERT INTO programmes
        (id, slug, title, audience, level, format, summary, description, schedule, duration_min, price_cents, price_note, sort_order, published, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      rowId,
      slug,
      parsed.value.title,
      parsed.value.audience,
      parsed.value.level,
      parsed.value.format,
      parsed.value.summary,
      parsed.value.description,
      parsed.value.schedule,
      parsed.value.durationMin,
      parsed.value.priceCents,
      parsed.value.priceNote,
      parsed.value.sortOrder,
      parsed.value.published ? 1 : 0,
      stamp,
      stamp,
    )
    .run()

  const row = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM programmes WHERE id = ?').bind(rowId))
  c.header('Cache-Control', 'private, no-store')
  return c.json({ programme: row ? mapProgramme(row) : null }, 201)
})

adminRoutes.patch('/programmes/:id', async (c) => {
  const db = c.get('db')
  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'invalid_body', message: 'Ongeldige gegevens.' }, 400)
  const parsed = parseProgramme(body)
  if (!parsed.ok) return c.json({ error: 'validation', errors: parsed.errors }, 400)

  const existing = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM programmes WHERE id = ?').bind(c.req.param('id')))
  if (!existing) return c.json({ error: 'not_found', message: 'Deze training bestaat niet meer.' }, 404)

  await db
    .prepare(
      `UPDATE programmes SET title = ?, audience = ?, level = ?, format = ?, summary = ?, description = ?, schedule = ?,
        duration_min = ?, price_cents = ?, price_note = ?, sort_order = ?, published = ?, updated_at = ?
       WHERE id = ?`,
    )
    .bind(
      parsed.value.title,
      parsed.value.audience,
      parsed.value.level,
      parsed.value.format,
      parsed.value.summary,
      parsed.value.description,
      parsed.value.schedule,
      parsed.value.durationMin,
      parsed.value.priceCents,
      parsed.value.priceNote,
      parsed.value.sortOrder,
      parsed.value.published ? 1 : 0,
      now(),
      c.req.param('id'),
    )
    .run()

  const row = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM programmes WHERE id = ?').bind(c.req.param('id')))
  c.header('Cache-Control', 'private, no-store')
  return c.json({ programme: row ? mapProgramme(row) : null })
})

adminRoutes.delete('/programmes/:id', async (c) => {
  const db = c.get('db')
  await db.prepare('DELETE FROM programmes WHERE id = ?').bind(c.req.param('id')).run()
  return c.json({ ok: true })
})

// Trainers

adminRoutes.get('/coaches', async (c) => {
  const db = c.get('db')
  const rows = await listAll<Record<string, unknown>>(db.prepare('SELECT * FROM coaches ORDER BY sort_order, name'))
  c.header('Cache-Control', 'private, no-store')
  return c.json({ items: rows.map(mapCoach) })
})

function parseCoach(body: Record<string, unknown>) {
  const errors: Errors = {}
  const name = clean(body.name)
  if (name.length < 2 || name.length > 80) errors.name = 'Vul een naam van 2 tot 80 tekens in.'
  const role = clean(body.role).slice(0, 80)
  const bio = cleanMultiline(body.bio).slice(0, 1200)
  const qualifications = cleanMultiline(body.qualifications).slice(0, 600)
  const sortOrder = Number(clean(body.sortOrder)) || 0
  if (Object.keys(errors).length > 0) return { ok: false as const, errors }
  return {
    ok: true as const,
    value: { name, role: role || null, bio: bio || null, qualifications: qualifications || null, sortOrder: Math.round(sortOrder), published: body.published === undefined ? true : bool(body.published) },
  }
}

adminRoutes.post('/coaches', async (c) => {
  const db = c.get('db')
  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'invalid_body', message: 'Ongeldige gegevens.' }, 400)
  const parsed = parseCoach(body)
  if (!parsed.ok) return c.json({ error: 'validation', errors: parsed.errors }, 400)
  const rowId = id()
  const stamp = now()
  await db
    .prepare('INSERT INTO coaches (id, name, role, bio, qualifications, published, sort_order, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(rowId, parsed.value.name, parsed.value.role, parsed.value.bio, parsed.value.qualifications, parsed.value.published ? 1 : 0, parsed.value.sortOrder, stamp, stamp)
    .run()
  const row = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM coaches WHERE id = ?').bind(rowId))
  return c.json({ coach: row ? mapCoach(row) : null }, 201)
})

adminRoutes.patch('/coaches/:id', async (c) => {
  const db = c.get('db')
  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'invalid_body', message: 'Ongeldige gegevens.' }, 400)
  const parsed = parseCoach(body)
  if (!parsed.ok) return c.json({ error: 'validation', errors: parsed.errors }, 400)
  await db
    .prepare('UPDATE coaches SET name = ?, role = ?, bio = ?, qualifications = ?, published = ?, sort_order = ?, updated_at = ? WHERE id = ?')
    .bind(parsed.value.name, parsed.value.role, parsed.value.bio, parsed.value.qualifications, parsed.value.published ? 1 : 0, parsed.value.sortOrder, now(), c.req.param('id'))
    .run()
  const row = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM coaches WHERE id = ?').bind(c.req.param('id')))
  return c.json({ coach: row ? mapCoach(row) : null })
})

adminRoutes.delete('/coaches/:id', async (c) => {
  const db = c.get('db')
  await db.prepare('DELETE FROM coaches WHERE id = ?').bind(c.req.param('id')).run()
  return c.json({ ok: true })
})

// Locaties

adminRoutes.get('/locations', async (c) => {
  const db = c.get('db')
  const rows = await listAll<Record<string, unknown>>(db.prepare('SELECT * FROM locations ORDER BY sort_order, name'))
  c.header('Cache-Control', 'private, no-store')
  return c.json({ items: rows.map(mapLocation) })
})

function parseLocation(body: Record<string, unknown>) {
  const errors: Errors = {}
  const name = clean(body.name)
  if (name.length < 2 || name.length > 80) errors.name = 'Vul een naam van 2 tot 80 tekens in.'
  const sortOrder = Number(clean(body.sortOrder)) || 0
  if (Object.keys(errors).length > 0) return { ok: false as const, errors }
  return {
    ok: true as const,
    value: {
      name,
      address: clean(body.address).slice(0, 120) || null,
      city: clean(body.city).slice(0, 80) || null,
      postcode: clean(body.postcode).slice(0, 16) || null,
      accessNote: cleanMultiline(body.accessNote).slice(0, 600) || null,
      sortOrder: Math.round(sortOrder),
      published: body.published === undefined ? true : bool(body.published),
    },
  }
}

adminRoutes.post('/locations', async (c) => {
  const db = c.get('db')
  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'invalid_body', message: 'Ongeldige gegevens.' }, 400)
  const parsed = parseLocation(body)
  if (!parsed.ok) return c.json({ error: 'validation', errors: parsed.errors }, 400)
  const rowId = id()
  const stamp = now()
  await db
    .prepare('INSERT INTO locations (id, name, address, city, postcode, access_note, published, sort_order, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(rowId, parsed.value.name, parsed.value.address, parsed.value.city, parsed.value.postcode, parsed.value.accessNote, parsed.value.published ? 1 : 0, parsed.value.sortOrder, stamp, stamp)
    .run()
  const row = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM locations WHERE id = ?').bind(rowId))
  return c.json({ location: row ? mapLocation(row) : null }, 201)
})

adminRoutes.patch('/locations/:id', async (c) => {
  const db = c.get('db')
  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'invalid_body', message: 'Ongeldige gegevens.' }, 400)
  const parsed = parseLocation(body)
  if (!parsed.ok) return c.json({ error: 'validation', errors: parsed.errors }, 400)
  await db
    .prepare('UPDATE locations SET name = ?, address = ?, city = ?, postcode = ?, access_note = ?, published = ?, sort_order = ?, updated_at = ? WHERE id = ?')
    .bind(parsed.value.name, parsed.value.address, parsed.value.city, parsed.value.postcode, parsed.value.accessNote, parsed.value.published ? 1 : 0, parsed.value.sortOrder, now(), c.req.param('id'))
    .run()
  const row = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM locations WHERE id = ?').bind(c.req.param('id')))
  return c.json({ location: row ? mapLocation(row) : null })
})

adminRoutes.delete('/locations/:id', async (c) => {
  const db = c.get('db')
  await db.prepare('DELETE FROM locations WHERE id = ?').bind(c.req.param('id')).run()
  return c.json({ ok: true })
})

// Contactberichten

adminRoutes.get('/messages', async (c) => {
  const db = c.get('db')
  const status = c.req.query('status') ?? ''
  const q = clean(c.req.query('q') ?? '')
  const where: string[] = []
  const params: unknown[] = []
  if (MESSAGE_STATUSES.includes(status as (typeof MESSAGE_STATUSES)[number])) {
    where.push('status = ?')
    params.push(status)
  }
  if (q) {
    where.push('(reference LIKE ? OR name LIKE ? OR email LIKE ? OR subject LIKE ?)')
    const like = `%${q}%`
    params.push(like, like, like, like)
  }
  const clause = where.length ? `WHERE ${where.join(' AND ')}` : ''
  const rows = await listAll<Record<string, unknown>>(
    db.prepare(`SELECT * FROM messages ${clause} ORDER BY created_at DESC LIMIT 200`).bind(...params),
  )
  c.header('Cache-Control', 'private, no-store')
  return c.json({ items: rows.map(mapMessage) })
})

adminRoutes.patch('/messages/:id', async (c) => {
  const db = c.get('db')
  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'invalid_body', message: 'Ongeldige gegevens.' }, 400)
  const status = clean(body.status)
  if (!MESSAGE_STATUSES.includes(status as (typeof MESSAGE_STATUSES)[number])) {
    return c.json({ error: 'validation', errors: { status: 'Onbekende status.' } }, 400)
  }
  await db
    .prepare('UPDATE messages SET status = ?, admin_note = ?, handled_at = ? WHERE id = ?')
    .bind(status, optionalText(body.adminNote, 2000), status === 'afgehandeld' ? now() : null, c.req.param('id'))
    .run()
  const row = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM messages WHERE id = ?').bind(c.req.param('id')))
  if (!row) return c.json({ error: 'not_found', message: 'Dit bericht bestaat niet meer.' }, 404)
  return c.json({ message: mapMessage(row) })
})

adminRoutes.delete('/messages/:id', async (c) => {
  const db = c.get('db')
  await db.prepare('DELETE FROM messages WHERE id = ?').bind(c.req.param('id')).run()
  return c.json({ ok: true })
})
