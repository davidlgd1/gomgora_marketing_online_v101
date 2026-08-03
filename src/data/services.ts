export type ServiceKey = 'impulso' | 'escala' | 'pulso' | 'territorio' | 'escena';

export interface Service {
  key: ServiceKey;
  name: string;
  descriptor: string;
  shortName: string;
  href: string;
  color: string;
  colorHex: string;
  tagline: string;
  description: string;
  public: string;
  objective: string;
  duration: string;
  problem: string;
  ctaPrimary: string;
  ctaSecondary: string;
  related: ServiceKey[];
  highlights: string[];
  phases: { number: string; title: string; description: string; result: string }[];
  faqs: { question: string; answer: string }[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  blocks: string[];
}

export const services: Record<ServiceKey, Service> = {
  impulso: {
    key: 'impulso',
    name: 'Gomgora Impulso',
    descriptor: 'Lanzamiento digital',
    shortName: 'Impulso',
    href: '/soluciones/impulso-lanzamiento-digital/',
    color: 'impulso',
    colorHex: '#6C4DFF',
    tagline: 'Lanzamiento o relanzamiento digital durante 90 días',
    description:
      'Para negocios nuevos y empresas cuya presencia digital se ha quedado atrás. Construimos una base coordinada para salir al mercado o presentarse de nuevo con claridad.',
    public:
      'Negocios locales, profesionales, comercios, empresas con apertura o relanzamiento, marcas con presencia digital inconsistente.',
    objective:
      'Que el negocio no se limite a estrenar una web, sino que disponga de una presencia digital completa y preparada para empezar a generar oportunidades.',
    duration: '90 días',
    problem:
      'Cada canal se trabaja por separado: web sin Google, Google sin reseñas, campaña sin página de destino. El resultado es incoherencia y pérdida de fuerza comercial.',
    ctaPrimary: 'Solicitar diagnóstico Impulso',
    ctaSecondary: 'Ver las fases del programa',
    related: ['pulso', 'territorio'],
    highlights: [
      'Identidad visual esencial según las necesidades del negocio',
      'Página web rápida y orientada a captar contactos',
      'Preparación u optimización del Perfil de Empresa de Google',
      'Fotografías y vídeos iniciales',
      'Campaña inaugural',
      'Sistema para solicitar las primeras reseñas reales',
      'Configuración y gestión de publicidad geolocalizada',
      'Seguimiento y optimización durante 90 días',
    ],
    phases: [
      {
        number: '01',
        title: 'Dirección',
        description: 'Analizamos el negocio, definimos el público, ordenamos la oferta y concretamos el plan de lanzamiento.',
        result: 'Estrategia, prioridades, alcance y calendario.',
      },
      {
        number: '02',
        title: 'Construcción',
        description: 'Desarrollamos la identidad esencial, la web, el Perfil de Google y los recursos visuales.',
        result: 'Ecosistema digital preparado para presentarse al público.',
      },
      {
        number: '03',
        title: 'Lanzamiento',
        description: 'Publicamos la web, activamos la campaña inaugural y ponemos en marcha la publicidad geolocalizada.',
        result: 'El negocio comienza a generar visibilidad, visitas y oportunidades medibles.',
      },
      {
        number: '04',
        title: 'Aprendizaje',
        description: 'Revisamos datos, consultas, reseñas y comportamiento durante el resto del programa.',
        result: 'Correcciones iniciales y una hoja de ruta para continuar después de los 90 días.',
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
          'Sí. La web es uno de los elementos centrales del programa y se diseña alrededor de la oferta, el público y las acciones de conversión.',
      },
      {
        question: '¿Incluye un logotipo?',
        answer:
          'La identidad se adapta a las necesidades detectadas. Puede incluir la adaptación o creación de elementos esenciales, pero un proyecto completo de naming o branding avanzado se presupuestará aparte.',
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
    tagline: 'Tiendas online desde cero con WooCommerce y 90 días de optimización',
    description:
      'Para comercios, marcas, fabricantes y emprendedores que van a crear su primer canal de venta online. Escala organiza la estrategia y la operativa antes de construir.',
    public:
      'Comercios, marcas con primer catálogo, fabricantes, artesanos, negocios locales que necesitan ampliar mercado, emprendedores con producto definido.',
    objective:
      'Una tienda preparada para empezar a operar, aprender de usuarios reales y mejorar después del lanzamiento.',
    duration: '90 días',
    problem:
      'Crear una tienda online no consiste en instalar WooCommerce, subir productos y activar una pasarela. Sin oferta clara, catálogo ordenado, fichas resolutivas y medición, la tienda se queda vacía.',
    ctaPrimary: 'Solicitar diagnóstico Escala',
    ctaSecondary: 'Ver cómo construimos tu tienda',
    related: ['escena', 'pulso'],
    highlights: [
      'Diagnóstico del producto, el público y el modelo de venta',
      'Arquitectura de categorías y catálogo',
      'Diseño de la experiencia de compra',
      'Desarrollo de la tienda con WooCommerce como opción principal',
      'Configuración de pagos, impuestos y envíos',
      'Fichas de producto y contenidos esenciales',
      'SEO técnico y preparación para buscadores',
      'Analítica y medición del proceso de compra',
      'Lanzamiento',
      'Optimización durante 90 días',
    ],
    phases: [
      {
        number: '01',
        title: 'Viabilidad y estrategia',
        description: 'Revisamos producto, margen, catálogo, logística y público.',
        result: 'Alcance, prioridades y requisitos claros.',
      },
      {
        number: '02',
        title: 'Arquitectura y diseño',
        description: 'Organizamos el catálogo y diseñamos la experiencia de compra.',
        result: 'Sistema visual y recorridos definidos.',
      },
      {
        number: '03',
        title: 'Construcción',
        description: 'Desarrollamos WooCommerce, configuramos productos, pagos, envíos, SEO y medición.',
        result: 'Tienda preparada para pruebas.',
      },
      {
        number: '04',
        title: 'Pruebas y lanzamiento',
        description: 'Simulamos compras y situaciones de error antes de publicar.',
        result: 'Ecommerce operativo y accesible al público.',
      },
      {
        number: '05',
        title: 'Optimización',
        description: 'Observamos el funcionamiento durante 90 días y corregimos las primeras fricciones.',
        result: 'Una tienda mejorada con aprendizaje real y una hoja de ruta posterior.',
      },
    ],
    faqs: [
      {
        question: '¿Escala sirve para una tienda que ya está funcionando?',
        answer:
          'Está planteado principalmente para nuevos ecommerce. Una tienda existente requiere auditoría, conservación de URLs, datos, clientes y pedidos, por lo que se presupuestará como migración u optimización.',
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
          'Sí. Incluimos formación y documentación para las tareas acordadas: productos, stock, pedidos, cupones y contenidos esenciales.',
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
    descriptor: 'Redes sociales y contenidos',
    shortName: 'Pulso',
    href: '/soluciones/pulso-redes-sociales/',
    color: 'pulso',
    colorHex: '#FF6257',
    tagline: 'Estrategia, contenidos y publicación para mantener activa tu marca',
    description:
      'Para empresas que necesitan dejar de publicar por impulsos y construir una presencia reconocible durante todo el año. Pulso se plantea como un programa anual.',
    public:
      'Negocios locales, empresas de servicios, comercios, restauración, clínicas, marcas con catálogo, empresas B2B que necesitan profesionalizar sus redes.',
    objective:
      'Una marca constante, coherente y capaz de convertir su actividad cotidiana en contenido útil.',
    duration: '12 meses',
    problem:
      'Publicar cuando sobra tiempo no construye una marca. Copiar tendencias, llenar el calendario con frases genéricas o medir solo por seguidores tampoco.',
    ctaPrimary: 'Solicitar diagnóstico Pulso',
    ctaSecondary: 'Ver cómo funciona',
    related: ['escena'],
    highlights: [
      'Auditoría inicial de la presencia en redes',
      'Estrategia anual de contenidos con pilares y tono',
      'Sistema visual para redes',
      'Planificación mensual con calendario de publicaciones',
      'Redacción de copys adaptados a cada canal',
      'Diseño de publicaciones, carruseles y stories',
      'Vídeos UGC incluidos cada mes',
      'Adaptación a las redes contratadas',
      'Flujo de aprobación y programación',
      'Informe mensual con decisiones, no solo cifras',
      'Revisión estratégica trimestral',
    ],
    phases: [
      {
        number: '01',
        title: 'Recopilación',
        description: 'Reunimos novedades, promociones, preguntas, fotografías y prioridades del negocio.',
        result: 'Material necesario para el ciclo.',
      },
      {
        number: '02',
        title: 'Planificación',
        description: 'Definimos los temas y formatos del siguiente ciclo.',
        result: 'Calendario mensual aprobado.',
      },
      {
        number: '03',
        title: 'Producción',
        description: 'Redactamos, diseñamos y editamos las piezas, incluidos los vídeos UGC contratados.',
        result: 'Borradores listos para revisión.',
      },
      {
        number: '04',
        title: 'Aprobación',
        description: 'La empresa revisa y solicita las correcciones incluidas.',
        result: 'Piezas validadas para publicación.',
      },
      {
        number: '05',
        title: 'Publicación',
        description: 'Programamos el contenido aprobado.',
        result: 'Visibilidad sostenida en redes.',
      },
      {
        number: '06',
        title: 'Análisis',
        description: 'Revisamos la respuesta y aplicamos el aprendizaje al siguiente mes.',
        result: 'Mejora progresiva del plan anual.',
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
    descriptor: 'SEO local y reputación',
    shortName: 'Territorio',
    href: '/soluciones/territorio-seo-local/',
    color: 'territorio',
    colorHex: '#45B978',
    tagline: 'SEO local, Google y reputación para negocios con establecimiento',
    description:
      'Para negocios con un local abierto al público que dependen de clientes cercanos. Plan anual que trabaja el ecosistema local completo.',
    public:
      'Restaurantes, comercios, clínicas, peluquerías, academias, talleres, gimnasios, oficinas con atención presencial, negocios de servicios con local.',
    objective:
      'Que la empresa sea más fácil de encontrar, comparar y elegir cuando una persona busca cerca.',
    duration: '12 meses',
    problem:
      'Tener una ficha no significa tener una estrategia local: categoría incorrecta, horarios desactualizados, reseñas sin respuesta, web sin contenido local y datos incoherentes.',
    ctaPrimary: 'Solicitar diagnóstico Territorio',
    ctaSecondary: 'Ver qué incluye',
    related: ['impulso', 'pulso'],
    highlights: [
      'Auditoría del ecosistema local',
      'Propiedad, accesos y protección operativa del Perfil',
      'Información principal y coherencia NAP',
      'Categorías y servicios organizados',
      'Fotografías y presencia visual',
      'Publicaciones y novedades del negocio',
      'Estrategia de reseñas reales',
      'Respuesta a reseñas con criterio',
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
        title: 'Ordenar el territorio',
        description: 'Auditoría, accesos, información, categorías, servicios, coherencia de datos y revisión de la web.',
        result: 'Base corregida y sin incoherencias.',
      },
      {
        number: '02',
        title: 'Construir relevancia',
        description: 'Contenidos, fotografías, páginas de servicios, enlazado, publicaciones y sistema de reseñas.',
        result: 'Mayor relación con las búsquedas relevantes.',
      },
      {
        number: '03',
        title: 'Mejorar reputación y experiencia',
        description: 'Análisis de opiniones, respuestas, preguntas frecuentes, contacto y experiencia móvil.',
        result: 'Presencia más confiable para quien busca cerca.',
      },
      {
        number: '04',
        title: 'Consolidar y planificar',
        description: 'Comparativa anual, contenidos con mejor respuesta, evolución de acciones y hoja de ruta.',
        result: 'Cierre del ciclo con aprendizaje y prioridades.',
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
    descriptor: 'Vídeos UGC y campañas',
    shortName: 'Escena',
    href: '/soluciones/escena-videos-ugc/',
    color: 'escena',
    colorHex: '#F6B73C',
    tagline: 'Vídeos UGC con personas y avatares para campañas y contenidos',
    description:
      'Para empresas que necesitan presentar productos, explicar servicios, lanzar promociones o renovar sus creatividades publicitarias.',
    public:
      'Tiendas online, negocios en apertura, empresas de servicios, comercios con promociones, marcas que renuevan creatividades, equipos que necesitan producción externa.',
    objective:
      'Disponer de vídeos claros, coherentes y preparados para comunicar o probar diferentes enfoques de campaña.',
    duration: 'Puntual o mensual',
    problem:
      'Una empresa puede tener un gran producto y no conseguir que el público se detenga. En redes y publicidad digital, los primeros segundos deciden si alguien presta atención o sigue deslizando.',
    ctaPrimary: 'Solicitar diagnóstico Escena',
    ctaSecondary: 'Ver formatos y packs',
    related: ['pulso', 'escala'],
    highlights: [
      'Diagnóstico de campaña',
      'Conceptos creativos',
      'Guiones con gancho, prueba y CTA',
      'Plan visual de la pieza',
      'Selección de personas, avatares o ambos',
      'Producción y edición',
      'Variaciones publicitarias',
      'Adaptaciones por formato y canal',
      'Revisión y entrega organizada',
    ],
    phases: [
      {
        number: '01',
        title: 'Briefing',
        description: 'Recogemos información sobre la empresa, el público, la oferta, el canal, el objetivo y la fecha.',
        result: 'Encargo claro.',
      },
      {
        number: '02',
        title: 'Propuesta creativa',
        description: 'Presentamos los enfoques, portavoces y entregables recomendados.',
        result: 'Alcance cerrado antes de producir.',
      },
      {
        number: '03',
        title: 'Guiones',
        description: 'Redactamos las piezas y señalamos qué información o recursos debe aprobar y aportar el cliente.',
        result: 'Guiones validados.',
      },
      {
        number: '04',
        title: 'Producción',
        description: 'Grabamos o generamos los elementos previstos y construimos el primer montaje.',
        result: 'Borradores revisables.',
      },
      {
        number: '05',
        title: 'Revisión',
        description: 'El cliente revisa las piezas dentro del plazo establecido.',
        result: 'Correcciones concentradas.',
      },
      {
        number: '06',
        title: 'Variaciones y adaptaciones',
        description: 'Después de validar el concepto principal, producimos las versiones y formatos incluidos.',
        result: 'Conjunto creativo completo.',
      },
      {
        number: '07',
        title: 'Entrega',
        description: 'Organizamos los archivos finales para facilitar su uso por el cliente o su agencia.',
        result: 'Creatividades listas para campaña.',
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
          'Una variación modifica una parte estratégica de una pieza aprobada, como el gancho, el beneficio, el CTA o la duración. Un concepto completamente nuevo requiere otro guion y se contabiliza como una nueva creatividad.',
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
