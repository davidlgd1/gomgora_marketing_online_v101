Requisitos funcionales — Nueva web de Gomgora

1. Objetivo

Este documento define los 15 comportamientos que debe ofrecer la nueva web de Gomgora.

Los requisitos se han elaborado a partir de los archivos de la carpeta /contenido

inicio-nueva-gomgora.md
Gomgora-Impulso.md
escala-tiendas-online.md
pulso-redes-sociales.md
territorio-seo-local.md
escena-videos-ugc.md

Cada requisito incluye criterios de aceptación para que OpenCode pueda implementarlo y comprobarlo.

RF-01. Publicar la arquitectura principal de páginas

Prioridad: Obligatoria.

La web debe ofrecer las siguientes páginas principales:

Inicio: /

Soluciones: /soluciones/

Método: /metodo/

Contacto: /contacto/

Aviso legal: /aviso-legal/

Política de privacidad: /politica-privacidad/

Política de cookies: /politica-cookies/

Criterios de aceptación:

Todas las URLs responden correctamente en el build de producción.

Ninguna página principal queda huérfana.

No se crea una página o elemento de menú denominado Proyectos.

Las páginas legales utilizan únicamente datos corporativos confirmados.

Las URLs mantienen barra final de forma coherente con la configuración elegida.

RF-02. Publicar las cinco páginas de soluciones

Prioridad: Obligatoria.

La web debe generar una página individual para cada solución:

Solución

Descriptor

URL

Gomgora Impulso

Lanzamiento digital

/soluciones/impulso-lanzamiento-digital/

Gomgora Escala

Tiendas online

/soluciones/escala-tiendas-online/

Gomgora Pulso

Redes sociales y contenidos

/soluciones/pulso-redes-sociales/

Gomgora Territorio

SEO local y reputación

/soluciones/territorio-seo-local/

Gomgora Escena

Vídeos UGC y campañas

/soluciones/escena-videos-ugc/

Criterios de aceptación:

Cada documento adjunto genera una única página pública.

Cada página contiene el alcance, proceso, entregables, exclusiones y preguntas frecuentes de su fuente.

El nombre propio aparece acompañado de su descriptor en el H1 y en los puntos principales de navegación.

Ningún archivo fuente se publica como URL duplicada.

Las notas PENDIENTE DE CONFIRMACIÓN no se muestran al visitante ni se completan con datos inventados.

RF-03. Implementar el header principal

Prioridad: Obligatoria.

El header debe mostrar, en este orden:

Logotipo de Gomgora.

Soluciones.

Método.

CTA destacado: Presupuesto Gratis.

Criterios de aceptación:

El logotipo enlaza a /.

Cada elemento enlaza a la URL definida.

El CTA enlaza a /contacto/.

Proyectos no aparece en el header.

La página activa se comunica visualmente sin eliminar el enlace.

El header funciona en todas las páginas.

RF-04. Implementar el desplegable de soluciones

Prioridad: Obligatoria.

El elemento Soluciones del header debe permitir acceder a las cinco soluciones y a la página comparativa.

Criterios de aceptación:

El desplegable incluye nombre, descriptor y enlace de las cinco soluciones.

Incluye un enlace adicional “Ver todas las soluciones” hacia /soluciones/.

Se abre mediante un botón y no depende exclusivamente de hover.

Puede operarse con teclado.

Se cierra con Escape y devuelve el foco de forma predecible.

Los enlaces existen en el HTML y no dependen del renderizado cliente.

RF-05. Implementar la navegación móvil

Prioridad: Obligatoria.

En pantallas móviles, el header debe transformarse en un menú compacto con acceso a toda la navegación.

Criterios de aceptación:

Existe un botón con nombre accesible para abrir y cerrar el menú.

Soluciones muestra las cinco opciones mediante lista o acordeón.

El CTA Solicitar diagnóstico aparece dentro del menú.

El menú se cierra al navegar.

El foco queda contenido correctamente mientras el panel modal esté abierto.

