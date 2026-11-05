/**
 * De twee naden van het logo, in een vlak van 32×32 met het midden op (16, 16).
 * Ze volgen het icoon: een ondiepe boog die op de zijkant van de bal begint,
 * naar binnen wijkt en weer terugloopt. Donkergroen, dezelfde kleur als het vlak.
 */
export function ballSeams(radius: number): [string, string] {
  const n = (value: number) => Number(value.toFixed(2))
  const outer = 0.564 * radius
  const inner = 0.399 * radius
  const yEnd = 0.713 * radius

  const side = (sign: number) => {
    let path = ''
    for (let i = 0; i <= 20; i++) {
      const t = i / 20
      const bow = Math.sin(Math.PI * t)
      const x = 16 + sign * (outer + (inner - outer) * bow)
      const y = 16 + yEnd * (2 * t - 1)
      path += `${i === 0 ? 'M' : 'L'}${n(x)} ${n(y)}`
    }
    return path
  }

  return [side(-1), side(1)]
}
