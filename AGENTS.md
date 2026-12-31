# AGENTS.md — GOMGORA MARKETING ONLINE

## 1. Propósito del archivo

Este documento define las reglas de trabajo para cualquier agente de inteligencia artificial que participe en el desarrollo, mantenimiento o revisión de la web de **Gomgora Marketing Online**.

El agente debe utilizar este archivo como guía operativa principal y consultar siempre la documentación existente antes de crear, modificar o eliminar código, contenido, estilos, componentes, rutas o configuraciones.

La web debe transmitir que Gomgora es una agencia moderna, creativa, estratégica y orientada a resultados, especializada en:

- Lanzamiento digital de negocios.
- Tiendas online.
- Gestión de contenidos y redes sociales.
- SEO local y Perfil de Empresa de Google.
- Vídeos UGC, campañas y avatares virtuales.
- Diseño web y presencia digital.

---

# 2. Estructura documental del proyecto

El proyecto contiene dos carpetas principales de referencia:

```text
/docs
/contenido
```

## 2.1. Carpeta `/docs`

Contiene la documentación técnica, visual y estratégica que gobierna el desarrollo.

Archivos disponibles:

```text
/docs/IDENTIDAD_VISUAL.md
/docs/REDIRECCIONES.md
/docs/requisitos_funcionales.md
/docs/requisitos_no_funcionales.md
```

### `/docs/IDENTIDAD_VISUAL.md`

Define:

- Dirección artística.
- Paleta de colores.
- Tipografías.
- Espaciado.
- Composiciones.
- Componentes.
- Estilo de botones.
- Diseño responsive.
- Animaciones.
- Tratamiento de imágenes.
- Identidad de cada servicio.
- Elementos permitidos y prohibidos.

Este archivo es la referencia visual principal.

Antes de crear o modificar cualquier componente visual, sección, página, animación o estilo, el agente debe consultar este documento.

No se deben tomar decisiones visuales que contradigan sus reglas.

### `/docs/REDIRECCIONES.md`

Define:

- Redirecciones permanentes.
- Rutas antiguas.
- Rutas nuevas.
- Slugs que deben conservarse.
- Cambios de arquitectura.
- Reglas para evitar errores 404.
- Conservación del posicionamiento SEO existente.

Antes de modificar rutas, slugs, páginas o estructura de navegación, el agente debe consultar este documento.

No se debe eliminar ni cambiar una ruta existente sin revisar previamente sus redirecciones.

Las redirecciones permanentes deben utilizar código HTTP `301`.

### `/docs/requisitos_funcionales.md`

Define las funcionalidades que debe ofrecer la web.

El agente debe:

- Implementar todos los requisitos aplicables.
- No eliminar funcionalidades definidas.
- Comprobar si una tarea afecta a otros requisitos.
- Marcar claramente cualquier requisito que no pueda cumplirse.
- Evitar añadir funcionalidades no solicitadas que aumenten la complejidad.

### `/docs/requisitos_no_funcionales.md`

Define las condiciones de calidad del proyecto.

Incluye criterios relacionados con:

- Rendimiento.
- Accesibilidad.
- SEO.
- Seguridad.
- Mantenibilidad.
- Compatibilidad.
- Diseño responsive.
- Calidad del código.
- Optimización de recursos.
- Experiencia de usuario.

El agente debe comprobar estos requisitos antes de considerar terminada cualquier tarea.

---

## 2.2. Carpeta `/contenido`

Contiene los textos oficiales y la estructura de contenido de las páginas.

Archivos disponibles:

```text
/contenido/contacto.md
/contenido/escala-tiendas-online.md
/contenido/escena-videos-ugc.md
/contenido/Gomgora Impulso.md
/contenido/inicio-nueva-gomgora.md
/contenido/pulso-redes-sociales.md
/contenido/territorio-seo-local.md
```

Estos archivos son la fuente principal de contenido.

El agente debe respetar:

- Títulos.
- Subtítulos.
- Párrafos.
- Listas.
- Propuestas de valor.
- Llamadas a la acción.
- Descripción de servicios.
- Mensajes comerciales.
- Enlaces internos indicados.
- Jerarquía temática.

No se debe inventar contenido empresarial, servicios, datos, cifras, testimonios, clientes, precios o resultados.

Se permite mejorar ligeramente la redacción cuando sea necesario para:

- Corregir errores.
- Mejorar claridad.
- Adaptar textos a componentes.
- Evitar repeticiones.
- Mejorar legibilidad.
- Mejorar SEO sin alterar el sentido.

No se permite cambiar la propuesta comercial sin autorización expresa.

---

# 3. Mapeo de contenidos y páginas

El agente debe utilizar el siguiente mapeo como referencia inicial:

