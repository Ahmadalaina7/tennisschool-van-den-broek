import { createFreebuffAuth, isSameOriginRequest } from '@freebuff/auth'
import type { FreebuffAuth, FreebuffUser } from '@freebuff/auth'
import type { Context, MiddlewareHandler } from 'hono'

import type { AppContext, Env } from './env'

const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]'])

// Eén ontwikkelidentiteit, alleen op een loopback-origin en alleen zolang er
// geen client-ID is geconfigureerd. Op een gedeployde site is de origin nooit
// loopback, dus deze gebruiker kan daar niet actief worden.
export const DEV_USER: FreebuffUser = {
  sub: 'dev-user',
  name: 'Lokale beheerder',
  email: 'beheerder@tennisschool.local',
  email_verified: true,
}

export function isLoopback(request: Request): boolean {
  return LOOPBACK.has(new URL(request.url).hostname)
}

export function authMode(env: Env, request: Request): 'freebuff' | 'development' | 'off' {
  if (env.FREEBUFF_CLIENT_ID) return 'freebuff'
  return isLoopback(request) ? 'development' : 'off'
}

let cached: { key: string; auth: FreebuffAuth } | undefined

/** Eén auth-instantie per isolate; opnieuw opbouwen alleen bij gewijzigde config. */
export function getAuth(env: Env, request: Request): FreebuffAuth | null {
  if (!env.FREEBUFF_CLIENT_ID) return null
  const baseUrl = env.APP_ORIGIN ?? new URL(request.url).origin
  const key = `${env.FREEBUFF_CLIENT_ID}|${env.FREEBUFF_ISSUER ?? ''}|${baseUrl}`
  if (cached?.key !== key) {
    cached = {
      key,
      auth: createFreebuffAuth({
        clientId: env.FREEBUFF_CLIENT_ID,
        issuer: env.FREEBUFF_ISSUER || undefined,
        baseUrl,
        allowInsecureLocalhost: new URL(baseUrl).protocol === 'http:' && LOOPBACK.has(new URL(baseUrl).hostname),
      }),
    }
  }
  return cached.auth
}

export async function currentUser(env: Env, request: Request): Promise<FreebuffUser | null> {
  const auth = getAuth(env, request)
  if (auth) return auth.getUser(request)
  return authMode(env, request) === 'development' ? DEV_USER : null
}

export function appOrigin(env: Env, request: Request): string {
  return env.APP_ORIGIN ?? new URL(request.url).origin
}

export function adminEmails(env: Env): string[] {
  return (env.ADMIN_EMAILS ?? '')
    .split(/[\s,;]+/)
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean)
}

export function adminSubs(env: Env): string[] {
  return (env.ADMIN_SUBS ?? '')
    .split(/[\s,;]+/)
    .map((value) => value.trim())
    .filter(Boolean)
}

export function isAdmin(env: Env, user: FreebuffUser | null): boolean {
  if (!user) return false
  if (adminSubs(env).includes(user.sub)) return true
  return user.email ? adminEmails(env).includes(user.email.toLowerCase()) : false
}

/** Vereist een ingelogde gebruiker en, bij mutaties, een same-origin request. */
export const requireUser: MiddlewareHandler<AppContext> = async (c, next) => {
  const request = c.req.raw
  if (request.method !== 'GET' && request.method !== 'HEAD' && !isSameOriginRequest(request, appOrigin(c.env, request))) {
    return c.json({ error: 'cross_origin', message: 'Verzoek vanaf een andere origin geweigerd.' }, 403)
  }
  const user = await currentUser(c.env, request)
  if (!user) return c.json({ error: 'unauthorized', message: 'Log in om verder te gaan.' }, 401)
  c.set('user', user)
  await next()
}

/**
 * Beheer is alleen toegankelijk voor adressen uit ADMIN_EMAILS. Zonder die
 * variabele is er geen enkele beheerder, ook niet de eerste bezoeker: toegang
 * wordt nooit automatisch toegekend.
 */
export const requireAdmin: MiddlewareHandler<AppContext> = async (c, next) => {
  const user = c.get('user')
  if (!isAdmin(c.env, user)) {
    return c.json(
      {
        error: 'forbidden',
        message: adminEmails(c.env).length || adminSubs(c.env).length
          ? 'Dit account heeft geen toegang tot het beheer.'
          : 'Er zijn nog geen beheerders ingesteld. Voeg ADMIN_EMAILS of ADMIN_SUBS toe aan de omgevingsvariabelen.',
      },
      403,
    )
  }
  await next()
}

export function privateJson<T>(c: Context<AppContext>, body: T, status = 200) {
  c.header('Cache-Control', 'private, no-store')
  return c.json(body as never, status as never)
}
