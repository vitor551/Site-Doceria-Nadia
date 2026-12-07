import { MessageCircle, Instagram, MapPin, Clock } from 'lucide-react'
import Logo from './Logo'
import { site, navLinks, whatsappLink } from '../data/site'

export default function Footer() {
  return (
    <footer id="contato" className="border-t border-wine-deep bg-wine-deep text-white/85">
      {/* Grade Principal do Rodapé */}
      <div className="container-site py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Coluna 1: Marca & Assinatura */}
          <div className="flex flex-col items-start lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-4 max-w-sm font-sans text-xs sm:text-sm leading-relaxed text-white/75">
              A doceria de uma pessoa de verdade, feita para acolher. Doces preparados à mão, em casa, para celebrar com quem você ama.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-caramel/40 text-white transition-colors hover:border-caramel hover:bg-caramel/15 hover:text-caramel"
                aria-label="Instagram da Doce de Nádia (@na.doceriia)"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-caramel/40 text-white transition-colors hover:border-caramel hover:bg-caramel/15 hover:text-caramel"
                aria-label="WhatsApp da Doce de Nádia"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="flex flex-col lg:col-span-2">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-caramel">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-caramel hover:underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Ateliê & Encomendas */}
          <div className="flex flex-col lg:col-span-3">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-caramel">
              Ateliê &amp; Encomendas
            </p>
            <div className="mt-4 space-y-3 text-xs sm:text-sm text-white/75">
              <a
                href={site.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2 transition-colors hover:text-caramel"
                title="Ver endereço no Google Maps"
              >
                <MapPin className="h-4 w-4 shrink-0 text-caramel mt-0.5 transition-transform group-hover:scale-110" aria-hidden="true" />
                <span className="leading-relaxed underline-offset-2 group-hover:underline">
                  {site.location.fullAddress}
                </span>
              </a>
              <p className="text-[11px] text-white/60 pl-6 leading-relaxed">
                {site.location.coverage}
              </p>
              <div className="pt-2 border-t border-white/10">
                <p className="flex items-center gap-2 font-semibold text-white/90">
                  <Clock className="h-4 w-4 text-caramel" aria-hidden="true" />
                  <span>Horário de Atendimento:</span>
                </p>
                <p className="mt-1 pl-6 text-xs text-white/70">{site.hours.weekdays}</p>
                <p className="pl-6 text-xs text-white/70">{site.hours.saturday}</p>
              </div>
            </div>
          </div>

          {/* Coluna 4: Contato Direto */}
          <div className="flex flex-col items-start lg:col-span-3">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-caramel">
              Contato Direto
            </p>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-white/75">
              <li>
                <span className="text-white/50">WhatsApp: </span>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-caramel underline-offset-4 hover:underline"
                >
                  {site.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <span className="text-white/50">Instagram: </span>
                <a
                  href={site.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-caramel underline-offset-4 hover:underline"
                >
                  {site.contact.instagram}
                </a>
              </li>
            </ul>

            <a
              href={whatsappLink('Olá, Nádia! Gostaria de fazer uma encomenda.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-caramel/45 bg-transparent px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-white transition-all hover:border-caramel hover:bg-caramel/15 hover:text-caramel"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Falar com Nádia</span>
            </a>
          </div>
        </div>
      </div>

      {/* Linha Inferior com Copyright e Tagline */}
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/55">
        <div className="container-site flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name} &middot; Confeitaria Artesanal. Todos os direitos reservados.
          </p>
          <p className="font-display text-base italic text-caramel font-normal">
            {site.tagline}
          </p>
        </div>
      </div>
    </footer>
  )
}
