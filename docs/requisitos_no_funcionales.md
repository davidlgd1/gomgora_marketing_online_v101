Requisitos no funcionales — Nueva web de Gomgora

1. Objetivo

Este documento define los 15 atributos de calidad, restricciones técnicas y condiciones de operación de la nueva web de Gomgora.

Los requisitos no funcionales no describen nuevas páginas o acciones del usuario. Establecen cómo debe construirse, ejecutarse, mantenerse y validarse el sistema.

RNF-01. Arquitectura estática y stack tecnológico

Categoría: Arquitectura.

La web debe implementarse con Astro en salida estática, TypeScript estricto y Tailwind CSS 4. LEE Y GUIATE POR LA IDENTIDAD VISUAL DEL FICHERO "IDENTIDAD_VISUAL.md" en la carpeta /docs

Criterios de aceptación:

La configuración de Astro utiliza salida estática.

TypeScript funciona en modo estricto.

La interfaz utiliza Tailwind CSS 4 y tokens centralizados.

Los componentes son .astro por defecto.

Solo se utilizan islas cliente cuando una interacción no puede resolverse razonablemente con HTML y CSS.

El build público no requiere un proceso Node persistente para servir las páginas.

RNF-02. Ausencia de complejidad y superficie innecesarias

Categoría: Arquitectura y seguridad.

La web corporativa no debe incorporar WordPress, CMS, base de datos, login, panel administrativo, blog dinámico ni backend propio.

Criterios de aceptación:

No existen rutas de autenticación.

No existe conexión a bases de datos.

No se incluyen plugins o paneles administrativos.

El contenido se compila desde archivos locales.

Cualquier envío de formulario utiliza un endpoint externo o servicio independiente expresamente aprobado.

Cualquier futura capacidad agéntica con escritura se despliega fuera del frontend estático.

RNF-03. Rendimiento medible

Categoría: Rendimiento.

La web debe buscar una puntuación mínima de 95 en Lighthouse para Performance, Accessibility, Best Practices y SEO en las páginas principales, bajo condiciones de prueba documentadas.

Criterios de aceptación:

Las mediciones se realizan sobre build de producción.

Se comprueban como mínimo Inicio, Soluciones y una página individual.

La página mantiene un LCP objetivo inferior a 2,5 segundos.

El CLS objetivo es inferior a 0,1.

El INP objetivo es inferior a 200 milisegundos.

Si el entorno impide alcanzar o medir un objetivo, se documenta el resultado real sin falsearlo.

RNF-04. Optimización de recursos visuales

Categoría: Rendimiento.

Las imágenes y vídeos deben entregarse de forma adaptativa y sin bloquear innecesariamente la carga.

Criterios de aceptación:

Las imágenes utilizan AVIF o WebP cuando sea compatible.

Todas las imágenes incluyen anchura y altura explícitas.

Solo el recurso LCP recibe prioridad alta.

Los recursos situados fuera de la primera vista utilizan carga diferida.

Se generan tamaños responsivos.

No existe un vídeo de fondo pesado en móvil.

Las imágenes decorativas tienen alt=""; las informativas reciben un texto alternativo útil.

RNF-05. JavaScript mínimo y resiliencia

Categoría: Rendimiento y robustez.

El contenido y la navegación principales deben funcionar sin JavaScript.

Criterios de aceptación:

El HTML inicial contiene títulos, textos, enlaces y FAQ.

Las páginas individuales pueden leerse con JavaScript desactivado.

Los CTA continúan siendo enlaces funcionales.

Ninguna información esencial depende de carruseles o pestañas cliente.

Las dependencias JavaScript se justifican en la documentación.

No se incorporan librerías completas para interacciones que pueda resolver el navegador.

RNF-06. Accesibilidad WCAG 2.2 AA

Categoría: Accesibilidad.

La web debe diseñarse y comprobarse buscando conformidad con WCAG 2.2 nivel AA.

