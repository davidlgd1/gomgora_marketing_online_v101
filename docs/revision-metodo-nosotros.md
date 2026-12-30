# Método y Nosotros

La revisión conserva las rutas públicas `/metodo/` y `/gomgora/`. Los dos recorridos terminan con el mismo acceso a los cinco servicios y a las demostraciones del inicio. La duración y los enlaces proceden de la ficha de cada servicio.

## Decisiones de diseño

En Método, cada fase combina la explicación del trabajo con una decisión del taller de cerámica ficticio. El ejemplo recorre el catálogo desde la primera consulta hasta la revisión de las dudas sobre recogida. Las cinco escenas se han dibujado en SVG con las imágenes ya disponibles en el proyecto. El selector usa controles nativos, admite el teclado y funciona con JavaScript desactivado. Los botones de avance y retroceso son una mejora adicional.

En Nosotros, la portada ilustra la relación de la agencia con Alcalá de Guadaíra. La escena está generada con IA y representa una colaboración creativa imaginaria. Las figuras y la vista del estudio son ilustrativas. La localidad y el año de inicio se toman de la configuración de Gomgora. El ejemplo de los horarios es hipotético.

Los contenidos parten de la descripción existente de la agencia, de los cinco pasos de la portada y de las secciones de método, tecnología y cercanía de `contenido/inicio-nueva-gomgora.md`. El visitante puede consultar las condiciones concretas en los desplegables de ambas páginas.

## Archivos de esta revisión

| Archivo | Función |
| --- | --- |
| `src/pages/metodo.astro` | Recorrido en cinco pasos y controles de avance |
| `src/pages/gomgora.astro` | Presentación, historia, ámbito y equipo |
| `src/components/sections/MethodScene.astro` | Escenas ilustradas del ejemplo |
| `src/components/sections/AgencyPrinciples.astro` | Condiciones del proyecto y principios de la agencia |
| `src/components/sections/AgencyServices.astro` | Enlaces, duración y acceso a las demostraciones |
| `src/assets/gomgora-alcala.webp` | Original de la ilustración que Astro optimiza para distintas pantallas |
| `tests/services.spec.ts` | Pruebas de interacción, accesibilidad y diseño adaptable |
| `AGENTS.md` | Instrucciones de comprobación |
| `docs/revision-metodo-nosotros.md` | Alcance de los cambios y mantenimiento |

## Comprobaciones

Ejecutar `npm run qa` o, con el sitio ya compilado, `npm run qa:a11y`. El flujo de CI existente usa el primero. Para revisar solo estas rutas y las anchuras intermedias, ejecutar `npm run qa:a11y -- --grep 'Método y Nosotros|Anchos intermedios'`.

Comprobar las cinco fases con las flechas del teclado, la posición del botón de avance, la vuelta al primer paso y los enlaces entre páginas. Abrir y cerrar las explicaciones, confirmar que se puede llegar a cada servicio y revisar el camino de vuelta a las demostraciones. La versión anterior de Método presentaba cuatro enlaces con contraste insuficiente. Revisar esta regla en cada cambio de color del directorio.
