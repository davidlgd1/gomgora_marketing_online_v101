const city = 'Alcalá de Guadaíra';
const province = 'Sevilla';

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
  address: `${city}, ${province}`,
  postalAddress: {
    '@type': 'PostalAddress',
    addressLocality: city,
    addressRegion: province,
  },
  phones: ['650 45 32 28', '646 753 270'],
  whatsapp: '34650453228',
  whatsappDisplay: '650 45 32 28',
  workingArea: 'Sevilla y provincia',
  social: {
    instagram: 'https://www.instagram.com/gomgora/',
    linkedin: 'https://www.linkedin.com/company/gomgora/',
  },
  defaultOgImage: {
    src: '/og-default.png?v=2',
    width: 1200,
    height: 630,
    type: 'image/png',
    alt: 'Gomgora, diseño web y marketing. El ordenador sonriente con los símbolos de diseño web, tiendas online, redes sociales, SEO local y vídeos.',
  },
  logo: '/logo-gomgora.png',
  favicon: '/favicon.svg?v=2',
  touchIcon: '/apple-touch-icon.png',
  foundedYear: 2018,
} as const;

// Solo se muestra en el aviso legal. El resto de la web usa siteConfig.address.
export const legalAddress = `Escultor Diego de Siloe, 28, 41500 ${siteConfig.address}`;

export type SiteConfig = typeof siteConfig;
