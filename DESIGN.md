# DESIGN.md — Doce de Nádia Design Tokens (v3)

> Derivado do `SKILL.md` v3 e do `branding/manual-da-marca.md` (novo branding oficial Doce de Nádia).
> Fonte única da verdade para tokens visuais. Componentes usam **só** as classes Tailwind mapeadas aqui.

---

## 1. Cores

```css
:root {
  /* Oficiais — Novo Branding */
  --color-wine:          #531B2F;  /* Vinho Cacau — CTAs, títulos, contrastes */
  --color-terra:         #804943;  /* Terra Torrada — subtítulos, eyebrows, ícones */
  --color-caramel:       #CCA283;  /* Caramelo — acentos sobre vinho, detalhes */
  --color-hazelnut:      #CCAD97;  /* Avelã — superfícies e realces suaves */

  /* Derivados — Direção clara e acolhedora */
  --color-wine-hover:    #3F1323;
  --color-wine-deep:     #2E0D19;  /* Footer */
  --color-paper:         #FAF6F2;  /* Fundo principal creme claro */
  --color-hazelnut-soft: #F3EAE3;  /* Seções alternadas e TopBar */
  --color-caramel-soft:  #E8D3C2;  /* Bordas e realces sutis */
  --color-ink:           #33101D;  /* Texto principal */
  --color-ink-muted:     #6E534F;  /* Texto secundário */
}
```

### Contraste verificado (WCAG)
| Combinação | Razão | Uso permitido |
|---|---|---|
| `wine` (`#531B2F`) sobre `paper` (`#FAF6F2`) | ≈ 12,3:1 | Qualquer texto |
| `white` sobre `wine` (`#531B2F`) | ≈ 13,2:1 | Botões, Quote, Footer |
| `ink` (`#33101D`) sobre `white` / `paper` | ≈ 14,9:1 | Texto principal |
| `ink-muted` (`#6E534F`) sobre `hazelnut-soft` (`#F3EAE3`) | ≈ 5,9:1 | Texto de corpo |
| `terra` (`#804943`) sobre `paper` (`#FAF6F2`) | ≈ 6,1:1 | Eyebrow, subtítulos, ícones |
| `caramel` (`#CCA283`) sobre `wine` / `wine-deep` | ≥ 5,9:1 | Textos e ícones sobre fundo vinho |

---

## 2. Tipografia

```css
:root {
  --font-display: Kugile, 'Cormorant Garamond', Georgia, serif;
  --font-body:    'Raleway', system-ui, sans-serif;
}
```

| Token Tailwind | Valor (mobile → desktop) | Uso |
|---|---|---|
| `text-hero` | `clamp(2.75rem, 2rem + 3.2vw, 4.5rem)` | H1 |
| `text-section` | `clamp(2rem, 1.6rem + 1.8vw, 3rem)` | H2 |
| `text-tagline` | `clamp(1.5rem, 1.3rem + 0.8vw, 2rem)` | Tagline / citação |
| `text-xs` … `text-lg` | padrão Tailwind | Raleway |

---

## 3. Espaçamento e Estrutura
- Container: `max-w-content` (1240px) + `px-5 sm:px-8`
- Padding vertical de seção: `py-section` = `clamp(3.5rem, 7vw, 6rem)`

## 4. Arredondamento
| Token | Valor | Uso |
|---|---|---|
| `rounded-xl` | 12px | Itens internos |
| `rounded-2xl` | 16px | Cards e fotos |
| `rounded-3xl` | 24px | Containers de destaque |
| `rounded-full` | 9999px | Botões e tags |

## 5. Sombras
| Token | Valor |
|---|---|
| `shadow-soft` | `0 8px 24px -8px rgba(83, 27, 47, 0.08)` |
| `shadow-lift` | `0 16px 36px -12px rgba(83, 27, 47, 0.16)` |

---

## 6. Mapa de Fundos das Seções

| Seção | Classe | Títulos |
|---|---|---|
| TopBar | `bg-hazelnut-soft` | `text-wine` |
| Header | `bg-white/95 backdrop-blur-md` | `text-wine` |
| Hero | `bg-paper` | `text-wine` |
| Specialties | `bg-hazelnut-soft` | `text-wine` |
| About (Nossa História & Pilares) | `bg-paper` | `text-wine` |
| Occasions | `bg-white` | `text-wine` |
| Quote | `bg-wine text-white` | `text-white` (autor `text-caramel`) |
| Testimonials *(reservada)* | `bg-paper` | `text-wine` |
| HowToOrder | `bg-hazelnut-soft` (card `bg-white`) | `text-wine` |
| Footer | `bg-wine-deep text-white/85` | `text-white` (rótulos `text-caramel`) |
