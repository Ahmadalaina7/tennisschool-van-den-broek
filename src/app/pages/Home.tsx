import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, Check, Mail, Phone } from 'lucide-react'

import { site } from '../../site'
import { usePublicContent } from '../lib/api'
import { Accordion } from '../components/Accordion'
import { PageMeta } from '../components/PageMeta'
import { ProgrammeCard } from '../components/ProgrammeCard'
import { Reveal } from '../components/Reveal'
import { buttonClass, PlaceholderNotice, Tag } from '../components/ui'

const PILLARS = [
  {
    title: 'Geen contributie',
    body: 'Je betaalt per les of per blok. Geen jaarlijks lidmaatschap en geen kosten voor een club waar je niet speelt.',
  },
  {
    title: 'Eén aanspreekpunt',
    body: 'Je spreekt de trainer die ook op de baan staat. Vragen over niveau, indeling of een clinic gaan rechtstreeks naar hem.',
  },
  {
    title: 'Instappen wanneer het past',
    body: 'Je plant les voor les; beginnen halverwege een blok is in overleg mogelijk.',
  },
]

const STEPS = [
  {
    title: 'Kies je les',
    body: 'Bekijk het aanbod en kies de vorm die past: jeugd of volwassenen, groep of privé, clinic of kamp.',
  },
  {
    title: 'Geef je voorkeur door',
    body: 'In de agenda kies je een gewenste startdatum en een moment op de dag. Dat is een voorkeur, nog geen bevestigde les.',
  },
  {
    title: 'De trainer bevestigt',
    body: 'Je aanvraag komt direct bij de trainer binnen. Hij neemt contact op over de indeling en de startdatum.',
  },
]

const FAQ = [
  {
    question: 'Moet ik lid zijn van een tennisvereniging?',
    answer:
      'Nee. Tennisschool R.W. van den Broek is een zelfstandige school: je hoeft geen lid te zijn van een club en betaalt geen contributie. Je boekt de les rechtstreeks bij de trainer. Speel je al bij een vereniging, dan kun je daar gewoon lid blijven.',
  },
  {
    question: 'Hoe plan ik een tennisles?',
    answer:
      'Via het aanvraagformulier kies je “tennisles”, de les die je wilt volgen en een voorkeursdatum in de agenda. Je ontvangt direct een aanvraagnummer op het scherm. De trainer neemt daarna contact op om het moment te bevestigen.',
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
      'Nee. Je geeft in het formulier door waar je wilt trainen en de school boekt de baan. Je hoeft dus geen baan te reserveren en betaalt vooraf niets. Weet je nog geen baan, dan denkt de trainer mee; bij de bevestiging hoor je op welke baan je terechtkomt.',
  },
  {
    question: 'Wat kost een les?',
    answer:
      'Dat verschilt per lesvorm en per groep. Bij elke les zie je wat erbij hoort; het definitieve tarief bevestigt de trainer bij je aanvraag. Betalen gaat in overleg met de trainer; op deze site zit geen online betaalproces.',
  },
]

const LOCATION_CHOICES = [
  {
    title: 'Je eigen vereniging',
    body: 'Speel je al bij een club? Dan kan de les vaak gewoon op de banen waar je lid bent.',
  },
  {
    title: 'Openbare banen',
    body: 'Overal waar een baan vrij is, huurt de school die voor je les; jij hoeft niets te reserveren.'
  },
  {
    title: 'Nog geen baan',
    body: 'Weet je nog niet waar je speelt? Laat het open of noem alleen de plaats; de trainer denkt mee.',
  },
]

