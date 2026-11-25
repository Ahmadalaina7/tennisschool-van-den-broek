import { LANGS, localizePath, type Lang } from '../../i18n/core'
import { site } from '../../site'
import type { Programme } from '../../shared/types'
import { OG_IMAGE_PATH, SITE_URL, absoluteUrl } from './seo'

/** Vaste id's, zodat de onderdelen van de graph naar elkaar kunnen verwijzen. */
export const ORGANIZATION_ID = `${SITE_URL}/#organisatie`
export const WEBSITE_ID = `${SITE_URL}/#website`

/** Plaatsen waar de trainer werkt; komt overeen met de teksten op de site. */
const AREA_SERVED = ['Walcheren', 'Serooskerke', 'Vrouwenpolder', 'Kamperland', 'Zierikzee', 'Middelharnis', 'Zeeland']

const ORGANIZATION_DESCRIPTION: Record<Lang, string> = {
  nl: 'Tennisschool R.W. van den Broek geeft privétraining, jeugdtraining, volwassenentraining en clinics op Walcheren, in Serooskerke, Vrouwenpolder, Kamperland, Zierikzee en Middelharnis.',
  en: 'Tennisschool R.W. van den Broek offers private training, youth training, adult groups and clinics in Walcheren, Serooskerke, Vrouwenpolder, Kamperland, Zierikzee and Middelharnis.',
  de: 'Die Tennisschule R.W. van den Broek bietet Privattraining, Jugendtraining, Erwachsenentraining und Clinics in Walcheren, Serooskerke, Vrouwenpolder, Kamperland, Zierikzee und Middelharnis.',
}

/** De school als lokaal bedrijf op een sportlocatie. */
export function organizationLd(lang: Lang) {
  return {
    '@type': ['SportsActivityLocation', 'LocalBusiness'],
    '@id': ORGANIZATION_ID,
    name: `Tennisschool ${site.name}`,
    alternateName: 'Tennisschool van den Broek',
    url: `${SITE_URL}/`,
    description: ORGANIZATION_DESCRIPTION[lang],
    image: absoluteUrl(OG_IMAGE_PATH),
    logo: absoluteUrl('/images/logo-mail.png'),
    telephone: `+${site.whatsappNumber}`,
    email: site.email,
    slogan: site.slogan,
    priceRange: 'Op aanvraag',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address,
      postalCode: '4384 ND',
      addressLocality: 'Vlissingen',
      addressRegion: 'Zeeland',
      addressCountry: 'NL',
    },
    areaServed: AREA_SERVED.map((name) => ({ '@type': 'Place', name })),
    availableLanguage: LANGS.map((item) => item.code as string),
  }
}

/** De site als geheel, in de taal van de pagina. */
export function websiteLd(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: `Tennisschool ${site.name}`,
    inLanguage: lang,
    publisher: { '@id': ORGANIZATION_ID },
  }
}

/** Kruimelpad: home en de huidige pagina. */
export function breadcrumbsLd({ rest, title, lang }: { rest: string; title: string; lang: Lang }) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: `Tennisschool ${site.name}`,
        item: absoluteUrl(localizePath('/', lang)),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: title,
        item: absoluteUrl(localizePath(rest, lang)),
      },
    ],
  }
}

/** Het aanbod als lijst van diensten, met dezelfde teksten als op de pagina. */
export function servicesLd(programmes: Programme[], lang: Lang) {
  return {
    '@type': 'ItemList',
    name: `Aanbod tennisschool ${site.name}`,
    itemListElement: programmes.map((programme, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: programme.title,
        description: programme.summary,
        serviceType: programme.title,
        provider: { '@id': ORGANIZATION_ID },
        areaServed: AREA_SERVED.map((name) => ({ '@type': 'Place', name })),
        url: absoluteUrl(localizePath(`/aanbod/${programme.slug}`, lang)),
      },
    })),
  }
}

/**
 * Zet de onderdelen om naar één JSON-LD-blok. De `<` wordt geëscaped, zodat er
 * nooit een scripttag in de tekst kan sluiten.
 */
export function jsonLd(items: unknown[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': items }).replace(/</g, '\\u003c')
}
