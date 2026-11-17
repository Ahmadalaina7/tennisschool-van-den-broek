import { isSameOriginRequest } from '@freebuff/auth'
import { Hono } from 'hono'

import { clean, validateMessage, validateRequest } from '../../shared/validation'
import { appOrigin } from '../auth'
import { normalizeLocale, sendMessageTrainerNotification, sendRequestConfirmation, sendTrainerNotification } from '../mail'
import { firstOf, id, listAll, mapCoach, mapLocation, mapMessage, mapProgramme, mapRequest, now, reference } from '../db'
import type { AppContext } from '../env'

export const publicRoutes = new Hono<AppContext>()

// Formulieren zijn openbaar, maar alleen vanaf deze site te versturen. Dat houdt
// cross-site posts tegen zonder bezoekers om een account te vragen.
publicRoutes.use('*', async (c, next) => {
  const request = c.req.raw
  if (request.method !== 'GET' && request.method !== 'HEAD' && !isSameOriginRequest(request, appOrigin(c.env, request))) {
    return c.json({ error: 'cross_origin', message: 'Verzoek vanaf een andere origin geweigerd.' }, 403)
  }
  await next()
})

async function ipKey(request: Request): Promise<string> {
  const forwarded = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for') ?? 'onbekend'
  const ip = forwarded.split(',')[0].trim()
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip))
  return Array.from(new Uint8Array(digest))
    .slice(0, 12)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

/**
 * Eenvoudige rem op herhaald posten vanaf hetzelfde adres. Geen vervanging voor
 * een echte botfilter, maar het houdt een leeg formulier en losse scripts tegen.
 */
async function allowSubmission(db: D1Database, request: Request, bucket: string, max = 6): Promise<boolean> {
  const key = `${bucket}:${await ipKey(request)}`
  const since = now() - 10 * 60 * 1000
  const row = await db
    .prepare('SELECT COUNT(*) AS count FROM submission_log WHERE key = ? AND created_at > ?')
    .bind(key, since)
    .first<{ count: number }>()
  if (Number(row?.count ?? 0) >= max) return false
  await db.prepare('INSERT INTO submission_log (key, created_at) VALUES (?, ?)').bind(key, now()).run()
  return true
}

async function readJson<T>(request: Request): Promise<Partial<T> | null> {
  try {
    const body = await request.json()
    return typeof body === 'object' && body !== null ? (body as Partial<T>) : null
  } catch {
    return null
  }
}

/** Deelnemers komen als lijst binnen; alles wordt als tekst genormaliseerd. */
function normalizeParticipants(value: unknown) {
  if (!Array.isArray(value)) return []
  return value.slice(0, 10).map((entry) => {
    const person = (typeof entry === 'object' && entry !== null ? entry : {}) as Record<string, unknown>
    return {
      name: String(person.name ?? ''),
      age: String(person.age ?? ''),
      experience: String(person.experience ?? ''),
    }
  })
}

publicRoutes.get('/content', async (c) => {
  const db = c.get('db')
  const [programmes, coaches, locations] = await Promise.all([
    listAll<Record<string, unknown>>(
      db.prepare(
        `SELECT * FROM programmes WHERE published = 1 AND format NOT IN ('kamp', 'proefles') ORDER BY sort_order, title`,
      ),
    ),
    listAll<Record<string, unknown>>(db.prepare('SELECT * FROM coaches WHERE published = 1 ORDER BY sort_order, name')),
    listAll<Record<string, unknown>>(db.prepare('SELECT * FROM locations WHERE published = 1 ORDER BY sort_order, name')),
  ])
  c.header('Cache-Control', 'no-store')
  return c.json({
    programmes: programmes.map(mapProgramme),
    coaches: coaches.map(mapCoach),
    locations: locations.map(mapLocation),
  })
})