const MARQUEE = [
  'Jeugdlessen',
  'Volwassenen',
  'Privéles',
  'Losse les',
  'Clinic',
  'Tenniskamp',
  'Op jouw baan',
  'Eigen vereniging',
  'Zonder lidmaatschap',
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

export function Home() {
  const content = usePublicContent()
  const programmes = content.data?.programmes ?? []
  const featured = programmes.slice(0, 3)

  return (
    <>
      <PageMeta
        title="Tennisles zonder lidmaatschap"
        description={`Tennisschool ${site.name}: groepslessen, privélessen, clinics en kampen voor jeugd en volwassenen, op de baan die jij kiest. Zelfstandig trainer, geen lidmaatschap nodig.`}
      />

      <div className="relative overflow-hidden">
        <span className="hero-blob -right-32 -top-28 size-[380px] bg-court-tint" aria-hidden />
        <span className="hero-blob right-6 top-44 size-[220px] bg-clay-tint" aria-hidden />
        <section className="container-page relative pt-12 sm:pt-16 lg:pt-20">
        <div className="grid items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="hero-copy hero-enter max-w-[48rem]">
          <p className="eyebrow">Tennisschool · Jouw baan</p>

          <h1 className="mt-4 font-display text-[clamp(1.7rem,10.5cqi,4.45rem)] font-semibold leading-[0.94] tracking-[-0.032em] text-balance text-ink">
            <span className="sr-only">Tennisschool </span>
            <span className="text-clay">R.W.</span> van den Broek
          </h1>

          <p className="mt-5 font-display text-[clamp(1.25rem,2.6vw,1.6rem)] font-normal leading-[1.25] tracking-[-0.01em] text-ink-soft">
            Tennisles zonder lidmaatschap.
          </p>

          <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.7] text-muted sm:text-[16.5px]">
            Groepslessen, privélessen en clinics voor jeugd en volwassenen, op de baan die jij kiest. Je boekt rechtstreeks
            bij de trainer: geen vereniging, geen contributie en geen wachtlijst.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'lg')}>
              Plan je tennisles
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link to="/aanbod" className={buttonClass('secondary', 'lg')}>
              Bekijk het aanbod
            </Link>
          </div>

          <ul className="mt-9 flex flex-wrap gap-2">
            {['Jeugd en volwassenen', 'Groeps- en privéles', 'Geen lidmaatschap nodig', 'Losse les mogelijk'].map((item) => (
              <li key={item}>
                <Tag tone={item === 'Geen lidmaatschap nodig' ? 'ball' : 'neutral'}>{item}</Tag>
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative overflow-hidden rounded-[24px] border border-line bg-paper-deep shadow-soft">
          <img
            src="/images/hero-tennis.jpg"
            alt="Tennisser slaat een bal tijdens een training op de baan"
            width={1600}
            height={1067}
            className="h-[250px] w-full object-cover sm:h-[340px] lg:h-[460px]"
            loading="eager"
            decoding="async"
          />
          <figcaption className="absolute inset-x-3 bottom-3 inline-flex rounded-full bg-surface/92 px-3 py-1.5 text-[11.5px] font-medium text-ink-soft backdrop-blur-sm">
            Op de baan die jij kiest
          </figcaption>
        </figure>
        </div>
        </section>
      </div>

      <section
        aria-hidden
        className="mt-12 overflow-hidden border-y border-line bg-court-deep py-3 text-white/75 sm:mt-16"
      >
        <div className="marquee gap-7">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-7 pr-7">
              {MARQUEE.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-7 whitespace-nowrap text-[11.5px] uppercase tracking-[0.2em]"
                >
                  {item}
                  <span className="size-1.5 rounded-full bg-ball" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-14 sm:mt-16" aria-labelledby="baan-titel">
        <div className="overflow-hidden rounded-[24px] border border-line bg-[linear-gradient(155deg,var(--color-paper-deep),color-mix(in_oklab,var(--color-court-tint)_60%,var(--color-paper)))] px-5 py-7 sm:px-10 sm:py-10">
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <p className="eyebrow">Op de baan</p>
              <h2
                id="baan-titel"
                className="mt-3 max-w-[20ch] text-[clamp(1.6rem,3.4vw,2.4rem)] font-semibold tracking-[-0.035em]"
              >
                Elke les begint bij wat je al kunt.
              </h2>
              <p className="mt-3 max-w-[46ch] text-[14.5px] leading-[1.7] text-muted">
                Je geeft je niveau en voorkeursdag door; de trainer kijkt waar je staat en stelt de les daarop af.                Kleine
                groepen, duidelijke doelen per blok en les van een trainer die de groep kent.
              </p>
              <Link
                to="/locaties"
                className="mt-5 inline-flex min-h-10 items-center gap-1.5 border-b border-ink/20 pb-1 text-[13.5px] font-medium text-ink transition-colors duration-200 hover:border-clay hover:text-clay"
              >
                Bekijk de locaties
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </div>
            <figure className="relative order-first mx-auto w-full max-w-[440px] overflow-hidden rounded-[24px] border border-line bg-paper-deep shadow-soft lg:order-none lg:max-w-[380px]">
              <img
                src="/images/baan-detail.jpg"
                alt="Speelster slaat een backhand op de baan, met een lange schaduw in de zon"
                width={1200}
                height={1800}
                className="kenburns h-[230px] w-full object-cover object-[50%_42%] sm:h-[300px] lg:h-[380px]"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-full bg-surface/92 px-3.5 py-1.5 text-[11.5px] font-medium text-ink-soft backdrop-blur-sm">
                <span>Waar jij speelt</span>
                <span className="text-faint">Op de baan</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="container-page mt-20 sm:mt-24" aria-labelledby="aanbod-titel">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Aanbod</p>
            <h2 id="aanbod-titel" className="mt-3 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.038em]">
              Lessen voor jeugd en volwassenen
            </h2>
            <p className="mt-2 max-w-[54ch] text-[14.5px] leading-[1.7] text-muted">
              Zes lesvormen voor jeugd en volwassenen. Tarieven, lestijden en de baan stemt de trainer met je af.
            </p>
          </div>
          <Link
            to="/aanbod"
            className="group inline-flex min-h-10 items-center gap-1.5 pb-1 text-[13.5px] font-medium text-ink transition-colors duration-200 hover:text-clay"
          >
            Alle lessen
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
            Het aanbod wordt hier binnenkort geplaatst. Neem intussen contact op om de mogelijkheden te bespreken.
          </p>
        ) : null}
      </section>

      <section className="container-page mt-20 sm:mt-24" aria-labelledby="zonder-titel">
        <div className="rounded-[24px] border border-line bg-paper-deep/60 px-6 py-10 sm:px-10 sm:py-12">
          <div className="max-w-[54ch]">
            <p className="eyebrow">Zonder vereniging</p>
            <h2 id="zonder-titel" className="mt-3 text-[clamp(1.7rem,3.4vw,2.4rem)] font-semibold tracking-[-0.035em]">
              Les zonder lidmaatschap.
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">
              Je hoeft geen lid te worden van een club om bij {site.name} te tennissen. Dat houdt het simpel: één tarief,
              één trainer en een les die past bij jouw agenda.
            </p>
          </div>

          <ol className="mt-9 grid gap-8 sm:grid-cols-3 sm:gap-6">
            {PILLARS.map((pillar, index) => (
              <li key={pillar.title} className="border-t border-line-strong/60 pt-5">
                <span className="text-[11px] font-medium tabular tracking-[0.14em] text-clay">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-[16.5px] font-semibold tracking-[-0.02em]">{pillar.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{pillar.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page mt-20 sm:mt-24" aria-labelledby="werkwijze-titel">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">Werkwijze</p>
            <h2 id="werkwijze-titel" className="mt-3 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.038em]">
              Zo werkt een aanvraag
            </h2>
            <p className="mt-3 max-w-[38ch] text-[14.5px] leading-[1.7] text-muted">
              Je vraagt online aan, de trainer bevestigt. Geen account nodig om een tennisles te plannen.
            </p>
            <Link
              to="/aanvragen?type=proefles"
              className="mt-6 inline-flex min-h-10 items-center gap-1.5 border-b border-ink/20 pb-1 text-[13.5px] font-medium text-ink transition-colors duration-200 hover:border-clay hover:text-clay"
            >
              Start je aanvraag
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
                  <h3 className="text-[16.5px] font-semibold tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-1.5 max-w-[52ch] text-[13.5px] leading-[1.65] text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page mt-20 sm:mt-24">
        <div className="on-dark relative overflow-hidden rounded-[24px] bg-court px-6 py-10 text-white ring-1 ring-white/10 ring-inset sm:px-10 sm:py-14">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-32 -right-24 size-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgb(215_229_106/0.16),transparent_65%)]"
          />
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Tag tone="ball">Tennisles</Tag>
              {/* "plan je moment" blijft aan elkaar: anders staat "je" alleen
                  aan het begin van de tweede regel. */}
              <h2 className="mt-5 max-w-[20ch] text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
                Kies je les,{' '}
                <span className="whitespace-nowrap">plan je moment.</span>
              </h2>
              <p className="mt-4 max-w-[40ch] text-[14.5px] leading-[1.7] text-white/70">
                Niets vastleggen, geen lidmaatschap. Je geeft een dag door, de trainer bevestigt het moment.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'lg')}>
                  Plan je tennisles
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link
                  to="/aanbod"
                  className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-[14.5px] font-medium text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/5 active:scale-[0.96]"
                >
                  Bekijk het aanbod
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
            <p className="eyebrow">Waar we spelen</p>
            <h2
              id="locaties-titel"
              className="mt-3 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.038em]"
            >
              Jij kiest de baan.
            </h2>
            <p className="mt-2 max-w-[58ch] text-[14.5px] leading-[1.7] text-muted">
              Er is geen vaste leslocatie. Je speelt waar jij wilt: bij je eigen vereniging, op de openbare banen in de buurt
              of op een park verderop. Je geeft het door bij je aanvraag; de school boekt de baan.
            </p>
          </div>
          <Link
            to="/locaties"
            className="inline-flex min-h-10 items-center text-[13.5px] font-medium text-ink transition-colors duration-200 hover:text-clay"
          >
            Meer over de baan
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATION_CHOICES.map((choice) => (
            <li key={choice.title} className="card-lift rounded-[15px] border border-line bg-surface p-5 shadow-soft">
              <h3 className="text-[16px] font-semibold tracking-[-0.02em]">{choice.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{choice.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-20 sm:mt-24" aria-labelledby="faq-titel">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Vragen</p>
            <h2 id="faq-titel" className="mt-3 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.038em]">
              Veelgestelde vragen
            </h2>
            <p className="mt-3 max-w-[34ch] text-[14.5px] leading-[1.7] text-muted">
              Staat je vraag er niet bij? Stuur een bericht; je krijgt antwoord van de trainer.
            </p>
            <Link
              to="/faq"
              className="mt-5 inline-flex min-h-10 items-center gap-1.5 text-[13.5px] font-medium text-clay transition-colors duration-200 hover:text-clay-deep"
            >
              Alle vragen
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
          <Accordion items={FAQ} />
        </div>
      </section>

      <section className="container-page mt-20 sm:mt-24">
        <div className="rounded-[24px] border border-line bg-surface px-6 py-8 shadow-soft sm:px-10 sm:py-10">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <h2 className="text-[clamp(1.6rem,3vw,2.1rem)] font-semibold tracking-[-0.035em]">
                Liever eerst even overleggen?
              </h2>
              <p className="mt-3 max-w-[46ch] text-[14.5px] leading-[1.7] text-muted">
                Stel je vraag over niveau, groepsindeling of een clinic op maat. Je krijgt antwoord per e-mail of telefoon.
              </p>
              <Link to="/contact" className={buttonClass('dark', 'md', 'mt-6')}>
                Stuur een bericht
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <dl className="space-y-4 border-t border-line pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div>
                <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-faint">
                  <Mail className="size-3.5" aria-hidden />
                  E-mail
                </dt>
                <dd className="mt-1 text-[14.5px] text-ink">
                  <PlaceholderNotice value={site.email} />
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-faint">
                  <Phone className="size-3.5" aria-hidden />
                  Telefoon
                </dt>
                <dd className="mt-1 text-[14.5px] text-ink">
                  <PlaceholderNotice value={site.phone} />
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">Werkgebied</dt>
                <dd className="mt-1 text-[14.5px] text-ink">
                  <PlaceholderNotice value={site.region} />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="container-page mt-10">
        <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-muted">
          <Check className="mt-0.5 size-3.5 shrink-0 text-court" aria-hidden />
          {site.membershipNote}
        </p>
      </section>
    </>
  )
}
