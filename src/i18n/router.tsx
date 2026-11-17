import type { ComponentProps } from 'react'
import {
  Link as RouterLink,
  NavLink as RouterNavLink,
  useNavigate as useRouterNavigate,
  type NavigateOptions,
  type To,
} from 'react-router'

import { localizePath, useLang } from './core'

/**
 * Link en NavLink die automatisch het taalvoorvoegsel toevoegen. De pagina's
 * blijven daardoor gewone paden schrijven ("/aanbod") en werken in elke taal.
 */
export function Link({ to, ...rest }: ComponentProps<typeof RouterLink>) {
  const lang = useLang()
  const target = typeof to === 'string' ? localizePath(to, lang) : to
  return <RouterLink to={target} {...rest} />
}

export function NavLink({ to, ...rest }: ComponentProps<typeof RouterNavLink>) {
  const lang = useLang()
  const target = typeof to === 'string' ? localizePath(to, lang) : to
  return <RouterNavLink to={target} {...rest} />
}

export function useNavigate() {
  const lang = useLang()
  const navigate = useRouterNavigate()
  return (to: To | number, options?: NavigateOptions) => {
    if (typeof to === 'number') return navigate(to)
    if (typeof to === 'string') return navigate(localizePath(to, lang), options)
    return navigate(to, options)
  }
}
