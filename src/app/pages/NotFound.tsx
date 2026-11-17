import { Link } from '../../i18n/router'
import { useT } from '../../i18n/core'
import { ArrowRight } from 'lucide-react'

import { PageMeta } from '../components/PageMeta'
import { buttonClass } from '../components/ui'

export function NotFound() {
  const t = useT()

  return (
    <div className="container-page pt-16 sm:pt-24">
      <PageMeta title={t('Pagina niet gevonden')} />
      <div className="max-w-[52ch]">
        <h1 className="font-display text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.042em]">
          {t('Deze pagina ligt buiten de baan.')}
        </h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
          {t('De link klopt niet meer of de pagina is verplaatst. Vanaf de homepage of het aanbod vind je alles terug.')}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/" className={buttonClass('primary', 'md')}>
            {t('Naar de homepage')}
          </Link>
          <Link to="/aanbod" className={buttonClass('secondary', 'md')}>
            {t('Bekijk het aanbod')}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  )
}
