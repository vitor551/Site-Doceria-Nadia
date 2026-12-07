/** @type {import('tailwindcss').Config} */
// Tokens: ver DESIGN.md (v3 — Novo Branding Doce de Nádia)
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Oficiais — novo branding Doce de Nádia
        wine: {
          DEFAULT: '#531B2F',
          hover: '#3F1323',
          deep: '#2E0D19',
        },
        terra: {
          DEFAULT: '#804943',
          light: '#9A5F58',
        },
        caramel: {
          DEFAULT: '#CCA283',
          soft: '#E8D3C2',
        },
        hazelnut: {
          DEFAULT: '#CCAD97',
          soft: '#F3EAE3',
          tint: '#FAF6F2',
        },
        // Derivados para direção clara e acolhedora
        paper: '#FAF6F2',
        ink: {
          DEFAULT: '#33101D',
          muted: '#6E534F',
        },
      },
      fontFamily: {
        display: ['Kugile', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Raleway', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(2.75rem, 2rem + 3.2vw, 4.5rem)', { lineHeight: '1.08' }],
        section: ['clamp(2rem, 1.6rem + 1.8vw, 3rem)', { lineHeight: '1.14' }],
        tagline: ['clamp(1.5rem, 1.3rem + 0.8vw, 2rem)', { lineHeight: '1.3' }],
      },
      maxWidth: {
        content: '1240px',
      },
      spacing: {
        section: 'clamp(3.5rem, 7vw, 6rem)',
      },
      boxShadow: {
        soft: '0 8px 24px -8px rgba(83, 27, 47, 0.08)',
        lift: '0 16px 36px -12px rgba(83, 27, 47, 0.16)',
      },
    },
  },
  plugins: [],
}
