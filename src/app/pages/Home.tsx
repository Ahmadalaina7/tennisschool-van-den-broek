import { ArrowRight, Check, Mail, Phone } from 'lucide-react'

import { useT } from '../../i18n/core'
import { Link } from '../../i18n/router'
import { site, telHref, whatsappHref } from '../../site'
import { Accordion } from '../components/Accordion'
import { PageMeta } from '../components/PageMeta'
import { buttonClass, PlaceholderNotice, WhatsAppIcon } from '../components/ui'

const FORMS = [
  {
    href: '/aanbod/priveles',
    title: 'Privé of duo',
    body: 'Eén-op-één, of met precies twee spelers.',
    featured: true,
  },
  {
    href: '/aanbod/tenniskids',
    title: 'Tenniskids',
    body: 'Eerste kennismaking, ongeveer 6 tot 12 jaar.',
    featured: false,
  },
  {
    href: '/aanbod/jeugdgroepen',
    title: 'Jeugdtraining',
    body: 'Voor jeugd die al slaat, in een groep van 2 tot 4.',
    featured: false,
  },
  {
    href: '/aanbod/volwassenengroepen',
    title: 'Volwassenen',
    body: 'Groep van 2 tot 4, van beginner tot gevorderd.',
    featured: false,
  },
]

const REASONS = [
  { title: 'Persoonlijke aandacht', body: 'De training sluit aan op leeftijd en niveau.' },
  { title: 'Techniek eerst', body: 'Grip, voetenwerk, balans en controle. Daarna het spel.' },
  { title: 'Voor ieder niveau', body: 'Van de eerste kennismaking tot gevorderd.' },
  { title: 'Eén aanspreekpunt', body: 'De trainer staat zelf op de baan en reserveert hem.' },
]

const STEPS = [
  {
    title: 'Kies je training',
    body: 'Privé, groep, duo of clinic. Ook voor school en bedrijf.',
  },
  {
    title: 'Geef een dag door',
    body: 'Een voorkeursdag in de agenda. Nog geen bevestigde training.',
  },
  {
    title: 'De trainer bevestigt',
    body: 'De trainer neemt contact op. Je hoort binnen één werkdag.',
  },
]

const FAQ = [
  {
    question: 'Voor wie zijn de trainingen bedoeld?',
    answer:
      'Voor jeugd en volwassenen, van beginner tot gevorderde. Tenniskids is de kennismaking. Jeugdtraining is het vervolg.',
  },
  {
    question: 'Hoe plan ik een training?',
    answer:
      'Kies een training en een voorkeursdag. De trainer bevestigt het moment. Je hoeft geen account aan te maken.',
  },
  {
    question: 'Moet ik zelf een baan reserveren?',
    answer:
      'Nee. Je geeft door waar je wilt trainen. De trainer boekt de baan.',
  },
]

