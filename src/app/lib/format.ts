import { parseDateValue } from '../../shared/validation'

const euroFormat = new Intl.NumberFormat('nl-NL', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function euro(cents: number | null): string | null {
  if (cents === null || cents === undefined) return null
  return euroFormat.format(cents / 100)
}

export function centToInput(cents: number | null): string {
  if (cents === null) return ''
  return (cents / 100).toFixed(2).replace('.', ',')
}

export function dateLong(value: string | null): string {
  if (!value) return '-'
  const date = parseDateValue(value)
  if (!date) return value
  return new Intl.DateTimeFormat('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }).format(date)
}

export function dateShort(value: string | null): string {
  if (!value) return '-'
  const date = parseDateValue(value)
  if (!date) return value
  return new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

export function dateTime(value: number | null): string {
  if (!value) return '-'
  return new Intl.DateTimeFormat('nl-NL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

export function duration(minutes: number | null): string | null {
  if (!minutes) return null
  if (minutes < 60) return `${minutes} minuten`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? `${hours} uur ${rest} min` : `${hours} uur`
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}
