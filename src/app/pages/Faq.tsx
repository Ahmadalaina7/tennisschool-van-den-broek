import { Link } from '../../i18n/router'
import { useT } from '../../i18n/core'
import { ArrowRight } from 'lucide-react'

import { site } from '../../site'
import { Accordion, type AccordionItem } from '../components/Accordion'
import { PageMeta } from '../components/PageMeta'
import { buttonClass } from '../components/ui'

type Translate = ReturnType<typeof useT>

/** De vragen staan in het Nederlands in de bron; `t` vertaalt ze per taal. */
function buildItems(t: Translate): AccordionItem[] {
  return [
    {
      question: t('Ik ben op vakantie in Nederland. Kan ik een training volgen?'),
      answer: (
        <>
          {t(
            'Ja. Eén training of een paar dagen achter elkaar. Privé of als duo. Je kiest de baan, de trainer reserveert hem. Plan de training via het formulier of stuur een WhatsApp-bericht.',
          )}
        </>
      ),
    },
    {
      question: t('Voor wie zijn de trainingen bedoeld?'),
      answer: (
        <>
          {t(
            'Voor jeugd en volwassenen, van beginner tot gevorderde. Je geeft je niveau en voorkeursdag door; de trainer kijkt waar je staat en deelt je in bij een groep of plant een privétraining.',
          )}
        </>
      ),
    },
    {
      question: t('Hoe plan ik een training?'),
      answer: (
        <>
          {t(
            'Kies in het formulier “training”, de training die je wilt volgen en een voorkeursdag in de agenda. Daarna vul je per deelnemer de naam, leeftijd en speelervaring in, geef je door waar je wilt trainen en laat je je contactgegevens achter. Je ziet direct een aanvraagnummer op het scherm; bewaar dat nummer als je later iets wilt vragen.',
          )}
        </>
      ),
    },
    {
      question: t('Kan ik op een binnenbaan trainen?'),
      answer: (
        <>
          {t(
            'Ja. In het formulier kies je bij “Binnen of buiten trainen?” voor een overdekte baan. De trainer zoekt een binnenbaan in de buurt, reserveert die en laat bij de bevestiging weten waar je speelt. Kies je geen voorkeur, dan kijkt de trainer wat het beste past bij het moment en het weer.',
          )}
        </>
      ),
    },
    {
      question: t('Is mijn voorkeursdag al een afspraak?'),
      answer: (
        <>
          {t(
            'De agenda laat zien wanneer het jou schikt, niet wanneer de baan vrij is. De trainer bevestigt het definitieve moment en de indeling. Kun je niet of gaat de training niet door? Mail, app of bel de trainer; dat staat ook in de bevestigingsmail.',
          )}
        </>
      ),
    },
    {
      question: t('Moet ik zelf een baan reserveren?'),
      answer: (
        <>
          {t(
            'Nee. Je geeft in het formulier door waar je wilt trainen en de trainer boekt de baan. Je hoeft dus geen baan te reserveren en betaalt vooraf niets. Weet je nog geen baan, dan denkt de trainer mee; bij de bevestiging hoor je op welke baan je terechtkomt.',
          )}
        </>
      ),
    },
    {
      question: t('Waar vind ik de trainingstijden?'),
      answer: (
        <>
          {t('In het')}{' '}
          <Link to="/aanbod" className="font-medium text-clay underline underline-offset-2">
            {t('aanbod')}
          </Link>{' '}
          {t(
            'zie je per training wat erbij hoort. Trainingstijden en duur verschillen per groep; de trainer bevestigt ze bij je aanvraag. Je voorkeursdag in de agenda is een wens: de trainer kijkt welke groep en welk moment het beste passen.',
          )}
        </>
      ),
    },
    {
      question: t('Wat kost een training en hoe betaal ik?'),
      answer: (
        <>
          {t(
            'Dat verschilt per trainingsvorm en per groep. Het definitieve tarief bevestigt de trainer bij je aanvraag. Betalen gaat in overleg met de trainer; op deze site zit geen online betaalproces.',
          )}
        </>
      ),
    },
    {
      question: t('Heb ik een account nodig?'),
      answer: (
        <>
          {t(
            'Nee. Een training of inschrijving vraag je aan zonder account. Alleen medewerkers van de school loggen in op het beheer om aanvragen te behandelen.',
          )}
        </>
      ),
    },
    {
      question: t('Wat gebeurt er met de gegevens van mijn kind?'),
      answer: (
        <>
          {t(
            'Voor een leerling onder 18 jaar vragen we de gegevens van een ouder of verzorger als contactpersoon. We vragen geen geboortedatum, BSN of medische informatie. De aanvraag is alleen zichtbaar voor bevoegde medewerkers. Zie de',
          )}{' '}
          <Link to="/privacy" className="font-medium text-clay underline underline-offset-2">
            {t('privacyverklaring')}
          </Link>
          .
        </>
      ),
    },
    {
      question: t('Kan ik me direct inschrijven voor een training?'),
      answer: (
        <>
          {t(
            'Ja. Kies in het formulier de training die je wilt volgen. Geef je speelervaring en een voorkeursdag door; de trainer laat weten of er plek is en wanneer de training start.',
          )}
        </>
      ),
    },
    {
      question: t('Hoe snel krijg ik antwoord?'),
      answer: (
        <>
          {t(site.responsePromise)}{' '}
          {t('Op het scherm krijg je direct een aanvraagnummer waarmee je kunt navragen hoe het ervoor staat.')}
        </>
      ),
    },
    {
      question: t('Kan ik een training voor een school of bedrijf aanvragen?'),
      answer: (
        <>
          {t(
            'Dat kan via het contactformulier. Beschrijf het aantal deelnemers, de gewenste periode en het onderwerp. De trainer kijkt wat er mogelijk is en laat de voorwaarden weten voordat er iets vastligt.',
          )}
        </>
      ),
    },
    {
      question: t('Wat als ik een fout heb gemaakt in mijn aanvraag?'),
      answer: (
        <>
          {t(
            'Neem contact op met de trainer en noem je aanvraagnummer. De trainer kan de gegevens in het beheer corrigeren; je hoeft dan geen tweede aanvraag te versturen.',
          )}
        </>
      ),
    },
  ]
}