publicRoutes.post('/requests', async (c) => {
  const db = c.get('db')
  const body = await readJson<{
    type: string
    programmeId: string
    participants: unknown
    locationName: string
    courtType: string
    preferredDate: string
    preferredSlot: string
    message: string
    contactName: string
    contactEmail: string
    contactPhone: string
    isGuardian: boolean
    privacyAccepted: boolean
    website: string
    locale: string
  }>(c.req.raw)

  if (!body) return c.json({ error: 'invalid_body', message: 'Het formulier kon niet worden gelezen. Probeer het opnieuw.' }, 400)
  // Honeypot: onzichtbaar veld dat een mens nooit invult.
  if (clean(body.website)) return c.json({ error: 'invalid_body', message: 'Het formulier kon niet worden verwerkt.' }, 400)

  if (!(await allowSubmission(db, c.req.raw, 'request'))) {
    return c.json({ error: 'rate_limited', message: 'Je hebt net al een aanvraag verstuurd. Probeer het over tien minuten opnieuw.' }, 429)
  }

  const programme = clean(body.programmeId)
    ? await firstOf<Record<string, unknown>>(
        db.prepare('SELECT * FROM programmes WHERE id = ? AND published = 1').bind(clean(body.programmeId)),
      )
    : null
  const result = validateRequest(
    {
      type: body.type as 'proefles' | 'inschrijving',
      programmeId: programme ? clean(body.programmeId) : '',
      participants: normalizeParticipants(body.participants),
      locationName: String(body.locationName ?? ''),
      courtType: String(body.courtType ?? ''),
      preferredDate: String(body.preferredDate ?? ''),
      preferredSlot: String(body.preferredSlot ?? ''),
      message: String(body.message ?? ''),
      contactName: String(body.contactName ?? ''),
      contactEmail: String(body.contactEmail ?? ''),
      contactPhone: String(body.contactPhone ?? ''),
      isGuardian: Boolean(body.isGuardian),
      privacyAccepted: Boolean(body.privacyAccepted),
    },
  )
  if (!result.ok || !programme) {
    const errors = result.ok ? {} : { ...result.errors }
    if (!programme) errors.programmeId = 'Kies een training uit het aanbod.'
    return c.json({ error: 'validation', errors }, 400)
  }
  const value = result.value

  // Voorkom dubbele aanvragen binnen een dag voor dezelfde training.
  const duplicate = await firstOf<{ reference: string }>(
    db
      .prepare(
        `SELECT reference FROM requests
         WHERE contact_email = ? AND programme_id = ? AND type = ?
           AND status IN ('nieuw', 'in_behandeling') AND created_at > ?`,
      )
      .bind(value.contactEmail, value.programmeId, value.type, now() - 24 * 60 * 60 * 1000),
  )
  if (duplicate) {
    return c.json(
      {
        error: 'duplicate',
        message: `Deze aanvraag is al eerder ontvangen onder nummer ${duplicate.reference}. De trainer neemt die in behandeling; neem contact op als je iets wilt wijzigen.`,
        reference: duplicate.reference,
      },
      409,
    )
  }

  const stamp = now()
  const rowId = id()
  const prefix = value.type === 'proefles' ? 'PL' : 'IN'
  let created: Record<string, unknown> | null = null
  for (let attempt = 0; attempt < 4 && !created; attempt += 1) {
    const ref = reference(prefix)
    try {
      await db
        .prepare(
          `INSERT INTO requests
            (id, reference, type, programme_id, programme_title, student_name, student_age, experience,
             participants, location_id, location_name, court_type, preferred_date, preferred_slot, message, contact_name, contact_email, contact_phone,
             is_guardian, status, admin_note, privacy_accepted_at, created_at, updated_at, decided_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'nieuw', NULL, ?, ?, ?, NULL)`,
        )
        .bind(
          rowId,
          ref,
          value.type,
          value.programmeId,
          String(programme.title),
          value.participants[0]?.name ?? '',
          value.participants[0]?.age ?? null,
          value.participants[0]?.experience ?? '',
          JSON.stringify(value.participants),
          null,
          value.locationName || null,
          value.courtType,
          value.preferredDate,
          value.preferredSlot,
          value.message,
          value.contactName,
          value.contactEmail,
          value.contactPhone,
          value.isGuardian ? 1 : 0,
          stamp,
          stamp,
          stamp,
        )
        .run()
      created = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM requests WHERE id = ?').bind(rowId))
    } catch (error) {
      if (!String(error).includes('UNIQUE')) throw error
    }
  }

  if (!created) return c.json({ error: 'server', message: 'De aanvraag kon niet worden opgeslagen. Probeer het opnieuw.' }, 500)

  await db
    .prepare('INSERT INTO request_events (id, request_id, from_status, to_status, note, actor_email, created_at) VALUES (?, ?, NULL, ?, ?, NULL, ?)')
    .bind(id(), rowId, 'nieuw', 'Aanvraag ontvangen via de website.', stamp)
    .run()

  const request = mapRequest(created)

  // De bevestiging gaat direct mee; mislukt de mail, dan blijft de aanvraag
  // gewoon staan en zegt het scherm eerlijk dat er geen mail is verstuurd.
  const mail = {
    reference: request.reference,
    type: request.type,
    programmeTitle: request.programmeTitle,
    participants: request.participants,
    locationName: request.locationName,
    courtType: request.courtType,
    preferredDate: request.preferredDate,
    preferredSlot: request.preferredSlot,
    message: request.message,
    contactName: request.contactName,
    contactEmail: request.contactEmail,
    contactPhone: request.contactPhone,
    isGuardian: request.isGuardian,
    locale: normalizeLocale(body.locale),
  }
  const [confirmationEmail, trainerMail] = await Promise.all([
    sendRequestConfirmation(c.env, mail),
    sendTrainerNotification(c.env, mail),
  ])

  // Leg vast of het seintje aankwam, zodat het beheer laat zien welke aanvragen
  // handmatig opgepakt moeten worden. Zonder mailkoppeling blijft het leeg.
  if (trainerMail !== 'unavailable') {
    await db
      .prepare('UPDATE requests SET trainer_mail_status = ? WHERE id = ?')
      .bind(trainerMail, rowId)
      .run()
  }

  c.header('Cache-Control', 'no-store')
  return c.json(
    {
      request: {
        reference: request.reference,
        type: request.type,
        status: request.status,
        programmeTitle: request.programmeTitle,
        studentName: request.studentName,
        participants: request.participants,
        locationName: request.locationName,
        courtType: request.courtType,
        preferredDate: request.preferredDate,
        preferredSlot: request.preferredSlot,
        contactEmail: request.contactEmail,
        confirmationEmail,
      },
    },
    201,
  )
})

