import { Link } from '../../i18n/router'
import { useT } from '../../i18n/core'
import { ArrowRight, CalendarCheck, MapPin, Users } from 'lucide-react'

import { site } from '../../site'
import { PageMeta } from '../components/PageMeta'
import { buttonClass, PlaceholderNotice } from '../components/ui'

type Translate = ReturnType<typeof useT>

function options(t: Translate) {
  return [
    {
      title: t('Je eigen vereniging'),
      body: t(
        'Speel je al bij een club of vereniging? Dan kan de training vaak gewoon op de banen waar je lid bent. Geef de naam en de plaats door; de trainer stemt het af met de club.',
      ),
    },
    {
      title: t('Openbare banen'),
      body: t(
        'Er zijn genoeg openbare banen die per uur te huur zijn. De trainer reserveert de baan voor je training, jij hoeft niets te regelen.',
      ),
    },
    {
      title: t('Overdekte baan'),
      body: t(
        'Wil je binnen trainen? In het formulier kies je bij “Binnen of buiten trainen?” voor een overdekte baan. De trainer zoekt een binnenbaan in de buurt en reserveert die.',
      ),
    },
    {
      title: t('Nog geen baan'),
      body: t(
        'Weet je nog niet waar je wilt spelen? Laat het veld leeg of noem alleen de plaats. De trainer kijkt met je mee naar een baan die past bij het niveau en het moment.',
      ),
    },
  ]
}

function steps(t: Translate) {
  return [
    {
      title: t('Je noemt de baan'),
      body: t('In het aanvraagformulier geef je door waar je wilt trainen: de vereniging, het park of gewoon de plaats.'),
    },
    {
      title: t('De trainer boekt'),
      body: t('De trainer controleert of de baan vrij is, reserveert hem en stemt het moment met je af.'),
    },
    {
      title: t('Je hoort waar je speelt'),
      body: t(
        'Bij de bevestiging krijg je het adres en het tijdstip. Je betaalt vooraf niets en hoeft zelf geen baan te boeken.',
      ),
    },
  ]
}

export function Locaties() {
  const t = useT()

  return (
    <>
      <PageMeta
        title={t('Waar je speelt')}
        description={t(
          'Tennisschool {name} heeft geen vaste trainingslocatie: je kiest zelf de baan, binnen of buiten. De trainer boekt die baan en bevestigt het moment.',
          { name: site.name },
        )}
      />

      <section className="container-page pt-12 sm:pt-16">
        <p className="text-[12px] font-medium tracking-[0.18em] text-clay uppercase">{t('Waar je speelt')}</p>
        <h1 className="mt-3 max-w-[16ch] font-display text-[clamp(2.2rem,4.8vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
          {t('Jij kiest de baan.')}
        </h1>
        <p className="mt-4 max-w-[54ch] text-[16px] leading-relaxed text-muted">
          {t(
            'Geen vaste trainingslocatie: je speelt bij je eigen vereniging, op openbare banen of op een overdekte baan verderop.',
          )}
        </p>
      </section>

      <section className="container-page mt-12 sm:mt-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-[36rem]">
            <p className="text-[12px] font-medium tracking-[0.16em] text-clay uppercase">{t('De baan')}</p>
            <h2 className="mt-3 font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
              {t('Eerst de plek, daarna de training.')}
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">
              {t(
                'Je geeft door waar je wilt trainen. De trainer boekt de baan en bevestigt het moment. Je hoeft zelf niets te reserveren en betaalt vooraf niets.',
              )}
            </p>
            <ul className="mt-6 space-y-2.5 text-[14px] text-ink-soft">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden />
                {t('Een baan, park of plaats is genoeg. Een adres is niet nodig.')}
              </li>
              <li className="flex items-start gap-2">
                <CalendarCheck className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden />
                {t('De trainer regelt de reservering en laat weten waar je speelt.')}
              </li>
              <li className="flex items-start gap-2">
                <Users className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden />
                {t('Een vaste baan voor een groep kan in overleg.')}
              </li>
            </ul>
            <Link to="/aanvragen?type=proefles" className={buttonClass('primary', 'md', 'mt-7')}>
              {t('Plan je training')}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          <figure className="relative pb-6 sm:pb-0">
            <img
              src="/images/tennisbanen.jpg"
              alt={t('Tennisbaan met net, gezien vanaf de achterlijn')}
              width={1400}
              height={1750}
              className="h-[260px] w-full rounded-2xl object-cover sm:h-[380px]"
              loading="lazy"
              decoding="async"
            />
            <Link
              to="/aanvragen?type=proefles"
              className="absolute right-4 bottom-0 left-4 flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-4 py-3.5 shadow-lift sm:right-6 sm:bottom-6 sm:left-auto sm:max-w-[260px]"
            >
              <span>
                <span className="block text-[12.5px] text-muted">{t('Klaar om te spelen?')}</span>
                <span className="mt-0.5 block text-[15px] font-medium text-ink">{t('Naar de aanvraag')}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-ink" aria-hidden />
            </Link>
          </figure>
        </div>
      </section>

      <section className="container-page mt-12 sm:mt-16" aria-labelledby="keuzes-titel">
        <h2 id="keuzes-titel" className="text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.035em]">
          {t('Vier manieren om een baan te kiezen')}
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {options(t).map((option) => (
            <li key={option.title} className="card-lift rounded-[15px] border border-line bg-surface p-5 shadow-soft">
              <h3 className="text-[16px] font-semibold tracking-[-0.02em]">{option.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{option.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-12 sm:mt-16" aria-labelledby="werkwijze-titel">
        <div className="rounded-2xl border border-line bg-paper-deep/60 px-6 py-8 sm:px-9 sm:py-10">
          <h2 id="werkwijze-titel" className="text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold tracking-[-0.03em]">
            {t('Zo gaat het in zijn werk')}
          </h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {steps(t).map((step, index) => (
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
        <div className="grid gap-6 rounded-2xl border border-line bg-surface px-6 py-8 sm:grid-cols-2 sm:px-9">
          <div>
            <h2 className="font-display text-[19px] font-semibold tracking-[-0.03em]">{t('Schoolgegevens')}</h2>
            <address className="mt-3 text-[13.5px] not-italic leading-relaxed text-muted">
              {t('Tennisschool {name}', { name: site.name })}
              <br />
              {site.address}
              <br />
              {site.postalCity}
            </address>
          </div>
          <div>
            <h2 className="font-display text-[19px] font-semibold tracking-[-0.03em]">{t('Werkgebied')}</h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
              <PlaceholderNotice value={t(site.region)} />
            </p>
            <Link
              to="/contact"
              className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-[13px] font-medium text-clay transition-colors hover:text-clay-deep"
            >
              {t('Contact opnemen')}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
