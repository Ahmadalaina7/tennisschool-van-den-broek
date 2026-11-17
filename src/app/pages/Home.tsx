import { ArrowRight, ArrowUpRight, Check, Mail, Phone } from 'lucide-react'

import { useT } from '../../i18n/core'
import { Link } from '../../i18n/router'
import { site, telHref, whatsappHref } from '../../site'
import { usePublicContent } from '../lib/api'
import { Accordion } from '../components/Accordion'
import { PageMeta } from '../components/PageMeta'
import { ProgrammeCard } from '../components/ProgrammeCard'
import { Reveal } from '../components/Reveal'
import { buttonClass, PlaceholderNotice, Tag, WhatsAppIcon } from '../components/ui'

const PILLARS = [
  {
    title: 'Techniek als basis',
    body: 'Elke training begint bij grip, voetenwerk, balans en controle. Van daaruit werk je aan je slagen en je spel.',
  },
  {
    title: 'Eén aanspreekpunt',
    body: 'Je spreekt de trainer die ook op de baan staat. Vragen over niveau, indeling of een clinic gaan rechtstreeks naar hem.',
  },
  {
    title: 'Instappen wanneer het past',
    body: 'Je plant training voor training; beginnen halverwege een training is in overleg mogelijk.',
  },
]

const STEPS = [
  {
    title: 'Kies je training',
    body: 'Privétraining is de basis. Daarnaast kies je een groep, duo, clinic, of een training voor school of bedrijf.',
  },
  {
    title: 'Geef je voorkeur door',
    body: 'In de agenda kies je een gewenste startdatum en een moment op de dag. Dat is een voorkeur, nog geen bevestigde training.',
  },
  {
    title: 'De trainer bevestigt',
    body: 'Je aanvraag komt direct bij de trainer binnen. De trainer neemt contact op over de indeling en de startdatum.',
  },
]

const FAQ = [
  {
    question: 'Ik ben op vakantie in Nederland. Kan ik een training volgen?',
    answer:
      'Ja. Eén training of een paar dagen achter elkaar. Je kiest de baan, de trainer reserveert hem. Plan de training via het formulier of stuur een WhatsApp-bericht.',
  },
  {
    question: 'Voor wie zijn de trainingen bedoeld?',
    answer:
      'Voor jeugd en volwassenen, van beginner tot gevorderde. Je geeft je niveau en voorkeursdag door; de trainer kijkt waar je staat en deelt je in bij een groep of plant een privétraining.',
  },
  {
    question: 'Hoe plan ik een training?',
    answer:
      'Via het aanvraagformulier kies je “training”, de training die je wilt volgen en een voorkeursdatum in de agenda. Je ontvangt direct een aanvraagnummer op het scherm. De trainer neemt daarna contact op om het moment te bevestigen.',
  },
  {
    question: 'Is mijn voorkeursdatum al een afspraak?',
    answer:
      'Nee. De agenda geeft door wanneer het jou schikt; de trainer bevestigt pas daarna of dat moment lukt. Je ziet daarom nergens in de agenda “beschikbare” of “volgeboekte” momenten staan.',
  },
  {
    question: 'Wat gebeurt er met mijn gegevens?',
    answer:
      'Je aanvraag wordt opgeslagen in het beveiligde beheer van de school en is alleen zichtbaar voor de trainer. We vragen alleen wat nodig is om de aanvraag te behandelen. Lees de privacyverklaring voor de details.',
  },
  {
    question: 'Moet ik zelf een baan reserveren?',
    answer:
      'Nee. Je geeft in het formulier door waar je wilt trainen en de trainer boekt de baan. Je hoeft dus geen baan te reserveren en betaalt vooraf niets. Weet je nog geen baan, dan denkt de trainer mee; bij de bevestiging hoor je op welke baan je terechtkomt.',
  },
  {
    question: 'Wat kost een training?',
    answer:
      'Dat verschilt per trainingsvorm en per groep. Bij elke training zie je wat erbij hoort; het definitieve tarief bevestigt de trainer bij je aanvraag. Betalen gaat in overleg met de trainer; op deze site zit geen online betaalproces.',
  },
]

