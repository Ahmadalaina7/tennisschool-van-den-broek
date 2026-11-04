import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

import { PageMeta } from '../components/PageMeta'
import { buttonClass } from '../components/ui'

export function NotFound() {
  return (
    <div className="container-page pt-16 sm:pt-24">
      <PageMeta title="Pagina niet gevonden" />
      <div className="max-w-[52ch]">
        <p className="eyebrow">404</p>
        <h1 className="mt-5 font-display text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.042em]">
          Deze pagina ligt buiten de baan.
        </h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
          De link klopt niet meer of de pagina is verplaatst. Vanaf de homepage of het aanbod vind je alles terug.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/" className={buttonClass('primary', 'md')}>
            Naar de homepage
          </Link>
          <Link to="/aanbod" className={buttonClass('secondary', 'md')}>
            Bekijk het aanbod
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  )
}
