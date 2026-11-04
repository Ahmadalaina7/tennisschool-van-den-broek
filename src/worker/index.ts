import { Hono } from 'hono'

import { authMode, getAuth, isAdmin, requireAdmin, requireUser } from './auth'
import { requireDb } from './db'
import type { AppContext, Env } from './env'
import { adminRoutes } from './routes/admin'
import { publicRoutes } from './routes/public'

const app = new Hono<AppContext>()

app.use('*', async (c, next) => {
  await next()
  c.header('X-Content-Type-Options', 'nosniff')
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin')
  c.header('X-Frame-Options', 'DENY')
  c.header('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
})

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/auth/status', (c) => {
  c.header('Cache-Control', 'private, no-store')
  return c.json({ mode: authMode(c.env, c.req.raw), database: Boolean(c.env.DB) })
})

app.get('/api/me', requireUser, (c) => {
  const user = c.get('user')
  c.header('Cache-Control', 'private, no-store')
  return c.json({
    user: { sub: user.sub, name: user.name ?? '', email: user.email ?? '' },
    admin: isAdmin(c.env, user),
  })
})

app.use('/api/public/*', requireDb)
app.route('/api/public', publicRoutes)

app.use('/api/admin/*', requireUser, requireDb, requireAdmin)
app.route('/api/admin', adminRoutes)

app.onError((error, c) => {
  console.error(error)
  if (c.req.path.startsWith('/api/')) {
    return c.json({ error: 'server', message: 'Er ging iets mis. Probeer het later opnieuw.' }, 500)
  }
  return c.env.ASSETS.fetch(c.req.raw)
})

app.notFound((c) => (c.req.path.startsWith('/api/') ? c.json({ error: 'not_found', message: 'Onbekend API-pad.' }, 404) : c.env.ASSETS.fetch(c.req.raw)))

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    // Sign in with Freebuff beheert /auth/freebuff/* en houdt sessies actueel.
    // Zonder client-ID valt de app lokaal terug op de ontwikkelgebruiker.
    const auth = getAuth(env, request)
    const handler = (req: Request) => Promise.resolve(app.fetch(req, env, ctx))
    return auth ? auth.wrap(handler)(request) : handler(request)
  },
}