const LOCATION_CHOICES = [
  {
    title: 'Je eigen vereniging',
    body: 'Speel je al bij een club? Dan kan de training vaak gewoon op de banen waar je lid bent.',
  },
  {
    title: 'Openbare banen',
    body: 'Overal waar een baan vrij is, huurt de trainer die voor je training; jij hoeft niets te reserveren.'
  },
  {
    title: 'Nog geen baan',
    body: 'Weet je nog niet waar je speelt? Laat het open of noem alleen de plaats; de trainer denkt mee.',
  },
]

function AgendaSketch() {
  return (
    <svg
      viewBox="0 0 240 200"
      className="w-full max-w-[260px]"
      role="img"
      aria-label="Illustratie van een agenda waarin een voorkeursdag wordt aangewezen"
    >
      <rect x="4" y="16" width="232" height="180" rx="16" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)" />
      <path d="M4 56h232" stroke="rgba(255,255,255,0.16)" />
      <path d="M32 8v18M208 8v18" stroke="rgba(255,255,255,0.4)" strokeWidth="4" strokeLinecap="round" />
      {Array.from({ length: 28 }).map((_, index) => {
        const column = index % 7
        const row = Math.floor(index / 7)
        return (
          <rect
            key={index}
            x={26 + column * 28}
            y={72 + row * 28}
            width="18"
            height="18"
            rx="5"
            fill="rgba(255,255,255,0.12)"
          />
        )
      })}
      <rect x="106" y="128" width="18" height="18" rx="5" fill="var(--color-ball)" />
      <circle cx="115" cy="137" r="3.2" fill="var(--color-court-deep)" />
      <path d="M186 104c12 8 16 20 8 32" stroke="rgba(255,255,255,0.35)" strokeDasharray="3 5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function HeroCopy() {
  const t = useT()
  return (
    <div className="hero-copy max-w-[48rem]">
      <p className="eyebrow">{t('Tennisschool {name}', { name: site.name })}</p>
      <h1 className="mt-3 font-display text-[clamp(2.6rem,5.4vw,4.7rem)] font-extrabold leading-[0.97] tracking-[-0.06em] text-balance text-court">
        <span className="sr-only">{t('Tennisschool {name}', { name: site.name })}. </span>
        {t('Elke slag')} <em className="whitespace-nowrap">{t('met een plan')}</em>.
      </h1>

      <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.7] text-muted sm:text-[16.5px]">
        {t('Privétraining op de baan die jij kiest. Ook in een groep, als duo of clinic, en voor scholen en bedrijven.')}
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Link to="/aanvragen?type=proefles&programme=priveles" className={buttonClass('primary', 'lg', 'w-full justify-center sm:w-auto')}>
          {t('Plan je privétraining')}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <Link to="/aanbod" className={buttonClass('secondary', 'lg', 'w-full justify-center sm:w-auto')}>
          {t('Bekijk het aanbod')}
        </Link>
      </div>
    </div>
  )
}

