import { useEffect } from 'react'
import { ArrowRight, Database, LogIn } from 'lucide-react'

import { AdminShell, NoAccess } from '../../components/AdminShell'
import { useAuthStatus, useMe, ApiError } from '../../lib/api'
import { Spinner } from '../../components/ui'
import { BallMark } from '../../components/Brand'

function SignInCard({ development }: { development: boolean }) {
  const returnTo = encodeURIComponent('/beheer')
  return (
    <div className="grid min-h-dvh place-items-center bg-paper px-6 py-16">
      <div className="w-full max-w-md">
        <BallMark className="size-8" />
        <h1 className="mt-5 font-display text-[28px] font-semibold tracking-[-0.035em]">Inloggen op het beheer</h1>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">
          Aanvragen en leerlinggegevens zijn alleen zichtbaar voor medewerkers van de school. Log in met je Freebuff-account.
        </p>
        {development ? (
          <div className="mt-6 rounded-field border border-dashed border-line-strong bg-surface px-3 py-2.5 text-[12.5px] text-muted">
            Lokale modus: zonder Freebuff-client draait de app met één ontwikkelgebruiker. Stel de development-variabelen in om
            met een echt account te testen.
          </div>
        ) : null}
        <a
          href={`/auth/freebuff/signin?returnTo=${returnTo}`}
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-field bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#1c2620]"
        >
          <LogIn className="size-4" aria-hidden />
          Sign in with Freebuff
          <ArrowRight className="size-4" aria-hidden />
        </a>
        <p className="mt-4 text-[12.5px] leading-relaxed text-faint">
          Geen wachtwoord nodig. Na het inloggen controleert de server of jouw account bevoegd is.
        </p>
      </div>
    </div>
  )
}

function SetupNeeded({ message }: { message: string }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-paper px-6 py-16">
      <div className="w-full max-w-md">
        <span className="grid size-11 place-items-center rounded-card border border-line bg-surface text-muted" aria-hidden>
          <Database className="size-5" />
        </span>
        <h1 className="mt-5 font-display text-[26px] font-semibold tracking-[-0.035em]">Database ontbreekt</h1>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">{message}</p>
        <p className="mt-3 text-[12.5px] leading-relaxed text-faint">
          Voeg D1-storage met de naam DB toe aan het project en deploy opnieuw. Lokaal hoort de binding in wrangler.jsonc te
          staan.
        </p>
      </div>
    </div>
  )
}

/**
 * Op een hosting zonder Worker (Plesk) bestaat /api niet. Zeg dat gewoon, in
 * plaats van "Er ging iets mis": het beheer hoort bij de versie met database.
 */
function NoBackend() {
  return (
    <div className="grid min-h-dvh place-items-center bg-paper px-6 py-16">
      <div className="w-full max-w-md">
        <BallMark className="size-8" />
        <h1 className="mt-5 font-display text-[26px] font-semibold tracking-[-0.035em]">Het beheer hoort bij de online versie</h1>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">
          Deze hosting serveert alleen de website; er is hier geen database of login. Nieuwe aanvragen en berichten komen per
          e-mail binnen bij de trainer, met alle gegevens erin.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-field bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#1c2620]"
        >
          Terug naar de website
          <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>
    </div>
  )
}

export function AdminGate() {
  const me = useMe()
  const auth = useAuthStatus()

  useEffect(() => {
    document.title = `Beheer · Tennisschool`
  }, [])

  if (me.isLoading) {
    return (
      <div className="grid min-h-dvh place-items-center bg-paper">
        <Spinner label="Toegang controleren" />
      </div>
    )
  }

  if (me.error instanceof ApiError && me.error.status === 404) return <NoBackend />
  if (me.error instanceof ApiError && me.error.status === 503) return <SetupNeeded message={me.error.message} />
  if (me.error instanceof ApiError && me.error.status === 401) return <SignInCard development={auth.data?.mode === 'development'} />
  if (me.error instanceof ApiError && me.error.status === 403) return <NoAccess message={me.error.message} />
  if (me.error) return <NoAccess message={me.error.message} />
  if (!me.data?.admin) return <NoAccess email={me.data?.user.email} />

  return <AdminShell />
}
