/**
 * Het vaste aanbod, de trainer en de locatie als platte data.
 *
 * Deze lijst is de bron voor twee dingen: de seed van de database (Worker) en de
 * statische build voor Plesk. Daar is geen API, dus neemt de site dit aanbod
 * rechtstreeks uit de build mee. Zo staan er nooit twee verschillende versies
 * van de teksten in de repo.
 *
 * De schoolgegevens komen uit het handelsregister (KvK 22031551) en de openbare
 * bedrijfsvermeldingen van Tennisschool R.W. van den Broek in Vlissingen.
 * Tarieven en trainingstijden zijn nog niet aangeleverd en staan daarom op
 * "op aanvraag"; de trainer vult ze aan in het beheer.
 */

export type ProgrammeSeed = {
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

export type CoachSeed = {
  name: string
  role: string
  bio: string | null
  qualifications: string | null
  sortOrder: number
}

export type LocationSeed = {
  name: string
  address: string | null
  city: string | null
  postcode: string | null
  accessNote: string | null
  sortOrder: number
}

export const PROGRAMMES: ProgrammeSeed[] = [
  {
    slug: 'tenniskids',
    title: 'Tenniskids',
    audience: 'jeugd',
    level: 'beginner',
    format: 'groep',
    summary: 'Eerste kennismaking voor kinderen van ongeveer 6 tot 12 jaar.',
    description:
      'Spelenderwijs kennismaken met tennis: balgevoel, coördinatie en de eerste slagen. Voor kinderen die nog niet of net beginnen. De indeling is op leeftijd. Een eigen racket is in het begin niet nodig.',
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
    summary: 'Vervolg voor jeugd die al slaat, in een groep van 2 tot 4.',
    description:
      'Voor jeugdspelers die de basis al hebben en verder willen. In een vaste groep van 2 tot 4 werk je aan grip, voetenwerk, balans en puntjes, ingedeeld naar speelniveau.',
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
    summary: 'Precies twee spelers: vrienden, een dubbelkoppel of ouder en kind.',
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
    summary: 'Eén thema voor spelers of vrienden, zoals opslag of dubbel.',
    description:
      'Bijvoorbeeld opslag, netspel of dubbelspel. Voor spelers en vrienden: de trainer stemt inhoud, niveau en duur vooraf af, zodat iedereen met hetzelfde idee de baan af gaat.',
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
      'De trainer komt naar de school of plant de training op een baan in de buurt. Groepsgrootte, leeftijd en tijdstip stemt de trainer af met de school.',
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
    summary: 'Een tennisuitje voor collega’s. De trainer regelt baan en training.',
    description:
      'Voor een team, een afdeling of een relatie. De trainer stemt niveau en duur af, reserveert de baan en geeft de training.',
    schedule: null,
    durationMin: null,
    priceCents: null,
    priceNote: '',
    sortOrder: 70,
  },
]

export const COACHES: CoachSeed[] = [
  {
    name: 'R.W. van den Broek',
    role: 'Tennistrainer en eigenaar',
    bio: 'Zelfstandig tennistrainer. Geeft privétraining, groepen, duo en clinics, en trainingen voor scholen en bedrijven, op Walcheren, in Serooskerke, Vrouwenpolder, Kamperland, Zierikzee en Middelharnis. Een andere plaats kan in overleg. Jij kiest de baan; de trainer reserveert hem.',
    qualifications: null,
    sortOrder: 10,
  },
]

export const LOCATIONS: LocationSeed[] = [
  {
    name: 'Walcheren, Serooskerke, Vrouwenpolder, Kamperland, Zierikzee en Middelharnis',
    address: 'Walcheren, Serooskerke, Vrouwenpolder, Kamperland, Zierikzee en Middelharnis',
    city: null,
    postcode: null,
    accessNote:
      'De training is op Walcheren, in Serooskerke, Vrouwenpolder, Kamperland, Zierikzee of Middelharnis. Een andere plaats kan in overleg. Bij de bevestiging hoor je op welke baan je terechtkomt.',
    sortOrder: 10,
  },
]
