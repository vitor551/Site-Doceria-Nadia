// Dados centrais do site — Doce de Nádia
// Atualizado com o novo branding oficial e respostas do questionário

export const site = {
  name: 'Doce de Nádia',
  tagline: 'Da nossa família pra sua',
  manifesto: 'Nascida da terra. Feita à mão, em casa. Entregue de mão em mão.',
  positioning: 'A doceria de uma pessoa de verdade, feita para acolher.',

  contact: {
    whatsappNumber: '5511991094134',
    whatsappDisplay: '(11) 99109-4134',
    whatsappMessage: 'Olá! Vim pelo site e gostaria de fazer uma encomenda.',
    instagram: '@na.doceriia',
    instagramUrl: 'https://www.instagram.com/na.doceriia/',
    email: null, // Confirmado: sem e-mail de contato no site
  },

  location: {
    street: 'Rua Vuturuna, 137',
    neighborhood: 'Vila do Bosque',
    city: 'São Paulo',
    state: 'SP',
    cep: '04147-080',
    address: 'Rua Vuturuna, 137 – Vila do Bosque, São Paulo/SP',
    fullAddress: 'Rua Vuturuna, 137 – Vila do Bosque, CEP 04147-080, São Paulo/SP',
    coverage: 'Pronta entrega via Uber e 99 (até 10km sem valor mínimo). Encomendas com retirada no ateliê.',
    region: 'Vila do Bosque, São Paulo/SP · Entrega até 10km ou Retirada',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Vuturuna,+137+-+Vila+do+Bosque,+S%C3%A3o+Paulo+-+SP,+04147-080',
  },

  delivery: {
    region: 'Entrega até 10km ou Retirada no Local',
    description: 'Pronta entrega via Uber e 99 (até 10km sem valor mínimo). Encomendas com retirada recomendada no ateliê.',
  },

  payment: {
    methods: 'Pix, Cartão de Débito e Crédito',
  },

  hours: {
    weekdays: 'Segunda a Sexta: 09h às 18h',
    saturday: 'Sábados: 09h às 14h',
    summary: 'Seg. a Sex. 09h às 18h · Sáb. 09h às 14h',
  },

  deadlines: {
    cakesAndSweets: 'Pelo menos 48 a 72 horas de antecedência',
    fineSweetsAndEvents: 'Entre 15 a 30 dias de antecedência, a depender da quantidade',
  },

  quote: {
    text: "Eu sempre sonhei em 'mudar o mundo' das pessoas e, com a doceria, eu vi que posso mudar pequenos mundos.",
    author: 'Nádia · Doce de Nádia',
  },

  announcement: 'Hoje tem motivo pra adoçar o dia',
}

export const whatsappLink = (message = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`

export const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Nossa História', href: '#historia' },
  { label: 'Celebrações', href: '#celebracoes' },
  { label: 'Como Pedir', href: '#como-pedir' },
  { label: 'Contato', href: '#contato' },
]
