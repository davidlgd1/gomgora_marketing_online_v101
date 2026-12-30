import type { workshopPhotos } from './demo';

export type ServiceKey = 'impulso' | 'escala' | 'pulso' | 'territorio' | 'escena';

export interface Service {
  key: ServiceKey;
  name: string;
  descriptor: string;
  shortName: string;
  href: string;
  color: string;
  colorHex: string;
  need: string;
  description: string;
  public: string;
  objective: string;
  duration: string;
  problem: string;
  ctaPrimary: string;
  ctaSecondary: string;
  related: { key: ServiceKey; reason: string }[];
  titleEnding: string;
  introduction: string;
  scope: string;
  deliverables: { title: string; description: string }[];
  highlights: string[];
  phases: {
    number: string;
    title: string;
    description: string;
    example: string;
    photo: keyof typeof workshopPhotos;
  }[];
  faqs: { question: string; answer: string }[];
  seo: {
    title: string;
    description: string;
    imageAlt: string;
    keywords: string[];
  };
  blocks: string[];
}

export const services: Record<ServiceKey, Service> = {
  impulso: {
    key: 'impulso',
    name: 'Gomgora Impulso',
    descriptor: 'Diseño web y lanzamiento',
    shortName: 'Impulso',
    href: '/soluciones/impulso-lanzamiento-digital/',
    color: 'impulso',
    colorHex: '#6C4DFF',
    need: 'Quiero crear o renovar mi web',
    description: 'Diseñamos tu web, preparamos tu perfil de Google y organizamos la campaña de lanzamiento. Seguimos contigo durante los primeros 90 días.',
    public: 'Negocios que abren o quieren renovar su imagen.',
    objective: 'Presentar tu negocio y facilitar que te contacten.',
    duration: '90 días',
    problem:
      'Para negocios que van a abrir o necesitan renovar su imagen porque su web ya no refleja lo que hacen.',
    ctaPrimary: 'Pedir presupuesto',
    ctaSecondary: 'Ver qué incluye',
    related: [
      { key: 'pulso', reason: 'Mantén tus redes al día después del lanzamiento.' },
      { key: 'territorio', reason: 'Sigue cuidando tu ficha y tus reseñas en Google.' },
    ],
    titleEnding: 'y lanzamiento',
    introduction: 'Creamos o renovamos tu web, preparamos tu perfil de Google y lanzamos una campaña para dar a conocer tu negocio.',
    scope: 'La inversión en anuncios se paga aparte, directamente a la plataforma.',
    deliverables: [
      { title: 'Tu marca y tu web', description: 'Adaptamos tu imagen y diseñamos una web que explica qué haces y facilita que te contacten.' },
      { title: 'Tu negocio en Google', description: 'Preparamos tu perfil con fotos, vídeos y datos de contacto. Te enseñamos a pedir reseñas a tus clientes.' },
      { title: 'Campaña de apertura', description: 'Preparamos los anuncios para tu zona y revisamos las consultas que llegan durante los primeros 90 días.' },
    ],
    highlights: [
      'Diseño o adaptación de los elementos básicos de tu marca',
      'Página web rápida y orientada a captar contactos',
      'Preparación u optimización del Perfil de Empresa de Google',
      'Fotografías y vídeos iniciales',
      'Campaña inaugural',
      'Sistema para solicitar las primeras reseñas reales',
      'Anuncios dirigidos a las personas de tu zona',
      'Seguimiento y optimización durante 90 días',
    ],
    phases: [
      {
        number: '01',
        title: 'Definimos el lanzamiento',
        description: 'Acordamos a quién quieres llegar, qué servicios destacar y cuándo presentar el negocio.',
        example: 'El taller quiere aceptar encargos de vajillas. Destacamos las colecciones y el formulario de contacto.',
        photo: 'interior',
      },
      {
        number: '02',
        title: 'Preparamos la web y el perfil',
        description: 'Diseñamos la web y adaptamos los textos, las fotos y los datos de contacto para Google.',
        example: 'Fotografiamos las piezas y explicamos cómo elegir el acabado y pedir un presupuesto.',
        photo: 'coleccion',
      },
      {
        number: '03',
        title: 'Anunciamos la apertura',
        description: 'Publicamos la web y activamos la campaña para las personas de tu zona.',
        example: 'El anuncio de apertura lleva a la página donde se pueden encargar las piezas.',
        photo: 'fachada',
      },
      {
        number: '04',
        title: 'Revisamos las consultas',
        description: 'Durante los primeros 90 días analizamos las visitas, las consultas y las reseñas para decidir qué mejorar.',
        example: 'Si se repiten las dudas sobre los plazos, los explicamos junto al formulario de encargos.',
        photo: 'artesana',
      },
    ],
    faqs: [
      {
        question: '¿Impulso es solo para negocios nuevos?',
        answer:
          'No. También está pensado para empresas existentes que necesitan renovar y relanzar su presencia digital.',
      },
      {
        question: '¿Incluye el diseño de la página web?',
        answer:
          'Sí. Diseñamos la web para presentar tu oferta a tus clientes y facilitar que te llamen o pidan presupuesto.',
      },
      {
        question: '¿Incluye un logotipo?',
        answer:
          'Podemos crear o adaptar los elementos básicos de tu marca según lo que acordemos. Elegir un nombre o desarrollar toda la identidad de marca se presupuesta aparte.',
      },
      {
        question: '¿La publicidad está incluida?',
        answer:
          'La configuración y gestión de la campaña geolocalizada forman parte del alcance cuando así se especifique. La inversión publicitaria se paga aparte directamente a la plataforma.',
      },
      {
        question: '¿Garantizáis contactos o ventas?',
        answer:
          'No. Creamos y mejoramos el sistema de lanzamiento, pero los resultados dependen también de la oferta, la demanda, el presupuesto, la reputación y la respuesta comercial del negocio.',
      },
      {
        question: '¿Conseguiréis nuestras primeras reseñas?',
        answer:
          'Implantamos un sistema para solicitarlas a clientes reales. No garantizamos una cantidad ni utilizamos reseñas falsas.',
      },
      {
        question: '¿Qué ocurre después de los 90 días?',
        answer:
          'Entregamos una revisión y recomendaciones. El negocio puede continuar de forma autónoma o contratar una solución de mantenimiento, contenidos, posicionamiento local o vídeo.',
      },
      {
        question: '¿Puede contratarse solamente la web?',
        answer:
          'Sí, puede valorarse un proyecto específico de diseño web. Impulso está recomendado cuando el negocio necesita coordinar varias áreas para un lanzamiento o relanzamiento.',
      },
      {
        question: '¿Trabajáis únicamente con empresas de Sevilla?',
        answer:
          'Sevilla y su provincia son el área principal de Gomgora. También pueden estudiarse proyectos de otras zonas cuando la colaboración a distancia sea viable.',
      },
      {
        question: '¿Cuánto cuesta Gomgora Impulso?',
        answer:
          'El precio depende del estado de la marca, el número de páginas, la producción visual y el alcance de la campaña. Después del diagnóstico se entrega una propuesta con tareas, calendario y costes separados, incluida la inversión publicitaria recomendada.',
      },
    ],
    seo: {
      title: 'Lanzamiento digital y diseño web en Sevilla | Gomgora',
      imageAlt: 'Gomgora Impulso. Diseño web y lanzamiento digital. El ordenador sonríe entre dos ventanas de diseño y un cursor.',
      description:
        'Lanzamos o renovamos la presencia digital de tu negocio: identidad, web, Google, contenidos, publicidad local y seguimiento durante 90 días.',
      keywords: [
        'lanzamiento digital',
        'diseño web Sevilla',
        'lanzamiento de negocios',
        'marketing para nuevos negocios',
        'relanzamiento digital',
        'presencia digital para empresas',
        'publicidad local Sevilla',
      ],
    },
    blocks: [
      'Conectar web, Google, contenido y publicidad en un único sistema de lanzamiento',
      'Identidad visual esencial adaptada al punto de partida',
      'Web corporativa optimizada para captar contactos',
      'Perfil de Empresa de Google preparado u optimizado',
      'Fotografías y vídeos iniciales del negocio',
      'Campaña inaugural coordinada',
      'Publicidad geolocalizada con presupuesto aparte',
      'Sistema para conseguir las primeras reseñas reales',
      'Seguimiento y optimización durante 90 días',
    ],
  },
  escala: {
    key: 'escala',
    name: 'Gomgora Escala',
    descriptor: 'Tiendas online',
    shortName: 'Escala',
    href: '/soluciones/escala-tiendas-online/',
    color: 'escala',
    colorHex: '#3178FF',
    need: 'Quiero vender por internet',
    description: 'Creamos tu tienda online, normalmente con WooCommerce. Organizamos el catálogo, configuramos los pagos y los envíos y probamos el proceso de compra.',
    public: 'Comercios que empiezan a vender por internet.',
    objective: 'Recibir pedidos y cobrar desde tu tienda.',
    duration: '90 días',
    problem:
      'Para comercios que empiezan a vender por internet y quieren que sus clientes puedan hacer un pedido completo desde el móvil.',
    ctaPrimary: 'Pedir presupuesto',
    ctaSecondary: 'Ver qué incluye',
    related: [
      { key: 'escena', reason: 'Enseña cómo se usa cada producto en su ficha.' },
      { key: 'pulso', reason: 'Presenta las novedades y lleva a tus seguidores a la tienda.' },
    ],
    titleEnding: 'online',
    introduction: 'Creamos tu primera tienda online. Preparamos las fichas de producto, configuramos los pagos y los envíos y probamos la compra antes de abrir.',
    scope: 'Configuramos los métodos de pago acordados. Tú abres las cuentas y pagas las comisiones de cada plataforma.',
    deliverables: [
      { title: 'Catálogo de productos', description: 'Ordenamos los productos por categorías y preparamos las fichas con fotos, descripciones y opciones de compra.' },
      { title: 'Carrito, pagos y envíos', description: 'Diseñamos la tienda, normalmente con WooCommerce. Configuramos impuestos, formas de pago y gastos de envío.' },
      { title: 'Apertura y seguimiento', description: 'Probamos pedidos desde el móvil y el ordenador. Tras abrir, revisamos dónde se interrumpe la compra y hacemos ajustes.' },
    ],
    highlights: [
      'Diagnóstico del producto, el público y el modelo de venta',
      'Organización del catálogo por categorías',
      'Diseño de la experiencia de compra',
      'Desarrollo de la tienda con WooCommerce como opción principal',
      'Configuración de pagos, impuestos y envíos',
      'Fichas de producto y contenidos esenciales',
      'Preparación de la tienda para que los buscadores puedan leer e indexar sus páginas',
      'Medición de los pasos de la compra, desde la ficha hasta el pago',
      'Lanzamiento',
      'Mejoras durante los 90 días posteriores a la apertura',
    ],
    phases: [
      {
        number: '01',
        title: 'Revisamos qué vas a vender',
        description: 'Estudiamos los productos, los márgenes y las zonas de envío. Acordamos qué debe estar listo para abrir la tienda.',
        example: 'El taller quiere vender tazas por unidad y permitir que los clientes las recojan allí.',
        photo: 'interior',
      },
      {
        number: '02',
        title: 'Ordenamos el catálogo',
        description: 'Agrupamos los productos y diseñamos el recorrido desde la primera visita hasta el pago.',
        example: 'Reunimos las tazas en una categoría y mostramos sus tres acabados en una sola ficha.',
        photo: 'coleccion',
      },
      {
        number: '03',
        title: 'Montamos la tienda',
        description: 'Preparamos las fichas para los buscadores, configuramos los pagos y los envíos y dejamos lista la medición de pedidos.',
        example: 'Al elegir el acabado coral, el comprador ve la foto de esa taza y puede añadirla al carrito.',
        photo: 'taza-coral',
      },
      {
        number: '04',
        title: 'Probamos y abrimos',
        description: 'Hacemos pedidos de prueba, comprobamos los avisos y corregimos los errores antes de publicar.',
        example: 'Probamos la recogida en el taller y comprobamos que el pedido se confirma sin gastos de envío.',
        photo: 'fachada',
      },
      {
        number: '05',
        title: 'Mejoramos la compra',
        description: 'Durante los 90 días siguientes revisamos en qué paso se detienen los compradores y ajustamos la tienda.',
        example: 'Si los compradores dudan al elegir el envío, mostramos las opciones antes de llegar al pago.',
        photo: 'taza-bosque',
      },
    ],
    faqs: [
      {
        question: '¿Escala sirve para una tienda que ya está funcionando?',
        answer:
          'Escala está pensado para tiendas nuevas. Si ya vendes por internet, revisamos cómo conservar tus enlaces, productos, clientes y pedidos. Presupuestamos el traslado o las mejoras por separado.',
      },
      {
        question: '¿Qué plataforma utilizáis?',
        answer:
          'WooCommerce es la plataforma principal de Escala. Si el proyecto no encaja, lo indicaremos antes de presupuestar.',
      },
      {
        question: '¿Por qué WooCommerce?',
        answer:
          'Permite gestionar productos, pedidos, pagos, envíos e impuestos dentro de un ecosistema flexible. Esa flexibilidad exige controlar extensiones, alojamiento y mantenimiento.',
      },
      {
        question: '¿Podré gestionar la tienda?',
        answer:
          'Sí. Te enseñamos a realizar las tareas que acordemos y te dejamos una guía para gestionar productos, existencias, pedidos, cupones y contenidos.',
      },
      {
        question: '¿Incluye los métodos de pago?',
        answer:
          'Incluye la configuración de las pasarelas especificadas. Las cuentas, verificaciones y comisiones corresponden al cliente.',
      },
      {
        question: '¿Incluye los gastos de publicidad?',
        answer:
          'No. Cualquier inversión publicitaria se abonará directamente a la plataforma y aparecerá separada del coste de creación.',
      },
      {
        question: '¿Garantizáis ventas?',
        answer:
          'No. Construimos y mejoramos el canal, pero las ventas dependen de producto, precio, demanda, tráfico, confianza, logística y atención.',
      },
      {
        question: '¿Qué ocurre después de los 90 días?',
        answer:
          'Entregamos recomendaciones y el cliente puede continuar de forma autónoma o contratar mantenimiento, contenidos, SEO o publicidad.',
      },
      {
        question: '¿La tienda será rápida y segura?',
        answer:
          'Se aplicarán buenas prácticas y se realizarán comprobaciones sobre la configuración final. El rendimiento y la seguridad también dependen del alojamiento, las extensiones y el mantenimiento continuado.',
      },
      {
        question: '¿Trabajáis solo en Sevilla?',
        answer:
          'Sevilla y su provincia son el área principal de Gomgora. Los proyectos ecommerce también pueden desarrollarse a distancia cuando la colaboración sea viable.',
      },
      {
        question: '¿Cuánto cuesta Gomgora Escala?',
        answer:
          'Depende del catálogo, las variantes, el diseño, las pasarelas, los envíos y las integraciones. Después del diagnóstico se entrega un presupuesto con costes externos separados.',
      },
    ],
    seo: {
      title: 'Crear una tienda online en Sevilla | Gomgora Escala',
      imageAlt: 'Gomgora Escala. Tiendas online. El ordenador guiña un ojo entre una ficha de producto, una bolsa y un carrito de compra.',
      description:
        'Creamos tu tienda online en WooCommerce desde cero: estrategia, catálogo, diseño, pagos, SEO, lanzamiento y optimización durante 90 días.',
      keywords: [
        'crear tienda online Sevilla',
        'diseño tiendas online Sevilla',
        'tienda WooCommerce Sevilla',
        'desarrollo ecommerce',
        'agencia ecommerce Sevilla',
        'tienda online profesional',
      ],
    },
    blocks: [
      'Revisar el modelo comercial antes de instalar la tienda',
      'Arquitectura de categorías para que el cliente encuentre sin conocer la estructura',
      'Experiencia de compra diseñada primero para móvil',
      'WooCommerce configurado con extensiones limitadas y permisos adecuados',
      'Fichas de producto capaces de resolver dudas reales',
      'Pagos y envíos configurados y probados',
      'Páginas de confianza: legales, devoluciones, preguntas frecuentes',
      'SEO técnico y datos estructurados desde el inicio',
      'Medición del embudo para detectar fricción',
      'Optimización durante los primeros 90 días',
    ],
  },
  pulso: {
    key: 'pulso',
    name: 'Gomgora Pulso',
    descriptor: 'Gestión de redes sociales',
    shortName: 'Pulso',
    href: '/soluciones/pulso-redes-sociales/',
    color: 'pulso',
    colorHex: '#FF6257',
    need: 'Quiero mantener mis redes al día',
    description: 'Planificamos, redactamos y publicamos contenido en tus redes cada mes. Tú revisas las publicaciones antes de que salgan.',
    public: 'Empresas que necesitan publicar con regularidad.',
    objective: 'Mostrar tus productos, novedades y trabajo diario.',
    duration: '12 meses',
    problem:
      'Para empresas que tienen novedades y trabajos que enseñar, pero poco tiempo para mantener las redes al día.',
    ctaPrimary: 'Pedir presupuesto',
    ctaSecondary: 'Ver qué incluye',
    related: [
      { key: 'escena', reason: 'Prepara más versiones de un vídeo para una campaña.' },
      { key: 'territorio', reason: 'Mantén al día también tu perfil en Google Maps.' },
    ],
    titleEnding: 'redes sociales',
    introduction: 'Decidimos contigo qué contar cada mes. Preparamos los textos, las imágenes y los vídeos, y los publicamos cuando nos das el visto bueno.',
    scope: 'Si quieres que también respondamos a mensajes y comentarios o gestionemos tus anuncios, lo presupuestamos aparte.',
    deliverables: [
      { title: 'Calendario mensual', description: 'Definimos el estilo de tus redes y organizamos cada mes los temas, las fechas y los formatos.' },
      { title: 'Publicaciones y vídeos', description: 'Redactamos textos y creamos diseños, carruseles, historias y vídeos breves para las redes que elijas.' },
      { title: 'Publicación e informes', description: 'Publicamos lo que apruebas. Recibes un informe mensual y cada trimestre ajustamos el plan.' },
    ],
    highlights: [
      'Auditoría inicial de la presencia en redes',
      'Plan anual de temas y estilo de comunicación',
      'Sistema visual para redes',
      'Planificación mensual con calendario de publicaciones',
      'Textos para cada red social',
      'Diseño de publicaciones, carruseles e historias',
      'Vídeos breves de estilo natural cada mes',
      'Adaptación a las redes contratadas',
      'Revisión contigo y programación de las publicaciones',
      'Informe mensual con resultados y próximos pasos',
      'Revisión estratégica trimestral',
    ],
    phases: [
      {
        number: '01',
        title: 'Recogemos tus novedades',
        description: 'Reunimos fotos, preguntas frecuentes, próximos eventos y productos que quieras destacar.',
        example: 'El taller nos enseña una nueva colección y nos pasa las fechas de sus cursos.',
        photo: 'artesana',
      },
      {
        number: '02',
        title: 'Organizamos el mes',
        description: 'Repartimos los temas en el calendario y elegimos el formato más adecuado para cada uno.',
        example: 'Reservamos un día para presentar la colección y otro para preguntar qué acabado gusta más.',
        photo: 'coleccion',
      },
      {
        number: '03',
        title: 'Creamos las publicaciones',
        description: 'Escribimos los textos, diseñamos las imágenes y editamos los vídeos acordados.',
        example: 'Preparamos un carrusel que enseña cómo se pinta la taza, desde el primer trazo.',
        photo: 'pincel',
      },
      {
        number: '04',
        title: 'Revisas los borradores',
        description: 'Te enseñamos los contenidos para que confirmes los datos y nos indiques los cambios antes de publicar.',
        example: 'La artesana comprueba los colores y confirma qué tazas estarán disponibles.',
        photo: 'taza-coral',
      },
      {
        number: '05',
        title: 'Programamos y publicamos',
        description: 'Publicamos las piezas aprobadas en las fechas y redes acordadas.',
        example: 'La publicación del curso muestra la entrada del taller para que los asistentes la reconozcan.',
        photo: 'fachada',
      },
      {
        number: '06',
        title: 'Revisamos la respuesta',
        description: 'Analizamos cada mes cómo responde el público. Cada trimestre revisamos los temas y formatos del plan anual.',
        example: 'Si llegan preguntas sobre los acabados, dedicamos el próximo vídeo a enseñar las diferencias.',
        photo: 'taza-bosque',
      },
    ],
    faqs: [
      {
        question: '¿Pulso tiene permanencia?',
        answer:
          'Sí. Está planteado como un programa anual porque necesita continuidad, ciclos mensuales y revisiones trimestrales.',
      },
      {
        question: '¿Por qué contratar un año?',
        answer:
          'Un año permite trabajar temporadas diferentes, acumular aprendizaje y construir una identidad reconocible. Las condiciones de renovación y cancelación se especificarán en el contrato.',
      },
      {
        question: '¿Incluye vídeos?',
        answer:
          'Sí. Cada mes se incluyen algunos vídeos UGC. Su cantidad, duración y nivel de producción se concretarán en el plan.',
      },
      {
        question: '¿Los vídeos pueden utilizar avatares virtuales?',
        answer:
          'Sí, cuando el formato encaje y el alcance lo incluya. No se utilizarán para fabricar testimonios ni suplantar personas.',
      },
      {
        question: '¿Respondéis comentarios y mensajes?',
        answer:
          'No dentro del alcance base. Pulso incluye estrategia, producción y publicación. La gestión de la comunidad deberá contratarse aparte.',
      },
      {
        question: '¿Gestionáis publicidad?',
        answer:
          'No dentro del alcance base. Las campañas y la inversión publicitaria se presupuestan por separado.',
      },
      {
        question: '¿En qué redes publicáis?',
        answer:
          'Se eligen según el público y los recursos del negocio. La propuesta indicará redes, formatos y adaptaciones incluidas.',
      },
      {
        question: '¿Tengo que enviar fotografías?',
        answer:
          'El material real aporta autenticidad. Podemos trabajar con recursos del cliente y con la producción incluida. Las sesiones adicionales se presupuestan aparte.',
      },
      {
        question: '¿Garantizáis seguidores o ventas?',
        answer:
          'No. No utilizamos seguidores artificiales ni garantizamos resultados comerciales. Trabajamos la calidad, constancia y relación entre contenido y objetivos.',
      },
      {
        question: '¿Qué ocurre al terminar el año?',
        answer:
          'Revisamos la evolución y presentamos recomendaciones. El cliente puede renovar, modificar el plan o finalizar según las condiciones acordadas.',
      },
      {
        question: '¿Trabajáis únicamente en Sevilla?',
        answer:
          'Sevilla y provincia son el área principal de Gomgora. La gestión puede realizarse a distancia si el negocio puede aportar material y mantener el flujo de colaboración.',
      },
    ],
    seo: {
      title: 'Gestión de redes sociales en Sevilla | Gomgora Pulso',
      imageAlt: 'Gomgora Pulso. Gestión de redes sociales. El ordenador sonríe junto a una publicación en el móvil, un corazón y un mensaje.',
      description:
        'Estrategia anual, contenidos, vídeos UGC y publicación mensual para mantener activa y reconocible la presencia de tu empresa en redes.',
      keywords: [
        'gestión de redes sociales Sevilla',
        'agencia redes sociales Sevilla',
        'community manager Sevilla',
        'contenido para redes sociales',
        'gestión Instagram empresas',
        'social media Sevilla',
        'vídeos UGC para redes',
      ],
    },
    blocks: [
      'Auditoría inicial y estrategia anual',
      'Pilares de contenido con función clara',
      'Sistema visual para mantener coherencia sin rigidez',
      'Calendario mensual aprobado con antelación',
      'Producción de copys, diseños y vídeos UGC',
      'Adaptación a las redes contratadas',
      'Publicación y programación con flujos de aprobación',
      'Informe mensual con decisiones, no solo capturas',
      'Revisión estratégica trimestral',
    ],
  },
  territorio: {
    key: 'territorio',
    name: 'Gomgora Territorio',
    descriptor: 'Posicionamiento local en Google',
    shortName: 'Territorio',
    href: '/soluciones/territorio-seo-local/',
    color: 'territorio',
    colorHex: '#45B978',
    need: 'Quiero que encuentren mi local en Google',
    description: 'Actualizamos tu Perfil de Empresa de Google, revisamos cómo aparece tu local en Google Maps y te ayudamos a gestionar las reseñas.',
    public: 'Negocios con un local abierto al público.',
    objective: 'Facilitar que quienes buscan cerca puedan encontrarte, llamarte o llegar a tu local.',
    duration: '12 meses',
    problem:
      'Para negocios con local abierto al público que quieren corregir horarios, mejorar las fotos y atender las reseñas en Google.',
    ctaPrimary: 'Pedir presupuesto',
    ctaSecondary: 'Ver qué incluye',
    related: [
      { key: 'impulso', reason: 'Renueva la web a la que llegan tus visitas desde Google.' },
      { key: 'pulso', reason: 'Comparte lo que ocurre en tu local con tus seguidores.' },
    ],
    titleEnding: 'local en Google',
    introduction: 'Ponemos al día tu ficha de Google y tu web para que quien busca cerca pueda ver tus horarios, llamarte y llegar a tu local.',
    scope: 'El plan cubre un local abierto al público. Si tienes varias sedes, preparamos una propuesta específica.',
    deliverables: [
      { title: 'Google Maps y tu ficha', description: 'Revisamos accesos, categorías, horarios y servicios. Actualizamos las fotos y la información del establecimiento.' },
      { title: 'Reseñas y respuestas', description: 'Te ayudamos a pedir opiniones a clientes reales y a responderlas según el volumen y el criterio acordados.' },
      { title: 'Tu web y las búsquedas locales', description: 'Mejoramos las páginas de tu web relacionadas con la zona y revisamos cada mes las llamadas, visitas y solicitudes de ruta.' },
    ],
    highlights: [
      'Revisión de cómo aparece tu negocio en las búsquedas locales',
      'Comprobación de quién tiene acceso a tu perfil de Google',
      'Actualización de horarios y datos de contacto',
      'Categorías y servicios organizados',
      'Fotografías y presencia visual',
      'Publicaciones y novedades del negocio',
      'Estrategia de reseñas reales',
      'Respuestas a las reseñas de tus clientes',
      'Gestión de reputación e incidencias',
      'SEO local de la página web',
      'Contenido local útil',
      'Coherencia de nombre, dirección y teléfono',
      'Análisis de competidores locales',
      'Medición e informe mensual',
    ],
    phases: [
      {
        number: '01',
        title: 'Revisamos la información',
        description: 'Comprobamos accesos, teléfono, dirección y horarios en tu web y en tu Perfil de Empresa de Google.',
        example: 'Revisamos que la ubicación del mapa coincida con la puerta azul del taller.',
        photo: 'fachada',
      },
      {
        number: '02',
        title: 'Mostramos lo que ofreces',
        description: 'Actualizamos los servicios, las fotos y el contenido local de tu web para responder a búsquedas concretas.',
        example: 'Explicamos que el taller ofrece cursos de cerámica además de vender piezas.',
        photo: 'interior',
      },
      {
        number: '03',
        title: 'Cuidamos las reseñas',
        description: 'Acordamos cómo solicitar opiniones y cómo responder a las dudas o incidencias de los clientes.',
        example: 'Después de entregar una pieza, la artesana puede compartir el enlace para dejar una reseña.',
        photo: 'artesana',
      },
      {
        number: '04',
        title: 'Revisamos las visitas',
        description: 'Cada mes analizamos cómo te encuentran. Al final del año revisamos la evolución y proponemos las siguientes mejoras.',
        example: 'Si se repiten las llamadas sobre la recogida de pedidos, añadimos esa información a la ficha.',
        photo: 'coleccion',
      },
    ],
    faqs: [
      {
        question: '¿Podéis garantizar que apareceré el primero?',
        answer:
          'No. Google utiliza relevancia, distancia y popularidad, además de otros sistemas. Trabajamos los elementos que pueden mejorarse, pero no controlamos la ubicación del usuario ni todos los factores.',
      },
      {
        question: '¿Territorio sirve para empresas sin establecimiento?',
        answer:
          'El producto base está diseñado para negocios con local abierto al público. Los negocios de área de servicio necesitarán otra configuración y un alcance específico.',
      },
      {
        question: '¿Necesitáis mi contraseña?',
        answer:
          'No. El negocio debe conservar la propiedad principal e invitar a Gomgora mediante los roles disponibles.',
      },
      {
        question: '¿Conseguiréis reseñas para mi negocio?',
        answer:
          'Implantamos un proceso para solicitar opiniones a clientes reales. No compramos reseñas ni garantizamos una cantidad o puntuación.',
      },
      {
        question: '¿Podéis eliminar una reseña negativa?',
        answer:
          'Solo Google puede retirarla. Podemos reportarla si parece infringir sus políticas y preparar una respuesta profesional.',
      },
      {
        question: '¿Respondéis todas las reseñas?',
        answer:
          'El plan incluirá un volumen y un protocolo. Las opiniones sensibles pueden necesitar aprobación del negocio.',
      },
      {
        question: '¿Incluye mejoras en la web?',
        answer:
          'Sí, Territorio incluye SEO local en la web dentro de un alcance mensual. Un rediseño completo se presupuestará aparte.',
      },
      {
        question: '¿Incluye publicaciones?',
        answer:
          'Puede incluir publicaciones en el Perfil de Empresa. La cantidad y el calendario deben definirse antes de cerrar el plan.',
      },
      {
        question: '¿Tiene permanencia?',
        answer:
          'Territorio se ofrece como plan anual porque la reputación, el contenido y la visibilidad local necesitan continuidad.',
      },
      {
        question: '¿Qué ocurre al terminar el año?',
        answer:
          'Entregamos una revisión anual y recomendaciones. El cliente podrá renovar o finalizar según las condiciones acordadas.',
      },
      {
        question: '¿Trabajáis varias ubicaciones?',
        answer:
          'El alcance base cubre un establecimiento. Las empresas con varias sedes necesitan una propuesta específica.',
      },
      {
        question: '¿Cuánto cuesta?',
        answer:
          'Depende del estado del perfil, la reputación, la web, el volumen de reseñas y el contenido necesario. Después de la auditoría se presenta un alcance anual.',
      },
    ],
    seo: {
      title: 'SEO local y Google Maps en Sevilla | Gomgora Territorio',
      imageAlt: 'Gomgora Territorio. Posicionamiento local en Google. El ordenador sobre un mapa con un marcador de ubicación y estrellas de reseñas.',
      description:
        'Plan anual de SEO local para negocios con establecimiento: Perfil de Google, web, reseñas, reputación, contenido y seguimiento.',
      keywords: [
        'SEO local Sevilla',
        'posicionamiento Google Maps Sevilla',
        'gestión Perfil de Empresa Google',
        'reputación online',
        'gestión de reseñas',
        'posicionamiento local para negocios',
      ],
    },
    blocks: [
      'Auditoría completa del ecosistema local',
      'Coherencia de NAP y datos en canales',
      'Optimización del Perfil de Empresa de Google',
      'Sistema de reseñas reales con protocolo',
      'Respuestas a reseñas con criterio',
      'Mejoras SEO en la web dentro del alcance',
      'Contenido local útil sin páginas duplicadas',
      'Análisis de competidores locales',
      'Informe mensual y revisión trimestral',
    ],
  },
  escena: {
    key: 'escena',
    name: 'Gomgora Escena',
    descriptor: 'Vídeos para redes y anuncios',
    shortName: 'Escena',
    href: '/soluciones/escena-videos-ugc/',
    color: 'escena',
    colorHex: '#F6B73C',
    need: 'Quiero vídeos para mis productos o anuncios',
    description: 'Escribimos el guion y producimos vídeos con personas o avatares para enseñar cómo funciona un producto, explicar un servicio o anunciar una oferta.',
    public: 'Marcas que necesitan vídeos para redes o campañas.',
    objective: 'Mostrar lo que vendes en vídeos cortos y probar distintos mensajes.',
    duration: 'Puntual o mensual',
    problem:
      'Para marcas que quieren mostrar un producto en uso, presentar una oferta o probar varias versiones de un anuncio.',
    ctaPrimary: 'Pedir presupuesto',
    ctaSecondary: 'Ver qué incluye',
    related: [
      { key: 'pulso', reason: 'Integra los vídeos en un calendario de publicaciones.' },
      { key: 'escala', reason: 'Crea una tienda donde comprar lo que enseñas en los vídeos.' },
    ],
    titleEnding: 'redes y anuncios',
    introduction: 'Escribimos el guion y producimos vídeos con personas o avatares para enseñar un producto, explicar un servicio o anunciar una oferta.',
    scope: 'Entregamos los vídeos listos para usar. La publicación y la gestión de campañas quedan fuera de este servicio.',
    deliverables: [
      { title: 'Idea y guion', description: 'Elegimos el mensaje, escribimos el guion y preparamos los planos que hacen falta para contar la historia.' },
      { title: 'Grabación y edición', description: 'Elegimos contigo quién aparece en pantalla. Producimos el vídeo con personas, avatares o una combinación de ambos.' },
      { title: 'Versiones para cada canal', description: 'Adaptamos el montaje, la duración y el formato. Puedes probar distintas entradas y cierres en tus anuncios.' },
    ],
    highlights: [
      'Revisión del público y el objetivo de la campaña',
      'Conceptos creativos',
      'Guiones con una introducción, una demostración y una invitación a actuar',
      'Plan de escenas y planos',
      'Selección de personas, avatares o ambos',
      'Producción y edición',
      'Versiones del vídeo para probar distintos anuncios',
      'Adaptaciones por formato y canal',
      'Revisión y entrega organizada',
    ],
    phases: [
      {
        number: '01',
        title: 'Definimos el encargo',
        description: 'Acordamos qué vas a anunciar, a quién va dirigido el vídeo, dónde se verá y cuándo lo necesitas.',
        example: 'El taller quiere presentar sus nuevas tazas en un vídeo vertical para redes.',
        photo: 'coleccion',
      },
      {
        number: '02',
        title: 'Elegimos el enfoque',
        description: 'Proponemos cómo enseñar el producto, quién lo presenta y qué versiones conviene preparar.',
        example: 'Elegimos empezar con un primer plano del pincel para mostrar el trabajo a mano.',
        photo: 'pincel',
      },
      {
        number: '03',
        title: 'Escribimos el guion',
        description: 'Preparamos el texto y los planos y te indicamos qué materiales necesitamos para producir la pieza.',
        example: 'El guion pasa del primer trazo a la taza acabada y termina con una invitación a elegir color.',
        photo: 'taza-azul',
      },
      {
        number: '04',
        title: 'Producimos el vídeo',
        description: 'Grabamos o generamos las escenas previstas y preparamos un primer montaje.',
        example: 'Combinamos planos de la artesana en el taller con detalles de la taza.',
        photo: 'artesana',
      },
      {
        number: '05',
        title: 'Revisas el montaje',
        description: 'Te enviamos el borrador para que compruebes los detalles y nos indiques los cambios acordados.',
        example: 'El taller revisa que se aprecie bien el tono coral y confirma el texto del cierre.',
        photo: 'taza-coral',
      },
      {
        number: '06',
        title: 'Adaptamos las versiones',
        description: 'A partir del montaje aprobado preparamos las variantes y los formatos incluidos en tu propuesta.',
        example: 'Una versión empieza con la taza terminada y otra con el proceso de pintarla.',
        photo: 'taza-bosque',
      },
      {
        number: '07',
        title: 'Entregamos los archivos',
        description: 'Organizamos los vídeos por versión y canal para que puedas usarlos o enviarlos a tu agencia.',
        example: 'El taller recibe las versiones identificadas por formato y por el inicio de cada anuncio.',
        photo: 'interior',
      },
    ],
    faqs: [
      {
        question: '¿Trabajáis con personas reales o con avatares?',
        answer:
          'Con ambos. Elegimos personas, avatares o una combinación según el objetivo, el público, el producto, los materiales y los derechos de la campaña.',
      },
      {
        question: '¿Puedo contratar solo una campaña?',
        answer:
          'Sí. Escena dispone de packs puntuales para lanzamientos, promociones, anuncios de producto y otras necesidades concretas.',
      },
      {
        question: '¿Ofrecéis un servicio mensual?',
        answer:
          'Sí. Los planes mensuales permiten producir contenido de forma recurrente y renovar las creatividades con nuevos conceptos y variaciones.',
      },
      {
        question: '¿Gestionáis los anuncios?',
        answer:
          'No dentro de Escena. Entregamos vídeos y variaciones preparados para campañas, pero no configuramos, publicamos ni optimizamos los anuncios. La inversión publicitaria tampoco está incluida.',
      },
      {
        question: '¿Qué diferencia hay entre un vídeo y una variación?',
        answer:
          'Una variación cambia una parte del vídeo aprobado, como la primera frase, el cierre o la duración. Una idea distinta necesita otro guion y cuenta como un vídeo nuevo.',
      },
      {
        question: '¿Podéis crear un avatar para mi marca?',
        answer:
          'Podemos valorar un avatar propio o utilizar opciones disponibles según la campaña. La personalización, la voz, los idiomas y los derechos se detallarán en la propuesta.',
      },
      {
        question: '¿Necesito enviar el producto?',
        answer:
          'Si el vídeo debe mostrar o utilizar un producto físico, normalmente necesitaremos una muestra o material real suficiente. La propuesta indicará el envío, la custodia y la posible devolución.',
      },
      {
        question: '¿Podéis utilizar a un cliente como testimonio?',
        answer:
          'Sí, si el cliente es real, acepta participar y autoriza el uso de su imagen y experiencia. No convertimos un guion comercial inventado en un supuesto testimonio.',
      },
      {
        question: '¿En qué formatos entregáis los vídeos?',
        answer:
          'Podemos preparar formatos para Reels, Stories, TikTok, Facebook, Shorts, LinkedIn, web o páginas de producto. Los canales, relaciones de aspecto y resoluciones incluidos se especificarán antes de producir.',
      },
      {
        question: '¿Los vídeos garantizan ventas?',
        answer:
          'No. Una buena creatividad puede mejorar la capacidad de comunicar y probar mensajes, pero las ventas dependen también de la oferta, el precio, el público, la web, la inversión y la gestión de la campaña.',
      },
      {
        question: '¿Cuánto tarda la producción?',
        answer:
          'Depende del número de conceptos, el portavoz, los materiales y las revisiones. Cada pack o plan tendrá un calendario definido.',
      },
    ],
    seo: {
      title: 'Vídeos UGC para empresas y anuncios | Gomgora Escena',
      imageAlt: 'Gomgora Escena. Vídeos UGC y avatares. El ordenador lleva gafas de cine junto a una cámara, una claqueta y un reproductor.',
      description:
        'Creamos vídeos UGC con personas y avatares para productos, promociones y campañas. Packs, planes mensuales y variaciones publicitarias.',
      keywords: [
        'vídeos UGC para empresas',
        'creación de vídeos UGC',
        'anuncios UGC',
        'vídeos UGC para marcas',
        'vídeos con avatares virtuales',
        'contenido UGC para redes sociales',
        'vídeos promocionales para empresas',
      ],
    },
    blocks: [
      'Concepto, guion y plan visual antes de grabar',
      'Personas reales, avatares o campañas híbridas',
      'Producción de creatividades para anuncios',
      'Variaciones de gancho, beneficio, duración o CTA',
      'Adaptación a Reels, Stories, Shorts, TikTok, LinkedIn',
      'Lenguaje UGC sin fabricar espontaneidad',
      'Derechos, transparencia y uso responsable',
      'Packs puntuales y planes mensuales',
    ],
  },
};

export const serviceList: Service[] = Object.values(services);

export const serviceKeys: ServiceKey[] = ['impulso', 'escala', 'pulso', 'territorio', 'escena'];
