/**
 * Duitse teksten, met dezelfde sleutels als het Engels: steeds de Nederlandse
 * brontekst als sleutel.
 */
const de: Record<string, string> = {
  // Rahmen: Navigation, Footer, Buttons
  Home: 'Start',
  Aanbod: 'Training',
  'Over ons': 'Über uns',
  Locaties: 'Standorte',
  Vragen: 'Fragen',
  Contact: 'Kontakt',
  'Hoofdnavigatie': 'Hauptnavigation',
  'Menu openen': 'Menü öffnen',
  'Menu sluiten': 'Menü schließen',
  Menu: 'Menü',
  'Naar de inhoud': 'Zum Inhalt',
  Taal: 'Sprache',
  'Plan je training': 'Training buchen',
  'Plan je privétraining': 'Privé-Training buchen',
  'Bekijk het aanbod': 'Angebot ansehen',
  'Stuur een bericht': 'Nachricht senden',
  'Stuur een berichtje': 'Kurz schreiben',
  'Pagina’s': 'Seiten',
  'Privacyverklaring': 'Datenschutz',
  'Veelgestelde vragen': 'Häufige Fragen',
  'Zelfstandig tennistrainer': 'Selbstständiger Tennistrainer',
  'Elke slag met een plan.': 'Jeder Schlag mit Plan.',
  'Elke slag': 'Jeder Schlag',
  'met een plan': 'mit Plan',
  'Elke les begint bij wat je al kunt en bouwt van daaruit verder.':
    'Jede Stunde beginnt bei dem, was du schon kannst, und baut darauf auf.',
  'Elke training begint bij wat je al kunt en bouwt van daaruit verder.':
    'Jede Training beginnt bei dem, was du schon kannst, und baut darauf auf.',
  'Op de baan die jij kiest': 'Auf dem Platz, den du wählst',
  'Bel {phone}': '{phone} anrufen',
  'Stuur een WhatsApp-bericht': 'WhatsApp-Nachricht senden',

  // Startseite
  'Tennisschool {name}': 'Tennisschule {name}',
  'Privétraining op de baan die jij kiest. Ook in een groep, als duo of clinic, en voor scholen en bedrijven.':
    'Privé-Training auf dem Platz, den du wählst. Auch in der Gruppe, als Duo oder Clinic, und für Schulen und Firmen.',
  'Training op de baan die jij kiest': 'Training auf dem Platz, den du wählst',
  'Training tijdens je vakantie.': 'Training während deines Urlaubs.',
  'Private tennis training during your stay. You choose the court.':
    'Privates Tennistraining während deines Aufenthalts. Du wählst den Platz.',
  'Eén training of een paar dagen achter elkaar, privé of als duo. De trainer reserveert de baan aan de Zeeuwse kust. Jij komt spelen.':
    'Eine Trainingseinheit oder mehrere Tage hintereinander, privat oder als Duo. Der Trainer reserviert den Platz an der zeeländischen Küste. Du kommst zum Spielen.',
  'Op jouw niveau': 'Auf deinem Niveau',
  'Beginner of gevorderd. De training sluit aan op wat je al kunt.':
    'Anfänger oder Fortgeschrittene. Die Trainingseinheit knüpft an das an, was du schon kannst.',
  'Eén training of een reeks': 'Eine Einheit oder eine Reihe',
  'Een los moment, of een paar dagen tijdens je verblijf.':
    'Ein einzelner Termin oder ein paar Tage während deines Aufenthalts.',
  'De baan is geregeld': 'Der Platz ist geregelt',
  'Jij kiest waar je speelt. De trainer reserveert de baan.':
    'Du wählst, wo du spielst. Der Trainer reserviert den Platz.',
  'Elke training begint bij wat je al kunt.': 'Jede Training beginnt bei dem, was du schon kannst.',
  'Je geeft je niveau en voorkeursdag door; de trainer kijkt waar je staat en stelt de training daarop af. Kleine groepen, duidelijke doelen per training en begeleiding van een trainer die de groep kent.':
    'Du gibst dein Niveau und deinen Wunschtag an; der Trainer schaut, wo du stehst, und passt die Trainingseinheit an. Kleine Gruppen, klare Ziele pro Einheit und Begleitung von einem Trainer, der die Gruppe kennt.',
  'Bekijk de locaties': 'Standorte ansehen',
  'Aandacht voor de basis': 'Aufmerksamkeit für die Grundlagen',
  'Grepen, voetenwerk, balans en controle.': 'Griffe, Beinarbeit, Balance und Kontrolle.',
  'Alle trainingen': 'Alle Trainings',
  'Privétraining staat bovenaan. Daarnaast jeugdgroepen, volwassenengroepen, duo, clinic, scholen en bedrijven. Tarieven en de baan stemt de trainer met je af.':
    'Privé-Training steht oben. Daneben Jugendgruppen, Erwachsenengruppen, Duo, Clinic, Schulen und Firmen. Preise und Platz stimmt der Trainer mit dir ab.',
  'Het aanbod wordt hier binnenkort geplaatst. Neem intussen contact op om de mogelijkheden te bespreken.':
    'Das Angebot wird hier in Kürze veröffentlicht. Nimm solange Kontakt auf, um die Möglichkeiten zu besprechen.',
  'Voor bedrijven': 'Für Firmen',
  'Een tennisuitje, door de trainer geregeld.': 'Ein Tennisausflug, vom Trainer organisiert.',
  'Voor een team, een afdeling of een relatie. Clinic of een reeks trainingen. De trainer stemt niveau en duur af, reserveert de baan en geeft de training.':
    'Für ein Team, eine Abteilung oder einen Geschäftspartner. Clinic oder eine Reihe Trainings. Der Trainer stimmt Niveau und Dauer ab, reserviert den Platz und gibt die Trainingseinheit.',
  'Plan het uitje': 'Ausflug planen',
  'De baan': 'Der Platz',
  'De trainer reserveert de baan die bij de groep past.':
    'Der Trainer reserviert den Platz, der zur Gruppe passt.',
  'Het programma': 'Das Programm',
  'Niveau en duur worden vooraf afgestemd.': 'Niveau und Dauer werden vorab abgestimmt.',
  'De vorm': 'Die Form',
  'Een clinic op één dag, of een reeks trainingen.': 'Eine Clinic an einem Tag oder eine Reihe Trainings.',
  'Elke training een stap verder.': 'Jede Training ein Schritt weiter.',
  'Eén trainer, één tarief en een training die past bij jouw agenda. Je werkt in een groep van 2 tot 4 of één-op-één aan je spel, met duidelijke doelen per training.':
    'Ein Trainer, ein Preis und eine Trainingseinheit, die zu deinem Kalender passt. Du arbeitest in einer Gruppe von 2 bis 4 oder eins zu eins an deinem Spiel, mit klaren Zielen pro Einheit.',
  'Techniek als basis': 'Technik als Basis',
  'Elke training begint bij grip, voetenwerk, balans en controle. Van daaruit werk je aan je slagen en je spel.':
    'Jede Training beginnt bei Griff, Beinarbeit, Balance und Kontrolle. Von dort arbeitest du an deinen Schlägen und deinem Spiel.',
  'Eén aanspreekpunt': 'Ein Ansprechpartner',
  'Je spreekt de trainer die ook op de baan staat. Vragen over niveau, indeling of een clinic gaan rechtstreeks naar hem.':
    'Du sprichst mit dem Trainer, der auch auf dem Platz steht. Fragen zu Niveau, Einteilung oder einer Clinic gehen direkt an ihn.',
  'Instappen wanneer het past': 'Einsteigen, wann es passt',
  'Je plant training voor training; beginnen halverwege een training is in overleg mogelijk.':
    'Du planst Training für Training; ein Einstieg mitten in einer Reihe ist nach Absprache möglich.',
  'Zo werkt een aanvraag': 'So läuft eine Anfrage',
  'Je vraagt online aan, de trainer bevestigt. Geen account nodig om een training te plannen.':
    'Du fragst online an, der Trainer bestätigt. Kein Konto nötig, um eine Trainingseinheit zu planen.',
  'Start je aanvraag': 'Anfrage starten',
  'Kies je training': 'Wähle deine Training',
  'Privétraining is de basis. Daarnaast kies je een groep, duo, clinic, of een training voor school of bedrijf.':
    'Privé-Training ist die Basis. Daneben wählst du eine Gruppe, Duo, Clinic oder eine Trainingseinheit für Schule oder Firma.',
  'Geef je voorkeur door': 'Gib deinen Wunsch an',
  'In de agenda kies je een gewenste startdatum en een moment op de dag. Dat is een voorkeur, nog geen bevestigde training.':
    'Im Kalender wählst du ein Wunschstartdatum und einen Moment am Tag. Das ist ein Wunsch, noch keine bestätigte Trainingseinheit.',
  'De trainer bevestigt': 'Der Trainer bestätigt',
  'Je aanvraag komt direct bij de trainer binnen. De trainer neemt contact op over de indeling en de startdatum.':
    'Deine Anfrage geht direkt beim Trainer ein. Der Trainer meldet sich zur Einteilung und zum Startdatum.',
  Training: 'Training',
  'Kies je training,': 'Wähle deine Training,',
  'plan je moment.': 'plan deinen Moment.',
  'Je geeft een dag door, de trainer bevestigt het moment. Zo weet je snel waar je staat.':
    'Du gibst einen Tag an, der Trainer bestätigt den Moment. So weißt du schnell, woran du bist.',
  'Jij kiest de baan.': 'Du wählst den Platz.',
  'Er is geen vaste trainingslocatie. Je speelt waar jij wilt: bij je eigen vereniging, op de openbare banen in de buurt of op een park verderop. Je geeft het door bij je aanvraag; de trainer boekt de baan.':
    'Es gibt keinen festen Trainingsort. Du spielst, wo du willst: in deinem eigenen Verein, auf öffentlichen Plätzen in der Nähe oder in einem Park weiter weg. Du gibst es bei deiner Anfrage an; der Trainer bucht den Platz.',
  'Meer over de baan': 'Mehr zum Platz',
  'Je eigen vereniging': 'Dein eigener Verein',
  'Speel je al bij een club? Dan kan de training vaak gewoon op de banen waar je lid bent.':
    'Spielst du schon in einem Verein? Dann kann die Trainingseinheit oft auf den Plätzen stattfinden, wo du Mitglied bist.',
  'Openbare banen': 'Öffentliche Plätze',
  'Overal waar een baan vrij is, huurt de trainer die voor je training; jij hoeft niets te reserveren.':
    'Wo ein Platz frei ist, mietet der Trainer ihn für deine Training; du musst nichts reservieren.',
  'Nog geen baan': 'Noch kein Platz',
  'Weet je nog niet waar je speelt? Laat het open of noem alleen de plaats; de trainer denkt mee.':
    'Weißt du noch nicht, wo du spielst? Lass es offen oder nenne nur den Ort; der Trainer denkt mit.',
  'Staat je vraag er niet bij? Stuur een bericht; je krijgt antwoord van de trainer.':
    'Steht deine Frage nicht dabei? Schreib eine Nachricht; der Trainer antwortet dir.',
  'Alle vragen': 'Alle Fragen',
  'Liever eerst even overleggen?': 'Lieber erst kurz besprechen?',
  'Stel je vraag over niveau, groepsindeling of een clinic op maat. Je krijgt antwoord per e-mail of telefoon.':
    'Stelle deine Frage zu Niveau, Gruppeneinteilung oder einer Clinic nach Maß. Du bekommst Antwort per E-Mail oder Telefon.',
  'E-mail': 'E-Mail',
  'Telefoon': 'Telefon',
  WhatsApp: 'WhatsApp',
  Werkgebied: 'Einsatzgebiet',
  'Je krijgt binnen één werkdag antwoord; bellen of een WhatsApp-bericht sturen kan ook.':
    'Du bekommst innerhalb eines Werktags Antwort; anrufen oder eine WhatsApp-Nachricht senden geht auch.',
  'Op jouw baan': 'Auf deinem Platz',
  'De trainer boekt de baan. Jij komt spelen.': 'Der Trainer bucht den Platz. Du kommst zum Spielen.',
  'Tennisser slaat een bal tijdens een training op de baan':
    'Tennisspieler schlägt einen Ball beim Training auf dem Platz',
  'Speelster slaat een backhand op de baan, met een lange schaduw in de zon':
    'Spielerin schlägt eine Rückhand auf dem Platz, mit langem Schatten in der Sonne',
  'Illustratie van een agenda waarin een voorkeursdag wordt aangewezen':
    'Illustration eines Kalenders, in dem ein Wunschtag markiert ist',
  'Ik ben op vakantie in Nederland. Kan ik een training volgen?':
    'Ich bin im Urlaub in den Niederlanden. Kann ich an einer Trainingseinheit teilnehmen?',
  'Ja. Eén training of een paar dagen achter elkaar. Je kiest de baan, de trainer reserveert hem. Plan de training via het formulier of stuur een WhatsApp-bericht.':
    'Ja. Eine Einheit oder mehrere Tage hintereinander. Du wählst den Platz, der Trainer reserviert ihn. Plane die Training über das Formular oder sende eine WhatsApp-Nachricht.',
  'Voor wie zijn de trainingen bedoeld?': 'Für wen sind die Trainings gedacht?',
  'Voor jeugd en volwassenen, van beginner tot gevorderde. Je geeft je niveau en voorkeursdag door; de trainer kijkt waar je staat en deelt je in bij een groep of plant een privétraining.':
    'Für Jugendliche und Erwachsene, von Anfängern bis Fortgeschrittenen. Du gibst dein Niveau und deinen Wunschtag an; der Trainer schaut, wo du stehst, und teilt dich in eine Gruppe ein oder plant eine Privé-Training.',
  'Hoe plan ik een training?': 'Wie plane ich eine Training?',
  'Via het aanvraagformulier kies je “training”, de training die je wilt volgen en een voorkeursdatum in de agenda. Je ontvangt direct een aanvraagnummer op het scherm. De trainer neemt daarna contact op om het moment te bevestigen.':
    'Im Anfrageformular wählst du „Training“, die gewünschte Training und ein Wunschdatum im Kalender. Du erhältst sofort eine Anfragenummer auf dem Bildschirm. Danach meldet sich der Trainer, um den Termin zu bestätigen.',
  'Is mijn voorkeursdatum al een afspraak?': 'Ist mein Wunschdatum schon ein Termin?',
  'Nee. De agenda geeft door wanneer het jou schikt; de trainer bevestigt pas daarna of dat moment lukt. Je ziet daarom nergens in de agenda “beschikbare” of “volgeboekte” momenten staan.':
    'Nein. Der Kalender gibt weiter, wann es dir passt; erst danach bestätigt der Trainer, ob dieser Moment klappt. Deshalb siehst du im Kalender nirgends „freie“ oder „ausgebuchte“ Termine.',
  'Wat gebeurt er met mijn gegevens?': 'Was passiert mit meinen Daten?',
  'Je aanvraag wordt opgeslagen in het beveiligde beheer van de school en is alleen zichtbaar voor de trainer. We vragen alleen wat nodig is om de aanvraag te behandelen. Lees de privacyverklaring voor de details.':
    'Deine Anfrage wird in der gesicherten Verwaltung der Schule gespeichert und ist nur für den Trainer sichtbar. Wir fragen nur, was zur Bearbeitung nötig ist. Details stehen in der Datenschutzerklärung.',
  'Moet ik zelf een baan reserveren?': 'Muss ich selbst einen Platz reservieren?',
  'Nee. Je geeft in het formulier door waar je wilt trainen en de trainer boekt de baan. Je hoeft dus geen baan te reserveren en betaalt vooraf niets. Weet je nog geen baan, dan denkt de trainer mee; bij de bevestiging hoor je op welke baan je terechtkomt.':
    'Nein. Du gibst im Formular an, wo du trainieren willst, und der Trainer bucht den Platz. Du musst also keinen Platz reservieren und zahlst nichts im Voraus. Noch kein Platz? Der Trainer denkt mit; bei der Bestätigung hörst du, auf welchem Platz du spielst.',
  'Wat kost een training?': 'Was kostet eine Training?',
  'Dat verschilt per trainingsvorm en per groep. Bij elke training zie je wat erbij hoort; het definitieve tarief bevestigt de trainer bij je aanvraag. Betalen gaat in overleg met de trainer; op deze site zit geen online betaalproces.':
    'Das unterscheidet sich je Form und Gruppe. Bei jeder Training siehst du, was dazugehört; den endgültigen Preis bestätigt der Trainer mit deiner Anfrage. Bezahlt wird nach Absprache; auf dieser Seite gibt es keinen Online-Zahlungsprozess.',

  // Angebot und Detailseite
  'Trainingen en aanbod': 'Trainings und Angebot',
  'Privétraining en ander aanbod': 'Privé-Training und weiteres Angebot',
  'Privétraining bij tennisschool {name}, op de baan die jij kiest. Ook groepstraining, duo, clinics, en trainingen voor scholen en bedrijven.':
    'Privé-Training bei der Tennisschule {name}, auf dem Platz, den du wählst. Auch Gruppentraining, Duo, Clinics und Trainings für Schulen und Firmen.',
  'Privétraining, en de andere trainingen': 'Privé-Training und die anderen Trainings',
  'Privétraining staat bovenaan. Daarnaast jeugdgroepen, volwassenengroepen, duo, clinic, scholen en bedrijven. Tarieven en indeling bevestigt de trainer na je aanvraag. De trainer boekt de baan.':
    'Privé-Training steht oben. Daneben Jugendgruppen, Erwachsenengruppen, Duo, Clinic, Schulen und Firmen. Preise und Einteilung bestätigt der Trainer nach deiner Anfrage. Der Trainer bucht den Platz.',
  'Trainingen voor jeugd en volwassenen': 'Trainings für Jugendliche und Erwachsene',
  'Van de eerste kennismaking tot gericht werken aan je spel. Bij elke training zie je wat erbij hoort; tarieven, lestijden en de indeling bevestigt de trainer na je aanvraag. De school boekt de baan.':
    'Vom ersten Kennenlernen bis zur gezielten Arbeit an deinem Spiel. Bei jeder Training siehst du, was dazugehört; Preise, Zeiten und Einteilung bestätigt der Trainer nach deiner Anfrage. Die Schule bucht den Platz.',
  'Filter het aanbod': 'Angebot filtern',
  Doelgroep: 'Zielgruppe',
  Niveau: 'Niveau',
  Vorm: 'Form',
  Iedereen: 'Alle',
  Jeugd: 'Jugend',
  Volwassenen: 'Erwachsene',
  Scholen: 'Schulen',
  Bedrijven: 'Firmen',
  'Alle niveaus': 'Alle Niveaus',
  Beginners: 'Anfänger',
  Gevorderden: 'Fortgeschrittene',
  'Alle vormen': 'Alle Formen',
  'Filters wissen': 'Filter löschen',
  'training': 'Training',
  'trainingen': 'Trainings',
  Privé: 'Privat',
  Duo: 'Duo',
  'Groep, 2 tot 4': 'Gruppe, 2 bis 4',
  Clinic: 'Clinic',
  Kamp: 'Camp',
  'Trainingen en trainingsvormen': 'Trainings und Trainingsformen',
  'Geen trainingen met deze filters': 'Keine Trainings mit diesen Filtern',
  'Toon alles': 'Alles zeigen',
  'Pas de filters aan of bekijk het volledige aanbod. Staat je vorm er niet tussen? Stuur een bericht; de trainer kijkt wat mogelijk is.':
    'Passe die Filter an oder sieh dir das ganze Angebot an. Deine Form ist nicht dabei? Schreib eine Nachricht; der Trainer prüft, was möglich ist.',
  'Nog niet zeker welke training past?': 'Noch nicht sicher, welche Training passt?',
  'Beschrijf voor wie de training is, of stuur een bericht. De trainer denkt mee over niveau en groepsindeling.':
    'Beschreibe, für wen die Training ist, oder schreib eine Nachricht. Der Trainer denkt bei Niveau und Gruppeneinteilung mit.',
  'Stel je vraag': 'Stelle deine Frage',
  'Terug naar het aanbod': 'Zurück zum Angebot',
  Praktisch: 'Praktisch',
  Duur: 'Dauer',
  Trainingstijden: 'Trainingszeiten',
  Tarief: 'Preis',
  'Op aanvraag': 'Auf Anfrage',
  'Niet gevonden': 'Nicht gefunden',
  'Deze training is er niet meer.': 'Diese Training gibt es nicht mehr.',
  'De training is aangepast of verwijderd. In het volledige aanbod zie je wat er nu wel is.':
    'Die Training wurde geändert oder entfernt. Im vollständigen Angebot siehst du, was es jetzt gibt.',
  'Training niet gevonden': 'Training nicht gefunden',
  'Ook interessant': 'Auch interessant',
  'Jeugdspelers oefenen samen op de tennisbaan': 'Jugendspieler üben gemeinsam auf dem Tennisplatz',
  'Aanbod laden…': 'Angebot wird geladen…',
  'Aanvraag zonder account': 'Anfrage ohne Konto',
  'Je ontvangt direct een aanvraagnummer': 'Du erhältst sofort eine Anfragenummer',
  'De trainer bevestigt het moment': 'Der Trainer bestätigt den Termin',
  'Je krijgt binnen één werkdag antwoord.': 'Du bekommst innerhalb eines Werktags eine Antwort.',
  'Pagina niet gevonden': 'Seite nicht gefunden',
  'Deze pagina ligt buiten de baan.': 'Diese Seite liegt außerhalb des Platzes.',
  'De link klopt niet meer of de pagina is verplaatst. Vanaf de homepage of het aanbod vind je alles terug.':
    'Der Link stimmt nicht mehr oder die Seite wurde verschoben. Über die Startseite oder das Angebot findest du alles zurück.',
  'Naar de homepage': 'Zur Startseite',
  'Ja. Eén training of een paar dagen achter elkaar. Privé of als duo. Je kiest de baan, de trainer reserveert hem. Plan de training via het formulier of stuur een WhatsApp-bericht.':
    'Ja. Ein Training oder ein paar Tage hintereinander. Privat oder als Duo. Du wählst den Platz, der Trainer reserviert ihn. Plane das Training über das Formular oder schicke eine WhatsApp-Nachricht.',
  'Kies in het formulier “training”, de training die je wilt volgen en een voorkeursdag in de agenda. Daarna vul je per deelnemer de naam, leeftijd en speelervaring in, geef je door waar je wilt trainen en laat je je contactgegevens achter. Je ziet direct een aanvraagnummer op het scherm; bewaar dat nummer als je later iets wilt vragen.':
    'Wähle im Formular “Training”, das Training, das du machen willst, und einen Wunschtag im Kalender. Danach trägst du pro Teilnehmer Name, Alter und Spielerfahrung ein, gibst an, wo du trainieren willst, und hinterlässt deine Kontaktdaten. Du siehst sofort eine Anfragenummer auf dem Bildschirm; bewahre sie auf, wenn du später etwas fragen willst.',
  'Kan ik op een binnenbaan trainen?': 'Kann ich auf einem Hallenplatz trainieren?',
  'Ja. In het formulier kies je bij “Binnen of buiten trainen?” voor een overdekte baan. De trainer zoekt een binnenbaan in de buurt, reserveert die en laat bij de bevestiging weten waar je speelt. Kies je geen voorkeur, dan kijkt de trainer wat het beste past bij het moment en het weer.':
    'Ja. Im Formular wählst du bei “Drinnen oder draußen trainieren?” einen Hallenplatz. Der Trainer sucht einen Hallenplatz in der Nähe, reserviert ihn und teilt dir bei der Bestätigung mit, wo du spielst. Ohne Wunsch sieht der Trainer, was am besten zu Termin und Wetter passt.',
  'Is mijn voorkeursdag al een afspraak?': 'Ist mein Wunschtag schon ein Termin?',
  'Nee. De agenda laat zien wanneer het jou schikt, niet wanneer de baan vrij is. De trainer bevestigt het definitieve moment en de indeling. Daarom tonen we nergens “beschikbare” of “volgeboekte” momenten die niet actueel zijn.':
    'Nein. Der Kalender zeigt, wann es dir passt, nicht wann der Platz frei ist. Der Trainer bestätigt den endgültigen Termin und die Einteilung. Deshalb zeigen wir nirgends “freie” oder “ausgebuchte” Zeiten, die nicht aktuell sind.',
  'Waar vind ik de trainingstijden?': 'Wo finde ich die Trainingszeiten?',
  'In het': 'Im',
  aanbod: 'Angebot',
  'zie je per training wat erbij hoort. Trainingstijden en duur verschillen per groep; de trainer bevestigt ze bij je aanvraag. Je voorkeursdag in de agenda is een wens: de trainer kijkt welke groep en welk moment het beste passen.':
    'siehst du pro Training, was dazugehört. Trainingszeiten und Dauer unterscheiden sich je Gruppe; der Trainer bestätigt sie mit deiner Anfrage. Dein Wunschtag im Kalender ist ein Wunsch: der Trainer sieht, welche Gruppe und welcher Termin am besten passen.',
  'Heb ik een account nodig?': 'Brauche ich ein Konto?',
  'Nee. Een training of inschrijving vraag je aan zonder account. Alleen medewerkers van de school loggen in op het beheer om aanvragen te behandelen.':
    'Nein. Ein Training oder eine Anmeldung fragst du ohne Konto an. Nur Mitarbeiter der Schule melden sich in der Verwaltung an, um Anfragen zu bearbeiten.',
  'Wat gebeurt er met de gegevens van mijn kind?': 'Was passiert mit den Daten meines Kindes?',
  'Voor een leerling onder 18 jaar vragen we de gegevens van een ouder of verzorger als contactpersoon. We vragen geen geboortedatum, BSN of medische informatie. De aanvraag is alleen zichtbaar voor bevoegde medewerkers. Zie de':
    'Für einen Schüler unter 18 Jahren fragen wir die Daten eines Elternteils oder Erziehungsberechtigten als Kontaktperson ab. Geburtsdatum, Sozialversicherungsnummer oder medizinische Angaben fragen wir nicht ab. Die Anfrage ist nur für berechtigte Mitarbeiter sichtbar. Siehe die',
  privacyverklaring: 'Datenschutzerklärung',
  'Kan ik me direct inschrijven voor een training?': 'Kann ich mich direkt für ein Training anmelden?',
  'Ja. Kies in het formulier de training die je wilt volgen. Geef je speelervaring en een voorkeursdag door; de trainer laat weten of er plek is en wanneer de training start.':
    'Ja. Wähle im Formular das Training, das du machen willst. Gib deine Spielerfahrung und einen Wunschtag an; der Trainer teilt dir mit, ob Platz ist und wann das Training beginnt.',
  'Hoe snel krijg ik antwoord?': 'Wie schnell bekomme ich eine Antwort?',
  'Op het scherm krijg je direct een aanvraagnummer waarmee je kunt navragen hoe het ervoor staat.':
    'Auf dem Bildschirm bekommst du sofort eine Anfragenummer, mit der du nach dem Stand fragen kannst.',
  'Kan ik een training voor een school of bedrijf aanvragen?': 'Kann ich ein Training für eine Schule oder ein Unternehmen anfragen?',
  'Dat kan via het contactformulier. Beschrijf het aantal deelnemers, de gewenste periode en het onderwerp. De trainer kijkt wat er mogelijk is en laat de voorwaarden weten voordat er iets vastligt.':
    'Das geht über das Kontaktformular. Beschreibe die Anzahl der Teilnehmer, den gewünschten Zeitraum und das Thema. Der Trainer sieht, was möglich ist, und nennt die Bedingungen, bevor etwas festgelegt wird.',
  'Wat als ik een fout heb gemaakt in mijn aanvraag?': 'Was, wenn ich einen Fehler in meiner Anfrage gemacht habe?',
  'Neem contact op met de trainer en noem je aanvraagnummer. De trainer kan de gegevens in het beheer corrigeren; je hoeft dan geen tweede aanvraag te versturen.':
    'Melde dich beim Trainer und nenne deine Anfragenummer. Der Trainer kann die Daten in der Verwaltung korrigieren; du musst dann keine zweite Anfrage senden.',
  'Over de aanvraag, de indeling van de trainingen en wat er met je gegevens gebeurt.':
    'Über die Anfrage, die Einteilung der Trainings und was mit deinen Daten passiert.',
  'Antwoorden op veelgestelde vragen': 'Antworten auf häufig gestellte Fragen',
}

export default de
