/**
 * Fonte única de verdade dos dados do negócio.
 * Edite aqui e tudo no site é atualizado.
 */

export const site = {
  name: 'CGC Segurança e Serviços',
  shortName: 'CGC',
  legalName: 'CGC Segurança e Serviços',
  owner: 'Sr. Gentil',
  tagline: 'Segurança eletrônica, climatização e construção civil em São José dos Campos',
  description:
    'CGC Segurança e Serviços: câmeras de segurança (CFTV), ar-condicionado, reformas, pisos, instalações elétricas e construção civil em São José dos Campos e região. Nota 5,0 no Google. Solicite seu orçamento pelo WhatsApp.',

  // Contato
  phoneDisplay: '(12) 99781-4218',
  // Número internacional só com dígitos para links wa.me / tel:
  whatsapp: '5512997814218',
  phoneTel: '+5512997814218',

  // Endereço
  address: {
    street: 'R. Esperança, 86 - ap 33',
    district: 'Vila Adyana',
    city: 'São José dos Campos',
    state: 'SP',
    zip: '12243-700',
    full: 'R. Esperança, 86 - ap 33 - Vila Adyana, São José dos Campos - SP, 12243-700',
    plusCode: 'Q4X3+GW Vila Adyana, São José dos Campos - SP',
  },

  // Geo aproximada (Vila Adyana, SJC) — usada no schema LocalBusiness
  geo: {
    lat: -23.2008,
    lng: -45.8966,
  },

  // Horário
  hours: 'Seg a Sáb, 08:00 às 18:00',

  // Prova social
  rating: '5,0',
  ratingValue: 5,
  reviewCount: 7,

  // Links externos
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=CGC+Seguran%C3%A7a+e+Servi%C3%A7os+Vila+Adyana+S%C3%A3o+Jos%C3%A9+dos+Campos',
  googleMapsEmbed:
    'https://www.google.com/maps?q=Vila%20Adyana%2C%20S%C3%A3o%20Jos%C3%A9%20dos%20Campos%20-%20SP&output=embed',

  // URL final do site (ajuste após o deploy)
  url: 'https://cgcseguranca.com.br',

  values: 'Empresa que acolhe a comunidade LGBTQ+',
} as const;

/**
 * Monta um link do WhatsApp com mensagem pré-preenchida.
 */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage =
  'Olá! Vim pelo site da CGC e gostaria de solicitar um orçamento.';
