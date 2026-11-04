import { Link } from 'react-router'
import { ArrowRight, CalendarCheck, MapPin, Users } from 'lucide-react'

import { site } from '../../site'
import { PageMeta } from '../components/PageMeta'
import { buttonClass, PlaceholderNotice } from '../components/ui'

const OPTIONS = [
  {
    title: 'Je eigen vereniging',
    body: 'Speel je al bij een club of vereniging? Dan kan de les vaak gewoon op de banen waar je lid bent. Geef de naam en de plaats door; de trainer stemt het af met de club.',
  },
  {
    title: 'Openbare banen',
    body: 'Er zijn genoeg openbare banen die per uur te huur zijn. De school reserveert de baan voor je les, jij hoeft niets te regelen.'
  },
  {
    title: 'Nog geen baan',
    body: 'Weet je nog niet waar je wilt spelen? Laat het veld leeg of noem alleen de plaats. De trainer kijkt met je mee naar een baan die past bij het niveau en het moment.',
  },
]

const STEPS = [
  {
    title: 'Je noemt de baan',
    body: 'In het aanvraagformulier geef je door waar je wilt trainen: de vereniging, het park of gewoon de plaats.',
  },
  {
    title: 'De school boekt',
    body: 'De trainer controleert of de baan vrij is, reserveert hem en stemt het moment met je af.',
  },
  {
    title: 'Je hoort waar je speelt',
    body: 'Bij de bevestiging krijg je het adres en het tijdstip. Je betaalt vooraf niets en hoeft zelf geen baan te boeken.',
  },
]

export function Locaties() {
  return (
    <>
      <PageMeta
        title="Waar je speelt"
        description={`Tennisschool ${site.name} heeft geen vaste leslocatie: je kiest zelf de baan. De school boekt die baan en bevestigt het moment.`}
      />

      <section className="container-page pt-10 sm:pt-14">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div className="max-w-[60ch]">
            <p className="eyebrow">Locaties</p>
            <h1 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.3rem)] font-semibold leading-[1] tracking-[-0.042em]">
              Jij kiest de baan.
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              De school heeft geen vaste leslocatie. Je speelt waar het jou past: bij je eigen vereniging, op de openbare
              banen in de buurt of op een park verderop. Geef het door bij je aanvraag, dan boekt de trainer de baan en laat
              hij weten waar je terechtkomt.
            </p>
            <ul className="mt-6 space-y-2 text-[13.5px] text-ink-soft">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-clay" aria-hidden />
                Je noemt een baan, park of plaats; een adres is niet nodig.
              </li>
              <li className="flex items-start gap-2">
                <CalendarCheck className="mt-0.5 size-3.5 shrink-0 text-clay" aria-hidden />
                De school regelt de reservering en bevestigt het moment.
              </li>
              <li className="flex items-start gap-2">
                <Users className="mt-0.5 size-3.5 shrink-0 text-clay" aria-hidden />
                Groepsles op een vaste baan in overleg is ook mogelijk.
              </li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md')}>
                Proefles aanvragen
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/contact" className={buttonClass('secondary', 'md')}>
                Eerst even vragen
              </Link>
            </div>
          </div>
          <figure className="overflow-hidden rounded-[24px] border border-line bg-paper-deep shadow-soft">
            <img
              src="/images/tennisbanen.jpg"
              alt="Tennisbaan met net, gezien vanaf de achterlijn"
              width={1400}
              height={1750}
              className="h-[210px] w-full object-cover sm:h-[280px]"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="border-t border-line px-4 py-3 text-[12px] text-faint">
              Op de baan die jij kiest · de school boekt, jij speelt
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container-page mt-12 sm:mt-16" aria-labelledby="keuzes-titel">
        <h2 id="keuzes-titel" className="text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.035em]">
          Drie manieren om een baan te kiezen
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OPTIONS.map((option) => (
            <li key={option.title} className="card-lift rounded-[15px] border border-line bg-surface p-5 shadow-soft">
              <h3 className="text-[16px] font-semibold tracking-[-0.02em]">{option.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{option.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-12 sm:mt-16" aria-labelledby="werkwijze-titel">
        <div className="rounded-[24px] border border-line bg-paper-deep/60 px-6 py-8 sm:px-9 sm:py-10">
          <h2 id="werkwijze-titel" className="text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold tracking-[-0.03em]">
            Zo gaat het in zijn werk
          </h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="border-t border-line-strong/60 pt-4">
                <span className="text-[11px] font-medium tabular tracking-[0.14em] text-clay">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-[16px] font-semibold tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page mt-14">
        <div className="grid gap-6 rounded-[24px] border border-line bg-surface px-6 py-8 sm:grid-cols-2 sm:px-9">
          <div>
            <h2 className="font-display text-[19px] font-semibold tracking-[-0.03em]">Schoolgegevens</h2>
            <address className="mt-3 text-[13.5px] not-italic leading-relaxed text-muted">
              Tennisschool {site.name}
              <br />
              {site.address}
              <br />
              {site.postalCity}
            </address>
          </div>
          <div>
            <h2 className="font-display text-[19px] font-semibold tracking-[-0.03em]">Werkgebied</h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
              <PlaceholderNotice value={site.region} />
            </p>
            <Link
              to="/contact"
              className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-[13px] font-medium text-clay transition-colors hover:text-clay-deep"
            >
              Contact opnemen
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
