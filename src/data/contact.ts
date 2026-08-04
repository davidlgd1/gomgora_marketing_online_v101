import { siteConfig } from '@config/site';

const envEndpoint = import.meta.env.PUBLIC_FORMSPREE_ENDPOINT;
const fallbackEndpoint = 'https://formspree.io/f/xqpzzqze';

export const formspreeEndpoint: string =
  typeof envEndpoint === 'string' && envEndpoint.length > 0
    ? envEndpoint
    : fallbackEndpoint;

export const contactInfo = {
  phones: siteConfig.phones,
  whatsapp: siteConfig.whatsapp,
  whatsappDisplay: siteConfig.whatsappDisplay,
  whatsappUrl: `https://wa.me/${siteConfig.whatsapp}`,
  email: siteConfig.email,
  legalEmail: siteConfig.legalEmail,
  address: siteConfig.address,
  fullAddress: `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}, ${siteConfig.address.province}`,
  workingArea: siteConfig.workingArea,
  social: siteConfig.social,
  formspreeEndpoint,
} as const;
