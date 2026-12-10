# Tennisschool R.W. van den Broek — website met inschrijvingen en beheer

Publieke website plus beveiligde beheeromgeving voor een zelfstandige
tennisschool. Bezoekers bekijken het aanbod met trainingstijden en tarieven, vragen een
proefles of inschrijving aan en sturen een contactbericht; de trainer beheert die
aanvragen in `/beheer`.

De positionering is de slogan **“Elke slag met een plan.”**: elke training begint bij
wat je al kunt en werkt met een duidelijk doel, en de klant kiest de baan. De
slogan staat in de paginatitel, de hero, de donkere band, de footer en op
`/over-ons`; hij komt uit [src/site.ts](src/site.ts) (`slogan`).

> **Herkomst van de gegevens.** Naam, adres, telefoonnummer, KvK-nummer en regio
> komen uit het handelsregister (KvK 22031551) en de openbare bedrijfsvermeldingen
> van de school in Vlissingen, met het e-mailadres van de trainer. Alleen de
> **tarieven en trainingstijden zijn nog niet aangeleverd**: die staan op “op aanvraag”.
> Vul ze aan in `/beheer` en in [src/site.ts](src/site.ts) voordat je live gaat.
>
> **Foto's.** De sfeerbeelden in `public/images` komen van Unsplash (vrij te
> gebruiken, ook commercieel) en zijn placeholders. Vervang ze door eigen foto's
> van de school voordat je live gaat.

Stack: React + Vite (client), Hono op een Cloudflare Worker (API), D1 (database),
Sign in with Freebuff (beheerlogin). Alles draait als één Worker met statische
assets, klaar voor Freebuff Sites.

## Huisstijl

De vormgeving volgt één ontwerpsysteem, met de groen-klei-kleuren van de school:

- **Typografie** — Inter (variabel) voor koppen en tekst; koppen op gewicht 600
  met strakke letterafstand, broodtekst op 1.7 regelafstand.
- **Vorm** — invoervelden en kaarten 15px radius, knoppen en labels zijn pillen
  (`rounded-full`), panelen 24px.
- **Schaduw** — zachte schaduwen (`--shadow-soft`, `--shadow-lift`) in plaats van
  zware randen; de primaire knop heeft een warme kleigloed.
- **Beweging** — 200–250ms met `ease-out`; bij `prefers-reduced-motion` staat
  alles stil.
- **Kleur** — ongewijzigd: papier `#f2f4ee`, baan `#123f2d`, klei `#b2441f`,
  bal `#d7e56a`.

Alle tokens staan in [src/styles.css](src/styles.css); de naam en positionering
in [src/site.ts](src/site.ts).

## Lokaal draaien

```sh
npm install
npm run dev        # http://localhost:5180 met lokale D1 (Miniflare)
npm run build      # dist/client (assets) + dist/tennisschool/index.js (Worker)
npm run typecheck
```

Zonder `FREEBUFF_CLIENT_ID` in `.dev.vars` gebruikt de app op localhost één
ontwikkelgebruiker (`sub: dev-user`) die via `ADMIN_SUBS` beheerder is. Die
terugval werkt alleen op een loopback-origin en kan op een gedeployde site nooit
actief worden.

## Voorbeeldgegevens aanpassen

- **Schoolgegevens** (naam, regio, e-mail, telefoon, adres, KvK, reactietermijn):
  [src/site.ts](src/site.ts). Hier staan nu verzonnen waarden in; vervang ze.
- **Aanbod, tarieven en trainingstijden**, **trainers** en **locaties**: in het beheer
  (`/beheer/trainingen`, `/beheer/trainers`). Elke training heeft een veld *Trainingstijden*,
  bijvoorbeeld “Woensdag 16:00–17:00 · zaterdag 10:00–11:00”. De trainingslocatie is
  geen vaste lijst: de klant noemt een baan of plaats bij de aanvraag.
- **Voorbeeldaanvragen en -berichten** in het beheer zijn demo's. Verwijder ze met
  de knop *Verwijderen* op de detailpagina, of leeg de database.

De seed in [src/worker/seed.ts](src/worker/seed.ts) vult een **lege** database:
zes trainingen, één trainer en één locatie. Er worden geen voorbeeldaanvragen of
-berichten meer aangemaakt, zodat het beheer met een lege inbox start. De seed
draait één keer per database (meta-sleutel `content_seed`) en schrijft nooit over
bestaande aanvragen of berichten heen. Trainers en locaties worden alleen
aangemaakt als die tabellen leeg zijn. Het aanbod wordt bij een nieuwe
seedversie per slug bijgewerkt; eigen wijzigingen in het beheer blijven daarna
staan.

