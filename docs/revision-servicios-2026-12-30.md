# Gomgora · Revisión de portada y servicios

30 de diciembre de 2026 · Propuesta local para revisión

## Qué debe poder hacer el visitante

Reconocer la actividad de Gomgora, consultar cualquiera de los cinco servicios con un toque y decidir si necesita más información o quiere pedir presupuesto. Los cinco tienen el mismo peso. El orden sigue el catálogo existente.

## Qué cambiamos y por qué

| Observación en la versión publicada | Decisión de diseño |
| --- | --- |
| El primer titular habla de coordinar el marketing. El visitante debe leer el párrafo para saber qué vende la agencia. | Abrir con «Diseño web y marketing para tu negocio» y situar la agencia en Alcalá de Guadaíra, Sevilla. |
| Una maqueta de ventanas ocupa la primera pantalla. | Convertir ese espacio en cinco enlaces ilustrados. El texto identifica cada servicio incluso sin distinguir colores o dibujos. |
| Se repiten problemas, servicios y combinaciones en bloques sucesivos. | Ofrecer primero acceso directo, luego explicar cada necesidad en una frase y reservar las comparaciones para la página de servicios. |
| Los nombres de los planes son más prominentes que el trabajo que se contrata. | Priorizar la actividad en menú, ficha y formulario. Mantener el nombre comercial y la duración para reconocer cada propuesta. |
| El formulario estático perdía la selección de origen. | Enlazar con la clave del servicio y comprobarla en el navegador contra las opciones admitidas. |
| El acceso flotante a WhatsApp se superponía a enlaces en pantallas pequeñas. | Integrarlo en la cabecera fija junto al menú. |

La preferencia expresada para esta revisión da prioridad a consultar los servicios, por encima de pedir un diagnóstico. Por eso cambian las etiquetas de navegación y la acción principal respecto a RF-03, RF-04, RF-05 y RF-10. La solicitud de presupuesto sigue en contacto y conserva el servicio elegido. No se modifican las rutas ni las condiciones comerciales. Se mantienen los textos fuente de contenido como referencia de la oferta original.

## Cómo comprobar si mejora

1. Enseñar la primera pantalla durante cinco segundos a personas que no conozcan Gomgora. Preguntar qué ofrece la empresa y cómo buscarían ayuda para vender por internet o conseguir que encuentren su local.
2. En la web publicada, comparar las visitas a servicios desde inicio, las solicitudes de presupuesto y los contactos recibidos por servicio. Separar móviles y ordenadores, así como búsquedas de marca y de servicio, usando periodos comparables.
3. Distinguir un clic en WhatsApp de una conversación recibida y un intento de envío de un formulario aceptado. Esta revisión no activa herramientas de seguimiento ni atribuye resultados comerciales al diseño.

## Siguientes mejoras propuestas

- Añadir junto a cada servicio una muestra de trabajo autorizada con un objetivo y una entrega concreta. Una captura que enseñe cómo se hace un pedido aporta más información que otra descripción de una tienda.
- Probar una versión breve del formulario. Hoy pide teléfono y correo además de servicio, situación, objetivo y mensaje. Conviene comprobar con el equipo qué información necesita para responder y qué puede recabar después.
- Revisión de marca resuelta el 30 de diciembre de 2026. Se aprobó la pantalla inclinada de la propuesta A para sustituir al símbolo que parecía una R. La [memoria del proyecto](../memoria.md) recoge su integración local en la cabecera, el pie y el favicon.

## Archivos de esta revisión

- `.gitignore`
- `AGENTS.md`
- `package-lock.json`
- `package.json`
- `src/components/common/Faq.astro`
- `src/components/common/Footer.astro`
- `src/components/common/Header.astro`
- `src/components/common/WhatsAppButton.astro`
- `src/components/sections/CtaFinal.astro`
- `src/components/sections/Hero.astro`
- `src/components/sections/HomeSections.astro`
- `src/components/sections/ServicePage.astro`
- `src/components/sections/ServiceSpotlight.astro`
- `src/components/ui/Button.astro`
- `src/data/home.ts`
- `src/data/navigation.ts`
- `src/data/services.ts`
- `src/layouts/BaseLayout.astro`
- `src/pages/contacto.astro`
- `src/pages/index.astro`
- `src/pages/soluciones/escala-tiendas-online.astro`
- `src/pages/soluciones/escena-videos-ugc.astro`
- `src/pages/soluciones/impulso-lanzamiento-digital.astro`
- `src/pages/soluciones/index.astro`
- `src/pages/soluciones/pulso-redes-sociales.astro`
- `src/pages/soluciones/territorio-seo-local.astro`
- `.github/workflows/qa.yml`
- `docs/revision-servicios-2026-12-30.md`
- `playwright.config.ts`
- `src/components/ui/ServiceArt.astro`
- `tests/services.spec.ts`

## Segunda iteración · Taller de cerámica

El botón «Probar servicios» conduce a `/#servicios`. Se mantienen los cinco enlaces directos a las fichas. Un mismo taller ficticio sirve para ver cómo cambia la presentación del producto según el canal. No se presentan clientes, precios, reseñas, direcciones ni resultados comerciales ficticios.

