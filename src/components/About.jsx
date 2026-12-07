import { HeartHandshake, ShieldCheck, Sparkles, Award } from 'lucide-react'
import { site } from '../data/site'
import seloNadia from '../assets/brand/selo-nadia-vinho.svg'

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Verdade',
    description:
      'Uma empresa familiar que vive o que mostra. Aqui tudo é feito por mim, do jeito que você vê — com Nádia à frente de cada detalhe.',
  },
  {
    icon: HeartHandshake,
    title: 'Acolhimento',
    description:
      'Conhecer e entender cada pessoa para entregar doces melhores e um atendimento próximo, como quem recebe na própria cozinha.',
  },
  {
    icon: Sparkles,
    title: 'Liberdade',
    description:
      'Atendimento leve e sem empurrar produtos. Você fica sempre à vontade e livre para escolher com calma o que combina com o seu dia.',
  },
  {
    icon: Award,
    title: 'Excelência',
    description:
      'Acreditar no que faz e nos materiais que usa, elevando o padrão sempre que possível para entregar sabor e acabamento memoráveis.',
  },
]

export default function About() {
  return (
    <section id="historia" className="bg-paper py-section">
      <div className="container-site">
        {/* Bloco Introdutório: Selo da Nádia + História Real */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 rounded-3xl bg-white p-7 shadow-soft ring-1 ring-wine/10 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          <div className="flex justify-center lg:col-span-4">
            <div className="relative flex h-52 w-52 items-center justify-center rounded-full bg-hazelnut-soft/70 p-4 ring-1 ring-caramel/30 sm:h-60 sm:w-60">
              <img
                src={seloNadia}
                alt="Selo ilustrado de Nádia — Doce de Nádia, da nossa família pra sua"
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>
          </div>

          <div className="flex flex-col items-start lg:col-span-8">
            <span className="eyebrow">
              Nas Palavras da Própria Nádia
            </span>

            <h2 className="mt-2 font-display text-section text-wine font-normal tracking-tight">
              A Doceria de Uma Pessoa de Verdade
            </h2>

            <div className="mt-3 h-0.5 w-12 rounded-full bg-caramel" aria-hidden="true" />

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-muted">
              Tudo começou bem antes da pandemia, com doces simples para fazer uma renda extra. Em 2025, após uma demissão, decidi estar mais perto da minha família, cuidar dos meus sonhos e ter algo meu — e tantos clientes pediram que eu voltasse, que escolhi viver da confeitaria.
            </p>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
              Assim nasceu esta nova fase: inspirada no cacau, símbolo de união, herança e prosperidade partilhada.
            </p>

            <p className="mt-5 inline-flex items-center rounded-full border border-caramel/40 bg-hazelnut-soft px-4 py-2 font-sans text-xs font-semibold text-wine">
              {site.manifesto}
            </p>
          </div>
        </div>

        {/* Grade com os 4 Pilares Oficiais */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="group flex flex-col items-center rounded-2xl bg-white p-7 text-center shadow-soft ring-1 ring-wine/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-hazelnut-soft text-terra ring-4 ring-hazelnut-soft/60 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="font-display text-2xl font-normal text-wine">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
