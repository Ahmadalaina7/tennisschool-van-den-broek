import type { Lang } from '../../i18n/core'
import { parseDateValue } from '../../shared/validation'

const LOCALES: Record<Lang, string> = { nl: 'nl-NL', en: 'en-GB', de: 'de-DE' }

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

export function dateLong(value: string | null, lang: Lang = 'nl'): string {
  if (!value) return '-'
  const date = parseDateValue(value)
  if (!date) return value
  return new Intl.DateTimeFormat(LOCALES[lang], { weekday: 'long', day: 'numeric', month: 'long' }).format(date)
}

export function dateShort(value: string | null, lang: Lang = 'nl'): string {
  if (!value) return '-'
  const date = parseDateValue(value)
  if (!date) return value
  return new Intl.DateTimeFormat(LOCALES[lang], { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

export function dateTime(value: number | null, lang: Lang = 'nl'): string {
  if (!value) return '-'
  return new Intl.DateTimeFormat(LOCALES[lang], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

/** Hoe de duur in een taal wordt uitgeschreven; de getallen blijven gelijk. */
const DURATION_WORDS: Record<Lang, { hours: string; minutes: string; shortMinutes: string }> = {
  nl: { hours: 'uur', minutes: 'minuten', shortMinutes: 'min' },
  en: { hours: 'hr', minutes: 'minutes', shortMinutes: 'min' },
  de: { hours: 'Std.', minutes: 'Minuten', shortMinutes: 'Min.' },
}

export function duration(minutes: number | null, lang: Lang = 'nl'): string | null {
  if (!minutes) return null
  const words = DURATION_WORDS[lang]
  if (minutes < 60) return `${minutes} ${words.minutes}`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? `${hours} ${words.hours} ${rest} ${words.shortMinutes}` : `${hours} ${words.hours}`
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}