export function Faq() {
  const t = useT()
  const items = buildItems(t)

  return (
    <>
      <PageMeta
        title={t('Veelgestelde vragen')}
        description={t('Antwoorden over tennistrainingen, inschrijven, niveaus, gegevens en de afhandeling van aanvragen.')}
      />

      <section className="container-page pt-10 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h1 className="font-display text-[clamp(2.1rem,4.6vw,3.2rem)] font-semibold leading-[1] tracking-[-0.042em]">
              {t('Veelgestelde vragen')}
            </h1>
            <p className="mt-4 max-w-[38ch] text-[14.5px] leading-relaxed text-muted">
              {t('Over de aanvraag, de indeling van de trainingen en wat er met je gegevens gebeurt.')}
            </p>
            <div className="mt-6 rounded-card border border-line bg-surface p-5">
              <p className="text-[13.5px] leading-relaxed text-ink-soft">
                {t('Staat je vraag er niet bij? Stuur een bericht; je krijgt antwoord van de trainer.')}
              </p>
              <Link to="/contact" className={buttonClass('secondary', 'md', 'mt-4 w-full sm:w-auto')}>
                {t('Stel je vraag')}
              </Link>
            </div>
          </div>

          <div className="lg:pt-2">
            <h2 className="sr-only">{t('Antwoorden op veelgestelde vragen')}</h2>
            <Accordion items={items} />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md')}>
                {t('Plan je training')}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/aanbod" className={buttonClass('ghost', 'md')}>
                {t('Bekijk het aanbod')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
