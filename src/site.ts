/**
 * Eén plek voor alle bedrijfsgegevens van de tennisschool.
 *
 * Let op: de contactgegevens hieronder zijn voorbeeldgegevens om de site
 * compleet te kunnen tonen (het e-mailadres is bewust nog een invulveld).
 * Vervang ze door de echte gegevens van de trainer voordat je live gaat.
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
  email: '[E-MAILADRES]',
  phone: '0118 462 806',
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

/** True als een waarde nog een invulveld is, zoals "[E-MAILADRES]". */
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
