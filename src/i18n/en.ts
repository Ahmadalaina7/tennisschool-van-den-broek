/**
 * Engelse teksten. De sleutel is steeds de Nederlandse brontekst, zodat een
 * pagina leesbaar blijft en een ontbrekende vertaling terugvalt op het Nederlands.
 */
const en: Record<string, string> = {
  // Omhulsel: navigatie, footer, knoppen
  Home: 'Home',
  Aanbod: 'Training',
  'Over ons': 'About us',
  Locaties: 'Locations',
  Vragen: 'Questions',
  Contact: 'Contact',
  'Hoofdnavigatie': 'Main navigation',
  'Menu openen': 'Open menu',
  'Menu sluiten': 'Close menu',
  Menu: 'Menu',
  'Naar de inhoud': 'Skip to content',
  Taal: 'Language',
  'Plan je training': 'Book your training',
  'Plan je privétraining': 'Book your private training',
  'Bekijk het aanbod': 'View the training offer',
  'Stuur een bericht': 'Send a message',
  'Stuur een berichtje': 'Send a quick message',
  'Pagina’s': 'Pages',
  'Privacyverklaring': 'Privacy policy',
  'Veelgestelde vragen': 'Frequently asked questions',
  'Zelfstandig tennistrainer': 'Independent tennis coach',
  'Elke slag met een plan.': 'Every shot with a plan.',
  'Elke slag': 'Every shot',
  'met een plan': 'with a plan',
  'Elke les begint bij wat je al kunt en bouwt van daaruit verder.':
    'Every lesson starts with what you can already do and builds from there.',
  'Elke training begint bij wat je al kunt en bouwt van daaruit verder.':
    'Every training starts with what you can already do and builds from there.',
  'Op de baan die jij kiest': 'On the court you choose',
  'Bel {phone}': 'Call {phone}',
  'Stuur een WhatsApp-bericht': 'Send a WhatsApp message',

  // Homepage
  'Tennisschool {name}': 'Tennis school {name}',
  'Privétraining op de baan die jij kiest. Ook in een groep, als duo of clinic, en voor scholen en bedrijven.':
    'Private training on the court you choose. Also in a group, as a duo or clinic, and for schools and companies.',
  'Training op de baan die jij kiest': 'Training on the court you choose',
  'Training tijdens je vakantie.': 'Training during your holiday.',
  'Private tennis training during your stay. You choose the court.':
    'Private tennis training during your stay. You choose the court.',
  'Eén training of een paar dagen achter elkaar, privé of als duo. De trainer reserveert de baan aan de Zeeuwse kust. Jij komt spelen.':
    'One session or several days in a row, private or as a duo. The coach books the court on the Zeeland coast. You just play.',
  'Op jouw niveau': 'At your level',
  'Beginner of gevorderd. De training sluit aan op wat je al kunt.':
    'Beginner or advanced. The training starts from what you can already do.',
  'Eén training of een reeks': 'One session or a series',
  'Een los moment, of een paar dagen tijdens je verblijf.':
    'A single moment, or a few days during your stay.',
  'De baan is geregeld': 'The court is arranged',
  'Jij kiest waar je speelt. De trainer reserveert de baan.':
    'You choose where you play. The coach books the court.',
  'Elke training begint bij wat je al kunt.': 'Every training starts with what you can already do.',
  'Je geeft je niveau en voorkeursdag door; de trainer kijkt waar je staat en stelt de training daarop af. Kleine groepen, duidelijke doelen per training en begeleiding van een trainer die de groep kent.':
    'You share your level and preferred day; the coach looks at where you stand and adjusts the training. Small groups, clear goals per session and guidance from a coach who knows the group.',
  'Bekijk de locaties': 'See the locations',
  'Aandacht voor de basis': 'Attention to the basics',
  'Grepen, voetenwerk, balans en controle.': 'Grips, footwork, balance and control.',
  'Alle trainingen': 'All training sessions',
  'Privétraining staat bovenaan. Daarnaast jeugdgroepen, volwassenengroepen, duo, clinic, scholen en bedrijven. Tarieven en de baan stemt de trainer met je af.':
    'Private training comes first. Next to that: youth groups, adult groups, duo, clinic, schools and companies. The coach agrees rates and the court with you.',
  'Het aanbod wordt hier binnenkort geplaatst. Neem intussen contact op om de mogelijkheden te bespreken.':
    'The offer will be published here shortly. In the meantime, get in touch to discuss the options.',
  'Voor bedrijven': 'For companies',
  'Een tennisuitje, door de trainer geregeld.': 'A tennis outing, arranged by the coach.',
  'Voor een team, een afdeling of een relatie. Clinic of een reeks trainingen. De trainer stemt niveau en duur af, reserveert de baan en geeft de training.':
    'For a team, a department or a client. A clinic or a series of sessions. The coach agrees level and duration, books the court and gives the training.',
  'Plan het uitje': 'Plan the outing',
  'De baan': 'The court',
  'De trainer reserveert de baan die bij de groep past.':
    'The coach books the court that suits the group.',
  'Het programma': 'The programme',
  'Niveau en duur worden vooraf afgestemd.': 'Level and duration are agreed in advance.',
  'De vorm': 'The format',
  'Een clinic op één dag, of een reeks trainingen.': 'A one-day clinic, or a series of sessions.',
  'Elke training een stap verder.': 'Every training one step further.',
  'Eén trainer, één tarief en een training die past bij jouw agenda. Je werkt in een groep van 2 tot 4 of één-op-één aan je spel, met duidelijke doelen per training.':
    'One coach, one rate and a training that fits your schedule. You work in a group of 2 to 4 or one-to-one on your game, with clear goals per session.',
  'Techniek als basis': 'Technique as the basis',
  'Elke training begint bij grip, voetenwerk, balans en controle. Van daaruit werk je aan je slagen en je spel.':
    'Every training starts with grip, footwork, balance and control. From there you work on your strokes and your game.',
  'Eén aanspreekpunt': 'One point of contact',
  'Je spreekt de trainer die ook op de baan staat. Vragen over niveau, indeling of een clinic gaan rechtstreeks naar hem.':
    'You speak to the coach who is also on the court. Questions about level, grouping or a clinic go straight to him.',
  'Instappen wanneer het past': 'Join whenever it suits you',
  'Je plant training voor training; beginnen halverwege een training is in overleg mogelijk.':
    'You plan session by session; starting mid-series is possible in consultation.',
  'Zo werkt een aanvraag': 'How a request works',
  'Je vraagt online aan, de trainer bevestigt. Geen account nodig om een training te plannen.':
    'You request online, the coach confirms. No account needed to plan a training.',
  'Start je aanvraag': 'Start your request',
  'Kies je training': 'Choose your training',
  'Privétraining is de basis. Daarnaast kies je een groep, duo, clinic, of een training voor school of bedrijf.':
    'Private training is the basis. Next to that you choose a group, duo, clinic, or a training for a school or company.',
  'Geef je voorkeur door': 'Share your preference',
  'In de agenda kies je een gewenste startdatum en een moment op de dag. Dat is een voorkeur, nog geen bevestigde training.':
    'In the calendar you pick a preferred start date and a moment of the day. That is a preference, not yet a confirmed training.',
  'De trainer bevestigt': 'The coach confirms',
  'Je aanvraag komt direct bij de trainer binnen. De trainer neemt contact op over de indeling en de startdatum.':
    'Your request goes straight to the coach. The coach contacts you about the grouping and the start date.',
  Training: 'Training',
  'Kies je training,': 'Choose your training,',
  'plan je moment.': 'plan your moment.',
  'Je geeft een dag door, de trainer bevestigt het moment. Zo weet je snel waar je staat.':
    'You share a day, the coach confirms the moment. That way you know quickly where you stand.',
  'Jij kiest de baan.': 'You choose the court.',
  'Er is geen vaste trainingslocatie. Je speelt waar jij wilt: bij je eigen vereniging, op de openbare banen in de buurt of op een park verderop. Je geeft het door bij je aanvraag; de trainer boekt de baan.':
    'There is no fixed training location. You play where you want: at your own club, on public courts nearby or at a park further on. You share it in your request; the coach books the court.',
  'Meer over de baan': 'More about the court',
  'Je eigen vereniging': 'Your own club',
  'Speel je al bij een club? Dan kan de training vaak gewoon op de banen waar je lid bent.':
    'Already a member of a club? Then the training can often take place on the courts you play at.',
  'Openbare banen': 'Public courts',
  'Overal waar een baan vrij is, huurt de trainer die voor je training; jij hoeft niets te reserveren.':
    'Wherever a court is free, the coach rents it for your training; you do not have to reserve anything.',
  'Nog geen baan': 'No court yet',
  'Weet je nog niet waar je speelt? Laat het open of noem alleen de plaats; de trainer denkt mee.':
    'Not sure where you will play? Leave it open or name just the town; the coach thinks along.',
  'Staat je vraag er niet bij? Stuur een bericht; je krijgt antwoord van de trainer.':
    'Your question is not listed? Send a message; the coach answers you.',
  'Alle vragen': 'All questions',
  'Liever eerst even overleggen?': 'Prefer to talk first?',
  'Stel je vraag over niveau, groepsindeling of een clinic op maat. Je krijgt antwoord per e-mail of telefoon.':
    'Ask about level, group placement or a clinic on request. You get an answer by e-mail or phone.',
  'E-mail': 'E-mail',
  'Telefoon': 'Phone',
  WhatsApp: 'WhatsApp',
  Werkgebied: 'Service area',
  'Je krijgt binnen één werkdag antwoord; bellen of een WhatsApp-bericht sturen kan ook.':
    'You get an answer within one working day; calling or sending a WhatsApp message works too.',
  'Op jouw baan': 'On your court',
  'De trainer boekt de baan. Jij komt spelen.': 'The coach books the court. You come to play.',
  'Tennisser slaat een bal tijdens een training op de baan':
    'Tennis player hitting a ball during a training on court',
  'Speelster slaat een backhand op de baan, met een lange schaduw in de zon':
    'Player hitting a backhand on court, with a long shadow in the sun',
  'Illustratie van een agenda waarin een voorkeursdag wordt aangewezen':
    'Illustration of a calendar highlighting a preferred day',
  'Ik ben op vakantie in Nederland. Kan ik een training volgen?':
    'I am on holiday in the Netherlands. Can I take a training?',
  'Ja. Eén training of een paar dagen achter elkaar. Je kiest de baan, de trainer reserveert hem. Plan de training via het formulier of stuur een WhatsApp-bericht.':
    'Yes. One session or several days in a row. You choose the court, the coach reserves it. Plan the training through the form or send a WhatsApp message.',
  'Voor wie zijn de trainingen bedoeld?': 'Who are the training sessions for?',
  'Voor jeugd en volwassenen, van beginner tot gevorderde. Je geeft je niveau en voorkeursdag door; de trainer kijkt waar je staat en deelt je in bij een groep of plant een privétraining.':
    'For young people and adults, from beginner to advanced. You share your level and preferred day; the coach looks at where you stand and places you in a group or plans a private training.',
  'Hoe plan ik een training?': 'How do I plan a training?',
  'Via het aanvraagformulier kies je “training”, de training die je wilt volgen en een voorkeursdatum in de agenda. Je ontvangt direct een aanvraagnummer op het scherm. De trainer neemt daarna contact op om het moment te bevestigen.':
    'In the request form you choose “training”, the training you want and a preferred date in the calendar. You immediately get a request number on screen. The coach then contacts you to confirm the moment.',
  'Is mijn voorkeursdatum al een afspraak?': 'Is my preferred date already an appointment?',
  'Nee. De agenda geeft door wanneer het jou schikt; de trainer bevestigt pas daarna of dat moment lukt. Je ziet daarom nergens in de agenda “beschikbare” of “volgeboekte” momenten staan.':
    'No. The calendar passes on when it suits you; only then does the coach confirm whether that moment works. That is why you never see “available” or “fully booked” moments in the calendar.',
  'Wat gebeurt er met mijn gegevens?': 'What happens to my data?',
  'Je aanvraag wordt opgeslagen in het beveiligde beheer van de school en is alleen zichtbaar voor de trainer. We vragen alleen wat nodig is om de aanvraag te behandelen. Lees de privacyverklaring voor de details.':
    'Your request is stored in the school’s secured admin and is only visible to the coach. We ask only what is needed to handle the request. Read the privacy policy for the details.',
  'Moet ik zelf een baan reserveren?': 'Do I have to reserve a court myself?',
  'Nee. Je geeft in het formulier door waar je wilt trainen en de trainer boekt de baan. Je hoeft dus geen baan te reserveren en betaalt vooraf niets. Weet je nog geen baan, dan denkt de trainer mee; bij de bevestiging hoor je op welke baan je terechtkomt.':
    'No. You state in the form where you want to train and the coach books the court. So you do not reserve a court and pay nothing in advance. No court yet? The coach thinks along; at confirmation you hear which court you will be on.',
  'Wat kost een training?': 'What does a training cost?',
  'Dat verschilt per trainingsvorm en per groep. Bij elke training zie je wat erbij hoort; het definitieve tarief bevestigt de trainer bij je aanvraag. Betalen gaat in overleg met de trainer; op deze site zit geen online betaalproces.':
    'That differs per format and per group. Each training shows what is included; the final rate is confirmed by the coach with your request. Payment is agreed with the coach; there is no online payment on this site.',

  // Aanbod en lesdetail
  'Trainingen en aanbod': 'Training sessions and offer',
  'Privétraining en ander aanbod': 'Private training and other options',
  'Privétraining bij tennisschool {name}, op de baan die jij kiest. Ook groepstraining, duo, clinics, en trainingen voor scholen en bedrijven.':
    'Private training at tennis school {name}, on the court you choose. Also group training, duo, clinics, and training for schools and companies.',
  'Privétraining, en de andere trainingen': 'Private training, and the other training sessions',
  'Privétraining staat bovenaan. Daarnaast jeugdgroepen, volwassenengroepen, duo, clinic, scholen en bedrijven. Tarieven en indeling bevestigt de trainer na je aanvraag. De trainer boekt de baan.':
    'Private training comes first. Next to that youth groups, adult groups, duo, clinic, schools and companies. The coach confirms rates and grouping after your request. The coach books the court.',
  'Trainingen voor jeugd en volwassenen': 'Training for young people and adults',
  'Van de eerste kennismaking tot gericht werken aan je spel. Bij elke training zie je wat erbij hoort; tarieven, lestijden en de indeling bevestigt de trainer na je aanvraag. De school boekt de baan.':
    'From a first introduction to focused work on your game. Each training shows what is included; rates, times and grouping are confirmed by the coach after your request. The school books the court.',
  'Filter het aanbod': 'Filter the offer',
  Doelgroep: 'Audience',
  Niveau: 'Level',
  Vorm: 'Format',
  Iedereen: 'Everyone',
  Jeugd: 'Youth',
  Volwassenen: 'Adults',
  Scholen: 'Schools',
  Bedrijven: 'Companies',
  'Alle niveaus': 'All levels',
  Beginners: 'Beginners',
  Gevorderden: 'Advanced',
  'Alle vormen': 'All formats',
  'Filters wissen': 'Clear filters',
  'training': 'training',
  'trainingen': 'training sessions',
  Privé: 'Private',
  Duo: 'Duo',
  'Groep, 2 tot 4': 'Group, 2 to 4',
  Clinic: 'Clinic',
  Kamp: 'Camp',
  'Trainingen en trainingsvormen': 'Training sessions and formats',
  'Geen trainingen met deze filters': 'No training sessions with these filters',
  'Toon alles': 'Show everything',
  'Pas de filters aan of bekijk het volledige aanbod. Staat je vorm er niet tussen? Stuur een bericht; de trainer kijkt wat mogelijk is.':
    'Adjust the filters or view the full offer. Your format not listed? Send a message; the coach looks at what is possible.',
  'Nog niet zeker welke training past?': 'Not sure which training fits?',
  'Beschrijf voor wie de training is, of stuur een bericht. De trainer denkt mee over niveau en groepsindeling.':
    'Describe who the training is for, or send a message. The coach thinks along about level and group placement.',
  'Stel je vraag': 'Ask your question',
  'Terug naar het aanbod': 'Back to the offer',
  Praktisch: 'Practical',
  Duur: 'Duration',
  Trainingstijden: 'Training times',
  Tarief: 'Rate',
  'Op aanvraag': 'On request',
  'Niet gevonden': 'Not found',
  'Deze training is er niet meer.': 'This training is no longer available.',
  'De training is aangepast of verwijderd. In het volledige aanbod zie je wat er nu wel is.':
    'The training was changed or removed. The full offer shows what is available now.',
  'Training niet gevonden': 'Training not found',
  'Ook interessant': 'Also interesting',
  'Jeugdspelers oefenen samen op de tennisbaan': 'Young players practising together on the tennis court',
  'Aanbod laden…': 'Loading the offer…',
  'Aanvraag zonder account': 'Request without an account',
  'Je ontvangt direct een aanvraagnummer': 'You get a request number right away',
  'De trainer bevestigt het moment': 'The coach confirms the moment',
  'Je krijgt binnen één werkdag antwoord.': 'You get an answer within one working day.',
  'Pagina niet gevonden': 'Page not found',
  'Deze pagina ligt buiten de baan.': 'This page is out of bounds.',
  'De link klopt niet meer of de pagina is verplaatst. Vanaf de homepage of het aanbod vind je alles terug.':
    'The link is no longer correct or the page has moved. The homepage or the offer will get you back on track.',
  'Naar de homepage': 'Back to the homepage',
  'Ja. Eén training of een paar dagen achter elkaar. Privé of als duo. Je kiest de baan, de trainer reserveert hem. Plan de training via het formulier of stuur een WhatsApp-bericht.':
    'Yes. A single training or a few days in a row. Private or as a duo. You choose the court, the coach books it. Request the training through the form or send a WhatsApp message.',
  'Kies in het formulier “training”, de training die je wilt volgen en een voorkeursdag in de agenda. Daarna vul je per deelnemer de naam, leeftijd en speelervaring in, geef je door waar je wilt trainen en laat je je contactgegevens achter. Je ziet direct een aanvraagnummer op het scherm; bewaar dat nummer als je later iets wilt vragen.':
    'Choose “training” in the form, the training you want to follow and a preferred day in the calendar. Then enter the name, age and playing experience of each participant, pass on where you want to train and leave your contact details. You see a request number on screen right away; keep it in case you want to ask something later.',
  'Kan ik op een binnenbaan trainen?': 'Can I train on an indoor court?',
  'Ja. In het formulier kies je bij “Binnen of buiten trainen?” voor een overdekte baan. De trainer zoekt een binnenbaan in de buurt, reserveert die en laat bij de bevestiging weten waar je speelt. Kies je geen voorkeur, dan kijkt de trainer wat het beste past bij het moment en het weer.':
    'Yes. In the form, pick an indoor court under “Indoor or outdoor training?”. The coach finds an indoor court nearby, books it and tells you where you play in the confirmation. Without a preference the coach looks at what fits the moment and the weather best.',
  'Is mijn voorkeursdag al een afspraak?': 'Is my preferred day already an appointment?',
  'Nee. De agenda laat zien wanneer het jou schikt, niet wanneer de baan vrij is. De trainer bevestigt het definitieve moment en de indeling. Daarom tonen we nergens “beschikbare” of “volgeboekte” momenten die niet actueel zijn.':
    'No. The calendar shows when it suits you, not when the court is free. The coach confirms the final time and the group. That is why we never show “available” or “fully booked” slots that are not up to date.',
  'Waar vind ik de trainingstijden?': 'Where do I find the training times?',
  'In het': 'In the',
  aanbod: 'offer',
  'zie je per training wat erbij hoort. Trainingstijden en duur verschillen per groep; de trainer bevestigt ze bij je aanvraag. Je voorkeursdag in de agenda is een wens: de trainer kijkt welke groep en welk moment het beste passen.':
    'you see what each training includes. Training times and duration differ per group; the coach confirms them with your request. Your preferred day in the calendar is a wish: the coach looks at which group and time fit best.',
  'Heb ik een account nodig?': 'Do I need an account?',
  'Nee. Een training of inschrijving vraag je aan zonder account. Alleen medewerkers van de school loggen in op het beheer om aanvragen te behandelen.':
    'No. You request a training or enrolment without an account. Only staff of the school sign in to the admin to handle requests.',
  'Wat gebeurt er met de gegevens van mijn kind?': 'What happens to my child’s details?',
  'Voor een leerling onder 18 jaar vragen we de gegevens van een ouder of verzorger als contactpersoon. We vragen geen geboortedatum, BSN of medische informatie. De aanvraag is alleen zichtbaar voor bevoegde medewerkers. Zie de':
    'For a student under 18 we ask for the details of a parent or guardian as contact person. We do not ask for a date of birth, national ID number or medical information. The request is only visible to authorised staff. See the',
  privacyverklaring: 'privacy statement',
  'Kan ik me direct inschrijven voor een training?': 'Can I enrol for a training right away?',
  'Ja. Kies in het formulier de training die je wilt volgen. Geef je speelervaring en een voorkeursdag door; de trainer laat weten of er plek is en wanneer de training start.':
    'Yes. Choose the training you want to follow in the form. Pass on your playing experience and a preferred day; the coach lets you know whether there is room and when the training starts.',
  'Hoe snel krijg ik antwoord?': 'How soon do I get an answer?',
  'Op het scherm krijg je direct een aanvraagnummer waarmee je kunt navragen hoe het ervoor staat.':
    'On screen you get a request number right away that you can use to ask how things stand.',
  'Kan ik een training voor een school of bedrijf aanvragen?': 'Can I request a training for a school or company?',
  'Dat kan via het contactformulier. Beschrijf het aantal deelnemers, de gewenste periode en het onderwerp. De trainer kijkt wat er mogelijk is en laat de voorwaarden weten voordat er iets vastligt.':
    'Yes, through the contact form. Describe the number of participants, the period you have in mind and the subject. The coach looks at what is possible and tells you the conditions before anything is fixed.',
  'Wat als ik een fout heb gemaakt in mijn aanvraag?': 'What if I made a mistake in my request?',
  'Neem contact op met de trainer en noem je aanvraagnummer. De trainer kan de gegevens in het beheer corrigeren; je hoeft dan geen tweede aanvraag te versturen.':
    'Contact the coach and mention your request number. The coach can correct the details in the admin; you do not need to send a second request.',
  'Over de aanvraag, de indeling van de trainingen en wat er met je gegevens gebeurt.':
    'About the request, how the trainings are grouped and what happens to your details.',
  'Antwoorden op veelgestelde vragen': 'Answers to frequently asked questions',
}

export default en