export function Home() {
  const t = useT()
  const content = usePublicContent()
  const programmes = content.data?.programmes ?? []
  const featured = [...programmes].sort((a, b) => Number(b.format === 'prive') - Number(a.format === 'prive') || a.sortOrder - b.sortOrder)

  return (
    <>
      <PageMeta
        title={t(site.slogan)}
        description={t(
          'Tennisschool {name}: privétraining op de baan die jij kiest, ook tijdens je vakantie in Nederland. Ook in een groep, als duo of clinic, en voor scholen en bedrijven.',
          { name: site.name },
        )}
      />

      <div className="page-glow relative pb-8 sm:pb-12">
        <section className="container-page relative pt-10 sm:pt-14 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <HeroCopy />

        <figure className="relative lg:-ml-2">
          <img
            src="/images/hero-tennis.jpg"
            alt={t('Tennisser slaat een bal tijdens een training op de baan')}
            width={1600}
            height={1067}
            className="h-[210px] w-full object-cover shadow-[0_28px_68px_rgba(11,36,28,0.18)] [border-radius:24px_24px_66px_24px] sm:h-[420px] lg:h-[500px] lg:[border-radius:34px_34px_108px_34px]"
            loading="eager"
            decoding="async"
          />
          <Link
            to="/locaties"
            className="relative z-10 mx-3.5 -mt-8 block max-w-none rounded-2xl bg-[linear-gradient(145deg,#1a4a38,#0b241c)] px-4 py-4 text-white shadow-[0_18px_40px_rgba(11,36,28,0.28)] sm:absolute sm:bottom-8 sm:left-0 sm:mx-0 sm:mt-0 sm:max-w-[250px] sm:-translate-x-3"
          >
            <span className="block font-extrabold text-[#ffb86d]">{t('Op jouw baan')}</span>
            <span className="mt-1 block text-[14px] leading-snug text-white/80">{t('De trainer boekt de baan. Jij komt spelen.')}</span>
          </Link>
        </figure>
        </div>
        </section>
      </div>

      <section className="bg-[linear-gradient(90deg,#0b241c,#12382a_45%,#0b241c)] text-white">
        <div className="container-page flex flex-col items-center gap-1 py-3 text-center min-[1280px]:flex-row min-[1280px]:justify-center min-[1280px]:gap-3 min-[1280px]:py-3.5">
          <p className="max-w-[22rem] text-balance text-[14px] font-extrabold leading-tight min-[1280px]:max-w-none min-[1280px]:text-nowrap min-[1280px]:text-[15px]">
            {t('Training op de baan die jij kiest')}
          </p>
          <span aria-hidden className="hidden size-1.5 shrink-0 rounded-full bg-orange min-[1280px]:block" />
          <p className="max-w-[22rem] text-balance text-[14px] font-bold leading-tight text-[#ffb767] min-[1280px]:max-w-none min-[1280px]:text-[15px]">
            {t(site.promise)}
          </p>
        </div>
      </section>

      <section className="container-page mt-14 sm:mt-16" aria-labelledby="vakantie-titel">
        <div className="overflow-hidden rounded-2xl bg-[#0a2a1d] px-6 py-8 text-white sm:px-10 sm:py-12">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d7e56a]">Visiting the Netherlands</p>
              <h2
                id="vakantie-titel"
                className="mt-3 max-w-[14ch] font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
              >
                {t('Training tijdens je vakantie.')}
              </h2>
              <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.65] text-white">
                {t('Private tennis training during your stay. You choose the court.')}
              </p>
              <p className="mt-3 max-w-[52ch] text-[14.5px] leading-[1.7] text-white/72">
                {t('Eén training of een paar dagen achter elkaar, privé of als duo. De trainer reserveert de baan aan de Zeeuwse kust. Jij komt spelen.')}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to="/aanvragen?type=proefles&programme=priveles" className={buttonClass('primary', 'lg', 'w-full justify-center sm:w-auto')}>
                  {t('Plan je training')}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <a
                  href={whatsappHref('Hello, I would like tennis training during my stay in the Netherlands.')}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonClass('secondary', 'lg', 'w-full justify-center sm:w-auto')}
                >
                  <WhatsAppIcon className="size-4" aria-hidden />
                  WhatsApp
                </a>
              </div>
            </div>
            <ul className="grid gap-3">
              {[
                ['Op jouw niveau', 'Beginner of gevorderd. De training sluit aan op wat je al kunt.'],
                ['Eén training of een reeks', 'Een los moment, of een paar dagen tijdens je verblijf.'],
                ['De baan is geregeld', 'Jij kiest waar je speelt. De trainer reserveert de baan.'],
              ].map(([title, body]) => (
                <li key={title} className="rounded-xl border border-white/12 bg-white/6 px-4 py-3.5">
                  <p className="flex items-center gap-2 text-[14.5px] font-semibold tracking-[-0.02em]">
                    <Check className="size-4 shrink-0 text-[#d7e56a]" aria-hidden />
                    {t(title)}
                  </p>
                  <p className="mt-1 pl-6 text-[13px] leading-relaxed text-white/68">{t(body)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-page mt-14 sm:mt-16" aria-labelledby="baan-titel">
        <div className="overflow-hidden rounded-2xl border border-line bg-paper-deep px-5 py-7 sm:px-10 sm:py-10">
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <h2
                id="baan-titel"
                className="max-w-[20ch] text-[clamp(1.6rem,3.4vw,2.4rem)] font-semibold tracking-[-0.035em]"
              >
                {t('Elke training begint bij wat je al kunt.')}
              </h2>
              <p className="mt-3 max-w-[46ch] text-[14.5px] leading-[1.7] text-muted">
                {t('Je geeft je niveau en voorkeursdag door; de trainer kijkt waar je staat en stelt de training daarop af. Kleine groepen, duidelijke doelen per training en begeleiding van een trainer die de groep kent.')}
              </p>
              <Link
                to="/locaties"
                className="mt-5 inline-flex min-h-10 items-center gap-1.5 border-b border-ink/20 pb-1 text-[13.5px] font-medium text-ink transition-colors duration-200 hover:border-clay hover:text-clay"
              >
                {t('Bekijk de locaties')}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </div>
            <figure className="relative order-first mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl bg-surface lg:order-none lg:max-w-[380px]">
              <img
                src="/images/baan-detail.jpg"
                alt={t('Speelster slaat een backhand op de baan, met een lange schaduw in de zon')}
                width={1200}
                height={1800}
                className="kenburns h-[230px] w-full object-cover object-[50%_42%] sm:h-[300px] lg:h-[380px]"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-xl border border-line border-l-[3px] border-l-[#ff8a05] bg-surface px-3.5 py-2.5 shadow-[0_10px_24px_rgba(11,36,28,0.12)]">
                <p className="text-[15px] font-bold tracking-[-0.02em] text-ink">{t('Aandacht voor de basis')}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-muted">{t('Grepen, voetenwerk, balans en controle.')}</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="container-page mt-20 sm:mt-24" aria-labelledby="aanbod-titel">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="aanbod-titel" className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.038em]">
              {t('Alle trainingen')}
            </h2>
            <p className="mt-2 max-w-[58ch] text-[14.5px] leading-[1.7] text-muted">
              {t('Privétraining staat bovenaan. Daarnaast tenniskids, jeugdtraining, volwassenengroepen, duo, clinic, scholen en bedrijven. Tarieven en de baan stemt de trainer met je af.')}
            </p>
          </div>
          <Link
            to="/aanbod"
            className="group inline-flex min-h-10 items-center gap-1.5 pb-1 text-[13.5px] font-medium text-ink transition-colors duration-200 hover:text-clay"
          >
            {t('Alle trainingen')}
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.isLoading
            ? Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-[248px] animate-pulse rounded-[15px] border border-line bg-surface/70" />
              ))
            : featured.map((programme, index) => (
                <Reveal key={programme.id} index={index}>
                  <ProgrammeCard programme={programme} />
                </Reveal>
              ))}
        </div>

        {!content.isLoading && featured.length === 0 ? (
          <p className="mt-8 rounded-[15px] border border-dashed border-line-strong px-5 py-6 text-[14px] text-muted">
            {t('Het aanbod wordt hier binnenkort geplaatst. Neem intussen contact op om de mogelijkheden te bespreken.')}
          </p>
        ) : null}
      </section>

      <section className="container-page mt-20 sm:mt-24" aria-labelledby="bedrijf-titel">
        <div className="grid gap-8 overflow-hidden rounded-2xl border border-line border-l-[3px] border-l-[#ff8a05] bg-surface px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">{t('Voor bedrijven')}</p>
            <h2
              id="bedrijf-titel"
              className="mt-3 max-w-[16ch] font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
            >
              {t('Een tennisuitje, door de trainer geregeld.')}
            </h2>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.7] text-muted">
              {t('Voor een team, een afdeling of een relatie. Clinic of een reeks trainingen. De trainer stemt niveau en duur af, reserveert de baan en geeft de training.')}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/aanvragen?type=proefles&programme=bedrijven" className={buttonClass('primary', 'lg', 'w-full justify-center sm:w-auto')}>
                {t('Plan het uitje')}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/contact" className={buttonClass('secondary', 'lg', 'w-full justify-center sm:w-auto')}>
                {t('Stuur een bericht')}
              </Link>
            </div>
          </div>
          <ul className="grid gap-3">
            {[
              ['De baan', 'De trainer reserveert de baan die bij de groep past.'],
              ['Het programma', 'Niveau en duur worden vooraf afgestemd.'],
              ['De vorm', 'Een clinic op één dag, of een reeks trainingen.'],
            ].map(([title, body]) => (
              <li key={title} className="rounded-xl border border-line bg-paper px-4 py-3.5">
                <p className="text-[14.5px] font-semibold tracking-[-0.02em]">{t(title)}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{t(body)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page mt-20 sm:mt-24" aria-labelledby="zonder-titel">
        <div className="rounded-2xl border border-line bg-paper-deep/70 px-6 py-10 sm:px-10 sm:py-12">
          <div className="max-w-[54ch]">
            <h2 id="zonder-titel" className="text-[clamp(1.7rem,3.4vw,2.4rem)] font-semibold tracking-[-0.035em]">
              {t('Elke training een stap verder.')}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">
              {t('Eén trainer, één tarief en een training die past bij jouw agenda. Je werkt in een groep van 2 tot 4 of één-op-één aan je spel, met duidelijke doelen per training.')}
            </p>
          </div>

          <ol className="mt-9 grid gap-8 sm:grid-cols-3 sm:gap-6">
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className="border-t border-gold/50 pt-5">
                <h3 className="text-[16.5px] font-semibold tracking-[-0.02em]">{t(pillar.title)}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{t(pillar.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page mt-20 sm:mt-24" aria-labelledby="werkwijze-titel">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 id="werkwijze-titel" className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.038em]">
              {t('Zo werkt een aanvraag')}
            </h2>
            <p className="mt-3 max-w-[38ch] text-[14.5px] leading-[1.7] text-muted">
              {t('Je vraagt online aan, de trainer bevestigt. Geen account nodig om een training te plannen.')}
            </p>
            <Link
              to="/aanvragen?type=proefles"
              className="mt-6 inline-flex min-h-10 items-center gap-1.5 border-b border-ink/20 pb-1 text-[13.5px] font-medium text-ink transition-colors duration-200 hover:border-clay hover:text-clay"
            >
              {t('Start je aanvraag')}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          </div>

          <ol className="grid gap-7 sm:gap-8">
            {STEPS.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[auto_1fr] gap-4 sm:gap-5">
                <span className="mt-0.5 grid size-7 place-items-center rounded-full bg-court text-[11.5px] font-semibold tabular text-white">
                  {index + 1}
                </span>
                <div className="border-b border-line pb-6">
                  <h3 className="text-[16.5px] font-semibold tracking-[-0.02em]">{t(step.title)}</h3>
                  <p className="mt-1.5 max-w-[52ch] text-[13.5px] leading-[1.65] text-muted">{t(step.body)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page mt-20 sm:mt-24">
        <div className="on-dark relative overflow-hidden rounded-[30px] border-l-[5px] border-orange bg-[linear-gradient(135deg,#0b241c,#1a4a38)] px-6 py-10 text-white sm:px-12 sm:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Tag tone="ball">{t('Training')}</Tag>
              {/* "plan je moment" blijft aan elkaar: anders staat "je" alleen
                  aan het begin van de tweede regel. */}
              <h2 className="mt-5 max-w-[20ch] text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
                {t('Kies je training,')}{' '}
                <span className="whitespace-nowrap">{t('plan je moment.')}</span>
              </h2>
              <p className="mt-4 max-w-[40ch] text-[14.5px] leading-[1.7] text-paper/80">
                {t('Je geeft een dag door, de trainer bevestigt het moment. Zo weet je snel waar je staat.')}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/aanvragen?type=proefles&programme=priveles" className={buttonClass('primary', 'lg')}>
                  {t('Plan je privétraining')}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link
                  to="/aanbod"
                  className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-[14.5px] font-medium text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/5 active:scale-[0.96]"
                >
                  {t('Bekijk het aanbod')}
                </Link>
              </div>
            </div>
            <div className="justify-self-center lg:justify-self-end">
              <AgendaSketch />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page mt-20 sm:mt-24" aria-labelledby="locaties-titel">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="locaties-titel"
              className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.038em]"
            >
              {t('Jij kiest de baan.')}
            </h2>
            <p className="mt-2 max-w-[58ch] text-[14.5px] leading-[1.7] text-muted">
              {t('Er is geen vaste trainingslocatie. Je speelt waar jij wilt: bij je eigen vereniging, op de openbare banen in de buurt of op een park verderop. Je geeft het door bij je aanvraag; de trainer boekt de baan.')}
            </p>
          </div>
          <Link
            to="/locaties"
            className="inline-flex min-h-10 items-center text-[13.5px] font-medium text-ink transition-colors duration-200 hover:text-clay"
          >
            {t('Meer over de baan')}
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATION_CHOICES.map((choice) => (
            <li key={choice.title} className="card-lift rounded-2xl border border-line bg-surface p-5">
              <h3 className="text-[16px] font-semibold tracking-[-0.02em]">{t(choice.title)}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{t(choice.body)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-20 sm:mt-24" aria-labelledby="faq-titel">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 id="faq-titel" className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.038em]">
              {t('Veelgestelde vragen')}
            </h2>
            <p className="mt-3 max-w-[34ch] text-[14.5px] leading-[1.7] text-muted">
              {t('Staat je vraag er niet bij? Stuur een bericht; je krijgt antwoord van de trainer.')}
            </p>
            <Link
              to="/faq"
              className="mt-5 inline-flex min-h-10 items-center gap-1.5 text-[13.5px] font-medium text-clay transition-colors duration-200 hover:text-clay-deep"
            >
              {t('Alle vragen')}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
          <Accordion items={FAQ.map((item) => ({ question: t(item.question), answer: t(item.answer) }))} />
        </div>
      </section>

      <section className="container-page mt-20 sm:mt-24">
        <div className="rounded-2xl border border-line bg-surface px-6 py-8 sm:px-10 sm:py-10">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <h2 className="text-[clamp(1.6rem,3vw,2.1rem)] font-semibold tracking-[-0.035em]">
                {t('Liever eerst even overleggen?')}
              </h2>
              <p className="mt-3 max-w-[46ch] text-[14.5px] leading-[1.7] text-muted">
                {t('Stel je vraag over niveau, groepsindeling of een clinic op maat. Je krijgt antwoord per e-mail of telefoon.')}
              </p>
              <Link to="/contact" className={buttonClass('dark', 'md', 'mt-6')}>
                {t('Stuur een bericht')}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <dl className="space-y-4 border-t border-line pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div>
                <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-faint">
                  <Mail className="size-3.5" aria-hidden />
                  {t('E-mail')}
                </dt>
                <dd className="mt-1 text-[14.5px] text-ink">
                  <PlaceholderNotice value={site.email} />
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-faint">
                  <Phone className="size-3.5" aria-hidden />
                  {t('Telefoon')}
                </dt>
                <dd className="mt-1 text-[14.5px] text-ink">
                  <a href={telHref} className="transition-colors duration-150 hover:text-clay">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-faint">
                  <WhatsAppIcon className="size-3.5" aria-hidden />
                  {t('WhatsApp')}
                </dt>
                <dd className="mt-1 text-[14.5px] text-ink">
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors duration-150 hover:text-clay"
                  >
                    {t('Stuur een berichtje')}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">{t('Werkgebied')}</dt>
                <dd className="mt-1 text-[14.5px] text-ink">
                  {t(site.region)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="container-page mt-10">
        <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-muted">
          <Check className="mt-0.5 size-3.5 shrink-0 text-court" aria-hidden />
          {t('Je krijgt binnen één werkdag antwoord; bellen of een WhatsApp-bericht sturen kan ook.')}
        </p>
      </section>
    </>
  )
}
