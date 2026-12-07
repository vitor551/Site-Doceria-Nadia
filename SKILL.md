# SKILL: Doce de Nádia — Brand & Design System (v3)

## Purpose
Esta skill é a **fonte única da verdade** para todas as decisões de design, redação, arquitetura de interface e código no desenvolvimento do site da **Doce de Nádia**. O agente DEVE consultar e seguir este documento antes de gerar qualquer componente, texto, cor ou espaçamento. Nenhuma decisão estética ou de conteúdo deve violar as regras aqui definidas.

> **Referências oficiais (v3):**
> 1. **Manual da Marca** (`G:\Meu Drive\Antigravity\Site-Doceria\branding\manual-da-marca.md`) e vídeo institucional (`branding/video/apresentacao-marca-doce-de-nadia.mp4`).
> 2. **Exportações oficiais** (`G:\Meu Drive\Antigravity\Site-Doceria\branding\exportacao-original\`) e SVGs recortados para web em `src/assets/brand/`.
> 3. Direção escolhida para o site: **Claro e acolhedor**, com destaques editoriais em **Vinho Cacau**.

---

## 01. Brand Identity

### A Empresa
- **Nome Oficial:** Doce de Nádia (`doce de nádia` no logotipo)
- **Tagline / Assinatura:** *"Da nossa família pra sua"*
- **Posicionamento:** *"A doceria de uma pessoa de verdade, feita para acolher."*
- **Manifesto:** *"Nascida da terra. Feita à mão, em casa. Entregue de mão em mão."*
- **Nicho:** Confeitaria artesanal: bolos de festa, doces finos, tortas e caixas presenteáveis
- **"Na Doceria":** Saiu da assinatura da marca e permanece apenas no Instagram oficial (`@na.doceriia`).

### Os 4 Pilares Oficiais
- **Verdade:** Uma empresa familiar que vive o que mostra. Nádia é a personagem principal da marca.
- **Acolhimento:** Conhecer e entender o público para entregar doces melhores e um serviço cada vez melhor.
- **Liberdade:** Feliz e sem empurrar produtos; o cliente fica sempre livre para escolher.
- **Excelência:** Acreditar no que faz e nos materiais que usa, e elevar o padrão sempre que possível.

### Símbolo & Selo
- **Ramo de Cacau:** Folhas (o cuidado que abriga a família), fruto fechado (a herança que se guarda), fruto aberto (a prosperidade que se partilha).
- **Selo Circular:** Ilustração do rosto da Nádia (*a personagem da marca*) com o texto *"doce de nádia da nossa família pra sua"*.

---

## 02. Brand Voice & Tone

*"Como quem recebe na própria cozinha."*

| Atributo | Como aplicar |
|---|---|
| **Acolhedora** | *"Chega mais, esse aqui foi feito pensando em você."* |
| **Verdadeira** | *"Aqui tudo é feito por mim, do jeito que eu mostro."* |
| **Alegre** | *"Hoje tem motivo pra adoçar o dia!"* |
| **Respeitosa** | *"Sem pressa. Escolha com calma, estou por aqui."* |

### Regras de Redação (Anti-Slop)
- **Âncora da Hero:** *"Da nossa família pra sua."*
- **CTAs Principais:** *"Ver cardápio de pronta entrega"*, *"Faça sua encomenda"*, *"Enviar mensagem no WhatsApp"*.
- **TERMOS PROIBIDOS:** jargão corporativo, apelos de supermercado e clichês de IA.

---

## 03. Paleta de Cores

| Token | Nome | Hex | Função |
|---|---|---|---|
| `wine` | Vinho Cacau | `#531B2F` | Cor de ação: botões primários, H1/H2, faixa Quote |
| `wine-hover` | Vinho Hover | `#3F1323` | Hover de botões primários |
| `wine-deep` | Vinho Profundo | `#2E0D19` | Footer |
| `terra` | Terra Torrada | `#804943` | Eyebrows, subtítulos, ícones, traços |
| `caramel` | Caramelo | `#CCA283` | Acentos sobre vinho, detalhes quentes |
| `hazelnut` | Avelã | `#CCAD97` | Realces suaves |
| `hazelnut-soft` | Avelã Suave | `#F3EAE3` | Seções alternadas, TopBar, tags |
| `paper` | Creme / Papel | `#FAF6F2` | Fundo principal claro e acolhedor |
| `ink` | Tinta Vinho | `#33101D` | Texto principal |
| `ink-muted` | Tinta Terra | `#6E534F` | Texto secundário |

---

## 04. Tipografia

| Papel | Família | Uso |
|---|---|---|
| **Primária (Display)** | `Kugile` (fallback web `Cormorant Garamond`) | H1, H2, tagline, citação |
| **Secundária (Texto)** | `Raleway` (Google Fonts) | Corpo, H3 de cards, navegação, botões, eyebrows, rodapé |

---

## 05. Estrutura do Site (Homepage)

| # | Seção | Componente | Fundo |
|---|---|---|---|
| 0 | **Barra de aviso** | `TopBar.jsx` | `bg-hazelnut-soft` |
| 1 | **Header** | `Header.jsx` | `bg-white/95` + blur |
| 2 | **Hero** | `Hero.jsx` | `bg-paper` |
| 3 | **Especialidades** | `Specialties.jsx` | `bg-hazelnut-soft` |
| 4 | **Nossa História & Pilares** | `About.jsx` | `bg-paper` |
| 5 | **Celebrações** | `Occasions.jsx` | `bg-white` |
| 6 | **Citação** | `Quote.jsx` | `bg-wine text-white` |
| 7 | **Como Pedir** | `HowToOrder.jsx` | `bg-hazelnut-soft` |
| 8 | **Footer** | `Footer.jsx` | `bg-wine-deep` |

---

## 06. Stack Técnica
- **Framework:** React 19 + Vite + Tailwind CSS v3
- **Ícones:** `lucide-react`
- **Pasta do código:** `C:\Users\vitor\Documents\Antigravity\Site-Na Doceria`
