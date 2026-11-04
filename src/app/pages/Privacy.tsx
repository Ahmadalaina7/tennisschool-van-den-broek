import { Link } from 'react-router'

import { site } from '../../site'
import { PageMeta } from '../components/PageMeta'
import { Callout, PlaceholderNotice } from '../components/ui'

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-7">
      <h2 id={id} className="font-display text-[19px] font-semibold tracking-[-0.03em]">
        {title}
      </h2>
      <div className="prose-copy mt-3 space-y-3 text-[14px]">{children}</div>
    </section>
  )
}

export function Privacy() {
  return (
    <>
      <PageMeta
        title="Privacyverklaring"
        description="Welke gegevens de tennisschool via deze website verwerkt, waarom, hoe lang en welke rechten je hebt."
      />

      <section className="container-page pt-10 sm:pt-14">
        <div className="max-w-[68ch]">
          <p className="eyebrow">Privacy</p>
          <h1 className="mt-5 font-display text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1] tracking-[-0.042em]">
            Privacyverklaring
          </h1>
          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            Deze verklaring hoort bij de website van Tennisschool {site.name}. Hij beschrijft welke gegevens via deze site
            worden vastgelegd en wat er mee gebeurt. Laatst aangepast: november 2026.
          </p>

          <div className="mt-8 space-y-7">
            <Section id="verantwoordelijke" title="Wie is verantwoordelijk">
              <p>
                Tennisschool <PlaceholderNotice value={site.name} />, <PlaceholderNotice value={site.address} />,{' '}
                <PlaceholderNotice value={site.postalCity} />. KvK-nummer: <PlaceholderNotice value={site.chamberOfCommerce} />.
              </p>
              <p>
                Vragen over privacy kun je stellen via <PlaceholderNotice value={site.email} /> of{' '}
                <PlaceholderNotice value={site.phone} />.
              </p>
            </Section>

            <Section id="gegevens" title="Welke gegevens we verwerken">
              <p>De website kent drie soorten formulieren en daarbij horende gegevens:</p>
              <ul className="space-y-2 pl-5">
                <li className="list-disc">
                  <strong>Aanvraag proefles of inschrijving:</strong> naam van de leerling, leeftijd (nodig voor de
                  jeugdindeling), speelervaring, gewenste startdatum, voorkeursmoment, optionele toelichting, naam, e-mailadres
                  en eventueel telefoonnummer van de contactpersoon, of je ouder of verzorger bent, en het moment waarop je
                  akkoord ging met deze verklaring. Daarnaast wordt een aanvraagnummer aangemaakt en het tijdstip van
                  verzenden vastgelegd.
                </li>
                <li className="list-disc">
                  <strong>Contactformulier:</strong> naam, e-mailadres, eventueel telefoonnummer, onderwerp en de inhoud van je
                  bericht.
                </li>
                <li className="list-disc">
                  <strong>Beheeromgeving:</strong> van medewerkers die inloggen wordt het account (naam, e-mailadres en
                  account-ID van Sign in with Freebuff) gebruikt om toegang te controleren en wijzigingen aan aanvragen te
                  herleiden.
                </li>
              </ul>
              <p>
                Om misbruik van de formulieren tegen te gaan, slaan we een gehashte vorm van je IP-adres met een tijdstip op.
                Het ruwe IP-adres bewaren we niet. Er zijn geen analytics, advertentietrackers of social-media-pixels op deze
                site.
              </p>
            </Section>

            <Section id="doel" title="Waarom we ze verwerken">
              <ul className="space-y-2 pl-5">
                <li className="list-disc">Om je proefles- of inschrijvingsaanvraag te beoordelen en te bevestigen.</li>
                <li className="list-disc">Om contact met je op te nemen over die aanvraag of je vraag.</li>
                <li className="list-disc">Om de administratie van de school bij te houden, bijvoorbeeld welke aanvragen lopen.</li>
                <li className="list-disc">Om de website en de beheeromgeving te beveiligen tegen misbruik.</li>
              </ul>
              <p>
                De gegevens zijn nodig om je aanvraag te kunnen behandelen; zonder die gegevens kan de school geen plek of
                proefles bevestigen.
              </p>
            </Section>

            <Section id="bewaren" title="Hoe lang we ze bewaren">
              <p>
                Aanvragen en berichten bewaren we maximaal twee jaar na de laatste activiteit, zodat we vragen over een les
                of factuur kunnen afhandelen. Daarna worden de gegevens verwijderd of geanonimiseerd, tenzij er een wettelijke
                bewaarplicht geldt.
              </p>
              <p>
                Medewerkers kunnen een aanvraag of bericht in het beheer verwijderen. Je kunt daar ook zelf om vragen via{' '}
                <PlaceholderNotice value={site.email} />.
              </p>
            </Section>

            <Section id="delen" title="Met wie we ze delen">
              <p>We verkopen geen gegevens en delen ze niet voor marketing. Twee dienstverleners zijn wel nodig om de site te laten werken:</p>
              <ul className="space-y-2 pl-5">
                <li className="list-disc">
                  <strong>Hosting en database:</strong> de site draait bij Cloudflare (via Freebuff Sites). Formulieren worden
                  opgeslagen in een database die alleen via de beveiligde beheeromgeving toegankelijk is.
                </li>
                <li className="list-disc">
                  <strong>Inloggen:</strong> medewerkers loggen in met Sign in with Freebuff. Daarbij wisselt de site een
                  sessiecookie uit met Freebuff; de wachtwoorden van medewerkers komen nooit bij de school terecht.
                </li>
              </ul>
              <p>
                Deze partijen verwerken gegevens in opdracht van de school. Verder verstrekken we gegevens alleen als we
                daartoe wettelijk verplicht zijn.
              </p>
            </Section>

            <Section id="cookies" title="Cookies">
              <p>
                De website plaatst geen tracking- of marketingcookies. Er wordt alleen een functionele sessiecookie gebruikt
                wanneer een medewerker inlogt op het beheer. Bezoekers die een formulier invullen, krijgen geen cookie van de
                school.
              </p>
            </Section>

            <Section id="minderjarigen" title="Minderjarigen">
              <p>
                Veel leerlingen zijn jonger dan 18 jaar. Daarom vragen we bij een leerling onder 18 jaar om de gegevens van een
                ouder of verzorger als contactpersoon, en om een bevestiging dat diegene de aanvraag mag doen. We vragen geen
                geboortedatum, BSN, medische gegevens of andere gevoelige informatie. De leeftijd wordt alleen gebruikt om de
                juiste lesgroep te kunnen voorstellen.
              </p>
            </Section>

            <Section id="rechten" title="Je rechten">
              <p>
                Je kunt vragen om inzage in je gegevens, correctie of verwijdering, en om beperking van de verwerking. Ook kun je
                bezwaar maken tegen de verwerking. Stuur je verzoek naar <PlaceholderNotice value={site.email} />; de school
                reageert binnen de wettelijke termijn.
              </p>
              <p>
                Ben je het niet eens met hoe de school met je gegevens omgaat? Dan kun je een klacht indienen bij de Autoriteit
                Persoonsgegevens.
              </p>
            </Section>

            <Section id="beveiliging" title="Beveiliging">
              <p>
                De site werkt volledig over https. Aanvragen en berichten zijn niet publiek te bekijken: de beheeromgeving is
                alleen bereikbaar na inloggen met een account dat de school heeft toegelaten. Medewerkers kunnen gegevens
                corrigeren en verwijderen. Geen enkele website kan absolute veiligheid garanderen; meld een vermoeden van
                misbruik daarom direct via <PlaceholderNotice value={site.email} />.
              </p>
            </Section>

            <Section id="wijzigingen" title="Wijzigingen">
              <p>
                Als deze werkwijze verandert, wordt deze pagina aangepast. Bij ingrijpende wijzigingen informeert de school
                mensen met een lopende aanvraag daarover.
              </p>
            </Section>
          </div>

          <div className="mt-8">
            <Callout>
              <strong className="font-medium text-ink">Nog invullen:</strong> de schoolnaam, het adres, het KvK-nummer en de
              bewaartermijn zijn in deze versie nog invulvelden. Die staan in{' '}
              <code className="rounded bg-paper-deep px-1 py-0.5 text-[12.5px]">src/site.ts</code> en in de tekst hierboven. Laat
              de definitieve versie juridisch controleren voordat de site live gaat.
            </Callout>
          </div>

          <p className="mt-6 text-[13px] text-muted">
            Terug naar <Link to="/contact" className="font-medium text-clay underline underline-offset-2">contact</Link> of{' '}
            <Link to="/aanbod" className="font-medium text-clay underline underline-offset-2">het aanbod</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
