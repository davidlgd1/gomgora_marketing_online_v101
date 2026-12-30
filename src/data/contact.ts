import { siteConfig } from '@config/site';
import type { ServiceKey } from '@data/services';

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
  workingArea: siteConfig.workingArea,
  social: siteConfig.social,
  formspreeEndpoint,
  hours: 'De lunes a viernes, de 9:00 a 18:00',
} as const;

interface ContactQuestions {
  label: string;
  situation: string;
  situations: string[];
  goal: string;
  goals: string[];
  message: string;
  example: string;
}

export const contactQuestions = {
  impulso: {
    label: 'Diseño web',
    situation: '¿Ya tienes una web?',
    situations: ['Voy a abrir mi negocio', 'Tengo un negocio sin web', 'Quiero renovar mi web'],
    goal: '¿Qué esperas de la web?',
    goals: ['Presentar mis servicios', 'Recibir más consultas', 'Dar a conocer mi apertura'],
    message: '¿Qué te gustaría mostrar en tu web?',
    example: 'Por ejemplo, los trabajos de mi estudio y un formulario para pedir presupuesto.',
  },
  escala: {
    label: 'Tienda online',
    situation: '¿Dónde vendes ahora?',
    situations: ['Aún no vendo', 'En una tienda física', 'Por redes o WhatsApp', 'En una tienda online', 'En varios canales'],
    goal: '¿Qué necesita tu tienda?',
    goals: ['Empezar a vender online', 'Renovar la tienda', 'Organizar el catálogo', 'Mejorar los pagos y envíos'],
    message: '¿Qué productos quieres vender?',
    example: 'Por ejemplo, cerámica hecha a mano. Tengo unas 30 piezas y quiero hacer envíos a toda España.',
  },
  pulso: {
    label: 'Redes sociales',
    situation: '¿Con qué frecuencia publicas?',
    situations: ['Todavía no publico', 'De vez en cuando', 'Todas las semanas', 'A diario'],
    goal: '¿Qué quieres mejorar?',
    goals: ['Planificar las publicaciones', 'Publicar con regularidad', 'Mostrar mejor mis productos', 'Recibir más consultas'],
    message: '¿Qué redes quieres trabajar?',
    example: 'Por ejemplo, me gustaría enseñar en Instagram cómo preparamos cada pedido.',
  },
  territorio: {
    label: 'SEO local',
    situation: '¿Apareces en Google Maps?',
    situations: ['Sí, gestiono mi perfil', 'Sí, pero no tengo acceso', 'Mi negocio aún no aparece', 'No lo he comprobado'],
    goal: '¿Qué quieres conseguir?',
    goals: ['Aparecer en búsquedas cercanas', 'Actualizar mi perfil', 'Gestionar las reseñas', 'Recibir más llamadas o visitas'],
    message: '¿Dónde quieres que te encuentren?',
    example: 'Por ejemplo, tengo una floristería en Alcalá de Guadaíra y reparto en los pueblos cercanos.',
  },
  escena: {
    label: 'Vídeos',
    situation: '¿Qué tipo de vídeo buscas?',
    situations: ['Producto en uso', 'Una persona a cámara', 'Un avatar virtual', 'Varios formatos'],
    goal: '¿Dónde vas a usarlo?',
    goals: ['En redes sociales', 'En una campaña de anuncios', 'En mi web o tienda', 'En varios canales'],
    message: '¿Qué te gustaría enseñar en el vídeo?',
    example: 'Por ejemplo, quiero enseñar cómo se monta una lámpara en un vídeo corto para redes.',
  },
  no_definido: {
    label: 'Aún no lo sé',
    situation: '¿En qué punto estás?',
    situations: ['Estoy preparando la apertura', 'Ya tengo un negocio', 'Quiero renovar mi imagen'],
    goal: '¿Qué quieres conseguir?',
    goals: ['Dar a conocer mi negocio', 'Recibir más consultas', 'Vender por internet', 'Llegar a clientes de mi zona'],
    message: 'Cuéntanos un poco más',
    example: '¿A qué se dedica tu negocio? ¿Qué te gustaría cambiar?',
  },
} satisfies Record<ServiceKey | 'no_definido', ContactQuestions>;
