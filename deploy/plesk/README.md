# Op Plesk zetten

De site is één Cloudflare Worker met statische bestanden. Plesk serveert alleen
de statische kant; de API (`/api/*`) en het beheer draaien daar niet.

## Uploaden

1. `npm run build`
2. Open `dist/client` en upload **de inhoud** van die map naar de document root
   van het (sub)domein, dus `index.html`, `assets/`, `images/` en `favicon.svg`
   direct in bijvoorbeeld `httpdocs/`. Upload dus niet de map `dist` zelf en ook
   niet de map `client`, want dan staat `index.html` één niveau te diep en blijft
   de pagina leeg.
3. Upload het bestand `.htaccess` uit deze map naar diezelfde document root.
   Het zorgt voor de juiste bestandstypes, caching en voor het doorsturen van
   routes als `/aanbod` naar `index.html`.
4. Zorg dat de document root van het domein precies die map is. Staat de site in
   een submap, bijvoorbeeld `/tennis/`, dan moeten de paden in `index.html`
   aangepast worden; vraag dat na.

## Wat er wel en niet werkt

- Wel: alle publieke pagina's, de vormgeving, de foto's en de links.
- Niet: het lesaanbod uit de database, het aanvraagformulier, het
  contactformulier en `/beheer`. Die praten met de Worker-API en die kan Plesk
  niet draaien.

Voor een volledig werkende site (formulieren, beheer, database) hoort de app op
een Worker te draaien, bijvoorbeeld via Freebuff Sites met `deploy.json` in de
hoofdmap van dit project.
