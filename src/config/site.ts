export const siteConfig = {
  name: 'Gomgora',
  legalName: 'Gomgora Marketing Online, S.L.',
  tagline: 'Agencia de marketing digital en Sevilla',
  description:
    'Lanzamiento digital, tiendas online, redes sociales, SEO local y vídeos UGC para convertir la presencia de tu negocio en oportunidades.',
  url: 'https://gomgora.com',
  locale: 'es-ES',
  email: 'hola@gomgora.com',
  legalEmail: 'legal@gomgora.com',
  taxId: 'B75757120',
  address: {
    street: 'Escultor Diego de Siloe, 28',
    postalCode: '41500',
    city: 'Alcalá de Guadaíra',
    province: 'Sevilla',
    country: 'España',
  },
  phones: ['650 45 32 28', '646 753 270'],
  whatsapp: '34650453228',
  whatsappDisplay: '650 45 32 28',
  workingArea: 'Sevilla y provincia',
  social: {
    instagram: 'https://www.instagram.com/gomgora/',
    linkedin: 'https://www.linkedin.com/company/gomgora/',
  },
  defaultOgImage: '/og-default.svg',
  favicon: '/favicon.svg',
  foundedYear: 2018,
} as const;

export type SiteConfig = typeof siteConfig;