Criterios de aceptación:

Existe un único H1 por página.

La jerarquía de encabezados es lógica.

Toda función puede operarse con teclado.

El foco es visible.

Los controles tienen nombre accesible.

Los formularios incluyen etiquetas, instrucciones y mensajes de error asociados.

Los contrastes cumplen el nivel AA.

Las áreas táctiles tienen tamaño suficiente.

La web admite zoom al 200 % sin pérdida funcional.

El movimiento respeta prefers-reduced-motion.

RNF-07. Diseño responsive y mobile-first

Categoría: Experiencia de usuario.

La interfaz debe construirse desde móvil y adaptarse progresivamente a tabletas y escritorios.

Criterios de aceptación:

No existe desplazamiento horizontal a 320 px de ancho.

Header, menús, tablas, CTA y formularios se adaptan a móvil.

El contenido se prueba al menos en 320, 768, 1024 y 1440 px.

No se oculta en móvil información esencial disponible en escritorio.

La tipografía utiliza una escala fluida y legible.

Los componentes mantienen una separación coherente en todos los tamaños.

RNF-08. SEO técnico y rastreabilidad

Categoría: SEO.

Las páginas públicas deben ser rastreables, indexables e interpretables sin ejecutar lógica cliente.

Criterios de aceptación:

El contenido principal está en HTML estático.

Cada página tiene una URL canónica.

Los entornos de staging utilizan noindex.

Producción no bloquea accidentalmente a los rastreadores autorizados.

Sitemap, robots, canonicales y JSON-LD se validan después del build.

No existen títulos o descripciones duplicados.

No se crean páginas locales masivas con contenido equivalente.

El marcado estructurado coincide con el contenido visible.

RNF-09. Preparación para agentes y datos legibles por máquinas

Categoría: Interoperabilidad.

La información de Gomgora debe poder interpretarse mediante HTML semántico, datos estructurados y fuentes de contenido consistentes.

Criterios de aceptación:

Los nombres, descriptores, URLs y relaciones de las soluciones están estructurados.

OfferCatalog enumera únicamente soluciones publicadas.

robots.txt permite configurar OAI-SearchBot y GPTBot de manera independiente.

/llms.txt, si se publica, se genera desde la misma información que la web.

No se mantiene una segunda versión manual y divergente de la oferta para agentes.

No se publica /.well-known/agent-card.json sin un endpoint A2A operativo.

Los formularios mantienen etiquetas, botones y estados comprensibles para agentes de navegador y tecnologías de asistencia.

RNF-10. Seguridad del frontend y del despliegue

Categoría: Seguridad.

La web debe reducir la superficie de ataque y aplicar defensas coherentes con un sitio estático.

Criterios de aceptación:

No se incluyen secretos, tokens o credenciales en código cliente, JSON público, imágenes o repositorio.

No se inserta HTML no confiable.

Los parámetros de URL y datos de formulario se validan mediante listas o esquemas.

Los enlaces externos utilizan atributos seguros cuando abren otra pestaña.

Se configuran, cuando la infraestructura lo permita:

Content-Security-Policy.

Strict-Transport-Security.

X-Content-Type-Options.

Referrer-Policy.

Permissions-Policy.

Se ejecuta una auditoría de dependencias antes de publicar.

Las dependencias críticas se fijan mediante archivo de bloqueo.

RNF-11. Privacidad y minimización de datos

Categoría: Privacidad.

La web debe recoger únicamente la información necesaria para gestionar solicitudes comerciales.

Criterios de aceptación:

El formulario no solicita categorías especiales de datos.

Existe consentimiento explícito vinculado a la política de privacidad.

Las analíticas y servicios de terceros se documentan.

No se cargan cookies opcionales antes del consentimiento cuando este sea necesario.

El sitio funciona sin aceptar cookies no esenciales.

Los textos legales utilizan datos reales y quedan señalados para revisión profesional.