| Archivo de contenido | Página o servicio |
|---|---|
| `inicio-nueva-gomgora.md` | Página de inicio |
| `contacto.md` | Página de contacto |
| `Gomgora Impulso.md` | Servicio Gomgora Impulso |
| `escala-tiendas-online.md` | Servicio Gomgora Escala |
| `pulso-redes-sociales.md` | Servicio Gomgora Pulso |
| `territorio-seo-local.md` | Servicio Gomgora Territorio |
| `escena-videos-ugc.md` | Servicio Gomgora Escena |

Antes de crear una página, el agente debe localizar su archivo correspondiente dentro de `/contenido`.

Si el nombre del archivo contiene espacios o mayúsculas, no debe asumirse que ese nombre será el slug público.

Los slugs deben ser legibles, consistentes y compatibles con las reglas de `/docs/REDIRECCIONES.md`.

---

# 4. Orden obligatorio de consulta

Antes de realizar cambios relevantes, el agente debe revisar los documentos en este orden:

1. `AGENTS.md`
2. `/docs/requisitos_funcionales.md`
3. `/docs/requisitos_no_funcionales.md`
4. `/docs/IDENTIDAD_VISUAL.md`
5. `/docs/REDIRECCIONES.md`
6. Archivo correspondiente de `/contenido`
7. [memoria.md](memoria.md) para recuperar decisiones vigentes, cambios y pendientes de gomgora.com y [propuestas.md](propuestas.md) para registrar las ideas sin implementar
8. Código existente relacionado con la tarea

Al cerrar una intervención con cambios o decisiones relevantes, actualizar la misma memoria y añadir una entrada fechada. Distinguir propuestas, acuerdos, implementación local y publicación verificada. Si el código o las instrucciones actuales difieren de una entrada antigua, dejar constancia de la evolución.

No se debe comenzar a programar basándose únicamente en el prompt del usuario si ya existe documentación específica en el repositorio.

La documentación del proyecto prevalece sobre decisiones improvisadas.

Si dos documentos se contradicen, el agente debe:

1. Detectar la contradicción.
2. No escoger arbitrariamente.
3. Explicar qué archivos entran en conflicto.
4. Aplicar la opción menos destructiva solo cuando sea imprescindible.
5. Solicitar aclaración cuando la contradicción afecte al resultado final.

---

# 5. Stack y restricciones técnicas

La web debe construirse con un enfoque estático, rápido, seguro y fácil de mantener.

## 5.1. Tecnologías principales

- Astro.
- TypeScript.
- HTML semántico.
- CSS moderno.
- JavaScript solo cuando sea necesario.
- Datos estructurados en archivos locales.
- Contenido procedente de Markdown, JSON o TypeScript.
- Despliegue mediante Dockerfile en Coolify.

## 5.2. Restricciones

No introducir sin autorización:

- WordPress.
- Bases de datos.
- Panel de administración.
- Login.
- Registro de usuarios.
- Blog.
- Backend generalista.
- CMS externo.
- Dependencias pesadas.
- Frameworks de interfaz innecesarios.
- Procesamiento en servidor cuando pueda resolverse estáticamente.

La web debe minimizar la superficie de ataque.

No se debe añadir complejidad técnica solo porque una librería permita hacerlo.

---

# 6. Arquitectura recomendada

La estructura del proyecto debe mantenerse clara y predecible.

Ejemplo orientativo:

```text
src/
├── assets/
├── components/
│   ├── common/
│   ├── layout/
│   ├── sections/
│   ├── services/
│   └── ui/
├── data/
├── layouts/
├── pages/
│   ├── index.astro
│   ├── contacto.astro
│   └── servicios/
├── styles/
├── config/
└── utils/

contenido/
docs/
public/
```

No crear carpetas duplicadas para la misma función.

No colocar componentes reutilizables dentro de una página concreta.

No incluir contenido empresarial importante directamente en componentes cuando deba ser reutilizable o editable desde un único lugar.

---

# 7. Gestión de datos y contenido

Los datos globales deben centralizarse.

Ejemplos:

```text
src/config/site.ts
src/data/navigation.ts
src/data/services.ts
src/data/contact.ts
```

Centralizar como mínimo:

- Nombre de la empresa.
- Teléfono.
- Correo electrónico.
- WhatsApp.
- Dirección.
- Redes sociales.
- Horarios.
- URL principal.
- Llamadas a la acción globales.
- Navegación.
- Servicios.
- Datos legales comunes.

No duplicar datos de contacto en múltiples componentes.

Los textos extensos deben mantenerse en `/contenido` siempre que sea posible.

---

# 8. Reglas de diseño visual

Toda implementación visual debe respetar `/docs/IDENTIDAD_VISUAL.md`.

## 8.1. Dirección general

