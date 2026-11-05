import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { AlertCircle, Check, Loader2 } from 'lucide-react'

import { cx } from '../lib/cx'

type Variant = 'primary' | 'secondary' | 'dark' | 'ghost' | 'quiet'
type Size = 'sm' | 'md' | 'lg'

const VARIANT: Record<Variant, string> = {
  primary:
    'bg-[linear-gradient(135deg,var(--color-orange),var(--color-orange-2))] text-court-deep shadow-[0_10px_26px_rgba(255,138,5,0.22)] hover:bg-[linear-gradient(135deg,#f98300,#ff9a2a)]',
  secondary: 'border border-court/20 bg-white text-court shadow-[0_5px_16px_rgba(11,36,28,0.05)] hover:border-court/40 hover:bg-court-tint',
  dark: 'bg-court text-white hover:bg-court-deep',
  ghost: 'text-ink hover:bg-paper-deep',
  quiet: 'text-muted hover:text-ink',
}

/* Iets minder ruimte aan de kant van het pijltje: optisch in balans. */
const SIZE: Record<Size, string> = {
  sm: 'h-9 gap-1.5 pl-4 pr-3.5 text-[13px]',
  md: 'h-11 gap-2 pl-5 pr-4 text-[13.5px]',
  lg: 'h-12 gap-2 pl-6 pr-5 text-[14.5px]',
}

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra?: string) {
  return cx(
    'inline-flex select-none items-center justify-center rounded-full font-extrabold tracking-[-0.01em]',
    'transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]',
    'active:scale-[0.96] disabled:pointer-events-none disabled:opacity-55',
    VARIANT[variant],
    SIZE[size],
    extra,
  )
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
}

export function Button({ variant = 'primary', size = 'md', loading, className, children, disabled, ...rest }: ButtonProps) {
  return (
    <button
      type={rest.type ?? 'button'}
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
      {children}
    </button>
  )
}

export function Tag({
  tone = 'neutral',
  children,
  className,
}: {
  tone?: 'neutral' | 'court' | 'clay' | 'ball'
  children: ReactNode
  className?: string
}) {
  const tones = {
    neutral: 'border-line bg-paper text-muted',
    court: 'border-court/20 bg-court-tint text-court',
    clay: 'border-clay/25 bg-clay-tint text-clay-deep',
    ball: 'border-transparent bg-ball text-court-deep',
  }
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11.5px] font-medium tracking-[0.02em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

interface FieldShellProps {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
  children: ReactNode
  className?: string
  labelExtra?: ReactNode
}

function describedBy(id: string, hint?: string, error?: string) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean)
  return ids.length ? ids.join(' ') : undefined
}

function FieldShell({ id, label, error, hint, required, children, className, labelExtra }: FieldShellProps) {
  return (
    <div className={cx('space-y-1.5', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[13px] font-medium text-ink">
          {label}
          {required ? (
            <span className="ml-1 text-clay" aria-hidden>
              *
            </span>
          ) : null}
        </label>
        {labelExtra}
      </div>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-[12.5px] leading-snug text-faint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-[12.5px] leading-snug font-medium text-clay-deep">
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}
    </div>
  )
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: string }

export function TextField({ id, label, error, hint, required, className, ...rest }: InputProps) {
  const fieldId = id ?? rest.name ?? label
  return (
    <FieldShell id={fieldId} label={label} error={error} hint={hint} required={required} className={className}>
      <input
        id={fieldId}
        className="field-input"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(fieldId, hint, error)}
        required={required}
        {...rest}
      />
    </FieldShell>
  )
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string; hint?: string }

export function TextAreaField({ id, label, error, hint, required, className, ...rest }: TextAreaProps) {
  const fieldId = id ?? rest.name ?? label
  return (
    <FieldShell id={fieldId} label={label} error={error} hint={hint} required={required} className={className}>
      <textarea
        id={fieldId}
        className="field-input min-h-[110px] resize-y leading-relaxed"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(fieldId, hint, error)}
        required={required}
        {...rest}
      />
    </FieldShell>
  )
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string; hint?: string }

