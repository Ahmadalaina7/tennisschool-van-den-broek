/**
 * Eén plek voor alle bedrijfsgegevens van de tennisschool.
 *
 * Dit zijn de echte gegevens van de school; alleen tarieven en lestijden staan
 * bewust op "op aanvraag", omdat de trainer die per leerling afstemt.
 */
export const site = {
  /** Naam van de tennisschool; "Tennisschool" staat al als label boven de naam. */
  name: 'R.W. van den Broek',
  /** Hoe de trainer zich positioneert. */
  role: 'Zelfstandig tennistrainer',
  /** Werkgebied: de school heeft geen vaste leslocatie, de klant kiest de baan. */
  region: 'Op de baan die jij kiest',
  /** Eén zin die de school typeert. */
  tagline: 'Tennisles met een plan, van eerste bal tot wedstrijdpunt.',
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
  /** Kern van het aanbod: lessen zonder verenigingslidmaatschap. */
  membershipNote: 'Geen lidmaatschap nodig: je boekt rechtstreeks bij de trainer.',
} as const

export type SiteConfig = typeof site

/** Telefoonnummer in de vorm die een telefoon begrijpt. */
export const telHref = `tel:+${site.whatsappNumber}`

/** Start een WhatsApp-gesprek met een korte openingszin, zodat niemand hoeft te beginnen. */
export function whatsappHref(message = 'Hallo, ik heb een vraag over tennisles.') {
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
