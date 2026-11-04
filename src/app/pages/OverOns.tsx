import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'

import { site } from '../../site'
import { usePublicContent } from '../lib/api'
import { PageMeta } from '../components/PageMeta'
import { buttonClass, Callout, PlaceholderNotice, Tag } from '../components/ui'
import { initials } from '../lib/format'

const FACTS = [
  { label: 'Vorm', value: 'Zelfstandige tennisschool' },
  { label: 'Lidmaatschap', value: 'Niet nodig' },
  { label: 'Voor wie', value: 'Jeugd en volwassenen' },
  { label: 'Eerste stap', value: 'Proefles' },
]

export function OverOns() {
  const content = usePublicContent()
  const coaches = content.data?.coaches ?? []

  return (
    <>
      <PageMeta
        title="Over de school"
        description={`Over tennisschool ${site.name}: een zelfstandige trainer, lessen zonder lidmaatschap en hoe je contact opneemt.`}
      />

      <section className="container-page pt-12 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <p className="eyebrow">Over de school</p>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,5.4vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              <span className="text-clay">R.W.</span> van den Broek
            </h1>
            <p className="mt-4 text-[clamp(1.15rem,2.4vw,1.4rem)] font-medium leading-snug tracking-[-0.02em] text-ink-soft">
              Zelfstandig, zonder vereniging ertussen.
            </p>
            <figure className="mt-6 overflow-hidden rounded-[15px] border border-line bg-paper-deep">
              <img
                src="/images/over-ons.jpg"
                alt="Trainer en speler bespreken een slag langs de baan"
                width={1200}
                height={798}
                className="h-[230px] w-full object-cover sm:h-[300px]"
                loading="lazy"
                decoding="async"
              />
            </figure>

            <div className="mt-6 space-y-4">
              <p className="prose-copy">
                Tennisschool {site.name} is een zelfstandige school. {site.role} geeft les aan jeugd en volwassenen, op de
                baan die jij kiest: groepslessen, privélessen, clinics en kampen.
              </p>
              <p className="prose-copy">
                Je hoeft geen lid te zijn van een tennisvereniging om mee te doen. Je schrijft je in voor een les of blok,
                spreekt het tarief met de trainer af en staat daarna gewoon op de baan. De school boekt die baan; daar hoef
                je zelf niets voor te regelen. Speel je al bij een club, dan blijft dat lidmaatschap gewoon bestaan.
              </p>
              <p className="prose-copy">
                Bij de indeling kijkt de trainer naar leeftijd en speelervaring. Beginners starten met de basis van techniek
                en spel; gevorderden werken gerichter aan slagen, tactiek en wedstrijdsituaties. Wat je precies gaat doen,
                stem je samen af.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md')}>
                Proefles aanvragen
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/aanbod" className={buttonClass('secondary', 'md')}>
                Bekijk het aanbod
              </Link>
            </div>
          </div>

          <aside className="h-fit rounded-[24px] border border-line bg-surface p-6 shadow-soft">
            <Tag tone="ball">Geen lidmaatschap</Tag>
            <h2 className="mt-4 text-[17px] font-semibold tracking-[-0.02em]">Zo is de school opgezet</h2>
            <dl className="mt-4 divide-y divide-line border-t border-line text-[13.5px]">
              {FACTS.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted">{fact.label}</dt>
                  <dd className="text-right font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[12.5px] leading-relaxed text-faint">{site.membershipNote}</p>
            <Link
              to="/locaties"
              className="mt-4 inline-flex items-center gap-1.5 border-t border-line pt-4 text-[13px] font-medium text-clay transition-colors duration-200 hover:text-clay-deep"
            >
Waar je speelt en hoe je de baan kiest
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </aside>
        </div>
      </section>

      <section className="container-page mt-16" aria-labelledby="contact-titel">
        <div className="rounded-[24px] border border-line bg-paper-deep/60 px-6 py-8 sm:px-9">
          <h2 id="contact-titel" className="text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold tracking-[-0.03em]">
            Contact en werkgebied
          </h2>
          <dl className="mt-5 grid gap-5 text-[13.5px] sm:grid-cols-3">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">Werkgebied</dt>
                <dd className="mt-1 text-ink">
                  <PlaceholderNotice value={site.region} />
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">E-mail</dt>
                <dd className="mt-1 break-all text-ink">
                  <PlaceholderNotice value={site.email} />
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">Telefoon</dt>
                <dd className="mt-1 text-ink">
                  <PlaceholderNotice value={site.phone} />
                </dd>
              </div>
            </div>
          </dl>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-clay transition-colors duration-200 hover:text-clay-deep"
          >
            Stuur een bericht
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="container-page mt-20" aria-labelledby="team-titel">
        <div className="max-w-[58ch]">
          <p className="eyebrow">Trainer</p>
          <h2 id="team-titel" className="mt-3 text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold tracking-[-0.038em]">
            Wie er lesgeeft
          </h2>
          {coaches.length === 0 ? (
            <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">
              Naam, rol en achtergrond van de trainer staan hier zodra die gegevens bekend zijn. Er zijn geen profielen
              verzonnen om de pagina te vullen.
            </p>
          ) : (
            <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">
              Wie er nu voor de groep staat, met rol en achtergrond zoals de school die heeft aangeleverd.
            </p>
          )}
        </div>

        {coaches.length > 0 ? (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coaches.map((coach) => (
              <li key={coach.id} className="card-surface p-5">
                <div className="flex items-center gap-3">
                  <span
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-court-tint text-[12.5px] font-semibold text-court"
                    aria-hidden
                  >
                    {initials(coach.name)}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold leading-tight">{coach.name}</h3>
                    {coach.role ? <p className="text-[12.5px] text-muted">{coach.role}</p> : null}
                  </div>
                </div>
                {coach.bio ? <p className="mt-4 text-[13.5px] leading-[1.65] text-ink-soft">{coach.bio}</p> : null}
                {coach.qualifications ? (
                  <p className="mt-3 border-t border-line pt-3 text-[12.5px] text-muted">{coach.qualifications}</p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8">
            <Callout>
              Nog geen trainerprofielen gepubliceerd. Wil je weten wie de lessen geeft en welke ervaring diegene heeft?{' '}
              <Link to="/contact" className="font-medium underline underline-offset-2">
                Stel je vraag
              </Link>
              .
            </Callout>
          </div>
        )}
      </section>

      <section className="container-page mt-20">
        <div className="rounded-[24px] border border-line bg-surface px-6 py-8 shadow-soft sm:px-9">
          <h2 className="text-[clamp(1.5rem,2.8vw,2rem)] font-semibold tracking-[-0.035em]">Eerst kennismaken?</h2>
          <p className="mt-2 max-w-[54ch] text-[14px] leading-[1.7] text-muted">
            Een proefles is de rustigste manier om te zien of de les bij je past, zonder lid te worden. Je geeft een
            voorkeursdag door; de trainer bevestigt het moment.
          </p>
          <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md', 'mt-5')}>
            Proefles aanvragen
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  )
}