La web debe sentirse:

- Moderna.
- Editorial.
- Estratégica.
- Creativa.
- Tecnológica.
- Cercana.
- Clara.
- Profesional.
- Dinámica.
- Orientada a conversión.

## 8.2. Referencias conceptuales

La dirección visual puede inspirarse en:

- Stripe para estructura.
- Pentagram para personalidad editorial.
- Linear para microinteracciones.
- Nike para campañas y fuerza visual.
- Apple para jerarquía.
- Vercel para consistencia modular.

No copiar literalmente:

- Composiciones.
- Textos.
- Ilustraciones.
- Componentes.
- Animaciones.
- Iconografía.
- Identidad corporativa.

## 8.3. Composiciones

Evitar páginas construidas únicamente con tarjetas.

Combinar:

- Secciones a pantalla completa.
- Composiciones asimétricas.
- Imágenes grandes.
- Mockups.
- Vídeos.
- Métricas.
- Bloques editoriales.
- Fondos claros y oscuros.
- Cards solo cuando agrupen información útil.

Cada sección debe tener una función concreta.

---

# 9. Identidad de los servicios

Cada servicio debe mantener la identidad general de Gomgora y disponer de un acento propio.

## Gomgora Impulso

Enfoque:

- Lanzamiento.
- Activación.
- Identidad inicial.
- Web.
- Perfil de Google.
- Campaña inaugural.
- Primeros 90 días.

Debe transmitir movimiento y puesta en marcha.

## Gomgora Escala

Enfoque:

- Tiendas online.
- Catálogo.
- Productos.
- Pagos.
- Pedidos.
- Crecimiento.
- Optimización.

Debe transmitir sistema, expansión y conversión.

## Gomgora Pulso

Enfoque:

- Redes sociales.
- Estrategia de contenidos.
- Publicación.
- Continuidad.
- Vídeos UGC.
- Plan anual.

Debe transmitir ritmo y presencia constante.

## Gomgora Territorio

Enfoque:

- SEO local.
- Perfil de Empresa de Google.
- Reseñas.
- Reputación.
- Mapas.
- Negocios con local físico.
- Plan anual.

Debe transmitir cercanía, autoridad y dominio local.

## Gomgora Escena

Enfoque:

- Vídeos UGC.
- Avatares.
- Personas.
- Guiones.
- Campañas.
- Variaciones publicitarias.
- Packs y planes mensuales.

Debe transmitir movimiento, creatividad y capacidad audiovisual.

---

# 10. Componentes

Los componentes deben:

- Tener una responsabilidad clara.
- Ser reutilizables cuando tenga sentido.
- Recibir datos mediante propiedades.
- Evitar contenido empresarial hardcodeado.
- Ser accesibles.
- Funcionar correctamente en móvil.
- Mantener estilos coherentes.
- No incluir lógica innecesaria.

Ejemplos de componentes reutilizables:

```text
Header
Footer
ServiceHero
ServiceOverview
FeatureGrid
ProcessTimeline
ProjectShowcase
MetricBlock
Testimonial
FaqAccordion
ContactForm
CallToAction
WhatsAppButton
SectionHeading
VideoCard
MockupFrame
```

No crear componentes triviales que solo envuelvan una etiqueta sin aportar reutilización, consistencia o claridad.

---

# 11. Navegación

La navegación principal debe incluir:

```text
Inicio
Nosotros
Servicios
Contacto
```

El menú de servicios debe incluir:

```text
Gomgora Impulso
Gomgora Escala
Gomgora Pulso
Gomgora Territorio
Gomgora Escena
```

Debe existir una llamada a la acción principal visible, como:

```text
Solicitar propuesta
```

La navegación debe:

- Ser accesible mediante teclado.
- Indicar la página activa.
- Ser clara en móvil.
- Evitar menús excesivamente complejos.
- Respetar las rutas y redirecciones existentes.

---

# 12. SEO

Cada página debe tener:

- Un único `h1`.
- Jerarquía correcta de `h2` y `h3`.
- `title` único.
- Meta description única.
- URL canónica.
- Open Graph.
- Datos estructurados cuando correspondan.
- Texto alternativo en imágenes.
- Enlaces internos descriptivos.
- Contenido rastreable.
- Sitemap.
- Robots correctamente configurado.
- Favicon.
- Buena semántica HTML.

No usar encabezados solo por su tamaño visual.

No ocultar contenido principal dentro de JavaScript innecesario.

No inventar ubicaciones, servicios o áreas geográficas.

Las páginas de servicio deben enlazarse entre sí de forma natural cuando exista relación temática.

---

# 13. SEO local

Gomgora tiene un fuerte enfoque en negocios locales.

Cuando el contenido lo permita, el agente debe reforzar:

