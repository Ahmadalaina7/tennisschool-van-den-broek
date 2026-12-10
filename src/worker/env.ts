import type { FreebuffUser } from '@freebuff/auth'

export interface Env {
  ASSETS: Fetcher
  // Gekoppeld door Freebuff Sites na sites_add_storage.
  DB?: D1Database
  // Injected op deploy zodra Sign in with Freebuff aanstaat.
  FREEBUFF_CLIENT_ID?: string
  FREEBUFF_ISSUER?: string
  APP_ORIGIN?: string
  /**
   * Komma-gescheiden lijst met e-mailadressen van bevoegde medewerkers.
   * Lokaal in .dev.vars, op de site via Sites → Secrets / omgevingsvariabelen.
   * Zonder deze variabele heeft niemand toegang tot het beheer.
   */
  ADMIN_EMAILS?: string
  /**
   * Komma-gescheiden lijst met Freebuff-account-ID's (sub). Werkt naast
   * ADMIN_EMAILS en is de stabiele manier om beheerders toe te laten.
   */
  ADMIN_SUBS?: string
  /**
   * API-sleutel van Resend voor de bevestigingsmail na een aanvraag. Zonder
   * sleutel wordt er niets verstuurd en zegt de bevestiging dat op het scherm.
   */
  RESEND_API_KEY?: string
  /*   * Afzender van de bevestigingsmail; standaard bevestiging@tennisschoolvandenbroek.com. */
  MAIL_FROM?: string
  /** Ontvanger van het seintje bij een nieuwe aanvraag; standaard het schooladres. */
  TRAINER_EMAIL?: string
}

export type Variables = {
  user: FreebuffUser
  db: D1Database
}

export type AppContext = { Bindings: Env; Variables: Variables }
