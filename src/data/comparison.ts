import type { ServiceKey } from './services';

interface Overview {
  label: string;
  goal: string;
  includes: string;
  timing: string;
  example: string;
}

export const comparison = {
  impulso: {
    label: 'Diseño web',
    goal: 'Estrenar o renovar tu web para recibir consultas.',
    includes: 'Web, perfil de Google y campaña de lanzamiento.',
    timing: 'de seguimiento',
    example: 'La web muestra las piezas del taller y permite pedir un presupuesto.',
  },
  escala: {
    label: 'Tienda online',
    goal: 'Vender tus productos y cobrar por internet.',
    includes: 'Catálogo, carrito, pagos y envíos.',
    timing: 'de mejoras tras abrir la tienda',
    example: 'El cliente elige el color de la taza, paga y decide dónde recibirla.',
  },
  pulso: {
    label: 'Redes sociales',
    goal: 'Publicar con regularidad en las redes de tu empresa.',
    includes: 'Calendario, textos, diseños, vídeos y publicación.',
    timing: 'con contenido cada mes',
    example: 'Cada mes publicamos nuevas piezas y fechas de los cursos del taller.',
  },
  territorio: {
    label: 'Google Maps',
    goal: 'Que encuentren tu local al buscar cerca.',
    includes: 'Perfil de Google, fotos, horarios, reseñas y SEO local.',
    timing: 'de gestión local',
    example: 'En Google se ven las reseñas del taller, el horario y cómo llegar.',
  },
  escena: {
    label: 'Vídeos',
    goal: 'Enseñar en vídeo cómo funciona tu producto.',
    includes: 'Guion, vídeo con personas o avatares y edición.',
    timing: '',
    example: 'Un vídeo enseña cómo se pinta la taza, del primer trazo al acabado final.',
  },
} satisfies Record<ServiceKey, Overview>;

interface Pair {
  keys: [ServiceKey, ServiceKey];
  advice: string;
}

export const pairs: Pair[] = [
  {
    keys: ['impulso', 'escala'],
    advice: 'Si cada encargo necesita un presupuesto, empieza con una web. Si tus productos tienen precio y se pueden comprar directamente, elige una tienda.',
  },
  {
    keys: ['impulso', 'pulso'],
    advice: 'La web explica lo que ofreces y recoge consultas. Con las redes puedes enseñar novedades cada mes y llevar a los interesados a esa web.',
  },
  {
    keys: ['impulso', 'territorio'],
    advice: 'Si estás abriendo, empieza por la web y la puesta en marcha de tu perfil. Si ya tienes un local y quieres cuidar cómo aparece en Google, elige la gestión local.',
  },
  {
    keys: ['impulso', 'escena'],
    advice: 'La web reúne tus servicios y tus datos de contacto. Si ya la tienes y solo necesitas enseñar cómo trabajas, puedes encargar el vídeo por separado.',
  },
  {
    keys: ['escala', 'pulso'],
    advice: 'La tienda permite comprar y pagar. Una vez abierta, puedes presentar cada colección en redes y enlazar directamente a sus productos.',
  },
  {
    keys: ['escala', 'territorio'],
    advice: 'Para recibir pedidos por internet, elige la tienda. Si también atiendes al público en un local, puedes trabajar tu presencia en Google Maps para facilitar las visitas.',
  },
  {
    keys: ['escala', 'escena'],
    advice: 'Primero puedes abrir la tienda con los productos y los pagos. Después, añade vídeos a las fichas para enseñar detalles que una foto no muestra.',
  },
  {
    keys: ['pulso', 'territorio'],
    advice: 'Las redes mantienen al día a quienes te siguen. Google Maps ayuda a quien busca un negocio como el tuyo cerca y quiere saber cómo llegar.',
  },
  {
    keys: ['pulso', 'escena'],
    advice: 'Si quieres delegar el calendario y la publicación, elige redes sociales. Si ya gestionas tus canales y necesitas piezas para una campaña, encarga los vídeos.',
  },
  {
    keys: ['territorio', 'escena'],
    advice: 'Si quieres facilitar las visitas, empieza por la ficha del local en Google. Con un vídeo puedes enseñar el espacio y lo que encontrará allí el cliente.',
  },
];
