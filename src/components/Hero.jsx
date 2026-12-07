import { Heart, HandHeart, Award } from 'lucide-react'
import { site, whatsappLink } from '../data/site'
import heroImage from '../assets/fotos/hero-caixa-doces-especiais.webp'
import cacauTerra from '../assets/brand/icone-cacau-terra.svg'

export default function Hero() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-paper pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pb-20">
      {/* Marca d'água sutil do Ramo de Cacau */}
      <img
        src={cacauTerra}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-16 h-80 w-auto select-none opacity-[0.06] sm:h-96"
      />

      <div className="container-site relative">
        {/* Grade Principal do Hero */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna de Conteúdo (Texto, CTAs e Destaques) */}
          <div className="flex flex-col items-start lg:col-span-7">
            {/* Tag de Categoria */}
            <span className="tag mb-4 shadow-sm">
              Confeitaria Artesanal
            </span>

            {/* Título Principal H1 */}
            <h1 className="font-display text-hero text-wine font-normal tracking-tight">
              {site.name}
            </h1>

            {/* Assinatura / Tagline em Destaque */}
            <p className="mt-1.5 font-display text-tagline italic text-terra">
              {site.tagline}
            </p>

            {/* Descrição Acolhedora e Verdadeira */}
            <p className="mt-5 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-ink-muted">
              A doceria de uma pessoa de verdade, feita para acolher. Preparamos doces mais refinados, com bons ingredientes e cuidado em cada detalhe — para quem quer celebrar com gosto, com calma e com quem ama.
            </p>

            {/* Ações / CTAs */}
            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <a href="#catalogo" className="btn-primary">
                Ver cardápio de pronta entrega
              </a>
              <a
                href={whatsappLink('Olá! Gostaria de fazer uma encomenda para o meu evento.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Faça sua encomenda
              </a>
            </div>

            {/* Destaques do Manifesto */}
            <div className="mt-10 grid w-full grid-cols-1 gap-5 border-t border-wine/10 pt-8 sm:grid-cols-3 sm:gap-6">
              <div className="flex flex-col">
                <span className="flex items-center gap-1.5 font-display text-2xl text-wine font-normal">
                  <HandHeart className="h-5 w-5 text-terra shrink-0" aria-hidden="true" />
                  Feita à mão
                </span>
                <span className="mt-1 text-xs text-ink-muted leading-snug">
                  Em casa, de mão em mão
                </span>
              </div>

              <div className="flex flex-col">
                <span className="flex items-center gap-1.5 font-display text-2xl text-wine font-normal">
                  <Heart className="h-5 w-5 text-terra shrink-0" aria-hidden="true" />
                  100% Artesanal
                </span>
                <span className="mt-1 text-xs text-ink-muted leading-snug">
                  Frescor em cada receita
                </span>
              </div>

              <div className="flex flex-col">
                <span className="flex items-center gap-1.5 font-display text-2xl text-wine font-normal">
                  <Award className="h-5 w-5 text-wine shrink-0" aria-hidden="true" />
                  Excelência
                </span>
                <span className="mt-1 text-xs text-ink-muted leading-snug">
                  Bons materiais em cada detalhe
                </span>
              </div>
            </div>
          </div>

          {/* Coluna Visual (Foto Destaque com Selos Flutuantes) */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            {/* Decoração de Fundo Suave */}
            <div
              className="absolute -inset-2 sm:-inset-3 rounded-3xl bg-hazelnut/35 transform -rotate-1"
              aria-hidden="true"
            />

            {/* Card com Foto Real */}
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white p-2 sm:p-2.5 shadow-lift ring-1 ring-wine/10">
              <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden rounded-xl sm:rounded-2xl bg-hazelnut-soft">
                <img
                  src={heroImage}
                  alt="Caixa especial de doces artesanais e brigadeiros gourmet da Doce de Nádia"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                  loading="eager"
                  fetchPriority="high"
                />

                {/* Selo Flutuante Superior Direito */}
                <div className="absolute top-3 right-3 rounded-xl border border-wine/10 bg-white/95 px-3 py-2 text-right shadow-soft backdrop-blur-sm sm:top-4 sm:right-4 sm:px-4 sm:py-2.5">
                  <span className="eyebrow block text-[10px]">
                    Edição exclusiva
                  </span>
                  <span className="font-display text-sm font-normal text-wine">
                    Doces Especiais
                  </span>
                </div>

                {/* Selo Flutuante Inferior Esquerdo */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-wine/90 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-soft backdrop-blur-sm sm:bottom-4 sm:left-4 sm:px-4 sm:py-2 sm:text-xs">
                  <Heart className="h-3 w-3 text-caramel fill-caramel/30" aria-hidden="true" />
                  <span>Frescor em cada receita</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
