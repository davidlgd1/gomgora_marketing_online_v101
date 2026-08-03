import { siteConfig } from '@config/site';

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
} as const;