El usuario puede completar toda la navegación con teclado.

RF-06. Crear la página central de Soluciones

Prioridad: Obligatoria.

La URL /soluciones/ debe funcionar como hub para comparar y elegir entre Impulso, Escala, Pulso, Territorio y Escena.

Criterios de aceptación:

Presenta las cinco soluciones con nombre, descriptor, público, objetivo y duración cuando esté confirmada.

Incluye un enlace directo a cada página individual.

Explica las principales diferencias entre soluciones que puedan confundirse.

Muestra cómo pueden conectarse por fases.

Incluye un CTA hacia el diagnóstico para usuarios que no saben cuál elegir.

No copia íntegramente el contenido de las páginas individuales.

RF-07. Permitir la identificación por problema desde Inicio

Prioridad: Obligatoria.

La home debe permitir que el visitante identifique su situación antes de conocer los nombres de las soluciones.

Criterios de aceptación:

Presenta al menos estos cinco escenarios:

Lanzar o renovar un negocio.

Empezar a vender por internet.

Mantener redes sociales con estrategia.

Mejorar la visibilidad de un establecimiento.

Crear vídeos para productos, promociones o anuncios.

Cada escenario dirige a la solución adecuada.

Las cinco soluciones se presentan también en un bloque propio.

El hero contiene la propuesta principal y el CTA sin depender de un slider.

Inicio enlaza a Método, Gomgora, Recursos, Soluciones y Contacto.

RF-08. Implementar interlinking contextual entre soluciones

Prioridad: Obligatoria.

Cada página de solución debe enlazar a otras soluciones únicamente cuando exista continuidad o complementariedad real.

Criterios de aceptación:

Cada solución muestra entre dos y tres relaciones contextuales.

Los enlaces se obtienen de una fuente de datos centralizada.

Los textos de enlace describen el destino y la relación.

No existen autorreferencias.

No se genera automáticamente un bloque indiscriminado de “todos los servicios” en cada página.

Se respetan como mínimo estas relaciones:

Impulso → Pulso y Territorio.

Escala → Escena y Pulso.

Pulso → Escena.

Territorio → Impulso y Pulso.

Escena → Pulso y Escala.

RF-09. Mostrar migas de pan

Prioridad: Obligatoria.

Todas las páginas interiores deben mostrar la posición del usuario dentro de la arquitectura.

Criterios de aceptación:

Las soluciones utilizan el patrón Inicio > Soluciones > Solución actual.

Inicio y Soluciones son enlaces reales.

La página actual se muestra como texto y no como enlace activo.

Las migas se generan desde datos estructurados, no mediante texto duplicado en cada plantilla.

La home no muestra migas de pan.

RF-10. Implementar CTA y formulario de contacto/presupuestos

Prioridad: Obligatoria.

Los CTA principales deben conducir a un formulario de diagnóstico que pueda identificar la solución de origen.

Criterios de aceptación:

Los CTA utilizan /contacto/ como destino.

Las páginas de solución pueden utilizar:

?solucion=impulso

?solucion=escala

?solucion=pulso

?solucion=territorio

?solucion=escena

El formulario preselecciona únicamente valores permitidos.

Incluye nombre, empresa, canal de contacto, solución, situación, objetivo y consentimiento.

Valida los campos obligatorios antes del envío.

Muestra mensajes comprensibles de éxito y error.

No solicita información sensible.

El endpoint o proveedor de envío se configura externamente y no expone credenciales en el navegador.

RF-11. Implementar preguntas frecuentes accesibles

Prioridad: Obligatoria.

Las preguntas frecuentes de Inicio y de cada solución deben presentarse mediante un componente reutilizable.

Criterios de aceptación:

Cada pregunta se implementa con elementos HTML nativos apropiados, preferentemente details y summary.

Puede abrirse y cerrarse mediante teclado.

El contenido existe en el HTML inicial.

Las preguntas se obtienen del contenido de la página o de una colección validada.

