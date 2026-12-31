# Medición de gomgora.com

## Activación

Usar una propiedad exclusiva de gomgora.com en la cuenta de agencia, con zona Europe/Madrid y moneda EUR. Crear un flujo web HTTPS con dominio gomgora.com. Desactivar la medición mejorada del flujo antes de publicar para evitar el registro automático de enlaces, formularios, búsquedas internas y cambios de historial. Mantener Google Signals, la personalización publicitaria y la recogida de datos proporcionados por usuarios desactivados. Revisar la retención de datos y la política publicada antes de activar la recogida.

En GA4, comprobar si existe el evento clave `generate_lead`. Si falta, marcarlo como evento clave por nombre exacto, con recuento por evento y sin valor monetario predeterminado. No crear un evento adicional a partir de form_submit. Registrar `service` como dimensión personalizada de evento si se necesita el desglose por servicio.

El Dockerfile incluye el ID público de Gomgora Web como valor predeterminado del argumento de compilación `PUBLIC_GA4_ID`. Coolify puede sobrescribirlo. El ID es público. No introducir claves privadas ni secretos del protocolo de medición. Es necesario recompilar la web después de cualquier cambio. Si falta el ID o el dominio no es https://gomgora.com, el código queda inactivo. Mesa no monta el componente. Para desactivar la integración, dejar el argumento vacío y reconstruir.

## Verificación

1. Abrir la portada en una sesión nueva. Comprobar que la etiqueta y las cookies de Analytics no existen antes de aceptar ni después de rechazar.
2. En «Configurar cookies», aceptar. Verificar una sola vista por navegación. Comprobar contenido y campaña manual de la sesión con una URL de LinkedIn aprobada. No registrar URLs con parámetros arbitrarios.
3. En una ficha, esperar un view_service con el código de servicio y un demo_interaction como máximo por ejemplo y página. El carrito ficticio nunca genera purchase.
4. Distinguir contact_whatsapp, contact_phone y contact_email del uso de los menús para compartir. Ninguno equivale a una consulta recibida.
5. Validar generate_lead solo cuando Formspree responde con éxito. Las pruebas locales interceptan el envío y la etiqueta. No enviar formularios reales en pruebas. Verificar recepción del flujo en Tiempo real y DebugView antes de informar de la activación. Contrastar la primera conversión real aceptada con Formspree sin enviar a GA4 datos del cliente.
6. Retirar el consentimiento desde el pie. Verificar que se eliminan las cookies de Analytics, la página se recarga sin la etiqueta y la preferencia se mantiene. Volver a aceptar si se desea.

Pruebas reproducibles del build local con `npm run qa:a11y -- --grep 'GA4 ·'`. El origen público se simula sirviendo el HTML de la compilación local con un ID de prueba. Google y Formspree quedan interceptados. No confundir estas pruebas con una recepción real.

## Informes

En la adquisición de tráfico, seleccionar la fuente de la sesión linkedin y desglosar por campaña y contenido manual de la sesión. Para evaluar contactos, comparar sesiones que contienen generate_lead con las sesiones de la misma campaña. Los clics en canales externos son señales de intención. Las decisiones de consentimiento y los bloqueadores limitan la cobertura.
