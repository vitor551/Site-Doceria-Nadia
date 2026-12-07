import logoClaro from '../assets/brand/logo-horizontal-claro.svg'
import logoEscuro from '../assets/brand/logo-horizontal-escuro.svg'
import { site } from '../data/site'

export default function Logo({ variant = 'light', className = '' }) {
  const src = variant === 'dark' ? logoEscuro : logoClaro

  return (
    <img
      src={src}
      alt={site.name}
      className={`block h-10 w-auto sm:h-11 ${className}`}
      decoding="async"
    />
  )
}