function AgendaSketch() {
  const t = useT()
  return (
    <svg
      viewBox="0 0 240 200"
      className="w-full max-w-[260px]"
      role="img"
      aria-label={t('Illustratie van een agenda waarin een voorkeursdag wordt aangewezen')}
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
        {t(
          'Tennistraining voor jong en oud. Jij kiest de baan, de trainer reserveert hem.',
        )}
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
  return (
    <>
      <PageMeta
        title={t('Tennistraining op Walcheren')}
        description={t(
          'Tennisschool {name}: privétraining op Walcheren, in Serooskerke, Vrouwenpolder, Kamperland, Zierikzee en Middelharnis. Een andere plaats kan in overleg. Ook in een groep, als duo of clinic, en voor scholen en bedrijven.',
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
            fetchPriority="high"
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

      <section className="container-page mt-12 sm:mt-16" aria-labelledby="aanbod-titel">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="aanbod-titel" className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-[-0.038em]">
              {t('Kies je training')}
            </h2>
            <p className="mt-2 max-w-[58ch] text-[14.5px] leading-[1.7] text-muted">
              {t('Vier vormen. Kies wat bij je past. Scholen, bedrijven en een clinic staan in het volledige aanbod.')}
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

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {FORMS.map((form) => (
            <Link
              key={form.href}
              to={form.href}
              className={
                form.featured
                  ? 'group rounded-2xl border border-court bg-court p-5 text-white transition-colors duration-200 hover:bg-court-deep sm:p-6'
                  : 'group rounded-2xl border border-line bg-surface p-5 transition-[border-color] duration-200 hover:border-court sm:p-6'
              }
            >
              <h3 className="text-[18px] font-semibold tracking-[-0.03em]">{t(form.title)}</h3>
              <p className={`mt-1.5 text-[14px] leading-relaxed ${form.featured ? 'text-white/75' : 'text-muted'}`}>
                {t(form.body)}
              </p>
              <span className={`mt-4 inline-flex items-center gap-1 text-[13px] font-medium ${form.featured ? 'text-[#ffb86d]' : 'text-court'}`}>
                {t('Bekijk deze training')}
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-line bg-paper-deep px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-[14px] leading-snug text-ink">
            {t('Op vakantie? Eén training of een paar dagen kan ook. Een andere plaats kan in overleg.')}
          </p>
          <a
            href={whatsappHref(t('Hallo, ik wil een training plannen.'))}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#128C7E] px-4 text-[13.5px] font-medium text-white transition-colors duration-200 hover:bg-[#0e7468]"
          >
            <WhatsAppIcon className="size-4" aria-hidden />
            {t('App je dag door')}
          </a>
        </div>
      </section>

      <section className="container-page mt-16 sm:mt-20" aria-labelledby="zonder-titel">
        <div className="rounded-2xl border border-line bg-paper-deep/70 px-6 py-8 sm:px-10 sm:py-10">
          <h2 id="zonder-titel" className="text-[clamp(1.7rem,3.4vw,2.4rem)] font-semibold tracking-[-0.035em]">
            {t('Waarom hier trainen')}
          </h2>

          <ol className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {REASONS.map((reason, index) => (
              <li key={reason.title} className="border-t border-gold/50 pt-5">
                <p className="text-[12px] font-semibold tabular text-clay">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 text-[16.5px] font-semibold tracking-[-0.02em]">{t(reason.title)}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{t(reason.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page mt-16 sm:mt-20" aria-labelledby="werkwijze-titel">
        <div className="on-dark relative overflow-hidden rounded-2xl border-l-[5px] border-orange bg-[linear-gradient(135deg,#0b241c,#1a4a38)] px-5 py-6 text-white sm:rounded-[30px] sm:px-12 sm:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h2 id="werkwijze-titel" className="text-[1.7rem] font-semibold tracking-[-0.03em] text-white sm:text-[2.1rem]">
                {t('Zo plan je het')}
              </h2>
              <ol className="mt-5 grid gap-4">
                {STEPS.map((step, index) => (
                  <li key={step.title} className="grid grid-cols-[auto_1fr] gap-3">
                    <span className="grid size-6 place-items-center rounded-full bg-white/15 text-[11px] font-semibold tabular">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold tracking-[-0.02em]">{t(step.title)}</h3>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-white/70">{t(step.body)}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link
                to="/aanvragen?type=proefles&programme=priveles"
                className={buttonClass('primary', 'md', 'mt-6 w-full justify-center sm:w-auto')}
              >
                {t('Plan je privétraining')}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <div className="hidden justify-self-end lg:block">
              <AgendaSketch />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page mt-16 sm:mt-20" aria-labelledby="faq-titel">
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

      <section className="container-page mt-16 sm:mt-20">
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
                <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">{t('Adres')}</dt>
                <dd className="mt-1 text-[14.5px] text-ink">
                  {site.address}
                  <br />
                  {site.postalCity}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">{t('KvK')}</dt>
                <dd className="mt-1 text-[14.5px] text-ink">{site.chamberOfCommerce}</dd>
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
