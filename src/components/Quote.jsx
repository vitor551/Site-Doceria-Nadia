import { site } from '../data/site'
import cacauCaramelo from '../assets/brand/icone-cacau-caramelo.svg'

export default function Quote() {
  return (
    <section aria-label="Citação e filosofia da marca" className="relative overflow-hidden bg-wine py-16 text-white sm:py-20">
      {/* Marca d'água sutil do Ramo de Cacau */}
      <img
        src={cacauCaramelo}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 h-64 w-auto select-none opacity-[0.09] sm:h-80"
      />

      <div className="container-site relative text-center">
        <blockquote className="mx-auto max-w-3xl">
          <p className="font-display text-2xl sm:text-3xl md:text-4xl text-white font-normal leading-relaxed tracking-tight">
            &ldquo;{site.quote.text}&rdquo;
          </p>
          <footer className="mt-5 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-caramel">
            &mdash; {site.quote.author} &mdash;
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
