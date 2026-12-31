# Memoria de gomgora.com

**Última revisión · 31 de diciembre de 2026**

**Ámbito ·** Web corporativa de Gomgora Marketing Online.

**El taller de Gomgora ·** Versión de lanzamiento con el [índice del blog](src/pages/blog/index.astro) y tres lecturas interactivas. Solo se generan las entradas con `published: true`. `npm run dev` permite revisar borradores en local. Antes de actualizar GitHub, revisar la selección de archivos porque el repositorio es público.

**Estado ·** Rediseño [`b13d635`](https://github.com/davidlgd1/gomgora_marketing_online_v101/commit/b13d63527857ca8430cbfa28d1727161bebc1c06) publicado y verificado en [gomgora.com](https://gomgora.com/) el 30 de diciembre de 2026, incluidas las dos páginas de Mesa. La rama de entrega es [main en GitHub](https://github.com/davidlgd1/gomgora_marketing_online_v101/tree/main). Coolify confirmó el despliegue de la revisión con [ESLint](https://github.com/davidlgd1/gomgora_marketing_online_v101/commit/c45c2c1c41d2ea02d78a98c6c992183735bf3544) y su documentación.

## Para retomar el trabajo

1. Seguir el orden de consulta de [AGENTS.md](AGENTS.md). Revisar los [requisitos funcionales](docs/requisitos_funcionales.md), los [no funcionales](docs/requisitos_no_funcionales.md), la [identidad visual](docs/IDENTIDAD_VISUAL.md), las [redirecciones](docs/REDIRECCIONES.md) y el [contenido oficial](contenido/). Cruzar esta memoria con los archivos actuales.
2. Comprobar la rama y el estado con `git status --short --branch`. Antes de sincronizar, actualizar la referencia de `origin/main` con `git fetch origin main` y revisar los cambios de ambos lados. Conservar las páginas de Mesa y sus pruebas.
3. Para ver la web, usar `npm run dev` o, tras compilar, `npm run preview -- --host 127.0.0.1 --port 4550`. La vista previa se abre en [localhost](http://127.0.0.1:4550/) mientras el servidor esté activo.
4. Leer los pendientes al final y consultar [propuestas.md](propuestas.md) para las ideas aún sin implementar. Al cerrar una intervención, actualizar el estado y añadir una entrada fechada con los cambios relevantes, sus motivos, las pruebas y lo que queda por decidir.

## Decisiones del usuario que siguen vigentes

| Decisión | Motivo y aplicación |
| --- | --- |
| Trabajar exclusivamente en gomgora.com | Mantener separadas las webs y los proyectos de clientes. |
| La primera acción es consultar los servicios | La portada explica la actividad de la agencia y permite ir directamente a cada ficha, probar las demos y comparar. El presupuesto sigue accesible. |
| Dar el mismo peso a los cinco servicios | Mismo nivel visual y mismos tipos de acceso. Primero explicar qué se contrata y después identificar el plan por su nombre. |
| Diseño actual, reconocible y sencillo | La web debe mostrar la capacidad de diseño y marketing de la agencia. Justificar las mejoras por lo que facilitan al visitante. Redactar en español directo, sin jerga ni promesas de resultados. |
| Una demostración interactiva por servicio | Enseñar qué recibe el cliente. El taller y las demás escenas son ejemplos ficticios. Identificar las recreaciones, sin atribuirles clientes, testimonios ni resultados reales. |
| Contacto visible en el menú | Mantener también el acceso a presupuesto, WhatsApp y la selección del servicio de origen en el formulario. |
| Dirección abreviada | Mostrar exactamente «Alcalá de Guadaíra, Sevilla». La única excepción permitida es el domicilio completo en Aviso legal. Esta precisión posterior sustituye a la indicación inicial para esa página. |
| Ordenador de Inicio como elemento reconocible | La ilustración completa aparece en Inicio y en las imágenes para compartir la marca y cada servicio. En las otras seis páginas acordadas, la mirada, las mejillas y la sonrisa se adaptan a cada escena o responden a una acción. |
| Enlaces en redes sociales y WhatsApp | La imagen general reúne el ordenador y los cinco servicios. El usuario aprobó una imagen propia para cada ficha. La actividad, la marca y la escena de cada servicio deben seguir visibles en el recorte central de las vistas compactas. |
| Textos de los enlaces | Inicio, el comparador y las cinco fichas tienen títulos y descripciones específicos para compartir. Conservar los títulos y las descripciones SEO. Inicio invita a probar las demos y el comparador a elegir dos servicios para ver las diferencias con un ejemplo. |
| Compartir | El usuario aprobó WhatsApp, correo electrónico y copia del enlace en las cinco fichas, Inicio y el comparador. El acceso acompaña a las migas de pan de cada ficha, a la ubicación en Inicio y al acceso a la comparación de dos servicios en el comparador. |
| Logotipo y favicon de Gomgora | El usuario eligió la propuesta A, la pantalla inclinada junto al nombre completo. La cabecera guiña un ojo una vez al recibir el puntero o el foco de teclado. El pie y el favicon permanecen estáticos. |

El objetivo de consulta de servicios explica las diferencias respecto a las etiquetas y llamadas a la acción originales de RF-03, RF-04, RF-05 y RF-10. El menú dice «Servicios» y las rutas conservan `/soluciones/`. La [revisión inicial](docs/revision-servicios-2026-12-30.md) recoge los motivos. La oferta comercial sigue teniendo como referencia los archivos de [contenido](contenido/).

## Catálogo y demostraciones

El [catálogo](src/data/services.ts) centraliza claves, nombres, colores, descripciones, plazos y enlaces. Los [criterios de comparación](src/data/comparison.ts) aclaran a qué se refiere cada plazo. Conservar el orden del catálogo.

| Servicio y ruta | Identidad y alcance | Demo compartida entre Inicio y la ficha |
| --- | --- | --- |
| Impulso · `/soluciones/impulso-lanzamiento-digital/` | Violeta, ventana y cursor. Diseño o renovación web, perfil de Google, lanzamiento y 90 días de seguimiento. | Alternar boceto, web y móvil para cerámica, restaurante y arquitectura. |
| Escala · `/soluciones/escala-tiendas-online/` | Azul, bolsa de compra. Tienda nueva, catálogo, pagos, envíos y 90 días de mejoras desde la apertura. | Ampliar una taza, elegir acabado y cantidad, modificar o vaciar el carrito simulado. |
| Pulso · `/soluciones/pulso-redes-sociales/` | Coral, bocadillo y corazón. Plan anual de contenidos y publicación en redes. | Explorar un calendario, historias, carruseles y una encuesta local. La frecuencia del ejemplo no constituye un compromiso comercial. |
| Territorio · `/soluciones/territorio-seo-local/` | Verde, marcador. Plan anual de posicionamiento local, Perfil de Empresa de Google y reseñas. | Explorar fotos, horarios, ficha y ruta ilustrada. Las acciones son simuladas y no solicitan geolocalización. |
| Escena · `/soluciones/escena-videos-ugc/` | Amarillo, claqueta. Vídeos con personas o avatares, por campaña o plan mensual. | Comparar producto, artesana y avatar, incluidas dos versiones de producto en 3D. Reproducción voluntaria y pausa al cambiar de anuncio o servicio. |

Las demos se mantienen en [componentes compartidos](src/components/demos/), [datos de ejemplo](src/data/demo.ts) y [archivos multimedia](public/demos/). Las selecciones se conservan al cambiar de demo en la misma página. No se tramitan pedidos, pagos, llamadas ni votos reales. La [revisión de servicios](docs/revision-servicios-2026-12-30.md) documenta las iteraciones y el origen de los materiales.

## Registro del rediseño local · 30 de diciembre de 2026

| Área | Qué cambió y por qué | Dónde continuar |
| --- | --- | --- |
| Inicio · `/` | Se sustituyó el mensaje genérico por «Diseño web y marketing para tu negocio». Tras probar una lista vertical, se reunieron los cinco enlaces en una fila con sus símbolos. El ordenador mira al símbolo correspondiente al pasar el puntero o dar foco con el teclado. «Probar demos» conduce a `/#servicios` y «Comparar servicios» a `/soluciones/`. | [Inicio](src/pages/index.astro), [portada](src/components/sections/Hero.astro), [ordenador](src/components/ui/StudioArt.astro) |
| Resto de Inicio | Demos sobre fondo oscuro, nombre y duración también en móvil, cinco pasos con la postal de Alcalá, cinco cuadernos que abren sus guías, preguntas frecuentes en lenguaje cotidiano y cierre con presupuesto. | [Secciones](src/components/sections/HomeSections.astro), [demo y texto](src/components/sections/ServiceSpotlight.astro), [preguntas y método](src/data/home.ts) |
| Cabecera | Logotipo enlazado a Inicio, menú de Servicios con cinco ilustraciones, comparativa y demos. Método, Nosotros, Contacto, WhatsApp y presupuesto. El acceso a WhatsApp se integró en la cabecera para evitar que tapase controles en móvil. | [Cabecera](src/components/common/Header.astro), [navegación](src/data/navigation.ts), [símbolos](src/components/ui/ServiceArt.astro) |
| Pie | Franja de contacto, postal, ubicación, directorio ilustrado de servicios, enlaces de agencia, redes y legales, regreso al inicio. | [Pie](src/components/common/Footer.astro) |
| Método · `/metodo/` | Diagnóstico, prioridad, producción, activación y aprendizaje. Cada fase se explica con una decisión del taller. Selector nativo con teclado y botones para avanzar o retroceder. | [Método](src/pages/metodo.astro), [escenas](src/components/sections/MethodScene.astro) |
| Nosotros · `/gomgora/` | Relación con Alcalá, historia, forma de trabajar y ejemplo de horarios. La ilustración del estudio es una escena ficticia generada con IA. Compartimos principios y accesos a servicios con Método. | [Nosotros](src/pages/gomgora.astro), [ilustración](src/assets/gomgora-alcala.webp), [revisión de ambas páginas](docs/revision-metodo-nosotros.md) |
| Contacto · `/contacto/` | Teléfono ilustrado, cinco opciones y «Aún no lo sé». Preguntas según servicio, respuesta por correo o teléfono y conservación de borradores al cambiar de opción en la página. Solo se envían los campos activos. | [Contacto](src/pages/contacto.astro), [formulario](src/components/sections/ContactForm.astro), [lógica](src/utils/contactForm.ts), [documentación](docs/CONTACTO.md) |
| Comparativa · `/soluciones/` | Prismáticos, tabla de cinco servicios con objetivo, contenido y duración. Criterios seleccionables en móvil. Comparación de dos servicios con las diez parejas posibles y ejemplos del taller. | [Comparativa](src/pages/soluciones/index.astro), [comparador](src/components/sections/CompareTwo.astro) |
| Cinco fichas | Cada una explica la necesidad, tres entregas ilustradas, tareas, plazos, demo, proceso, dudas y servicios relacionados. El presupuesto conserva la elección mediante `/contacto/?solucion=` y la clave del catálogo. | [Rutas](src/pages/soluciones/), [plantilla](src/components/sections/ServicePage.astro), [entregas](src/components/ui/ServiceOfferArt.astro), [proceso](src/components/sections/ServiceProcess.astro) |
| Aviso legal, Privacidad y Cookies | Plantilla común de lectura, ilustraciones propias, índice navegable y enlaces entre documentos. El domicilio completo se obtiene de `legalAddress` exclusivamente en el aviso. La dirección pública y los datos estructurados generales se mantienen abreviados. | [Plantilla legal](src/layouts/LegalLayout.astro), [aviso](src/pages/aviso-legal.astro), [privacidad](src/pages/politica-privacidad.astro), [cookies](src/pages/politica-cookies.astro), [configuración](src/config/site.ts) |
| Recursos · `/recursos/` | Cinco guías ilustradas con listas de tareas, progreso, ejemplos y acceso a la ficha correspondiente. Impresión de una guía o de la colección, con opción de guardar en PDF desde el navegador. Conservar las anclas `#web`, `#tienda`, `#redes`, `#google` y `#video`. | [Recursos](src/pages/recursos.astro), [guías](src/data/resources.ts), [ilustraciones](src/components/ui/GuideArt.astro) |
| Error 404 | Una lupa con ojos ocupa el cero y sigue el puntero o el foco. La página facilita volver a Inicio, comparar o elegir un servicio. Debe conservar el estado HTTP 404, `noindex` y la exclusión del sitemap. | [Página 404](src/pages/404.astro), [lupa](src/components/ui/NotFoundArt.astro), [Nginx](nginx.conf) |

## El ordenador de Gomgora · integración del 30 de diciembre de 2026

El usuario aprobó llevar la expresión del ordenador a seis páginas. El [original de Inicio](src/components/ui/StudioArt.astro) se conserva intacto. Un [grupo SVG de expresiones](src/components/ui/StudioFace.astro) permite que cada objeto tenga su propio gesto. Los prismáticos aprovechan la forma de sus lentes. Las ilustraciones son decorativas y las confirmaciones se expresan también con texto. La aprobación posterior del logotipo incorpora la cara a la marca común de cabecera y pie. Mantener las fichas, las demos y las páginas legales libres de ilustraciones adicionales del ordenador.

| Dónde | Cuándo se ve y qué aporta | Archivos de esta intervención |
| --- | --- | --- |
| Método | En Diagnóstico, una cara curiosa observa las fotos del taller. En Aprendizaje sonríe con los ojos cerrados. Las tres fases intermedias conservan sus propios dibujos. | [Escenas](src/components/sections/MethodScene.astro) |
| Nosotros | La naranja del diseño que aparece en el portátil lleva la sonrisa. El dibujo se alinea con la imagen original incluso cuando se recorta en tableta. | [Estudio](src/pages/gomgora.astro) |
| Comparar servicios | Al bajar a «¿Dudas entre dos?», los mismos prismáticos pasan del título al comparador. Cada aro adopta el color de la opción de su lado. La mirada sigue el foco si el movimiento está permitido. Los nombres siguen visibles. | [Página](src/pages/soluciones/index.astro), [prismáticos](src/components/ui/ComparisonArt.astro), [selección de pareja](src/components/sections/CompareTwo.astro) |
| Recursos | Al completar las cinco tareas de cualquier guía aparece un sello que guiña un ojo. Se imprime con la guía y desaparece al desmarcar una tarea. En pantallas con altura suficiente se mantiene el progreso a la vista. | [Guías](src/pages/recursos.astro) |
| Contacto | La carta asoma de un sobre violeta solo tras la confirmación de éxito. El texto indica si responderemos por teléfono o correo. La confirmación se retira al volver a editar. Los errores conservan su propio mensaje. | [Formulario](src/components/sections/ContactForm.astro), [estados de envío](src/utils/contactForm.ts) |
| Error 404 | La lupa que forma el cero muestra sorpresa y dirige la mirada hacia el puntero o el enlace enfocado. Con movimiento reducido se queda quieta. | [Lupa](src/components/ui/NotFoundArt.astro) |

Las [pruebas de interacción](tests/services.spec.ts) se ejecutan en el control de calidad existente. Los criterios de mantenimiento quedan en [AGENTS.md](AGENTS.md) y el historial de esta intervención en [memoria.md](memoria.md).

## Marca aprobada · 30 de diciembre de 2026

Se eligió la pantalla de la opción A frente a la G sonriente y la primera «o» con cara. Se reconoce la silueta del ordenador y se puede leer completo el nombre de Gomgora. Esta decisión sustituye la conservación provisional del símbolo que parecía una R.

| Uso | Decisión y archivos |
| --- | --- |
| Marca horizontal | [Componente común](src/components/ui/GomgoraLogo.astro) con pantalla verde lima inclinada seis grados, relieve violeta, mejillas coral y nombre en trazados de Manrope ExtraBold. Se dibujan las letras primero para mantenerlas nítidas durante el movimiento. |
| Web | En la [cabecera](src/components/common/Header.astro), el gesto de 350 ms inclina la pantalla, cierra el ojo derecho y vuelve al reposo. El efecto se resuelve en CSS y se desactiva si el visitante prefiere reducir el movimiento. El [pie](src/components/common/Footer.astro) emplea la versión inversa estática. Se conservan el nombre accesible y el enlace a Inicio en ambos casos. |
| Pestañas y accesos directos | [SVG simplificado](public/favicon.svg) con contorno, ojos y sonrisa. Se usa una versión en la URL para renovar la caché. [ICO](public/favicon.ico) de 16, 32 y 48 px e [icono táctil](public/apple-touch-icon.png) de 180 px. Enlaces comunes en la [plantilla base](src/layouts/BaseLayout.astro) y rutas en la [configuración](src/config/site.ts). |
| Datos de empresa | En [Inicio](src/pages/index.astro) la organización usa el [símbolo de 512 px](public/logo-gomgora.png). Se mantiene separado de la imagen para compartir enlaces. |
| Redes sociales y WhatsApp | El [original en SVG](public/og-default.svg) reúne el [ordenador](src/components/ui/StudioArt.astro), los [cinco símbolos](src/components/ui/ServiceArt.astro), el nombre y «Diseño web y marketing» en los 630 px centrales. El [PNG general](public/og-default.png) se usa en diez páginas, incluidas Inicio, las dos de Mesa y la 404. El comparador y las cinco fichas tienen imágenes propias. [Nosotros](src/pages/gomgora.astro) conserva la escena del equipo en Alcalá. |
| Metadatos de los enlaces | La [configuración](src/config/site.ts) define el archivo predeterminado y su versión. La [plantilla base](src/layouts/BaseLayout.astro) escribe la URL absoluta, el formato, las dimensiones y la descripción de la imagen elegida. Al cambiar el dibujo, exportar de nuevo el PNG desde el SVG y actualizar la versión. La variante cuadrada de 1080 × 1080 es para publicaciones manuales. |
| Mantenimiento | Las [pruebas](tests/services.spec.ts) de la marca forman parte del control de calidad existente. Se actualizó el punto pendiente de la [revisión inicial](docs/revision-servicios-2026-12-30.md). Los criterios de continuidad se recogen en [AGENTS.md](AGENTS.md) y en esta [memoria](memoria.md). |

## Menú para compartir Inicio, el comparador y las cinco fichas · 30 de diciembre de 2026

La [portada](src/components/sections/Hero.astro), el [comparador](src/pages/soluciones/index.astro) y la [plantilla de las fichas](src/components/sections/ServicePage.astro) pasan al [menú Compartir](src/components/ui/ShareMenu.astro) la imagen y el título de la tarjeta social, el nombre y la URL pública. El menú usa los [iconos comunes](src/components/ui/Icon.astro) y un fondo propio de cada página. En móvil se abre desde el icono de compartir y se cierra con la cruz. En pantallas de hasta 460 px de alto se oculta la miniatura para dar espacio a las tres acciones.

En Inicio se conserva la tarjeta general. Desde 1024 px, el ordenador deja espacio para el desplegable sin desplazar el texto ni las cinco opciones de servicio. El comparador tiene un [original vectorial](public/og/comparar.svg) y un [PNG de 1200 × 630](public/og/comparar.png) con los prismáticos y los cinco símbolos en el recorte central. Se comparte la página completa. La pareja elegida en la demostración se mantiene localmente mientras el visitante está en la página.

- WhatsApp prepara el título social y el enlace. El correo usa ese título como asunto y el nombre del servicio y el enlace en el cuerpo. El visitante elige el destinatario y confirma el envío en su aplicación.
- «Copiar enlace» copia únicamente la URL pública, sin campañas ni anclas. Solo aparece «Enlace copiado» cuando se confirma la copia. Si se bloquea, se selecciona la dirección para copiarla a mano. Sin JavaScript se mantienen ambos enlaces y el campo de copia manual.
- El desplegable nativo admite teclado. Con JavaScript se cierra al salir del menú o pulsar fuera. Escape devuelve el foco al botón. La acción de WhatsApp de la cabecera mantiene su función de contacto.

## Textos para compartir Inicio, el comparador y los cinco servicios · 30 de diciembre de 2026

Los siete textos están centralizados en [social.ts](src/data/social.ts). [Inicio](src/pages/index.astro) usa la clave `home`, el [comparador](src/pages/soluciones/index.astro) usa `compare` y la [plantilla de servicios](src/components/sections/ServicePage.astro) selecciona la clave de la ficha. La [plantilla base](src/layouts/BaseLayout.astro) escribe los mismos textos en Open Graph y Twitter Cards. Las otras diez páginas mantienen el título completo y la descripción de la página al compartir.

Al revisar las tarjetas, comprobar la legibilidad junto a las imágenes y el texto en el formato compacto. Las capturas anteriores de `compartir-gomgora/` y `compartir-servicios/` muestran los textos SEO previos. En el directorio de visualizaciones del historial, `textos-para-compartir/` reúne las seis primeras tarjetas. La tarjeta del comparador y las capturas del menú de ambas páginas están en `compartir-inicio-comparador/`.

## Imágenes para compartir las fichas · 30 de diciembre de 2026

La [plantilla de servicios](src/components/sections/ServicePage.astro) elige el PNG a partir de la clave del [catálogo](src/data/services.ts), que incluye el texto alternativo de cada tarjeta en `seo.imageAlt`. Las fichas mantienen sus títulos, sus descripciones y sus rutas. Las ilustraciones se usan en los metadatos del enlace y no añaden otra aparición del ordenador en el contenido de la página.

| Ficha | Mensaje y escena | Original y exportación |
| --- | --- | --- |
| Impulso | Diseño web y lanzamiento digital. Ventanas, cursor y trazado vectorial en violeta. | [SVG](public/og/impulso.svg) · [PNG](public/og/impulso.png) |
| Escala | Tiendas online. El ordenador guiña el ojo junto a un producto, una bolsa y un carrito en azul. | [SVG](public/og/escala.svg) · [PNG](public/og/escala.png) |
| Pulso | Gestión de redes sociales. Móvil, corazones, mensajes y avión de papel en coral. | [SVG](public/og/pulso.svg) · [PNG](public/og/pulso.png) |
| Territorio | Posicionamiento local en Google. Mapa desplegado, marcador, reseñas y calles en verde. | [SVG](public/og/territorio.svg) · [PNG](public/og/territorio.png) |
| Escena | Vídeos UGC y avatares. El ordenador lleva gafas de cine junto a una cámara y una claqueta en amarillo. | [SVG](public/og/escena.svg) · [PNG](public/og/escena.png) |

Cada SVG es autónomo y lleva las letras trazadas. Conservar el grupo `composicion` dentro del cuadrado central del lienzo de 1200 × 630. Los laterales admiten recortes. Las versiones cuadradas de 1080 × 1080 están preparadas para publicaciones manuales y se guardan fuera del sitio.

## Criterios que conviene conservar

- **Diseño.** Manrope para lectura y titulares, Instrument Serif en cursiva para acentos editoriales. Fondos claros y oscuros, violeta, verde lima y los colores de cada servicio. Ilustraciones propias con contorno negro. Combinar texto, icono y color para reconocer cada opción.
- **Interacción.** Movimiento breve como respuesta a una acción. Respetar `prefers-reduced-motion`, el foco visible, los controles de al menos 44 × 44 px y las alternativas sin JavaScript. La ilustración de Inicio se resuelve en SVG y CSS.
- **Arquitectura.** Astro estático, TypeScript, estilos locales y JavaScript solo donde aporta funcionalidad. [Plantilla base](src/layouts/BaseLayout.astro), [estilos](src/styles/global.css), [datos generales](src/config/site.ts) y [contacto](src/data/contact.ts). No duplicar datos ni editar `dist/` a mano.
- **Rutas.** Conservar las cinco redirecciones 301 confirmadas en [Nginx](nginx.conf). Las cuatro restantes de la [tabla histórica](docs/REDIRECCIONES.md) siguen pendientes de evidencia. La vista previa de Astro no verifica las reglas del servidor.
- **Publicación.** El proyecto se compila para Docker, Nginx y Coolify. Ver [procedimiento](docs/desplegar.md) si se solicita publicar. Distinguir lo preparado, lo desplegado y lo verificado en la web pública. No guardar secretos, identificadores privados de acceso ni datos de consultas en esta memoria.

## Pruebas y estado de la última revisión

El flujo [QA de GitHub Actions](.github/workflows/qa.yml) usa el mismo `npm run qa` que el proyecto local. La secuencia incluye ESLint, tipos, compilación y Playwright con axe en [la web corporativa](tests/services.spec.ts) y [Mesa](qa/mesa.spec.js). Para repetir la accesibilidad sobre un build vigente se usa `npm run qa:a11y`. La [configuración](playwright.config.ts) inicia una vista previa de pruebas en el puerto 4551. Las pruebas de envío se interceptan localmente con datos ficticios.

### ESLint en el control de calidad · 30 de diciembre de 2026

- El usuario pidió incorporar ESLint en Gomgora y por defecto en todos los proyectos web siguientes. La preferencia queda guardada también en las instrucciones generales de Codex.
- `npm run lint` analiza los archivos de código y falla ante cualquier error o aviso. La [configuración](eslint.config.mjs) combina las reglas recomendadas de JavaScript, [TypeScript](https://typescript-eslint.io/getting-started/) y [Astro](https://ota-meshi.github.io/eslint-plugin-astro/user-guide/). Distingue Node.js del navegador y excluye archivos generados e informes.
- Las herramientas se instalaron como dependencias de desarrollo en [package.json](package.json), con versiones fijadas en [package-lock.json](package-lock.json). Para reproducir la instalación, usar `npm ci` con Node 22.23.4, la versión local verificada. Se mantuvieron las versiones anteriores de las dependencias ya presentes.
- Se analizaron 74 archivos sin errores ni avisos. Ejemplos con fallos intencionados confirmaron la detección en JavaScript, TypeScript, el bloque inicial de Astro, sus plantillas y sus scripts de navegador. La auditoría completa de npm conservó los 21 avisos previos, incluidas las dependencias de desarrollo.
- Una instalación limpia con `npm ci` superó `npm run qa`. Astro comprobó 75 archivos y compiló 17 páginas. Pasaron 59 pruebas de Playwright y se omitió el duplicado móvil de anchos intermedios. Los 169 análisis de axe sobre páginas no registraron infracciones automáticas. Los contrastes que axe deja sin resolver se revisan manualmente.
- Se comprobaron 621 enlaces internos y se compararon los 89 archivos de la salida estática local con los anteriores. Todos se mantuvieron idénticos. En una copia de prueba, un componente con tres errores detuvo `npm run qa` antes de compilar.

### Integración con Mesa y publicación verificada · 30 de diciembre de 2026

- Se incorporaron los dos cambios de GitHub hasta `95a1498` antes de preparar la entrega. Se mantienen `/mesa/` y `/mesa/privacidad/`. Se unificaron las configuraciones de pruebas para que el mismo control compruebe ambos conjuntos de páginas.
- Astro revisó 74 archivos sin errores ni avisos y compiló 17 páginas, incluida la 404. Se comprobaron 621 enlaces internos, 16 títulos y descripciones únicos y 29 bloques de datos estructurados.
- En las dos ejecuciones locales de Playwright pasaron 55 casos del rediseño y los cuatro de Mesa. Se omitió el duplicado móvil de anchos intermedios. Los 169 análisis de axe sobre páginas no registraron infracciones automáticas. Los contrastes que axe deja sin resolver requieren revisión visual. Los envíos de Contacto se simularon.
- Tras sincronizar `main`, el dominio sirvió temporalmente el diseño antiguo y el nuevo. Una vez estabilizado, se verificaron las 16 páginas públicas, las dos de Mesa entre ellas, los títulos, descripciones, URL canónicas, metadatos sociales, ocho imágenes sociales, iconos, `robots.txt`, el índice del sitemap y sus 16 URL. Las cinco redirecciones devolvieron 301 al destino previsto. Una ruta inexistente, `/memoria.md` y `/propuestas.md` devolvieron 404 con la página personalizada. Los documentos no forman parte del sitio público.
- En producción se recorrieron diez páginas con Chromium a 375 y 1440 px, sin errores de JavaScript ni de carga. Se verificaron los siete menús para compartir, sus enlaces de WhatsApp y correo, la selección del comparador y los cinco servicios de Contacto, sin efectuar envíos. El control de [GitHub Actions de esta entrega](https://github.com/davidlgd1/gomgora_marketing_online_v101/actions/runs/52823330541) es independiente de la comprobación en el dominio.
- Lighthouse móvil en la portada publicada dio 83, 81 y 84 en rendimiento. Las tres pasadas obtuvieron 100 en accesibilidad y SEO. Se anotó la [propuesta P-02](propuestas.md#p-02-acelerar-la-portada-en-móvil) para estudiar el tiempo de bloqueo y los recursos de las demos.

### Compartir Inicio y Comparar servicios · 30 de diciembre de 2026

- Astro revisó 70 archivos sin errores ni avisos y compiló 15 páginas. La comparación del HTML confirmó que los títulos y descripciones SEO de las 15 páginas siguen iguales. Solo cambiaron ocho etiquetas sociales del comparador. Se comprobaron 606 enlaces internos. Sigue faltando el ejecutable de ESLint.
- La primera selección de Playwright pasó 27 casos, incluidas las cinco fichas y la navegación. Tras ajustar el espacio del ordenador y la maquetación de tableta, pasaron los 19 casos aplicables de la selección final. Se omitió el duplicado móvil de anchos en ambas ejecuciones. Los 28 análisis finales de axe dieron cero infracciones. Se midió el contraste del título de la miniatura en Inicio (14,31 a 1) y Comparar servicios (17,33 a 1) y se conservan los avisos de revisión manual de las preguntas frecuentes.
- Se probó la copia en el navegador aislado, el bloqueo del portapapeles, la navegación sin JavaScript y la posición del menú en Chromium y WebKitGTK. Se grabó el recorrido en móvil emulado. Las pruebas verifican los enlaces sin enviar mensajes. La tarjeta que muestre cada aplicación queda pendiente de publicación y comprobación real.

### Menú Compartir · 30 de diciembre de 2026

- Astro revisó 70 archivos sin errores ni avisos y compiló 15 páginas. Se validaron 606 enlaces internos en 14 páginas indexables. El proyecto sigue sin incluir el ejecutable de ESLint.
- La selección de [Playwright](tests/services.spec.ts) de fichas, tarjetas, menú y anchos pasó los 13 casos aplicables. Se omitió el duplicado móvil de la prueba de anchos. Los 22 análisis de axe dieron cero infracciones. Para los títulos que axe dejó por revisar sobre el desplegable, el contraste medido con los colores calculados fue de 14,07 a 16,74 sobre 1. Se mantienen avisos de revisión manual en listas existentes de las fichas.
- En Chromium se comprobó la copia real dentro del navegador aislado, la carga diferida de las cinco miniaturas y la posición del menú de 320 a 1440 px, incluido el formato horizontal. Se verificaron también los controles de Territorio en WebKitGTK a 320, 375, 680 y 1366 px. Se revisó el contenido de los enlaces de WhatsApp y correo sin abrir las aplicaciones ni enviar mensajes.

### Textos de las seis tarjetas · 30 de diciembre de 2026

- Se comparó el HTML generado antes y después en las 15 páginas. Se mantuvieron intactos los títulos y las descripciones SEO. Solo variaron `og:title`, `og:description`, `twitter:title` y `twitter:description` en Inicio y las cinco fichas. Sin cambios en imágenes ni rutas.
- Astro revisó 69 archivos sin errores ni avisos y compiló 15 páginas. Se comprobaron los 606 enlaces internos de las 14 páginas indexables. Pasaron los 13 casos aplicables de la selección de Playwright de Inicio, fichas, textos, imágenes y anchos. Se omitió el duplicado móvil de anchos. Los 16 análisis de axe de la web no detectaron infracciones y señalaron contrastes para revisión manual en la interfaz existente. Falta el ejecutable de ESLint.
- Se probó el comparador local en nueve anchos entre 320 y 1000 px y se revisaron las dos vistas con axe en móvil y escritorio. Los seis textos nuevos caben en las simulaciones probadas. El resultado en cada plataforma queda pendiente de publicación y comprobación real.

### Tarjetas de los cinco servicios · 30 de diciembre de 2026

- Astro revisó 68 archivos sin errores ni avisos y compiló 15 páginas. Se validaron los metadatos de las 15, los 606 enlaces internos de las 14 páginas indexables y la coincidencia entre los PNG del sitio y los de la entrega.
- En la selección de Playwright pasaron los nueve casos aplicables de imágenes, fichas con y sin JavaScript, menú, preguntas, contacto y anchos entre 320 y 1440 px. La prueba de anchos omite su duplicado móvil. En la compilación final se repitió la descarga y comprobación de las siete imágenes distintas a 375 y 1440 px con resultado correcto.
- Los 34 análisis de axe no detectaron infracciones. Quedan comprobaciones manuales de contraste, nombres de controles y subtítulos en la interfaz existente. En las tarjetas, el contraste mínimo del texto de color sobre crema es de 6,23 a 1. El ejecutable de ESLint sigue sin estar disponible.
- Se retiraron unas líneas decorativas de Pulso que excedían el recorte central. Con el ajuste, los elementos centrales de las cinco imágenes conservan al menos 22 px de margen en el recorte cuadrado de 630 × 630. Las simulaciones de WhatsApp usan los PNG horizontales y los metadatos del build. Pendiente de comprobación en plataformas reales cuando se publique.

### Imagen general para redes sociales y WhatsApp · 30 de diciembre de 2026

- Astro revisó 68 archivos sin errores ni avisos y compiló 15 páginas. Se validaron la imagen predeterminada en 14 páginas, la propia de Nosotros y los 606 enlaces internos de las 14 páginas indexables. El nuevo PNG pesa 138 507 bytes, frente a los 246 005 anteriores.
- Pasaron los 11 casos aplicables de Playwright de Inicio, marca, imagen al compartir, Método, Nosotros y anchos entre 320 y 1440 px. La prueba de anchos omite su duplicado móvil. Las pruebas nuevas verifican la descarga local y las dimensiones reales de los dos recursos, la URL, el formato y los textos alternativos.
- Los 24 análisis de axe no detectaron infracciones. Señalaron contrastes para revisión manual en componentes existentes. En la nueva pieza gráfica, el nombre y el texto negro tienen un contraste de 17,73 a 1 sobre el fondo claro y la cursiva violeta, de 7,10 a 1.
- Se revisaron las simulaciones horizontal y compacta en local. El resultado real en cada aplicación queda pendiente de publicación. El script de lint sigue sin poder ejecutarse porque falta ESLint.

### Logotipo y favicon · 30 de diciembre de 2026

- Astro compiló 15 páginas y revisó 68 archivos sin errores ni avisos. Se comprobaron los 606 enlaces internos de las 14 páginas indexables y la presencia de ambas variantes del logotipo y de los iconos también en la 404.
- La primera selección de Playwright pasó 19 casos y 44 análisis de axe. Tras ajustar el orden de dibujo se repitieron las pruebas de marca, cabecera, pie y anchos. Pasaron los nueve casos aplicables y ocho análisis de axe. Ambas rondas omitieron la prueba de anchos duplicada en móvil. Axe no detectó infracciones. Quedaron contrastes que la herramienta no pudo evaluar automáticamente.
- Se probó el tamaño entre 320 y 1440 px, la navegación con teclado, la preferencia de movimiento reducido y el guiño único al pasar el puntero. Los fotogramas inicial y final coinciden. El nombre se mantiene idéntico durante el guiño. Se verificó el foco en Firefox y WebKitGTK en Inicio y Contacto. El sitio y el SVG interactivo independiente respondieron una vez a cada entrada del puntero.
- El script de lint sigue sin poder ejecutarse porque falta ESLint. Sin publicación ni comprobación de cachés de servicios externos.

### Integración del ordenador · 30 de diciembre de 2026

- Compilación local de 15 páginas, incluida la 404. Astro revisó 67 archivos sin errores, avisos ni sugerencias. Se comprobaron 606 enlaces internos en 14 páginas, títulos, descripciones, URL canónicas y datos estructurados.
- Se ejecutó la selección de Playwright de Inicio, Método, Nosotros, Recursos, Comparativa, Contacto, 404 y anchos intermedios. Pasaron 23 casos. La prueba de anchos se ejecuta una sola vez y omite su duplicado móvil. Se comprobaron las diez parejas de servicios, teclado, movimiento reducido, estados sin JavaScript y respuestas simuladas de éxito y error.
- Los 66 análisis de axe a 375 y 1440 px no detectaron infracciones. Hubo contrastes que requerían revisión manual. Se verificaron los del mensaje de éxito, el contador de las cinco guías y la explicación del comparador. El menor de esos contrastes fue 13,85 a 1.
- Capturas locales de las seis páginas entre 320 y 1440 px. Se verificaron también los detalles de las seis páginas en Firefox a 520 y 1280 px y en WebKitGTK a 375 y 1366 px, sin desbordamientos horizontales.
- La impresión A4 de una guía completa ocupa una página y conserva el sello. La colección ocupa cinco páginas. Se comprobó que el sello queda bajo la cabecera midiendo sus bordes, para evitar errores de redondeo por su inclinación.
- El proyecto sigue sin incluir el ejecutable de ESLint. La revisión local de los estados del formulario deja pendiente la comprobación de entrega real con el proveedor.

### Revisión anterior de Inicio · 30 de diciembre de 2026

- Compilación correcta. Astro revisó 66 archivos sin errores ni avisos. Revisión estática de 606 enlaces internos en 14 páginas sin destinos rotos.
- Selección de pruebas de Inicio, cabecera, navegación, servicios, demos y anchos intermedios. Pasaron 13 casos y se omitió el duplicado móvil de anchos. Los 54 análisis de axe no detectaron infracciones. Hubo contrastes que requerían revisión manual y se comprobaron los colores principales de Inicio. Este resultado corresponde a esa selección local.
- Revisión de 31 anchos entre 320 y 1920 px, teclado, movimiento reducido, accesos sin JavaScript y comprobaciones puntuales en Firefox y WebKitGTK. Se corrigió la discrepancia entre los nombres visibles y accesibles de los enlaces.
- `npm run lint` no pudo ejecutarse. El script invoca ESLint y falta el ejecutable en las dependencias del proyecto.

## Pendientes y propuestas

Las ideas nuevas se guardan en [propuestas.md](propuestas.md). La primera es compartir una pareja concreta de servicios. El botón superior del comparador comparte la página completa.

1. **Validación y publicación.** La entrega real del formulario y el canal de respuesta requieren una prueba autorizada con el proveedor. Revisar periódicamente los textos legales, los destinos 301 y el comportamiento de la 404.
2. **Evaluación del rediseño.** Como propuesta, comprobar si una persona nueva identifica los servicios en cinco segundos. Una vez publicada la revisión, comparar accesos a fichas, consultas recibidas y solicitudes de presupuesto por servicio con periodos equivalentes. No atribuir resultados a los cambios sin medición.
3. **Material futuro.** Valorar muestras reales una vez autorizadas.
4. **Mantenimiento técnico.** El 30 de diciembre de 2026, `npm audit --omit=dev` señaló 20 dependencias, dos con gravedad crítica (Astro y Vite). Evaluar las actualizaciones en una rama aparte y repetir las pruebas antes de cambiar de versión mayor. El contenedor final sirve archivos estáticos con Nginx. Mantener el servidor de desarrollo en local.

## Historial de continuidad

| Fecha | Decisión, motivo y trabajo realizado | Verificación y siguiente paso |
| --- | --- | --- |
| 2026-12-30 | Se consolidó en esta memoria el rediseño local descrito arriba y se enlazó desde AGENTS.md para continuar entre sesiones. | Documentación contrastada con las fuentes y el proyecto local. |
| 2026-12-30 | Se preparó la maqueta independiente `ordenador-gomgora.html` para alternar «En curso» y «Al terminar» en Contacto y Recursos. Buscarla en `~/.codex/visualizations/2026/12/30/` en el equipo original. | Se probaron ambos estados y el teclado en seis anchos de 320 a 1440 px. Axe no detectó infracciones en los dos estados a 375 y 1440 px. La maqueta previa se conserva fuera del repositorio. |
| 2026-12-30 | El usuario aprobó la integración. Se adaptaron la expresión y la mirada a Método, Nosotros, Comparar servicios, Recursos, Contacto y la 404. La ilustración completa sigue siendo exclusiva de Inicio. | Implementación local y pruebas descritas arriba. Se prepararon una lámina de los seis detalles, un recorrido en vídeo y una guía en PDF. Envíos simulados. Sin despliegue. |
| 2026-12-30 | Se exploró la cara como símbolo de marca. El comparador independiente `Gomgora-marcas.html`, la lámina `propuestas.png` y `Gomgora-identidad.zip` están en `~/.codex/visualizations/2026/12/30/01a2c6d3-b807-70a1-9bf0-f1287b54b4d3/identidad-gomgora/` en el equipo original. | Se probaron las marcas sobre copias de la web entre 320 y 1440 px, 72 combinaciones de vista del comparador, teclado y descarga de SVG. Seis análisis de axe sobre los enlaces de marca y diez sobre el comparador sin infracciones detectadas. Propuestas pendientes de elección. Sin cambios en la interfaz ni publicación. |
| 2026-12-30 | El usuario aprobó la propuesta A con el guiño de la cabecera. Se integraron el logotipo y su versión inversa, el favicon, los iconos alternativos, el símbolo para datos estructurados y la imagen para compartir. | Implementación y validación locales. El ZIP de la opción elegida, las capturas y la demostración del guiño están en `~/.codex/visualizations/2026/12/30/01a2c6d3-b807-70a1-9bf0-f1287b54b4d3/marca-integrada/` en el equipo original. Sin despliegue. |
| 2026-12-30 | A petición del usuario, se sustituyó el fondo oscuro de la tarjeta para redes y WhatsApp por la escena del ordenador y los cinco servicios. Se concentró la marca en el centro para admitir recortes. Se añadieron controles de imágenes en las [pruebas](tests/services.spec.ts). | Integración local. Originales, versión cuadrada y simulaciones en `~/.codex/visualizations/2026/12/30/01a2c6d3-b807-70a1-9bf0-f1287b54b4d3/compartir-gomgora/`. Sin despliegue ni envío a redes o WhatsApp. |
| 2026-12-30 | El usuario aprobó personalizar la tarjeta de cada servicio para reconocer la oferta al compartir el enlace. Se integraron cinco escenas y se ampliaron las [pruebas](tests/services.spec.ts) de imágenes y las reglas de [continuidad](AGENTS.md). | Implementación local. PNG, originales vectoriales, adaptaciones cuadradas y simulaciones en `~/.codex/visualizations/2026/12/30/01a2c6d3-b807-70a1-9bf0-f1287b54b4d3/compartir-servicios/`. Sin publicación ni mensajes reales. |
| 2026-12-30 | El usuario aprobó separar los textos de redes sociales y WhatsApp de los títulos SEO de Inicio y los cinco servicios. Se añadieron [seis pares de textos](src/data/social.ts) y se ampliaron las [pruebas](tests/services.spec.ts) y las pautas de [continuidad](AGENTS.md). | Comparación de los metadatos anteriores y actuales de las 15 páginas. Simulaciones y comparador independiente en `~/.codex/visualizations/2026/12/30/01a2c6d3-b807-70a1-9bf0-f1287b54b4d3/textos-para-compartir/`. Sin despliegue ni publicación en redes. |
| 2026-12-30 | El usuario aprobó compartir cada servicio por WhatsApp, correo o copia del enlace. Se integró el [menú](src/components/ui/ShareMenu.astro) junto a las migas de pan de las cinco fichas, con su tarjeta social y copia manual de reserva. | Implementación local. Capturas y vídeo de la interacción en `~/.codex/visualizations/2026/12/30/01a2c6d3-b807-70a1-9bf0-f1287b54b4d3/menu-compartir/`. Sin despliegue ni envíos reales. |
| 2026-12-30 | El usuario amplió Compartir a Inicio y a Comparar servicios. Se generalizó el componente anterior, se conservó la tarjeta de Inicio y se creó la del comparador con los prismáticos, el mensaje propio y los cinco símbolos. | Implementación local. Capturas y versiones horizontal y cuadrada en `~/.codex/visualizations/2026/12/30/01a2c6d3-b807-70a1-9bf0-f1287b54b4d3/compartir-inicio-comparador/`. Sin despliegue ni mensajes reales. |
| 2026-12-30 | El usuario pidió guardar las ideas por separado, sincronizar GitHub y desplegar. Se creó [propuestas.md](propuestas.md) con P-01 en espera y se integró el rediseño con Mesa en `main`. | La comprobación de la entrega incluye las páginas públicas de Mesa y la respuesta HTTP de la 404. Consultar [GitHub Actions](https://github.com/davidlgd1/gomgora_marketing_online_v101/actions) para el resultado de cada revisión. |
| 2026-12-30 | Publicación verificada de [`b13d635`](https://github.com/davidlgd1/gomgora_marketing_online_v101/commit/b13d63527857ca8430cbfa28d1727161bebc1c06). Se registró P-02 al medir el rendimiento móvil de Inicio. | Los controles públicos y el recorrido en móvil y escritorio pasaron. Las dos propuestas siguen pendientes de valoración. |
| 2026-12-30 | Se resolvió la falta de ESLint registrada en las revisiones anteriores. Se incorporó al inicio de `npm run qa` y se actualizó el flujo de GitHub Actions. | El análisis cubre también las pruebas de la web y de Mesa. Las comprobaciones locales se completaron antes de la sincronización. |
| 2026-12-30 | El usuario pidió sincronizar y desplegar. Coolify confirmó `c45c2c1` y `e369326` en producción, con el nuevo contenedor sano y la sustitución completada. | Verificadas las 16 páginas, ocho imágenes sociales, cinco redirecciones y la 404. Se recorrieron diez páginas a 375 y 1440 px sin errores de carga ni JavaScript. Al conservarse los archivos estáticos idénticos, `Last-Modified` mantuvo su fecha anterior. Para comprobar la versión, consultar el commit y el estado del contenedor en Coolify. Revisar por separado el [resultado de las pruebas en GitHub Actions](https://github.com/davidlgd1/gomgora_marketing_online_v101/actions/runs/52828150699). |
| 2026-12-31 | A petición del usuario se preparó la entrega de El taller de Gomgora. Incluye la [comparación de búsquedas](src/content/blog/visibilidad-google-maps.md), la [primera visita a una web](src/content/blog/web-para-abrir-un-negocio.md) y el [simulador de pedidos](src/content/blog/whatsapp-o-tienda-online.md). El índice antiguo `/blog.php` pasa a `/blog/` con un 301. | La instalación limpia y el build de la selección para Git generaron las mismas 21 páginas que el proyecto local. Se comprobaron los 848 enlaces internos, las cuatro rutas del blog en el sitemap y 48 combinaciones de ruta y ancho de pantalla. La salida pública se verifica por separado. |

Para próximas entradas, incluir la fecha, la decisión del usuario o la propuesta pendiente, su motivo, los archivos y rutas afectados, las comprobaciones realizadas y el estado de publicación. Si cambia un criterio, corregir el resumen vigente y conservar en el historial qué se sustituyó y por qué.
