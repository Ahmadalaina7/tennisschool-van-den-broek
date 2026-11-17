import { createContext, useContext, type ReactNode } from 'react'

import de from './de'
import en from './en'

/**
 * De site is in drie talen beschikbaar. Nederlands staat op de korte URL's,
 * Engels en Duits krijgen een voorvoegsel: /en/aanbod en /de/aanbod. Zo blijft
 * elke taal een eigen, deelbare en indexeerbare URL houden.
 */
export type Lang = 'nl' | 'en' | 'de'

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: 'nl', label: 'Nederlands', short: 'NL' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
]

export const DEFAULT_LANG: Lang = 'nl'

/** Intl-locale per taal, voor datums en getallen. */
export const LOCALES: Record<Lang, string> = { nl: 'nl-NL', en: 'en-GB', de: 'de-DE' }

const DICTS: Record<Lang, Record<string, string>> = { nl: {}, en, de }

const LangContext = createContext<Lang>(DEFAULT_LANG)

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

export function useLang(): Lang {
  return useContext(LangContext)
}

/** Het voorvoegsel van een taal: leeg voor Nederlands, anders /en of /de. */
export function langPrefix(lang: Lang): string {
  return lang === DEFAULT_LANG ? '' : `/${lang}`
}

/** Zet een intern pad om naar het pad in de gekozen taal. */
export function localizePath(path: string, lang: Lang): string {
  if (!path.startsWith('/')) return path
  const prefix = langPrefix(lang)
  if (!prefix) return path
  return path === '/' ? prefix : `${prefix}${path}`
}

/** Haalt de taal uit het pad en geeft het pad zonder taalvoorvoegsel terug. */
export function splitLang(pathname: string): { lang: Lang; rest: string } {
  const match = /^\/(en|de)(?:\/|$)/.exec(pathname)
  if (!match) return { lang: DEFAULT_LANG, rest: pathname || '/' }
  const rest = pathname.slice(match[1].length + 1) || '/'
  return { lang: match[1] as Lang, rest }
}

/**
 * Vertaalt een Nederlandse brontekst. Ontbreekt de vertaling, dan blijft de
 * Nederlandse tekst staan; zo kan geen pagina half leeg achterblijven.
 * Variabelen schrijf je als {naam} en geef je mee als tweede argument.
 */
export function useT() {
  const lang = useLang()
  const dict = DICTS[lang]

  return (source: string, vars?: Record<string, string | number>): string => {
    const text = dict[source] ?? source
    if (!vars) return text
    return text.replace(/\{(\w+)\}/g, (_, key: string) => (key in vars ? String(vars[key]) : `{${key}}`))
  }
}

/** Handige helper voor paden binnen de huidige taal. */
export function useHref() {
  const lang = useLang()
  return (path: string) => localizePath(path, lang)
}