## Beheer toegankelijk maken

Toegang wordt per account toegekend, nooit automatisch aan de eerste bezoeker:

- lokaal: `ADMIN_SUBS=dev-user` (zie `.dev.vars.example`);
- op de site: zet `ADMIN_EMAILS` (komma-gescheiden e-mailadressen) of
  `ADMIN_SUBS` (Freebuff-account-ID's) als omgevingsvariabele/secret.

Zonder die variabele geeft `/api/admin/*` een 403 met uitleg en toont `/beheer`
een “geen toegang”-scherm. Publieke pagina's en formulieren blijven werken.

## Uitrollen naar Freebuff Sites

1. `sites_create`, daarna `sites_add_storage` voor D1 met de naam `DB`.
2. `sites_enable_auth` (geef `http://localhost:5180` mee als lokale origin om
   lokaal met een echt account te testen; kopieer de development-variabelen naar
   `.dev.vars`).
3. Zet `ADMIN_EMAILS`/`ADMIN_SUBS` in de omgeving van de site.
4. Maak een Resend-account, verifieer het domein `tennisschoolvandenbroek.com` en
   zet `RESEND_API_KEY` als secret. Met `MAIL_FROM` kies je desgewenst een andere
   afzender dan `bevestiging@tennisschoolvandenbroek.com`.
4. `npm run build`, daarna `sites_deploy` met `deploy.json`.

Deploy injecteert `FREEBUFF_CLIENT_ID`, `FREEBUFF_ISSUER` en `APP_ORIGIN` en
koppelt de `DB`-binding. Het databaseschema wordt bij het eerste API-verzoek
aangemaakt (zie `src/worker/db.ts`); nieuwe kolommen worden daar veilig bijgezet.

## Op Plesk zetten

De map [public_html](public_html) in deze repo is de kant-en-klare site: de
gebouwde `index.html`, `assets/`, `images/`, `favicon.svg` en de `.htaccess`.
Een git deploy op Plesk werkt daarmee zonder Node of build op de server.

De `.htaccess` in de hoofdmap van de repo stuurt elke aanvraag door naar
`public_html/`. Daardoor werkt de site ook als de document root van het domein
de repo zelf is, zonder dat je die hoeft te verzetten; de broncode blijft dan
buiten bereik. Zet je de document root wél op `public_html`, dan is die
hoofdmap-`.htaccess` niet nodig en doet hij niets.

Na een wijziging in de bron maak je die map opnieuw met:

```sh
npm run build:plesk   # build + kopie naar public_html/
```

Zonder de `.htaccess` geeft een verversing op `/aanbod` een 404; zonder de juiste
document root (bijvoorbeeld de repo-root in plaats van `public_html`) laadt de
browser de broncode in plaats van de build en blijft de pagina wit.

Op Plesk draait geen Worker, dus doet PHP het werk:

- **Aanbod**: de site leest `/api/public/content`; die bestaat hier niet en dan
  valt de app terug op `src/shared/catalog.ts`, dezelfde lijst als de seed. Zo
  blijven het aanbod, de detailpagina's en het aanvraagformulier gevuld.
- **Formulieren**: `public_html/api/public/requests.php` en `messages.php`
  (hulpjes in `public_html/api/_lib.php`) controleren de inzending, sturen een
  seintje naar `TRAINER_EMAIL` uit `_lib.php` en sturen de bezoeker een
  bevestiging in de taal van het formulier, beide via de mailserver van de
  hosting. Antwoorden op het seintje gaan naar de bezoeker (reply-to); antwoorden
  op de bevestiging gaan naar de school. De afzender is `no-reply@` op het eigen
  domein, zodat de mail niet als spam wordt gezien. Daarnaast bewaart PHP de
  inzending als regel in een JSONL-bestand, buiten de webroot:
  `tennisschool-inzendingen/` naast `public_html/` (of de map in de
  omgevingsvariabele `TENNISSCHOOL_DATA_DIR`). Kan die map niet worden
  aangemaakt, dan gebruikt PHP `public_html/api/data/` en zet die dicht met een
  `.htaccess`, een `index.html` met 403 en rechten `0700`; de bestanden zelf
  krijgen `0600`. De map staat in `.gitignore`.
- **Niet aanwezig**: `/beheer` (login en database horen bij de Worker-versie).
  Het beheer zegt dat nu ook eerlijk.

## Hoe aanvragen lopen

1. Bezoeker kiest proefles of inschrijving, daarna een training uit het aanbod.
2. Stap 2: leerling (naam, leeftijd, speelervaring).
3. Stap 3: gewenste startdatum in de agenda en een voorkeursmoment.
4. Stap 4: contactpersoon (bij minderjarigen verplicht ouder/verzorger), privacy,
   controle en versturen.
5. De server valideert opnieuw, weigert cross-origin posts, honeypot-spam en
   dubbele aanvragen binnen 24 uur, en begrenst herhaald posten (6 per 10 minuten
   per adres). De bevestiging toont het referentienummer (`PL-…` proefles,
   `IN-…` inschrijving) en stuurt, als `RESEND_API_KEY` is gezet, een
   bevestigingsmail in de taal van het formulier (NL, EN of DE). Zonder sleutel
   wordt er niets verstuurd en zegt het scherm dat er geen mail is verstuurd,
   zodat de site nooit iets belooft wat niet gebeurt. De trainer krijgt
   daarnaast een seintje met alle gegevens en een knop naar het beheer;
   antwoorden op die mail gaat rechtstreeks naar de bezoeker. Met
   `TRAINER_EMAIL` kies je een ander adres dan het schooladres. Lukt dat seintje
   niet (providerfout), dan staat er in de lijst en op de detailpagina van de
   aanvraag een waarschuwing, zodat je weet welke aanvragen je handmatig moet
   oppakken. Zonder `RESEND_API_KEY` wordt er niets geprobeerd en blijft die
   waarschuwing weg.

In `/beheer/aanvragen` filter je op status, soort, zoekterm en datum, en werk je
per aanvraag de status bij (nieuw → in behandeling → bevestigd/afgewezen/
geannuleerd) met een interne notitie. Elke statuswijziging wordt in
`request_events` vastgelegd. Contactberichten staan in `/beheer/berichten`; ook
bij een bericht krijgt de trainer, als `RESEND_API_KEY` is gezet, een seintje met
de inhoud en een knop naar het beheer (zelfde afzender en `TRAINER_EMAIL`, met
het adres van de bezoeker als reply-to).

## Waar dingen staan

- `src/worker/` — Hono-API. `db.ts` schema en queries, `seed.ts` startcontent,
  `auth.ts` login/beheercontrole, `routes/public.ts` openbare endpoints,
  `routes/admin.ts` beheer.
- `src/app/` — React-app. `pages/*` publiek, `pages/admin/*` beheer,
  `components/ui.tsx` basiscomponenten, `lib/api.ts` data-hooks (TanStack Query).
- `src/app/components/Brand.tsx` — woordmerk met het tennisballogo en de
  gedeelde tennisbalgeometrie.
- `src/shared/` — types en validatie, gedeeld door client en server.
- `src/site.ts` — bedrijfsgegevens en navigatie.
- `src/styles.css` — design tokens (kleuren, typografie, radii, schaduwen).

## Privacy en beveiliging

- Alleen nodige persoonsgegevens: leerling, contactpersoon, e-mail, optioneel
  telefoonnummer en een vrije toelichting. Geen geboortedatum, BSN of medische
  gegevens.
- Alle `/api/admin/*`-routes vereisen een sessie én een bevoegd account;
  leerlinggegevens staan nooit op een publieke pagina of in een gedeelde cache.
- Mutaties moeten same-origin zijn; antwoorden met persoonsgegevens krijgen
  `Cache-Control: private, no-store`.
- Formulieren zijn openbaar (geen account nodig) maar alleen vanaf deze site te
  versturen.
- De bevestigingsmail loopt via Resend en bevat alleen het e-mailadres van de
  contactpersoon en de gegevens van die aanvraag. Er is geen betaal- of
  nieuwsbriefkoppeling.

## Getest

Via de browser (1440, 768 en 390 px) en met HTTP-verzoeken: alle publieke routes
en beheerschermen, de vierstaps-aanvraag met agendakeuze en deep links vanuit een
training, de ouder/verzorger-plicht onder 18, het contactformulier, bevestigingen,
validatiefouten, dubbele aanvragen, rate limiting, cross-origin weigering,
inloggen/geen-toegang in het beheer, statuswijzigingen met historie, en het
bewerken van trainingen (inclusief trainingstijden), trainers en locaties. Contrast,
kopstructuur, labels en toetsenbordfocus zijn gecontroleerd; `npm run typecheck`
en `npm run build` zijn schoon en de gebouwde Worker is apart in workerd getest.
