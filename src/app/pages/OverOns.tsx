import { Link } from '../../i18n/router'
import { useT } from '../../i18n/core'
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'

import { site } from '../../site'
import { usePublicContent } from '../lib/api'
import { PageMeta } from '../components/PageMeta'
import { buttonClass, Callout, PlaceholderNotice, Tag } from '../components/ui'
import { initials } from '../lib/format'

type Translate = ReturnType<typeof useT>

function facts(t: Translate) {
  return [
    { label: t('Vorm'), value: t('Zelfstandige tennisschool') },
    { label: t('Niveaus'), value: t('Alle niveaus') },
    { label: t('Voor wie'), value: t('Jeugd, volwassenen, scholen en bedrijven') },
    { label: t('Eerste stap'), value: t('Training plannen') },
  ]
}

export function OverOns() {
  const t = useT()
  const content = usePublicContent()
  const coaches = content.data?.coaches ?? []

  return (
    <>
      <PageMeta
        title={t('Over de school')}
        description={t(
          'Over tennisschool {name}: een zelfstandige trainer, de trainingen en hoe je contact opneemt.',
          { name: site.name },
        )}
      />

      <section className="container-page pt-12 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h1 className="font-display text-[clamp(2.2rem,5.4vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              <span className="text-clay">R.W.</span> van den Broek
            </h1>
            <p className="mt-4 text-[clamp(1.15rem,2.4vw,1.4rem)] font-medium leading-snug tracking-[-0.02em] text-ink-soft">
              {t(site.slogan)}
            </p>
            <figure className="mt-6 overflow-hidden rounded-[15px] border border-line bg-paper-deep">
              <img
                src="/images/over-ons.jpg"
                alt={t('Trainer en speler bespreken een slag langs de baan')}
                width={1200}
                height={798}
                className="h-[230px] w-full object-cover sm:h-[300px]"
                loading="lazy"
                decoding="async"
              />
            </figure>

            <div className="mt-6 space-y-4">
              <p className="prose-copy">
                {t('Tennisschool {name} is een zelfstandige school.', { name: site.name })}{' '}
                {t(
                  '{role} geeft training aan jeugd en volwassenen, op de baan die jij kiest. Privétraining staat voorop. Daarnaast groepstraining, duo, clinics, en trainingen voor scholen en bedrijven.',
                  { role: t(site.role) },
                )}
              </p>
              <p className="prose-copy">
                {t(
                  'Je schrijft je in voor een training, spreekt het tarief met de trainer af en staat daarna gewoon op de baan. De trainer boekt die baan; daar hoef je zelf niets voor te regelen.',
                )}
              </p>
              <p className="prose-copy">
                {t(
                  'Bij de indeling kijkt de trainer naar leeftijd en speelervaring. Beginners starten met de basis van techniek en spel; gevorderden werken gerichter aan slagen, tactiek en wedstrijdsituaties. Wat je precies gaat doen, stem je samen af.',
                )}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md')}>
                {t('Plan je training')}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link to="/aanbod" className={buttonClass('secondary', 'md')}>
                {t('Bekijk het aanbod')}
              </Link>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-line bg-surface p-6 shadow-soft">
            <Tag tone="ball">{t('Persoonlijke aandacht')}</Tag>
            <h2 className="mt-4 text-[17px] font-semibold tracking-[-0.02em]">{t('Zo is de school opgezet')}</h2>
            <dl className="mt-4 divide-y divide-line border-t border-line text-[13.5px]">
              {facts(t).map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted">{fact.label}</dt>
                  <dd className="text-right font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[12.5px] leading-relaxed text-faint">{t(site.promise)}</p>
            <Link
              to="/locaties"
              className="mt-4 inline-flex items-center gap-1.5 border-t border-line pt-4 text-[13px] font-medium text-clay transition-colors duration-200 hover:text-clay-deep"
            >
              {t('Waar je speelt en hoe je de baan kiest')}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </aside>
        </div>
      </section>

      <section className="container-page mt-16" aria-labelledby="contact-titel">
        <div className="rounded-2xl border border-line bg-paper-deep/60 px-6 py-8 sm:px-9">
          <h2 id="contact-titel" className="text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold tracking-[-0.03em]">
            {t('Contact en werkgebied')}
          </h2>
          <dl className="mt-5 grid gap-5 text-[13.5px] sm:grid-cols-3">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">{t('Werkgebied')}</dt>
                <dd className="mt-1 text-ink">
                  <PlaceholderNotice value={t(site.region)} />
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">{t('E-mail')}</dt>
                <dd className="mt-1 break-all text-ink">
                  <PlaceholderNotice value={site.email} />
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">{t('Telefoon')}</dt>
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
            {t('Stuur een bericht')}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="container-page mt-20" aria-labelledby="team-titel">
        <div className="max-w-[58ch]">
          <h2 id="team-titel" className="text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold tracking-[-0.038em]">
            {t('Wie er training geeft')}
          </h2>
          {coaches.length === 0 ? (
            <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">
              {t(
                'Naam, rol en achtergrond van de trainer staan hier zodra die gegevens bekend zijn. Er zijn geen profielen verzonnen om de pagina te vullen.',
              )}
            </p>
          ) : (
            <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">
              {t('Wie er nu voor de groep staat, met rol en achtergrond zoals de school die heeft aangeleverd.')}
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
                    {coach.role ? <p className="text-[12.5px] text-muted">{t(coach.role)}</p> : null}
                  </div>
                </div>
                {coach.bio ? <p className="mt-4 text-[13.5px] leading-[1.65] text-ink-soft">{t(coach.bio)}</p> : null}
                {coach.qualifications ? (
                  <p className="mt-3 border-t border-line pt-3 text-[12.5px] text-muted">{t(coach.qualifications)}</p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8">
            <Callout>
              {t(
                'Nog geen trainerprofielen gepubliceerd. Wil je weten wie de trainingen geeft en welke ervaring diegene heeft?',
              )}{' '}
              <Link to="/contact" className="font-medium underline underline-offset-2">
                {t('Stel je vraag')}
              </Link>
              .
            </Callout>
          </div>
        )}
      </section>

      <section className="container-page mt-20">
        <div className="rounded-2xl border border-line bg-surface px-6 py-8 shadow-soft sm:px-9">
          <h2 className="text-[clamp(1.5rem,2.8vw,2rem)] font-semibold tracking-[-0.035em]">{t('Klaar om te beginnen?')}</h2>
          <p className="mt-2 max-w-[54ch] text-[14px] leading-[1.7] text-muted">
            {t(
              'Je plant een training of schrijft je meteen in voor een reeks. Je geeft een voorkeursdag door; de trainer bevestigt het moment.',
            )}
          </p>
          <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md', 'mt-5')}>
            {t('Plan je training')}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  )
}