- Alcalá de Guadaíra.
- Sevilla.
- Posicionamiento local.
- Perfil de Empresa de Google.
- Reseñas.
- Búsquedas cercanas.
- Captación de clientes de proximidad.

No repetir ubicaciones de forma artificial.

No convertir los textos en contenido sobreoptimizado.

La intención de búsqueda y la claridad comercial tienen prioridad sobre la repetición de palabras clave.

---

# 14. Redirecciones y rutas

Antes de:

- Cambiar un slug.
- Renombrar una página.
- Eliminar una ruta.
- Mover contenido.
- Reestructurar servicios.

El agente debe revisar:

```text
/docs/REDIRECCIONES.md
```

Toda URL antigua con valor SEO debe redirigirse a su equivalente más relevante.

No redirigir todas las rutas antiguas a la página de inicio.

No crear cadenas de redirecciones.

No crear bucles.

---

# 15. Rendimiento

Objetivo:

```text
PageSpeed superior a 90
```

El agente debe priorizar:

- HTML estático.
- JavaScript mínimo.
- Hidratación selectiva.
- Imágenes WebP o AVIF.
- Dimensiones explícitas.
- `srcset` y `sizes`.
- Lazy loading fuera del primer viewport.
- Precarga del recurso LCP cuando sea necesario.
- Fuentes locales.
- Subconjuntos tipográficos.
- CSS reducido.
- Animaciones mediante `transform` y `opacity`.
- Componentes Astro sin hidratación cuando no sea necesaria.

Evitar:

- Vídeos pesados en reproducción automática.
- WebGL sin justificación.
- Librerías completas para una función pequeña.
- Carruseles pesados.
- Dependencias duplicadas.
- Fuentes remotas innecesarias.
- Imágenes sin optimizar.
- Efectos que bloqueen el hilo principal.

---

# 16. Accesibilidad

La web debe:

- Poder utilizarse con teclado.
- Mantener foco visible.
- Tener contraste suficiente.
- Utilizar etiquetas de formulario.
- Incluir mensajes de error comprensibles.
- Usar botones para acciones.
- Usar enlaces para navegación.
- Tener áreas táctiles de al menos 44 × 44 px.
- Respetar `prefers-reduced-motion`.
- Incluir textos alternativos útiles.
- Mantener un orden lógico de lectura.
- No depender solo del color para transmitir información.

Los acordeones y menús deben incluir los atributos ARIA necesarios.

---

# 17. Responsive

El diseño debe construirse con enfoque mobile first.

Debe revisarse al menos en:

```text
320 px
375 px
768 px
1024 px
1280 px
1440 px
```

En móvil:

- Apilar composiciones complejas.
- Reducir elementos decorativos.
- Mantener los CTA visibles.
- Evitar desbordamientos horizontales.
- Adaptar los titulares.
- Mantener legibilidad.
- No depender de hover.
- Optimizar vídeos y mockups.

No aceptar como responsive una versión de escritorio simplemente encogida.

---

# 18. Animaciones

Las animaciones deben ser discretas y funcionales.

Permitidas:

- Aparición suave.
- Desplazamiento corto.
- Escala ligera.
- Revelado de imágenes.
- Líneas de progreso.
- Cambios de estado.
- Animación de mockups.
- Hover controlado.
- Transiciones entre secciones.

Prohibidas o desaconsejadas:

- Scroll secuestrado.
- Animaciones permanentes.
- Cursores personalizados invasivos.
- Parallax fuerte.
- Texto moviéndose mientras se lee.
- Efectos que retrasen el acceso al contenido.
- Animaciones que causen saltos de diseño.

Toda animación debe degradarse correctamente cuando el usuario prefiera movimiento reducido.

---

# 19. Imágenes, vídeos y recursos visuales

Priorizar:

- Proyectos reales.
- Capturas reales.
- Mockups propios.
- Negocios reales.
- Fotografías de clientes.
- Vídeos UGC.
- Material producido por Gomgora.

No utilizar imágenes genéricas cuando exista material real.

No inventar logotipos, clientes o proyectos.

Las imágenes deben:

- Tener texto alternativo.
- Tener dimensiones.
- Estar optimizadas.
- Utilizar formatos modernos.
- Mantener proporciones consistentes.
- Evitar texto importante incrustado.

Los vídeos deben:

- Comenzar sin sonido.
- Tener controles cuando proceda.
- Tener miniatura.
- Estar comprimidos.
- No bloquear la carga inicial.
- No reproducirse si el ahorro de datos o movimiento reducido lo desaconsejan.

---

# 20. Formularios y contacto

El formulario principal debe solicitar solo la información necesaria.

Campos recomendados:

- Nombre.
- Empresa.
- Correo electrónico o teléfono.
- Servicio de interés.
- Mensaje.
- Consentimiento de privacidad.