export function SelectField({ id, label, error, hint, required, className, children, ...rest }: SelectProps) {
  const fieldId = id ?? rest.name ?? label
  return (
    <FieldShell id={fieldId} label={label} error={error} hint={hint} required={required} className={className}>
      <select
        id={fieldId}
        className="field-input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2358645d%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_0.75rem_center] bg-no-repeat pr-10"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(fieldId, hint, error)}
        required={required}
        {...rest}
      >
        {children}
      </select>
    </FieldShell>
  )
}

export function Checkbox({
  id,
  label,
  description,
  error,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode; description?: string; error?: string }) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          className="mt-0.5 size-[18px] shrink-0 cursor-pointer appearance-none rounded-[5px] border border-line-strong bg-surface transition-colors checked:border-court checked:bg-court focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          style={{
            backgroundImage:
              'url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%223%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><path d=%22M20 6 9 17l-5-5%22/></svg>")',
            backgroundSize: '13px',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
          {...rest}
        />
        <label htmlFor={id} className="cursor-pointer text-[13.5px] leading-relaxed text-ink-soft">
          {label}
          {description ? <span className="mt-0.5 block text-[12.5px] text-faint">{description}</span> : null}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 pl-7 text-[12.5px] font-medium text-clay-deep">
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function Callout({
  tone = 'neutral',
  children,
  className,
}: {
  tone?: 'neutral' | 'warn' | 'success'
  children: ReactNode
  className?: string
}) {
  const tones = {
    neutral: 'border-line bg-paper/70 text-ink-soft',
    warn: 'border-clay/30 bg-clay-tint/70 text-clay-deep',
    success: 'border-court/25 bg-court-tint/80 text-court-deep',
  }
  return (
    <div className={cx('rounded-[15px] border px-4 py-3.5 text-[13.5px] leading-relaxed', tones[tone], className)}>{children}</div>
  )
}

export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="card-surface flex flex-col items-center justify-center px-6 py-12 text-center">
      <span className="grid size-11 place-items-center rounded-full border border-dashed border-line-strong text-faint" aria-hidden>
        <Check className="size-5" />
      </span>
      <h3 className="mt-4 text-[17px] font-semibold">{title}</h3>
      {children ? <div className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted">{children}</div> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}

export function Spinner({ label = 'Laden' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] text-muted">
      <Loader2 className="size-4 animate-spin" aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  )
}

const STATUS_STYLES: Record<string, string> = {
  nieuw: 'border-court/25 bg-court-tint text-court',
  in_behandeling: 'border-amber-300/70 bg-amber-50 text-amber-900',
  bevestigd: 'border-emerald-300/70 bg-emerald-50 text-emerald-900',
  afgewezen: 'border-line bg-paper-deep text-muted',
  geannuleerd: 'border-line bg-paper-deep text-muted',
  afgehandeld: 'border-emerald-300/70 bg-emerald-50 text-emerald-900',
}

export function StatusPill({ status, label }: { status: string; label: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium',
        STATUS_STYLES[status] ?? 'border-line bg-paper text-muted',
      )}
    >
      <span className="size-1.5 rounded-full bg-current opacity-70" aria-hidden />
      {label}
    </span>
  )
}

export function PlaceholderNotice({ value, className }: { value: string; className?: string }) {
  const pending = /\[[^\]]+\]/.test(value)
  return (
    <span
      className={cx(
        pending ? 'rounded-[5px] border border-dashed border-line-strong bg-paper px-1.5 py-0.5 text-muted' : undefined,
        className,
      )}
      title={pending ? 'Nog invullen in src/site.ts' : undefined}
    >
      {value}
    </span>
  )
}

/** Het WhatsApp-teken, zodat het naast de telefoon- en mailiconen herkenbaar is. */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}
