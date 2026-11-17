import type { Lang } from './core'

/**
 * De trainingen komen uit de database en staan daar in het Nederlands. Deze
 * vertalingen horen bij de slug, zodat het aanbod ook in het Engels en Duits
 * klopt zonder de database meertalig te maken.
 */
type ProgrammeText = { title: string; summary: string; description: string }

const EN: Record<string, ProgrammeText> = {
  tenniskids: {
    title: 'Tennis kids',
    summary: 'Children aged 6 to 12 learn tennis through play, in small groups.',
    description:
      'Children learn tennis through play: ball feel, coordination and the first strokes, with fun on the court as the starting point. Grouping follows age and level: red (6 to 9 years), orange (8 to 11 years) and green (10 to 12 years). Your own racket is not needed at first.',
  },
  jeugdgroepen: {
    title: 'Youth training',
    summary: 'Group of 2 to 4 for young players who want to grow further.',
    description:
      'Children learn the basics of tennis in a fixed group of 2 to 4, grouped by age and playing level. Every training starts with what you can already do: grip, footwork, balance and control, and then playing points. Your own racket is not needed at first.',
  },
  volwassenengroepen: {
    title: 'Adult groups',
    summary: 'Group of 2 to 4. Play a lot and improve with focus, at your level.',
    description:
      'Rallies, points and match situations come first, with technique as a tool. The coach groups by level, from just started to advanced, in a group of 2 to 4 so you hit plenty of balls.',
  },
  priveles: {
    title: 'Private training',
    summary: 'One-to-one work on that one specific point.',
    description:
      'You agree content, pace and duration with the coach. One session to master a stroke, or a series to build your whole game. You get feedback that fits your game, not the average of a group.',
  },
  duo: {
    title: 'Duo training',
    summary: 'The two of you working on your game.',
    description:
      'For two players who want to train together: friends, a doubles pair or parent and child. The coach adapts pace and content to you both and books the court you choose.',
  },
  clinic: {
    title: 'Clinic on request',
    summary: 'A training around one theme, for your own group.',
    description:
      'For example serve, net play or doubles. For teams, friends or colleagues: the coach agrees content, level and duration with you in advance, so everyone leaves the court with the same idea.',
  },
  scholen: {
    title: 'Schools',
    summary: 'Tennis at school, during or after school hours.',
    description:
      'The coach comes to the school or plans the training on a nearby court. Group size, age and time are agreed with the school.',
  },
  bedrijven: {
    title: 'Company outing',
    summary: 'The coach arranges a tennis outing for your team.',
    description:
      'A clinic or a series of sessions for colleagues. The coach agrees level and duration, books the court and gives the training.',
  },
}

const DE: Record<string, ProgrammeText> = {
  tenniskids: {
    title: 'Tennis-Kids',
    summary: 'Kinder von 6 bis 12 Jahren lernen Tennis spielerisch, in kleinen Gruppen.',
    description:
      'Kinder lernen Tennis spielerisch: Ballgefühl, Koordination und die ersten Schläge, mit Spaß auf dem Platz als Ausgangspunkt. Die Einteilung folgt Alter und Niveau: Rot (6 bis 9 Jahre), Orange (8 bis 11 Jahre) und Grün (10 bis 12 Jahre). Ein eigener Schläger ist am Anfang nicht nötig.',
  },
  jeugdgroepen: {
    title: 'Jugendtraining',
    summary: 'Gruppe von 2 bis 4 für Jugendspieler, die weiter wachsen wollen.',
    description:
      'Kinder lernen die Grundlagen des Tennis in einer festen Gruppe von 2 bis 4, eingeteilt nach Alter und Spielniveau. Jede Training beginnt bei dem, was du schon kannst: Griff, Beinarbeit, Balance und Kontrolle, danach Punkte spielen. Ein eigener Schläger ist am Anfang nicht nötig.',
  },
  volwassenengroepen: {
    title: 'Erwachsenengruppen',
    summary: 'Gruppe von 2 bis 4. Viel spielen und gezielt besser werden, auf deinem Niveau.',
    description:
      'Rallyes, Punkte und Spielsituationen stehen im Vordergrund, Technik ist das Hilfsmittel. Der Trainer teilt nach Niveau ein, vom Frischgestarteten bis zum Fortgeschrittenen, in einer Gruppe von 2 bis 4, damit du viele Bälle schlägst.',
  },
  priveles: {
    title: 'Privé-Training',
    summary: 'Eins zu eins an genau dem einen Punkt arbeiten.',
    description:
      'Inhalt, Tempo und Dauer stimmst du mit dem Trainer ab. Eine Einheit, um einen Schlag zu beherrschen, oder eine Reihe, um dein ganzes Spiel aufzubauen. Du bekommst Feedback, das zu deinem Spiel passt, nicht zum Durchschnitt einer Gruppe.',
  },
  duo: {
    title: 'Duo-Training',
    summary: 'Zu zweit an eurem Spiel arbeiten.',
    description:
      'Für zwei Spieler, die zusammen trainieren wollen: Freunde, ein Doppelpaar oder Eltern und Kind. Der Trainer stimmt Tempo und Inhalt auf euch ab und bucht den Platz, den ihr wählt.',
  },
  clinic: {
    title: 'Clinic nach Maß',
    summary: 'Eine Einheit rund um ein Thema, für eure eigene Gruppe.',
    description:
      'Zum Beispiel Aufschlag, Netzspiel oder Doppel. Für Teams, Freunde oder Kollegen: Der Trainer stimmt Inhalt, Niveau und Dauer vorab mit euch ab, damit alle mit derselben Idee vom Platz gehen.',
  },
  scholen: {
    title: 'Schulen',
    summary: 'Tennis in der Schule, während oder nach der Schulzeit.',
    description:
      'Der Trainer kommt zur Schule oder plant die Training auf einem Platz in der Nähe. Gruppengröße, Alter und Uhrzeit stimmt er mit der Schule ab.',
  },
  bedrijven: {
    title: 'Firmenausflug',
    summary: 'Der Trainer organisiert einen Tennisausflug für dein Team.',
    description:
      'Eine Clinic oder eine Reihe Trainings für Kollegen. Der Trainer stimmt Niveau und Dauer ab, reserviert den Platz und gibt die Training.',
  },
}

export function localizeProgramme<T extends { slug: string; title: string; summary: string; description: string }>(
  programme: T,
  lang: Lang,
): T {
  if (lang === 'nl') return programme
  const text = (lang === 'en' ? EN : DE)[programme.slug]
  return text ? { ...programme, ...text } : programme
}