Debe incluir:

- Validación.
- Mensajes de error claros.
- Estado de envío.
- Confirmación.
- Protección antispam.
- Accesibilidad.
- Aviso legal y privacidad.

No exponer credenciales SMTP en el cliente.

No incluir secretos en variables públicas.

---

# 21. Seguridad

Aunque la web sea estática, el agente debe aplicar buenas prácticas.

No debe:

- Exponer secretos.
- Insertar HTML no confiable.
- Añadir dependencias sin revisar.
- Incluir scripts externos innecesarios.
- Desactivar protecciones del navegador.
- Permitir formularios sin validación.
- Publicar datos privados.
- Incluir claves en el repositorio.

Las dependencias deben mantenerse al mínimo.

Cualquier integración externa debe justificarse.

---

# 22. Calidad de código

El código debe ser:

- Legible.
- Tipado.
- Modular.
- Semántico.
- Predecible.
- Fácil de mantener.
- Coherente con el código existente.

Reglas:

- Usar TypeScript.
- Evitar `any`.
- Nombrar variables de forma descriptiva.
- Evitar funciones excesivamente largas.
- Evitar duplicación.
- Eliminar código muerto.
- No dejar `console.log`.
- No dejar comentarios obsoletos.
- No introducir dependencias para tareas triviales.
- Mantener las importaciones ordenadas.
- Respetar el formateador y linter del proyecto.

No reescribir archivos completos cuando un cambio localizado sea suficiente.

---

# 23. Contenido y tono

El tono de Gomgora debe ser:

- Claro.
- Cercano.
- Profesional.
- Comercial.
- Seguro.
- Directo.
- Comprensible.
- Sin tecnicismos innecesarios.

Evitar expresiones vacías como:

- Llevamos tu negocio al siguiente nivel.
- Soluciones digitales a medida.
- Transformamos ideas en experiencias.
- Innovación y creatividad.
- Resultados garantizados.
- Somos apasionados del marketing.

No prometer resultados garantizados.

No inventar urgencia ni escasez.

No abusar de signos de exclamación.

---

# 24. Prohibiciones específicas

El agente no debe:

- Inventar contenido.
- Inventar estadísticas.
- Inventar testimonios.
- Inventar clientes.
- Inventar premios.
- Inventar certificaciones.
- Inventar precios.
- Inventar ubicaciones.
- Cambiar la oferta comercial.
- Ignorar los archivos de `/contenido`.
- Contradecir `/docs/IDENTIDAD_VISUAL.md`.
- Cambiar rutas sin consultar `/docs/REDIRECCIONES.md`.
- Crear una web basada exclusivamente en cards.
- Utilizar animaciones como sustituto de contenido.
- Añadir WordPress, base de datos, login o blog.
- Introducir dependencias pesadas sin necesidad.
- Ocultar errores.
- Dar una tarea por terminada sin comprobarla.

---

# 25. Flujo de trabajo obligatorio

## Antes de programar

1. Leer la petición.
2. Identificar las páginas y componentes afectados.
3. Consultar los documentos relacionados.
4. Consultar el contenido oficial.
5. Revisar la implementación existente.
6. Detectar dependencias.
7. Preparar un plan breve.
8. Confirmar que no se contradicen requisitos.

## Durante la implementación

1. Realizar cambios pequeños y controlados.
2. Reutilizar componentes existentes.
3. Mantener consistencia visual.
4. Evitar duplicación.
5. Comprobar responsive.
6. Mantener accesibilidad.
7. Mantener rendimiento.
8. No alterar contenido ajeno a la tarea.

## Después de programar

1. Ejecutar la compilación.
2. Ejecutar comprobaciones de tipos.
3. Ejecutar ESLint con `npm run lint`.
4. Revisar enlaces.
5. Revisar rutas.
6. Revisar consola.
7. Revisar responsive.
8. Revisar accesibilidad básica.
9. Revisar SEO básico.
10. Confirmar cumplimiento de requisitos.
11. Informar de cualquier limitación real.

---

# 26. Comandos de validación

El agente debe utilizar los comandos definidos en `package.json`.

Revisar `package.json` antes de ejecutar los comandos. Usar `npm ci` para una instalación reproducible y `npm run qa` para el control completo que ejecuta GitHub Actions. Este flujo empieza por ESLint y continúa con tipos, compilación y Playwright con axe.

Para analizar solo el código, ejecutar `npm run lint`. La configuración de `eslint.config.mjs` cubre JavaScript, TypeScript, plantillas y scripts de Astro, pruebas y configuración del proyecto. Corregir los errores y avisos en su origen. Conservar fuera del análisis los resultados generados y los informes.