| Vista | Qué se puede probar | Componente en `src/components/demos/` |
| --- | --- | --- |
| Web | Alternar boceto, pantalla grande y móvil. La pieza elegida se conserva entre ambas vistas de la maqueta. | `WebDemo.astro` |
| Tienda | Elegir un acabado y una cantidad, juntar varias líneas y vaciar el carrito simulado. No hay pago ni almacenamiento persistente. | `ShopDemo.astro` |
| Redes | Leer tres publicaciones de una semana de ejemplo, cada una con su propio objetivo. | `SocialDemo.astro` |
| Mapa | Pasar de una búsqueda local a la ficha y las indicaciones sobre un mapa ilustrado, sin solicitar ubicación. | `MapDemo.astro` |
| Vídeo | Comparar dos anuncios originales de producto en 3D, con reproducción manual. Cambiar de versión o de servicio pausa la reproducción. | `VideoDemo.astro` |

Los datos de acabados se mantienen en `src/data/demo.ts`. Los controles comunes y el montaje de las cinco vistas se encuentran en `src/components/demos/Switcher.astro` y `src/components/demos/ServiceDemo.astro`. Las fichas y la portada comparten los mismos componentes. Las tres imágenes WebP, las dos portadas y los vídeos sin audio de cinco segundos, en MP4 y WebM, se sirven desde `public/demos/`. Se crearon para esta propuesta sin utilizar material de clientes. Los anuncios son ejemplos de animación de producto. No constituyen muestras de un creador UGC o de un avatar.

Para revisar, ejecutar `npm run qa` y abrir el informe local de Playwright. Probar también el recorrido desde una ficha individual y comprobar que el botón para pedir presupuesto conserva el servicio elegido.

## Tercera iteración · Cinco demostraciones para explorar

La portada y cada ficha utilizan el mismo ejemplo interactivo. El menú ilustrado mantiene visibles los cinco servicios. El taller ficticio sirve para comparar lo que se entrega en cada canal sin presentar los ejemplos como trabajos para clientes.

| Servicio | Qué puede hacer el visitante | Qué muestra la interacción |
| --- | --- | --- |
| Impulso | Elegir cerámica, restaurante o arquitectura. Alternar boceto, web y móvil. | Cómo se adapta la composición a cada negocio y a la pantalla. |
| Escala | Ampliar la foto, elegir color y cantidad, abrir el carrito, quitar una referencia o vaciarlo. | Cómo se pasa del catálogo a la revisión del pedido. |
| Pulso | Explorar doce fechas de febrero de 2027, pasar las imágenes de un carrusel y participar en una encuesta local. | Cómo combinar fotos, historias y carruseles durante un mes de ejemplo. |
| Territorio | Explorar la ficha, cambiar de foto, consultar horarios, simular una llamada y ver el recorrido. | Qué puede consultar o hacer una persona antes de visitar el negocio. |
| Escena | Reproducir tres estilos de anuncio y comparar dos variantes en 3D dentro de Producto. | Cómo cambia el mensaje al mostrar la colección, el trabajo de la artesana o un avatar ilustrado. |

El calendario, los textos de sus publicaciones, los acabados y las descripciones de las imágenes se mantienen en `src/data/demo.ts`. El calendario es ilustrativo y su frecuencia no es un compromiso comercial. Las elecciones se conservan mientras se cambia de servicio en la misma página. No se envían votos, pedidos ni llamadas. No se solicita ubicación.

Las imágenes del taller, los productos, el restaurante y la vivienda se generaron para estas demostraciones. La secuencia de la artesana es un montaje fotográfico con rótulos animados. El avatar es una ilustración animada. Los tres anuncios nuevos son verticales, sin sonido y de cinco o seis segundos, con vídeo MP4, alternativa WebM y portada WebP. La reproducción comienza a petición del usuario y se pausa al cambiar de anuncio o servicio.

### Archivos de esta iteración

- `src/components/demos/ServiceDemo.astro` y `src/components/demos/Switcher.astro`.
- `src/components/demos/WebDemo.astro`, `src/components/demos/ShopDemo.astro`, `src/components/demos/SocialDemo.astro`, `src/components/demos/MapDemo.astro` y `src/components/demos/VideoDemo.astro`.
- `src/data/demo.ts` y `tests/services.spec.ts`.
- `public/demos/{arquitectura,artesana,cocina,coleccion,fachada,interior,pincel,taza-azul,taza-bosque,taza-coral}.webp`.
- `public/demos/{avatar,pieza,taller}.{mp4,webm}` y `public/demos/{avatar,pieza,taller}-poster.webp`.
- `AGENTS.md` y `docs/revision-servicios-2026-12-30.md`.

Para comprobar manualmente la propuesta, abrir `/#servicios`, recorrer el menú con las flechas y cambiar las opciones de cada demo. En el carrito, probar Escape y revisar que el foco vuelve al control de apertura. En Escena, comprobar que el anuncio se detiene al cambiar de pestaña del selector y que se puede reproducir la versión elegida en pantalla completa con los controles del navegador.
