# Propuestas para gomgora.com

Aquí guardamos ideas para valorar e implementar poco a poco. Anotar una idea no implica aprobarla. Las decisiones tomadas, los cambios y las comprobaciones van en la [memoria del proyecto](memoria.md).

| Ref. | Propuesta | Estado |
| --- | --- | --- |
| P-01 | [Compartir dos servicios seleccionados](#p-01-compartir-dos-servicios-seleccionados) | Pendiente de valorar |
| P-02 | [Acelerar la portada en móvil](#p-02-acelerar-la-portada-en-móvil) | Pendiente de valorar |

## P-01. Compartir dos servicios seleccionados

**Anotada el 30 de diciembre de 2026.** Afecta al [comparador de servicios](https://gomgora.com/soluciones/).

Una persona que duda entre Impulso y Escala quiere consultar la decisión con su socio. Ahora puede enviarle el comparador general, pero su socio tiene que volver a elegir los servicios. La propuesta es que reciba la misma comparación y pueda seguir explorando desde ahí.

### Primera versión

1. Añadir «Compartir esta comparación» junto al resultado de «¿Dudas entre dos?». El menú superior seguirá compartiendo la página completa.
2. Reutilizar las opciones de WhatsApp, correo electrónico y copia del enlace. Mostrar los dos nombres antes de compartir.
3. Generar un enlace como `https://gomgora.com/soluciones/?comparar=impulso,escala#comparar-dos`. Al abrirlo, mostrar esos dos servicios, sus diferencias y el ejemplo del taller de cerámica. Permitir cambiar la selección.
4. Aceptar solo dos claves distintas del catálogo. Si el enlace está incompleto o contiene una clave desconocida, abrir el comparador normal. Mantener la URL canónica general y excluir del enlace cualquier dato personal o de seguimiento.

### Ampliación visual

Preparar una imagen, un título y una descripción para cada una de las diez parejas posibles. Usar los prismáticos, los colores y los símbolos de los dos servicios. Por ejemplo, «¿Necesitas una web o una tienda online?» para Impulso y Escala. Reutilizar la misma tarjeta si se invierte el orden.

La web es estática. Antes de diseñar las diez tarjetas, probar una pareja y verificar que el HTML que recibe el lector de enlaces incluye sus metadatos. Cambiar solo el selector en el navegador no garantiza que WhatsApp muestre una imagen diferente.

### Cómo comprobar que funciona

- Abrir el enlace en otro dispositivo y comprobar que conserva los dos servicios, el ejemplo y sus enlaces de contacto.
- Probar las diez parejas, el orden inverso, las claves repetidas y los enlaces incompletos.
- Verificar el teclado, la copia manual, el móvil y el acceso al comparador general sin JavaScript.

**Referencias del proyecto** · [Comparador](src/pages/soluciones/index.astro) · [Selector de dos servicios](src/components/sections/CompareTwo.astro) · [Menú Compartir](src/components/ui/ShareMenu.astro) · [Textos sociales](src/data/social.ts).

## P-02. Acelerar la portada en móvil

**Anotada el 30 de diciembre de 2026 tras comprobar la publicación del rediseño.** Afecta a [Inicio](https://gomgora.com/).

Queremos que quien llega desde el móvil pueda abrir los servicios y probar las demos cuanto antes. La portada obtuvo 83, 81 y 84 puntos de rendimiento en tres pruebas móviles de Lighthouse. La mediana fue de 83 puntos, con 1,5 segundos para mostrar el contenido principal y 630 milisegundos de bloqueo total. Son mediciones de laboratorio en un equipo concreto. La experiencia de cada visitante puede variar.

### Primera versión

1. Grabar una carga de Inicio en un móvil emulado e identificar las tareas que más retrasan la primera interacción.
2. Comprobar qué estilos y recursos de las demos se descargan antes de que el visitante los necesite. Probar primero a diferir las carátulas de los vídeos que aún están fuera de pantalla. Medir el efecto de cada cambio por separado.
3. Conservar el acceso directo a los cinco servicios, la imagen del ordenador, los controles de vídeo y la navegación con teclado y sin JavaScript.

### Cómo comprobar que funciona

Repetir al menos tres mediciones móviles en las mismas condiciones antes y después de cada cambio. Buscar una mediana superior a 90 en rendimiento, sin saltos visuales ni retrocesos de accesibilidad. Probar que el menú, el comparador y las cinco demos responden al primer intento.

**Referencias del proyecto** · [Inicio](src/pages/index.astro) · [Demos](src/components/demos/) · [Vídeos](src/components/demos/VideoDemo.astro) · [Pruebas](tests/services.spec.ts).

## Para añadir otra idea

Asignar la siguiente referencia, incluirla en la tabla y anotar fecha, necesidad del visitante, primera versión y forma de comprobarla. Cuando se implemente, actualizar su estado y enlazar la entrada correspondiente de la memoria.