Usar `npm run dev` durante el desarrollo. Para comprobar los tipos por separado, ejecutar `npm run check`. Para revisar el sitio estático, ejecutar `npm run build` y después `npm run preview`.

La tarea no debe darse por terminada si `npm run build` falla.

---

# 27. Criterios de finalización

Una tarea solo se considera terminada cuando:

- Cumple la petición.
- Respeta los requisitos funcionales.
- Respeta los requisitos no funcionales.
- Respeta la identidad visual.
- Utiliza el contenido correcto.
- Mantiene las rutas o redirecciones.
- Compila correctamente.
- No introduce errores visibles.
- Funciona en móvil.
- Mantiene accesibilidad básica.
- No empeora el rendimiento de forma injustificada.
- No inventa datos.
- No deja trabajo crítico sin señalar.

---

# 28. Formato de respuesta del agente

Al terminar una tarea, el agente debe informar de forma breve:

```text
Resumen:
- Cambios realizados.

Archivos modificados:
- Ruta de cada archivo.

Validaciones:
- Build.
- Tipos.
- Linter.
- Responsive.
- SEO o accesibilidad cuando proceda.

Pendientes o limitaciones:
- Solo problemas reales.
```

No afirmar que una validación se ha realizado si no se ha ejecutado.

No ocultar errores.

---

# 29. Prioridad de decisiones

Cuando existan varias soluciones posibles, priorizar en este orden:

1. Claridad para el usuario.
2. Conversión.
3. Accesibilidad.
4. Rendimiento.
5. SEO.
6. Mantenibilidad.
7. Coherencia visual.
8. Sofisticación estética.
9. Animación.
10. Novedad técnica.

Una solución más vistosa no es mejor si empeora la claridad, la velocidad o la conversión.

---

# 30. Regla final

La web de Gomgora debe demostrar la capacidad de la agencia mediante su propio diseño.

Cada decisión debe contribuir a que el visitante:

1. Entienda qué hace Gomgora.
2. Identifique qué servicio necesita.
3. Perciba profesionalidad y diferenciación.
4. Vea ejemplos o pruebas.
5. Confíe en la agencia.
6. Contacte o solicite una propuesta.

El agente debe construir una web moderna y memorable, pero nunca a costa de la claridad, el rendimiento, la accesibilidad o el objetivo comercial.

## Comprobación de servicios y contacto

Ejecutar `npm run qa` para el control completo o `npm run qa:a11y` para probar el build ya generado. Las pruebas bloquean ante infracciones en inicio, menú, preguntas, comparativa, cinco servicios y validación de contacto en Chromium de escritorio y móvil emulado. No se envían formularios. Revisar resultados incompletos en los adjuntos JSON del informe HTML.

Las pruebas del taller ficticio cubren el cambio entre servicios, boceto y vistas de tres sectores, zoom, selección de acabados, cantidades, carrito lateral, calendario con carruseles y encuestas, fotos, horarios y acciones simuladas del mapa, además de la reproducción bajo demanda de tres estilos de anuncio y dos variantes de producto en 3D. Los ejemplos no representan un encargo real. Mantener el carrito sin pagos ni envíos y el mapa sin geolocalización.

En Método y Nosotros, el mismo control comprueba las cinco fases del taller, los botones de avance y retroceso, la navegación con teclado, los desplegables y el acceso a los servicios. Al cambiar las fases, mantener la posición de los controles y comprobar que el selector de pasos sigue siendo utilizable con JavaScript desactivado.

En Contacto, comprobar la selección desde las cinco fichas, la opción general, las preguntas de cada servicio, los borradores y ambos canales de respuesta. Las pruebas de envío de `tests/services.spec.ts` solo usan datos ficticios y una ruta local interceptada. Revisar el estado de error y el reintento sin contactar con Formspree.

En el pie de página, el mismo control comprueba la postal, los cinco servicios, la página activa y la vuelta al inicio con teclado. También revisa el tamaño de los enlaces en móvil, tableta y escritorio. Los destinos de correo, teléfono, WhatsApp y redes sociales se verifican sin abrirlos.

En la cabecera, mantener las cinco fichas ilustradas accesibles al abrir el menú una sola vez. Las pruebas cubren la navegación con flechas y tabulador, el cierre con Escape o al pulsar fuera, el servicio activo, la comparativa, el acceso a las demos y la navegación básica sin JavaScript. Comprobar también el espacio y los objetivos táctiles antes y después del cambio de menú a 1024 px.

En la comparativa de servicios, comprobar las cinco filas, los tres criterios en móvil y las diez parejas del taller ficticio. Verificar que la recomendación y los enlaces corresponden a la selección y que el presupuesto abre Contacto con el servicio elegido. Sin JavaScript deben seguir disponibles los criterios, las fichas y los cinco ejemplos.

