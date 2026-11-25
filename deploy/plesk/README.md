# Op Plesk zetten

De site is één Cloudflare Worker met statische bestanden. Plesk serveert de
statische kant en de twee formulieren; de rest van de API en het beheer draaien
daar niet.

De map `public_html/` in de repo is de kant-en-klare site. Daar zit alles in:
`index.html`, `assets/`, `images/`, `favicon.svg` en `.htaccess`. Opnieuw maken:
`npm run build:plesk`.

## Document root

Er zijn twee routes. De repo lost de tweede zelf op met de `.htaccess` in de
hoofdmap: die stuurt elke aanvraag naar `public_html/`.

**Route A, schoon:** zet de document root van het (sub)domein op `public_html`:

- Plesk Obsidian: Websites & Domains → kies het domein → **Document root** →
  `public_html`. Bij een abonnement staat die knop soms onder *Hosting &
  DNS* → *Document root*.
- Of, als je dat niet kunt wijzigen: open `public_html`, selecteer alle items en
  kopieer ze naar de bestaande document root (meestal `httpdocs`), zodat
  `index.html` daar direct staat.

**Route B, zonder iets te verzetten:** laat de document root op de repo staan.
De `.htaccess` in de hoofdmap van de repo stuurt dan alles naar `public_html/`,
zodat de gebouwde site verschijnt en de broncode niet meer te downloaden is.

Zonder een van beide routes serveert de server de broncode: `index.html`
verwijst naar `/src/main.tsx`, de browser weigert dat bestand uit te voeren en je
houdt een witte pagina.

## Git-deploy

Staat er een Git-deployment op de map, zet die dan op `public_html` (of op de
repo en kopieer daarna de map). Omdat de build in de repo zit, is na een pull
geen `npm install` of build op de server nodig.

## Bijwerken

1. `npm run build:plesk`
2. `public_html/` committen en pushen (of de map uploaden).
3. In Plesk de Git-deploy uitvoeren of verversen met Ctrl+F5.

De zip-variant blijft mogelijk: zip de inhoud van `public_html` en pak die uit in
de document root.

## Wat er wel en niet werkt

- Wel: alle publieke pagina's, de vormgeving, de foto's en de links.
- Wel: het aanvraagformulier en het contactformulier. PHP controleert de
  inzending, mailt de trainer en mailt de bezoeker een bevestiging in de taal
  van het formulier, met het logo en knoppen om de trainer te mailen, te appen
  of te bellen (`api/public/requests.php` en `messages.php`).
- Wel: `/api/public/content` bestaat hier niet, maar de site valt terug op het
  aanbod uit de build, dus het aanbod en de detailpagina's blijven gevuld.
- Niet: `/beheer` (login en database horen bij de Worker-versie).

Voor beheer en de database hoort de app op een Worker te draaien, bijvoorbeeld
via Freebuff Sites met `deploy.json` in de hoofdmap van dit project. De
formulieren werken op beide hostings.