publicRoutes.post('/messages', async (c) => {
  const db = c.get('db')
  const body = await readJson<{
    name: string
    email: string
    phone: string
    subject: string
    body: string
    privacyAccepted: boolean
    website: string
  }>(c.req.raw)
  if (!body) return c.json({ error: 'invalid_body', message: 'Het formulier kon niet worden gelezen. Probeer het opnieuw.' }, 400)
  if (clean(body.website)) return c.json({ error: 'invalid_body', message: 'Het formulier kon niet worden verwerkt.' }, 400)

  if (!(await allowSubmission(db, c.req.raw, 'message'))) {
    return c.json({ error: 'rate_limited', message: 'Je hebt net al een bericht verstuurd. Probeer het over tien minuten opnieuw.' }, 429)
  }

  const result = validateMessage({
    name: String(body.name ?? ''),
    email: String(body.email ?? ''),
    phone: String(body.phone ?? ''),
    subject: String(body.subject ?? ''),
    body: String(body.body ?? ''),
    privacyAccepted: Boolean(body.privacyAccepted),
  })
  if (!result.ok) return c.json({ error: 'validation', errors: result.errors }, 400)

  const rowId = id()
  const stamp = now()
  const ref = reference('MB')
  await db
    .prepare(
      `INSERT INTO messages (id, reference, name, email, phone, subject, body, status, admin_note, created_at, handled_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'nieuw', NULL, ?, NULL)`,
    )
    .bind(rowId, ref, result.value.name, result.value.email, result.value.phone, result.value.subject, result.value.body, stamp)
    .run()

  const row = await firstOf<Record<string, unknown>>(db.prepare('SELECT * FROM messages WHERE id = ?').bind(rowId))

  // Seintje aan de trainer via dezelfde mailkoppeling als bij een aanvraag.
  // Mislukt de mail, dan blijft het bericht gewoon in het beheer staan.
  await sendMessageTrainerNotification(c.env, {
    reference: ref,
    name: result.value.name,
    email: result.value.email,
    phone: result.value.phone || null,
    subject: result.value.subject,
    body: result.value.body,
  })

  c.header('Cache-Control', 'no-store')
  return c.json({ message: row ? mapMessage(row) : { reference: ref } }, 201)
})