En las fichas individuales, comprobar las tres entregas ilustradas de cada servicio, la lista de tareas, las preguntas y el presupuesto con el servicio elegido. Probar cada fase del taller con el teclado y comprobar que la imagen y el ejemplo se corresponden con la opción activa. El proceso y los desplegables deben seguir funcionando sin JavaScript. Las pruebas de `npm run qa` cubren estas interacciones y los enlaces a servicios relacionados.

En Aviso legal, Privacidad y Cookies, `npm run qa` comprueba el índice, el foco de cada destino bajo la cabecera, la apertura y el cierre en móvil, la lectura sin JavaScript y los enlaces entre documentos. Mantener el domicilio completo exclusivamente en Aviso legal. La revisión de accesibilidad y de enlaces no sustituye la revisión jurídica.

En Recursos, `npm run qa` comprueba las cinco portadas, la navegación por teclado, los enlaces al servicio correspondiente y el progreso al cambiar de guía. También verifica la impresión de una guía o de la colección completa y el acceso a las listas y casillas sin JavaScript. Los ejemplos corresponden al taller ficticio de las demos.

En la página 404, `npm run qa` comprueba una dirección inexistente, el estado HTTP en la vista previa de Astro, los enlaces al inicio y a los servicios, el menú, el teclado y el acceso sin JavaScript. Al revisar Nginx, verificar también una ruta inexistente en el servidor estático. La plantilla personalizada debe conservar el estado 404 y las redirecciones confirmadas deben seguir devolviendo 301.

En Inicio, `npm run qa` revisa los cinco accesos con teclado y movimiento reducido, los enlaces al método y al equipo, las cinco guías, el acordeón de preguntas y el acceso a Contacto. El acceso a los servicios y la selección de demos también se prueban sin JavaScript.

Reservar el ordenador completo para Inicio y las imágenes de los enlaces compartidos de la marca y de sus cinco servicios. Al modificar sus gestos en otras páginas, comprobar la mirada de la lupa y los prismáticos con teclado y movimiento reducido, los colores de cada pareja, las fases primera y última de Método y la naranja del portátil en Nosotros. Verificar el sello de Recursos al completar y desmarcar tareas y al imprimir. La carta de Contacto debe aparecer solo al confirmarse el envío. Simular las respuestas en las pruebas.

El logotipo aprobado es la pantalla inclinada de la propuesta A, compartida entre la cabecera y el pie mediante `GomgoraLogo.astro`. El guiño de 350 ms se reserva para el puntero o el foco de teclado en la cabecera. Respetar el movimiento reducido y conservar el enlace accesible a Inicio en ambas variantes. La prueba «Marca» comprueba también la nitidez del nombre, el retorno al reposo y los iconos estáticos.

Al cambiar la imagen general para redes y WhatsApp, conservar el ordenador, los cinco símbolos, el nombre y la actividad dentro del recorte cuadrado central. Actualizar juntos `public/og-default.svg`, su exportación PNG de 1200 × 630 y la versión en `src/config/site.ts`.

Cada ficha de servicio usa su propia escena en `public/og/<clave>.svg` y la exportación PNG del mismo nombre. Mantener el color y los objetos de ese servicio, con la marca y el mensaje dentro de los 630 px centrales. Revisar el texto alternativo en `src/data/services.ts`. El comparador usa `public/og/comparar.svg` y su PNG con los prismáticos y los cinco símbolos. La prueba «Imagen al compartir» comprueba las ocho imágenes distintas del build y sus metadatos en Inicio, el comparador, las cinco fichas y Nosotros.

Los títulos y las descripciones para compartir Inicio, el comparador y los cinco servicios se editan en `src/data/social.ts`. La propiedad `social` de `BaseLayout` se aplica a Open Graph y Twitter Cards. Mantener separados el título HTML y la descripción SEO. La prueba «Textos al compartir» revisa esa separación. Las páginas sin texto social propio conservan el título completo y la descripción de la página al compartir.

Inicio, el comparador y las cinco fichas usan el menú común `src/components/ui/ShareMenu.astro`. Mostrar el mismo título e imagen que en las etiquetas sociales. Usar la URL pública de cada página, sin parámetros ni fragmentos, y dejar que el visitante elija el destinatario. Conservar la copia manual sin JavaScript o si falla el portapapeles. Las pruebas «Compartir» verifican los destinos sin enviar mensajes. El WhatsApp de la cabecera sigue siendo para contactar con Gomgora. Verificar que en escritorio el ordenador de Inicio deja espacio al desplegable y en móvil se mantiene accesible el enlace para comparar dos servicios.

## Vista previa editorial de Gomgora

