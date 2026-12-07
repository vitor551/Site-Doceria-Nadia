import TopBar from './components/TopBar'
import Header from './components/Header'
import Hero from './components/Hero'
import Specialties from './components/Specialties'
import About from './components/About'
import Occasions from './components/Occasions'
import Quote from './components/Quote'
import HowToOrder from './components/HowToOrder'
import Footer from './components/Footer'
import VisualEditor from './components/VisualEditor'

export default function App() {
  return (
    <div id="topo" className="min-h-screen bg-paper text-ink selection:bg-caramel/35 selection:text-wine-deep">
      {/* 0. Barra Superior com WhatsApp e Entrega */}
      <TopBar />

      {/* 1. Header com Navegação e Botão de Encomenda */}
      <Header />

      {/* Fluxo Principal da Homepage */}
      <main>
        {/* 2. Hero: Posicionamento, Assinatura e Foto Destaque */}
        <Hero />

        {/* 3. Especialidades: Cards dos Produtos Principais */}
        <Specialties />

        {/* 4. Nossa História & 4 Pilares Oficiais */}
        <About />

        {/* 5. Celebrações & Momentos Especiais */}
        <Occasions />

        {/* 6. Citação: Frase Real da Nádia em Contraste Vinho Cacau */}
        <Quote />

        {/* 7. Como Pedir: Prazos, Como Trabalhamos e WhatsApp */}
        <HowToOrder />
      </main>

      {/* 8. Rodapé: Informações Completas, Horários e Créditos */}
      <Footer />

      {/* Ferramenta Interativa: Modo de Edição Visual em Tempo Real */}
      <VisualEditor />
    </div>
  )
}
