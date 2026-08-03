import type { ServiceKey } from './services';

export interface HomeScenario {
  label: string;
  title: string;
  description: string;
  service: ServiceKey;
}

export const homeScenarios: HomeScenario[] = [
  {
    label: '01',
    title: 'Tienes que lanzar o renovar tu negocio',
    description:
      'Necesitas identidad, web, Google, fotografías, vídeos y una campaña coordinada, no cinco proveedores trabajando sin una hoja de ruta común.',
    service: 'impulso',
  },
  {
    label: '02',
    title: 'Quieres empezar a vender por internet',
    description:
      'Necesitas algo más que instalar una plataforma: catálogo, fichas, pagos, envíos, analítica, captación y acompañamiento después de publicar.',
    service: 'escala',
  },
  {
    label: '03',
    title: 'Tu marca publica sin estrategia ni continuidad',
    description:
      'Necesitas una dirección anual, un sistema visual, producción mensual y un calendario que convierta la actividad real del negocio en contenido.',
    service: 'pulso',
  },
  {
    label: '04',
    title: 'Tu establecimiento no destaca cuando lo buscan cerca',
    description:
      'Necesitas conectar el Perfil de Empresa de Google, la web, las reseñas y la reputación dentro de una estrategia local estable.',
    service: 'territorio',
  },
  {
    label: '05',
    title: 'Necesitas vídeos para productos, promociones o anuncios',
    description:
      'Necesitas conceptos, guiones, portavoces y variaciones creativas que permitan comunicar y probar distintos mensajes.',
    service: 'escena',
  },
];

export const homeMethod = [
  {
    number: '01',
    title: 'Diagnóstico',
    description:
      'Escuchamos al negocio y revisamos su presencia actual, sus objetivos, su público, sus recursos y los obstáculos que dificultan avanzar.',
  },
  {
    number: '02',
    title: 'Prioridad',
    description:
      'Definimos qué debe resolverse primero. La propuesta establece alcance, entregables, responsabilidades, calendario y aspectos pendientes.',
  },
  {
    number: '03',
    title: 'Producción',
    description:
      'Diseñamos, escribimos, construimos o publicamos las piezas acordadas. Trabajamos con ciclos de validación para evitar avanzar sobre información incorrecta.',
  },
  {
    number: '04',
    title: 'Activación',
    description:
      'La web, la tienda, el perfil, los contenidos o los vídeos se preparan para su uso real. Configuramos la medición disponible cuando forme parte del alcance.',
  },
  {
    number: '05',
    title: 'Aprendizaje',
    description:
      'Revisamos los datos que pueden observarse, documentamos incidencias y proponemos mejoras. No atribuimos resultados que la medición no pueda demostrar.',
  },
];

export const homeCombinations = [
  {
    title: 'De Impulso a Pulso',
    description:
      'Después de lanzar la identidad, la web y los canales iniciales, Pulso puede mantener la comunicación de la marca durante el año.',
  },
  {
    title: 'De Impulso a Territorio',
    description:
      'Tras los primeros 90 días, un negocio con establecimiento puede continuar desarrollando su visibilidad, reputación y presencia local.',
  },
  {
    title: 'De Escala a Escena',
    description:
      'Una tienda online puede utilizar Escena para crear demostraciones, lanzamientos y variaciones publicitarias de sus productos.',
  },
  {
    title: 'De Escena a Pulso',
    description:
      'Las piezas audiovisuales producidas para campañas pueden integrarse en el calendario y la publicación habitual de redes.',
  },
  {
    title: 'De Territorio a Impulso',
    description:
      'Si la auditoría local revela que la web no representa bien el negocio o dificulta la conversión, puede ser necesario un relanzamiento más amplio.',
  },
];

export const homeFaqs = [
  {
    question: '¿Qué diferencia hay entre estas soluciones y los servicios tradicionales?',
    answer:
      'Un servicio tradicional suele centrarse en una pieza: una web, unas publicaciones o un vídeo. Las soluciones de Gomgora agrupan tareas relacionadas alrededor de un momento y un objetivo del negocio.',
  },
  {
    question: '¿Puedo contratar una sola solución?',
    answer:
      'Sí. No es obligatorio combinar servicios. Si detectamos una dependencia importante, la explicaremos y podremos plantear el trabajo por fases.',
  },
  {
    question: '¿Cómo sé qué solución necesito?',
    answer:
      'No tienes que decidirlo antes de contactar. El diagnóstico inicial sirve para revisar el punto de partida y recomendar una prioridad.',
  },
  {
    question: '¿Trabajáis únicamente con empresas de Sevilla?',
    answer:
      'Sevilla capital y provincia son nuestra zona principal. También podemos desarrollar proyectos a distancia cuando no requieren una presencia local continuada.',
  },
  {
    question: '¿Gomgora Impulso sirve únicamente para negocios nuevos?',
    answer:
      'No. También está pensado para empresas existentes que necesitan renovar su identidad, web, presencia en Google y comunicación dentro de un relanzamiento coordinado.',
  },
  {
    question: '¿Escala sirve para mejorar una tienda que ya está funcionando?',
    answer:
      'Escala está orientado principalmente a tiendas nuevas que empiezan desde cero. Un ecommerce con historial, integraciones y pedidos necesita primero una auditoría y un alcance específico.',
  },
  {
    question: '¿Pulso puede contratarse solo durante un mes?',
    answer:
      'Pulso se plantea como un plan anual porque la estrategia de contenidos necesita continuidad. Las condiciones de pago, renovación, pausa o cancelación deberán figurar en la propuesta.',
  },
  {
    question: '¿Territorio es adecuado para cualquier empresa?',
    answer:
      'No. Su alcance base está dirigido a negocios con un establecimiento real abierto al público. Los negocios sin local visible o con varias ubicaciones requieren una valoración específica.',
  },
  {
    question: '¿Escena incluye la gestión de anuncios?',
    answer:
      'No. Escena crea los vídeos y sus variaciones para campañas, pero no configura, publica ni optimiza los anuncios. La inversión publicitaria tampoco está incluida.',
  },
  {
    question: '¿Garantizáis contactos, primeras posiciones o ventas?',
    answer:
      'No. Sería poco serio garantizar resultados que también dependen del mercado, la demanda, la competencia, la ubicación, la oferta, el presupuesto y la capacidad comercial del negocio. Sí definimos el trabajo, medimos lo que sea posible y explicamos los resultados con transparencia.',
  },
  {
    question: '¿Cuál es el primer paso?',
    answer:
      'Solicitar un diagnóstico. Revisaremos el punto de partida y, si Gomgora puede ayudar, prepararemos una propuesta con alcance, plazos, responsabilidades y presupuesto.',
  },
];