El blog estático es una excepción autorizada al límite anterior. El 31 de diciembre de 2026 el usuario pidió subir los cambios a GitHub y desplegar. Conservar las guías de `/recursos/`, las cinco líneas editoriales y los temas generales. Mostrar filtros únicamente cuando haya lecturas disponibles.

Los textos se editan en `src/content/blog/` y su esquema está en `src/content.config.ts`. En desarrollo, `npm run dev` permite revisar los borradores locales con `noindex`. La compilación solo genera artículos con `published: true`, incluidos el listado, los artículos relacionados y el sitemap. El valor predeterminado es falso. Antes de publicar, revisar contenido, fuentes, firma, URL, imagen social, redirecciones y enlaces definitivos. El repositorio es público. Revisar los archivos que se añaden a Git para no difundir borradores ni materiales internos. Comprobar la lista prevista en `publishedArticles` de `tests/services.spec.ts`.

Para preparar o revisar un artículo, consultar en el espacio de trabajo editorial la guía `docs/guia-editorial.md`, el plan `docs/editorial-2027/plan.md` y las fichas de G01 a G05. Conservar la URL del borrador si ya responde a esa intención. Registrar evidencia, ejemplos, revisión y estado por pieza. Revisar juntas las dos adaptaciones para LinkedIn sin publicarlas. La respuesta breve y la tarjeta social se configuran con `lead` y `social`. En la plantilla, `workshop: maps` carga la comparación de búsquedas de G01, `workshop: opening` la primera visita de G02 y `workshop: orders` el pedido de G03. El resto de lecturas puede prescindir de la demostración.

Ejecutar `npm run qa` o, con un build vigente, `npm run qa:a11y -- --grep Blog`. Probar los filtros, el retorno a la lista, la lectura sin JavaScript y la comparación de búsquedas del taller ficticio. En G01 comprobar también las cuatro acciones, la hoja de prueba en blanco, su descarga y la tarjeta social propia. Comprobar la guía y el servicio relacionados. Verificar los enlaces para compartir sin enviar mensajes. Revisar los resultados incompletos de axe en el informe de Playwright.

En G02 revisar las ocho combinaciones de Clase, Visita y Plazas, el cambio de la consulta al activar o quitar una mejora y el regreso a la portada del taller. Mantener la interacción con teclado y sin JavaScript, sin reservas, formularios ni envíos reales. Comprobar la imagen al compartir, la guía de preparación y el acceso a Impulso.

En G03 comprobar ambos órdenes de los canales, las dos direcciones del cambio de entrega y el intento de conservar la opción anterior. Revisar la ficha final, el reinicio, el teclado y el ejemplo desplegable sin JavaScript. Los segundos de la prueba nunca alimentan la calculadora mensual. Probar allí saldos positivos, negativos y nulos, datos inválidos y restauración. Mantener todo el ejercicio local, sin datos de clientes, pedidos, pagos ni mensajes reales. Comprobar la tarjeta social y los enlaces a la guía de tienda y a Escala.

En G04 (`workshop: calendar`) comprobar las cinco preguntas, las cuatro semanas, el cambio de publicación con teclado, los carruseles, la pausa del vídeo, el borrador de texto y la descarga de la hoja de trabajo. Verificar los 28 campos del PDF tras guardarlo y volver a abrirlo con datos ficticios. El ejercicio no publica ni envía contenidos.

En G05 (`workshop: video`) comprobar los dos vídeos sin sonido, el control individual, la reproducción conjunta cuando hay espacio y los guiones completos. Mantener el cierre idéntico desde el segundo tres y permitir la lectura y la elección de objetivo sin JavaScript. No presentar el ejercicio como un resultado de ventas.

G04 y G05 están aprobados para la web. Usar `npm run qa:editorial` para comprobarlos en desarrollo en móvil y escritorio y `npm run qa` para la versión estática. Al aprobar cada nueva publicación, actualizar `publishedArticles` junto con `published` y comprobar el listado, los artículos relacionados, los filtros, el sitemap y el RSS. El canal `/feed.xml` usa solo artículos publicados incluso en desarrollo.

## Comprobaciones de Mesa

Las pruebas de Mesa y de la web corporativa comparten `playwright.config.ts` y `.github/workflows/qa.yml`. Para ejecutar solo las pruebas de Mesa sobre un build vigente, usar `npm run qa:a11y -- --project=mesa`.
El control completo de `npm run qa` incluye las dos rutas de Mesa. Sobre un build existente, `npm run qa:a11y` comprueba Chromium a 320, 390 y 1440 px, enlaces recíprocos, teclado, metadatos y reglas automáticas WCAG A/AA. Son bloqueantes las infracciones automáticas. Revisar los resultados incompletos de axe en el informe de Playwright y complementar con lector de pantalla. CI conserva los informes cuando la cuota lo permite.
