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
    summary: 'A first introduction for children of about 6 to 12.',
    description:
      'A playful first meeting with tennis: ball feel, coordination and the first strokes. For children who have not started yet, or have only just begun. Groups are set by age. Your own racket is not needed at first.',
  },
  jeugdgroepen: {
    title: 'Youth training',
    summary: 'The next step for juniors who already rally, in a group of 2 to 4.',
    description:
      'For young players who already have the basics and want to go further. In a fixed group of 2 to 4 you work on grip, footwork, balance and points, grouped by playing level.',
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
    summary: 'Exactly two players: friends, a doubles pair, or parent and child.',
    description:
      'For two players who want to train together: friends, a doubles pair or parent and child. The coach adapts pace and content to you both and books the court you choose.',
  },
  clinic: {
    title: 'Clinic on request',
    summary: 'One theme for players or friends, such as the serve or doubles.',
    description:
      'For example serve, net play or doubles. For players and friends: the coach agrees content, level and duration in advance, so everyone leaves the court with the same idea.',
  },
  scholen: {
    title: 'Schools',
    summary: 'Tennis at school, during or after school hours.',
    description:
      'The coach comes to the school or plans the training on a nearby court. The coach agrees group size, age and time with the school.',
  },
  bedrijven: {
    title: 'Company outing',
    summary: 'A tennis outing for colleagues. The coach arranges the court and the training.',
    description:
      'For a team, a department or a client. The coach agrees level and duration, books the court and gives the training.',
  },
}

const DE: Record<string, ProgrammeText> = {
  tenniskids: {
    title: 'Tennis-Kids',
    summary: 'Erste Begegnung für Kinder von etwa 6 bis 12 Jahren.',
    description:
      'Spielerisch Tennis kennenlernen: Ballgefühl, Koordination und die ersten Schläge. Für Kinder, die noch nicht oder gerade erst anfangen. Die Einteilung erfolgt nach Alter. Ein eigener Schläger ist am Anfang nicht nötig.',
  },
  jeugdgroepen: {
    title: 'Jugendtraining',
    summary: 'Der nächste Schritt für Jugendliche, die schon schlagen, in einer Gruppe von 2 bis 4.',
    description:
      'Für Jugendspieler, die die Grundlage schon haben und weiterwollen. In einer festen Gruppe von 2 bis 4 arbeitest du an Griff, Beinarbeit, Balance und Punkten, eingeteilt nach Spielniveau.',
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
    summary: 'Genau zwei Spieler: Freunde, ein Doppelpaar oder Eltern und Kind.',
    description:
      'Für zwei Spieler, die zusammen trainieren wollen: Freunde, ein Doppelpaar oder Eltern und Kind. Der Trainer stimmt Tempo und Inhalt auf euch ab und bucht den Platz, den ihr wählt.',
  },
  clinic: {
    title: 'Clinic nach Maß',
    summary: 'Ein Thema für Spieler oder Freunde, zum Beispiel Aufschlag oder Doppel.',
    description:
      'Zum Beispiel Aufschlag, Netzspiel oder Doppel. Für Spieler und Freunde: der Trainer stimmt Inhalt, Niveau und Dauer vorab ab, damit alle mit derselben Idee vom Platz gehen.',
  },
  scholen: {
    title: 'Schulen',
    summary: 'Tennis in der Schule, während oder nach der Schulzeit.',
    description:
      'Der Trainer kommt zur Schule oder plant das Training auf einem Platz in der Nähe. Gruppengröße, Alter und Uhrzeit stimmt der Trainer mit der Schule ab.',
  },
  bedrijven: {
    title: 'Firmenausflug',
    summary: 'Ein Tennisausflug für Kollegen. Der Trainer regelt Platz und Training.',
    description:
      'Für ein Team, eine Abteilung oder eine Geschäftsbeziehung. Der Trainer stimmt Niveau und Dauer ab, reserviert den Platz und gibt das Training.',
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
