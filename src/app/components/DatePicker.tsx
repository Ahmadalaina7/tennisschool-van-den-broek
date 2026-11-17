import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { LOCALES, useLang, useT } from '../../i18n/core'
import { toDateValue } from '../../shared/validation'
import { cx } from '../lib/cx'

export const MAX_DAYS_AHEAD = 120

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function addDays(date: Date, days: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

function addMonths(date: Date, months: number) {
  return new Date(date.getFullYear(), date.getMonth() + months, 1)
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function fromValue(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  return Number.isNaN(date.getTime()) ? null : date
}

export function DatePicker({
  value,
  onChange,
  error,
  describedBy,
}: {
  value: string
  onChange: (value: string) => void
  error?: string
  describedBy?: string
}) {
  const t = useT()
  const locale = LOCALES[useLang()]
  const formatters = useMemo(
    () => ({
      month: new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }),
      day: new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: 'short' }),
    }),
    [locale],
  )
  // De week begint op maandag; 1 januari 2024 was een maandag.
  const weekdays = useMemo(
    () => Array.from({ length: 7 }, (_, index) => formatters.weekday.format(new Date(2024, 0, 1 + index)).slice(0, 2)),
    [formatters],
  )

  const today = useMemo(() => startOfDay(new Date()), [])
  const max = useMemo(() => addDays(today, MAX_DAYS_AHEAD), [today])
  const selected = fromValue(value)

  const [visibleMonth, setVisibleMonth] = useState<Date>(() =>
    selected ? new Date(selected.getFullYear(), selected.getMonth(), 1) : new Date(today.getFullYear(), today.getMonth(), 1),
  )
  const [focused, setFocused] = useState<Date>(() => selected ?? today)
  const gridRef = useRef<HTMLDivElement>(null)
  const shouldRefocus = useRef(false)

  useEffect(() => {
    if (!shouldRefocus.current) return
    shouldRefocus.current = false
    const target = gridRef.current?.querySelector<HTMLButtonElement>('[data-focused="true"]')
    target?.focus()
  }, [focused, visibleMonth])

  const days = useMemo(() => {
    const firstOfMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1)
    const offset = (firstOfMonth.getDay() + 6) % 7
    const total = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate()
    const cells: (Date | null)[] = Array.from({ length: offset }, () => null)
    for (let day = 1; day <= total; day += 1) {
      cells.push(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day))
    }
    while (cells.length % 7 !== 0) cells.push(null)
    return cells
  }, [visibleMonth])

  const canGoBack = visibleMonth.getTime() > new Date(today.getFullYear(), today.getMonth(), 1).getTime()
  const canGoForward = visibleMonth.getTime() < new Date(max.getFullYear(), max.getMonth(), 1).getTime()

  function moveFocus(target: Date) {
    if (target.getTime() < today.getTime() || target.getTime() > max.getTime()) return
    shouldRefocus.current = true
    setFocused(target)
    if (target.getMonth() !== visibleMonth.getMonth() || target.getFullYear() !== visibleMonth.getFullYear()) {
      setVisibleMonth(new Date(target.getFullYear(), target.getMonth(), 1))
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, date: Date) {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault()
        moveFocus(addDays(date, -1))
        break
      case 'ArrowRight':
        event.preventDefault()
        moveFocus(addDays(date, 1))
        break
      case 'ArrowUp':
        event.preventDefault()
        moveFocus(addDays(date, -7))
        break
      case 'ArrowDown':
        event.preventDefault()
        moveFocus(addDays(date, 7))
        break
      case 'Home':
        event.preventDefault()
        moveFocus(addDays(date, -((date.getDay() + 6) % 7)))
        break
      case 'End':
        event.preventDefault()
        moveFocus(addDays(date, 6 - ((date.getDay() + 6) % 7)))
        break
      case 'PageUp':
        event.preventDefault()
        moveFocus(new Date(date.getFullYear(), date.getMonth() - 1, Math.min(date.getDate(), 28)))
        break
      case 'PageDown':
        event.preventDefault()
        moveFocus(new Date(date.getFullYear(), date.getMonth() + 1, Math.min(date.getDate(), 28)))
        break
      default:
        break
    }
  }

  return (
    <div>
      <div
        className={cx(
          'rounded-card border bg-surface p-3 sm:p-4',
          error ? 'border-clay' : 'border-line',
        )}
      >
        <div className="flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={() => canGoBack && setVisibleMonth(addMonths(visibleMonth, -1))}
            disabled={!canGoBack}
            aria-label={t('Vorige maand')}
            className="grid size-9 place-items-center rounded-[8px] border border-line text-ink transition-colors hover:border-line-strong disabled:opacity-35"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <p aria-live="polite" className="text-[13.5px] font-medium capitalize text-ink">
            {formatters.month.format(visibleMonth)}
          </p>
          <button
            type="button"
            onClick={() => canGoForward && setVisibleMonth(addMonths(visibleMonth, 1))}
            disabled={!canGoForward}
            aria-label={t('Volgende maand')}
            className="grid size-9 place-items-center rounded-[8px] border border-line text-ink transition-colors hover:border-line-strong disabled:opacity-35"
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-7 gap-0.5 sm:gap-1" aria-hidden>
          {weekdays.map((weekday) => (
            <span key={weekday} className="pb-1 text-center text-[11px] font-medium uppercase tracking-[0.06em] text-faint">
              {weekday}
            </span>
          ))}
        </div>

        <div
          ref={gridRef}
          role="group"
          aria-label={t('Kies een voorkeursdatum')}
          aria-describedby={describedBy}
          className="grid grid-cols-7 gap-0.5 sm:gap-1"
        >
          {days.map((date, index) => {
            if (!date) return <span key={`leeg-${index}`} aria-hidden />
            const disabled = date.getTime() < today.getTime() || date.getTime() > max.getTime()
            const isSelected = selected ? sameDay(date, selected) : false
            const isToday = sameDay(date, today)
            const isFocused = sameDay(date, focused)
            return (
              <button
                key={toDateValue(date)}
                type="button"
                disabled={disabled}
                data-focused={isFocused ? 'true' : undefined}
                tabIndex={isFocused ? 0 : -1}
                aria-pressed={isSelected}
                aria-label={`${formatters.day.format(date)}${isToday ? ` (${t('vandaag')})` : ''}`}
                onClick={() => {
                  setFocused(date)
                  onChange(toDateValue(date))
                }}
                onKeyDown={(event) => onKeyDown(event, date)}
                className={cx(
                  'relative grid h-9 place-items-center rounded-[8px] text-[13px] tabular transition-[background-color,color,transform] duration-150 active:scale-[0.94] disabled:cursor-not-allowed disabled:opacity-30 sm:h-10',
                  isSelected
                    ? 'bg-court font-semibold text-white'
                    : 'text-ink-soft hover:bg-paper-deep hover:text-ink',
                  !isSelected && isToday ? 'font-semibold text-clay ring-1 ring-inset ring-clay/25' : null,
                )}
              >
                {date.getDate()}
              </button>
            )
          })}
        </div>
      </div>

      <p className="mt-2 text-[12.5px] text-muted">
        {selected ? (
          <span>
            {t('Gekozen:')}{' '}
            <strong className="font-medium capitalize text-ink">{formatters.day.format(selected)}</strong>
          </span>
        ) : (
          t('Kies een dag waarop het zou passen. Dit is een voorkeur, nog geen bevestigde afspraak.')
        )}
      </p>
    </div>
  )
}
