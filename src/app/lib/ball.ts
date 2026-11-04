/**
 * De twee naden van een tennisbal, als paden in een 32×32-vlak met het midden
 * op (16, 16). Ze beginnen en eindigen precies op de omtrek (straal `radius`)
 * en buigen naar het midden toe, zodat de bal ook op 24 px als tennisbal leest
 * in plaats van als blaadje. De vorm is symmetrisch; draaien is niet nodig.
 */
export function ballSeams(radius: number): [string, string] {
  const across = 0.605 * radius // waar de naad de omtrek raakt
  const down = 0.7963 * radius // hoogte van die punten
  const pull = 0.055 * radius // controle­punt: hoe ver de naad naar binnen buigt
  const n = (value: number) => Number(value.toFixed(2))

  return [
    `M${n(16 - across)} ${n(16 - down)}Q${n(16 - pull)} 16 ${n(16 - across)} ${n(16 + down)}`,
    `M${n(16 + across)} ${n(16 - down)}Q${n(16 + pull)} 16 ${n(16 + across)} ${n(16 + down)}`,
  ]
}