El marcado FAQPage solo se genera cuando las preguntas y respuestas son visibles.

No se inventan respuestas comerciales pendientes.

RF-12. Implementar el footer global

Prioridad: Obligatoria.

El footer debe proporcionar navegación secundaria, contexto corporativo y acceso legal.

Criterios de aceptación:

Incluye una descripción breve de Gomgora.

Incluye las cinco soluciones con nombre y descriptor.

Incluye Método, Gomgora, Recursos y Contacto.

Incluye Aviso legal, Privacidad y Cookies.

Solo muestra redes sociales con URL real.

Muestra el año actual automáticamente.

Obtiene los datos corporativos de una fuente centralizada.

No incluye Proyectos.

RF-13. Gestionar recursos y casos reales

Prioridad: Recomendable.

La sección Recursos debe admitir contenidos estáticos útiles y casos reales sin introducir un blog dinámico.

Criterios de aceptación:

Los recursos se crean durante el build desde contenido local.

La colección puede diferenciar guías, casos y contenidos informativos.

Los casos solo muestran clientes, testimonios, capturas y resultados autorizados.

Cada resultado incluye periodo y contexto.

La home puede destacar recursos o casos seleccionados.

No se generan contadores, logos, testimonios o métricas de relleno.

Si no existen recursos aprobados, /recursos/ puede quedar fuera del sitemap hasta estar preparada, pero no debe enlazar a una página vacía.

RF-14. Aplicar redirecciones desde las URLs antiguas

Prioridad: Obligatoria para el lanzamiento.
- lee REDIRECCIONES.md en la carpeta docs
Las URLs indexadas de la web anterior deben redirigir directamente a su equivalente nuevo.

Criterios de aceptación:

Se rastrea y confirma la lista real de URLs antes de configurar las redirecciones.

Se utiliza estado 301.

Cada URL antigua apunta directamente al destino final.

No existen cadenas ni bucles de redirección.

Como mínimo se revisan:

/servicios.php → /soluciones/

/diseno-web/ → Impulso.

/tiendas-online/ → Escala.

/redes-sociales/ → Pulso.

/posicionamiento-local-google/ → Territorio.

/videos-ugc-empresas/ → Escena.

Las URLs no confirmadas no se añaden por suposición.

RF-15. Generar metadatos y archivos de descubrimiento

Prioridad: Obligatoria.

El sitio debe generar automáticamente los elementos necesarios para que buscadores y agentes descubran e interpreten las páginas públicas.

Criterios de aceptación:

Cada página tiene title, meta description, canonical y Open Graph propios.

Se genera sitemap-index.xml únicamente con URLs canónicas publicables.

Se genera robots.txt con referencia al sitemap.

Se permite configurar por separado el acceso de rastreadores de búsqueda y entrenamiento de IA.

Inicio expone Organization, WebSite y OfferCatalog con datos confirmados.

Las páginas de solución exponen Service y BreadcrumbList.

Las FAQ visibles pueden exponer FAQPage.

Se puede publicar /llms.txt como complemento informativo generado desde datos existentes, sin tratarlo como sustituto del SEO.

No se publica una Agent Card mientras no exista un agente A2A funcional.

Matriz resumida de trazabilidad

Requisito

Área principal

RF-01

Arquitectura

RF-02

Contenido de soluciones

RF-03

Header

RF-04

Menú de soluciones

RF-05

Navegación móvil

RF-06

Hub de soluciones

RF-07

Inicio y conversión

RF-08

Interlinking

RF-09

Navegación contextual

RF-10

Captación

RF-11

FAQ

RF-12

Footer

RF-13

Recursos y prueba social

RF-14

Migración SEO

RF-15

SEO técnico y descubrimiento

Criterio general de finalización

Los requisitos funcionales se considerarán cumplidos cuando puedan demostrarse mediante navegación real, inspección del HTML generado, pruebas automáticas y build de producción. La existencia de un componente o archivo sin integración visible no se considera una función terminada.