No se afirma cumplimiento jurídico como resultado de una comprobación técnica.

RNF-12. Mantenibilidad y fuente única de verdad

Categoría: Mantenibilidad.

La información global, las colecciones y el contenido editorial deben estar desacoplados de los componentes.

Criterios de aceptación:

Los datos corporativos se centralizan en src/config/site.ts.

La navegación se define en una única fuente validada.

Las soluciones y sus relaciones se definen en una colección central.

El contenido largo se mantiene en Markdown y no se duplica dentro de componentes.

Las colecciones repetibles utilizan JSON o contenido estructurado.

Los componentes no contienen teléfonos, emails o direcciones escritos directamente.

Modificar un dato global actualiza todas sus apariciones después del build.

RNF-13. Integridad editorial y trazabilidad

Categoría: Calidad de contenido.

La implementación debe preservar la oferta aprobada y distinguir los datos confirmados de los pendientes.

Criterios de aceptación:

No se inventan precios, resultados, clientes, testimonios, certificaciones ni ventajas.

Cada página final se compara con su Markdown fuente.

Los PENDIENTE DE CONFIRMACIÓN se trasladan a una lista interna de incidencias.

Las exclusiones comerciales no desaparecen durante el diseño.

Escena no se presenta como gestión de campañas.

Pulso no se presenta como community management completo.

Territorio no promete primeras posiciones.

Escala no promete ventas.

Los cambios editoriales relevantes pueden identificarse mediante control de versiones.

RNF-14. Compatibilidad con Docker y Coolify

Categoría: Despliegue.

El proyecto debe poder construirse y desplegarse de forma reproducible en Coolify mediante Dockerfile.

Criterios de aceptación:

El Dockerfile utiliza compilación multietapa.

La fase final contiene únicamente los archivos y dependencias necesarios para servir la web.

El contenedor final utiliza un usuario no privilegiado cuando sea viable.

Existe un endpoint o mecanismo de healthcheck.

Las variables de entorno se documentan y no contienen valores secretos en el repositorio.

El build de Docker se prueba antes de la entrega.

Los archivos estáticos se sirven con compresión y caché adecuadas.

El despliegue fuerza HTTPS en producción.

RNF-15. Puertas de calidad y compatibilidad

Categoría: Aseguramiento de calidad.

Ninguna versión debe considerarse lista para producción sin superar una secuencia reproducible de validaciones.

Criterios de aceptación:

La instalación utiliza el archivo de bloqueo.

astro check finaliza sin errores.

Lint y formato finalizan sin errores.

Las pruebas automatizadas disponibles finalizan correctamente.

El build de producción se completa.

Se comprueban enlaces internos y páginas 404.

Se revisa la consola del navegador.

Se prueban las últimas versiones estables de Chrome, Firefox y Safari, además de navegadores móviles representativos.

Se prueba la navegación completa con teclado.

Se validan sitemap, robots, canonicales y JSON-LD.

Se documentan los resultados reales de Lighthouse.

Un fallo bloqueante impide marcar la entrega como terminada.

Matriz resumida de calidad

Requisito

Área

RNF-01

Stack

RNF-02

Simplicidad

RNF-03

Rendimiento

RNF-04

Recursos visuales

RNF-05

JavaScript y resiliencia

RNF-06

Accesibilidad

RNF-07

Responsive

RNF-08

SEO técnico

RNF-09

Preparación agéntica

RNF-10

Seguridad

RNF-11

Privacidad

RNF-12

Mantenibilidad

RNF-13

Integridad editorial

RNF-14

Despliegue

RNF-15

Control de calidad

Criterio general de finalización

Los requisitos no funcionales se considerarán cumplidos únicamente cuando existan evidencias verificables: configuración, código, HTML generado, resultados de pruebas, informes de auditoría y build reproducible. No debe describirse la web como rápida, segura, accesible, optimizada o agéntica basándose únicamente en la intención de diseño.
