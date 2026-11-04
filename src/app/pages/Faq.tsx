import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

import { site } from '../../site'
import { Accordion, type AccordionItem } from '../components/Accordion'
import { PageMeta } from '../components/PageMeta'
import { buttonClass } from '../components/ui'

const ITEMS: AccordionItem[] = [
  {
    question: 'Moet ik lid zijn van een vereniging?',
    answer: (
      <>
        Nee. Tennisschool {site.name} is een zelfstandige school: je hoeft geen lid te zijn van een tennisvereniging en je
        betaalt geen contributie. Je boekt de les rechtstreeks bij de trainer. Speel je al bij een club, dan kun je daar
        gewoon lid blijven.
      </>
    ),
  },
  {
    question: 'Hoe plan ik een tennisles?',
    answer: (
      <>
        Kies in het formulier “tennisles”, de les die je wilt volgen en een voorkeursdag in de agenda. Daarna vul je per
        deelnemer de naam, leeftijd en speelervaring in, geef je door waar je wilt trainen en laat je je contactgegevens achter. Je ziet
        direct een aanvraagnummer op het scherm; bewaar dat nummer als je later iets wilt vragen.
      </>
    ),
  },
  {
    question: 'Is mijn voorkeursdag al een afspraak?',
    answer: (
      <>
        Nee. De agenda laat zien wanneer het jou schikt, niet wanneer de baan vrij is. De school bevestigt het definitieve
        moment en de indeling. Daarom tonen we nergens “beschikbare” of “volgeboekte” momenten die niet actueel zijn.
      </>
    ),
  },
  {
    question: 'Moet ik zelf een baan reserveren?',
    answer: (
      <>
        Nee. Je geeft in het formulier door waar je wilt trainen en de school boekt de baan. Je hoeft dus geen baan te
        reserveren en betaalt vooraf niets. Weet je nog geen baan, dan denkt de trainer mee; bij de bevestiging hoor je op
        welke baan je terechtkomt.
      </>
    ),
  },
  {
    question: 'Waar vind ik de lestijden?',
    answer: (
      <>
        In het{' '}
        <Link to="/aanbod" className="font-medium text-clay underline underline-offset-2">
          aanbod
        </Link>{' '}
        zie je per les wat erbij hoort. Lestijden en duur verschillen per groep; de trainer bevestigt ze bij je aanvraag.
        Je voorkeursdag in de agenda is een wens: de school kijkt welke groep en welk moment het beste passen.
      </>
    ),
  },
  {
    question: 'Wat kost een les en hoe betaal ik?',
    answer: (
      <>
        Dat verschilt per lesvorm en per groep. Het definitieve tarief bevestigt de trainer bij je aanvraag. Betalen gaat in
        overleg met de school; op deze site zit geen online betaalproces.
      </>
    ),
  },
  {
    question: 'Heb ik een account nodig?',
    answer: (
      <>
        Nee. Een tennisles of inschrijving vraag je aan zonder account. Alleen medewerkers van de school loggen in op het
        beheer om aanvragen te behandelen.
      </>
    ),
  },
  {
    question: 'Wat gebeurt er met de gegevens van mijn kind?',
    answer: (
      <>
        Voor een leerling onder 18 jaar vragen we de gegevens van een ouder of verzorger als contactpersoon. We vragen geen
        geboortedatum, BSN of medische informatie. De aanvraag is alleen zichtbaar voor bevoegde medewerkers. Zie de{' '}
        <Link to="/privacy" className="font-medium text-clay underline underline-offset-2">
          privacyverklaring
        </Link>
        .
      </>
    ),
  },
  {
    question: 'Kan ik me inschrijven zonder eerst een losse les?',
    answer: (
      <>
        Ja. Kies “inschrijving” in het formulier als je al weet welke les je wilt volgen. Geef je speelervaring en een
        voorkeursdag door; de school laat weten of er plek is en wanneer de les start.
      </>
    ),
  },
  {
    question: 'Hoe snel krijg ik antwoord?',
    answer: (
      <>
        {site.responsePromise} Op het scherm krijg je direct een aanvraagnummer waarmee je kunt navragen hoe het ervoor
        staat.
      </>
    ),
  },
  {
    question: 'Kan ik een clinic of kamp voor een groep aanvragen?',
    answer: (
      <>
        Dat kan via het contactformulier. Beschrijf het aantal deelnemers, de gewenste periode en het onderwerp. De school
        kijkt wat er mogelijk is en laat de voorwaarden weten voordat er iets vastligt.
      </>
    ),
  },
  {
    question: 'Wat als ik een fout heb gemaakt in mijn aanvraag?',
    answer: (
      <>
        Neem contact op met de school en noem je aanvraagnummer. Medewerkers kunnen de gegevens in het beheer corrigeren; je
        hoeft dan geen tweede aanvraag te versturen.
      </>
    ),
  },
]

export function Faq() {
  return (
    <>
      <PageMeta
        title="Veelgestelde vragen"
        description="Antwoorden over tennislessen, inschrijven, niveaus, gegevens en de afhandeling van aanvragen."
      />

      <section className="container-page pt-10 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Vragen</p>
            <h1 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.2rem)] font-semibold leading-[1] tracking-[-0.042em]">
              Veelgestelde vragen
            </h1>
            <p className="mt-4 max-w-[38ch] text-[14.5px] leading-relaxed text-muted">
              Over de aanvraag, de indeling van de lessen en wat er met je gegevens gebeurt.
            </p>
            <div className="mt-6 rounded-card border border-line bg-surface p-5">
              <p className="text-[13.5px] leading-relaxed text-ink-soft">
                Staat je vraag er niet bij? Stuur een bericht; je krijgt antwoord van de school.
              </p>
              <Link to="/contact" className={buttonClass('secondary', 'md', 'mt-4 w-full sm:w-auto')}>
                Stel je vraag
              </Link>
            </div>
          </div>

          <div className="lg:pt-2">
            <h2 className="sr-only">Antwoorden op veelgestelde vragen</h2>
            <Accordion items={ITEMS} />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md')}>
                Plan je tennisles
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/aanbod" className={buttonClass('ghost', 'md')}>
                Bekijk het aanbod
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
