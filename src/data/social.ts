import type { ServiceKey } from './services';
import { siteConfig } from '../config/site';

export interface SocialCopy {
  title: string;
  description: string;
}

export const comparisonOgImage = {
  ...siteConfig.defaultOgImage,
  src: '/og/comparar.png',
  alt: 'Los prismáticos de Gomgora y los cinco símbolos de diseño web, tienda online, redes sociales, Google Maps y vídeo.',
};

export const socialCopy: Record<'home' | 'compare' | ServiceKey, SocialCopy> = {
  home: {
    title: 'Diseño web y marketing para tu negocio',
    description: 'Compara los cinco servicios de Gomgora y prueba las demos.',
  },
  compare: {
    title: '¿Qué servicio necesita tu negocio?',
    description: 'Compara los cinco servicios de Gomgora y elige dos para ver sus diferencias con un ejemplo.',
  },
  impulso: {
    title: '¿Vas a crear o renovar tu web?',
    description: 'La diseñamos contigo y preparamos una campaña en tu zona.',
  },
  escala: {
    title: 'Tu primera tienda online, lista para vender',
    description: 'Organizamos tu catálogo y configuramos pagos y envíos.',
  },
  pulso: {
    title: 'Tus redes al día, sin improvisar',
    description: 'Cada mes creamos el contenido y lo publicamos con tu visto bueno.',
  },
  territorio: {
    title: '¿Qué ven tus clientes en Google Maps?',
    description: 'Actualizamos tu ficha y te ayudamos a responder reseñas.',
  },
  escena: {
    title: 'Muestra tu producto en acción',
    description: 'Creamos vídeos con personas o avatares para redes y anuncios.',
  },
};
