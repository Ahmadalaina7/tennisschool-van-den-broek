import { COACHES, LOCATIONS, PROGRAMMES } from '../../shared/catalog'
import type { PublicContent } from '../../shared/types'

/**
 * Het aanbod als de API niet bereikbaar is.
 *
 * Op Plesk staat alleen de statische build: daar bestaat /api/public/content
 * niet. Zonder deze lijst bleven het aanbod, de homepage en het aanvraagformulier
 * leeg. De inhoud komt uit dezelfde catalogus als de seed van de database, dus
 * er kunnen geen twee versies van de teksten ontstaan.
 */
export const fallbackContent: PublicContent = {
  programmes: PROGRAMMES.map((programme) => ({
    id: `static-${programme.slug}`,
    slug: programme.slug,
    title: programme.title,
    audience: programme.audience,
    level: programme.level,
    format: programme.format,
    summary: programme.summary,
    description: programme.description,
    schedule: programme.schedule,
    durationMin: programme.durationMin,
    priceCents: programme.priceCents,
    priceNote: programme.priceNote,
    sortOrder: programme.sortOrder,
    published: true,
    createdAt: 0,
    updatedAt: 0,
  })),
  coaches: COACHES.map((coach, index) => ({
    id: `static-coach-${index + 1}`,
    name: coach.name,
    role: coach.role,
    bio: coach.bio,
    qualifications: coach.qualifications,
    published: true,
    sortOrder: coach.sortOrder,
  })),
  locations: LOCATIONS.map((location, index) => ({
    id: `static-location-${index + 1}`,
    name: location.name,
    address: location.address,
    city: location.city,
    postcode: location.postcode,
    accessNote: location.accessNote,
    published: true,
    sortOrder: location.sortOrder,
  })),
}
