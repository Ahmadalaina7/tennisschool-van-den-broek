/**
 * Eén plek voor alle bedrijfsgegevens van de tennisschool.
 *
 * Dit zijn de echte gegevens van de school; alleen tarieven en trainingstijden staan
 * bewust op "op aanvraag", omdat de trainer die per leerling afstemt.
 */
export const site = {
  /** Naam van de tennisschool; "Tennisschool" staat al als label boven de naam. */
  name: 'R.W. van den Broek',
  /**
   * Het adres waarop de site live staat, zonder slash aan het eind. Hierop
   * baseren we canonical-URL's, de sitemap en og:url. De www-variant en de oude
   * preview-host van de hoster worden in .htaccess naar dit adres doorverwezen.
   */
  url: 'https://tennisschoolvandenbroek.com',
  /** Hoe de trainer zich positioneert. */
  role: 'Zelfstandig tennistrainer',
  /** Plaatsen waar de trainer standaard de baan reserveert. */
  places: 'Walcheren, Serooskerke, Vrouwenpolder, Kamperland, Zierikzee en Middelharnis',
  /** Werkgebied, inclusief plaatsen daarbuiten. */
  region:
    'Walcheren, Serooskerke, Vrouwenpolder, Kamperland, Zierikzee en Middelharnis. Een andere plaats kan in overleg.',
  /** De slogan van de school, op de homepage, in de footer en in de paginatitel. */
  slogan: 'Elke slag met een plan.',
  email: 'vdbroek2026@outlook.com',
  phone: '06 11 36 13 74',
  /** Hetzelfde nummer in internationale vorm: voor WhatsApp en voor bellen. */
  whatsappNumber: '31611361374',
  address: 'Gerbrandystraat 89',
  postalCity: '4384 ND Vlissingen',
  chamberOfCommerce: '22031551',
  /** Optionele link naar een bestaande website. */
  existingWebsite: null as string | null,
  /** Reactietermijn die de school hanteert. */
  responsePromise: 'Je krijgt binnen één werkdag antwoord.',
  /** Waar elke training op voortbouwt. */
  promise: 'Elke training begint bij wat je al kunt en bouwt van daaruit verder.',
} as const

export type SiteConfig = typeof site

/** Telefoonnummer in de vorm die een telefoon begrijpt. */
export const telHref = `tel:+${site.whatsappNumber}`

/** Start een WhatsApp-gesprek met een korte openingszin, zodat niemand hoeft te beginnen. */
export function whatsappHref(message = 'Hallo, ik heb een vraag over training.') {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/** True als een waarde nog een invulveld is, zoals "[ADRES]". */
export function isPlaceholder(value: string | null | undefined): boolean {
  return typeof value === 'string' && /\[[^\]]+\]/.test(value)
}

export const nav = [
  { href: '/aanbod', label: 'Aanbod' },
  { href: '/over-ons', label: 'Over ons' },
  { href: '/locaties', label: 'Locaties' },
  { href: '/faq', label: 'Vragen' },
  { href: '/contact', label: 'Contact' },
] as const
