# Formulario de contacto — Documentación operativa

> Formulario de `/contacto/`. Interfaz revisada en diciembre de 2026. Las condiciones del proveedor y la entrega real no se han vuelto a verificar en esta revisión.

## Servicio utilizado

**Formspree** ([formspree.io](https://formspree.io))

- Plan actual: **gratuito** (50 envíos/mes, anti-spam básico, sin CAPTCHA).
- Endpoint configurado: `https://formspree.io/f/xqpzzqze`
- Destinatario: `hola@gomgora.com`
- Asunto por defecto: `Nuevo contacto desde GOMGORA: [nombre] — [empresa]`
- Remitente: `noreply@gomgora.com` (ver dominio en Formspree)
- Si se elige teléfono, la solicitud prescinde del correo del visitante. Para responder, consultar el campo `telefono`.

## Arquitectura

```
[Visitante] → POST JSON https://formspree.io/f/xqpzzqze
            → Formspree valida (anti-spam, rate limit)
            → Reenvía email a hola@gomgora.com
            → Respuesta JSON al frontend
            → Mensaje de éxito/error en pantalla
```

El frontend sigue siendo **100% estático** servido con nginx. No hay backend.

## Configuración

### Variables de entorno

- `PUBLIC_FORMSPREE_ENDPOINT` — endpoint público de Formspree. Definido en `.env.example`. El código lo lee desde `import.meta.env.PUBLIC_FORMSPREE_ENDPOINT` con fallback al endpoint real en `src/data/contact.ts`.

### Archivos relevantes

- `src/data/contact.ts` — datos de contacto, destino del formulario y preguntas por servicio.
- `src/pages/contacto.astro` — cabecera, canales directos y datos estructurados.
- `src/components/sections/ContactForm.astro` — opciones ilustradas, grupos de preguntas, canal de respuesta y consentimiento.
- `src/components/ui/ContactPhone.astro` — teléfono ilustrado que adopta el color del servicio.
- `src/utils/contactForm.ts` — selección inicial, validación, medidas antispam, envío y mensajes de estado.
- `.env.example` — variable de entorno documentada.
- `src/pages/politica-privacidad.astro` — menciona a Formspree como encargado del tratamiento.

## Datos de la consulta

Las fichas enlazan con `?solucion=impulso`, `escala`, `pulso`, `territorio` o `escena`. Si el parámetro falta o se desconoce, el formulario muestra las preguntas generales y deja la elección abierta. «Aún no lo sé» permite enviar una consulta general con `solucion=no_definido`.

Cada grupo tiene dos preguntas obligatorias, `situacion` y `objetivo`, cuyas respuestas se envían como texto legible. `mensaje` y `empresa` son opcionales. Se solicitan el nombre, el consentimiento y un único dato de contacto según `canal`, bien `correo` o bien `telefono`.

Al cambiar de servicio, el navegador conserva lo escrito en los controles de la página. Los grupos inactivos quedan deshabilitados y fuera del envío. Tras una respuesta satisfactoria se vacían todos los campos. Sin JavaScript se mantienen el selector, las preguntas generales, el correo y la validación HTML nativa.

## Anti-spam implementado

1. **Honeypot `_gotcha`** — Formspree detecta automáticamente bots que rellenan campos ocultos. Añadido un campo `_gotcha` con `tabindex="-1"`, `autocomplete="off"`, `aria-hidden="true"` y CSS que lo desplaza fuera de pantalla.
2. **Tiempo mínimo de relleno (3 s)** — el JS del frontend mide el tiempo desde la carga del formulario. Si el envío se intenta antes de 3 s, se bloquea.
3. **Rate limit cliente (30 s)** — tras un envío exitoso, el botón se deshabilita 30 s. Usa `localStorage` para persistir el timestamp.
4. **Validación HTML5 nativa** — `required`, `type=email`, `minlength`, etc.
5. **Anti-spam de Formspree** — filtro automático de Formspree (akismet-style) y rate limit por IP.

## Procedimiento: crear cuenta y configurar Formspree

Si en el futuro se cambia de cuenta o se crea una nueva:

1. Crear cuenta en `https://formspree.io`.
2. Verificar el correo electrónico.
3. Crear un nuevo formulario ("Gomgora Contacto").
4. Configurar `hola@gomgora.com` como email de destino. Confirmar por correo.
5. (Opcional pero recomendado) Verificar el dominio `gomgora.com`:
   - Formspree facilita registros DNS (DKIM, SPF, CNAME) que añadir en el proveedor DNS.
   - Mientras el dominio no esté verificado, los correos saldrán desde `@formspree.io` en lugar de `@gomgora.com`.
6. Activar protección anti-spam (incluida por defecto).
7. (Opcional) Configurar un autoresponder automático si en el futuro se quiere.
8. Copiar el endpoint (`https://formspree.io/f/xxxxx`) y actualizarlo en:
   - `.env.example`
   - `src/data/contact.ts` (fallback)
   - Volver a desplegar la web.

## Procedimiento: rotar el endpoint

Si se compromete el endpoint o se quiere migrar a otro:

1. Crear nuevo formulario en Formspree.
2. Obtener el nuevo endpoint.
3. Actualizar `PUBLIC_FORMSPREE_ENDPOINT` en `.env.example` y en el fallback de `src/data/contact.ts`.
4. Redesplegar la web.
5. Verificar que los envíos llegan a `hola@gomgora.com`.
6. Eliminar el formulario antiguo en Formspree.

## Procedimiento: cambiar el email de destino

1. Entrar en Formspree con la cuenta de Gomgora.
2. Abrir el formulario "Gomgora Contacto".
3. En **Settings → Email recipients**, añadir o cambiar el email de destino.
4. Confirmar por correo el cambio.
5. No requiere redespliegue de la web.

## Límite del plan gratuito

- **50 envíos/mes** incluidos.
- Si se supera, Formspree guarda los envíos y envía un aviso por email. Los envíos no se pierden, pero se encolan hasta que se amplíe el plan o se renueve el ciclo.
- Para verificar el consumo: Formspree → Dashboard → formulario → Usage.
- Plan de pago (~$8/mes): 1.000 envíos/mes + plantilla HTML personalizada + adjuntos + webhooks.

## Migración a otro servicio

Si en el futuro se quiere migrar a otro servicio (Resend, Mailgun, endpoint propio, etc.):

1. El cambio es **solo en el frontend** (form action, JS, env). No toca backend ni configuración de servidor.
2. Actualizar la URL en `src/data/contact.ts` y `.env.example`.
3. Actualizar la mención en `politica-privacidad.astro`.
4. Actualizar este documento.
5. Redesplegar.

## Pruebas

Ejecutar `npm run qa`. Para revisar solo la interacción de Contacto sobre el build existente, usar `npm run qa:a11y -- --grep 'Contacto ·'`. Playwright sustituye el destino por una ruta local interceptada y simula error, reintento y éxito. Comprueba con datos ficticios que el honeypot bloquea el intento y que la petición solo contiene el canal y el grupo elegidos.

La entrega real y el comportamiento de `Reply-To` requieren una prueba independiente autorizada con el proveedor. En ese caso, verificar una consulta por correo y otra solo por teléfono.

## Limitaciones conocidas

- **Plan gratuito**: 50 envíos/mes. Si el volumen sube, migrar a plan de pago o a otro servicio.
- **Dependencia externa**: si Formspree cae, el formulario falla. Aceptable para una web corporativa. En ese caso, el cliente puede contactar por WhatsApp o teléfono.
- **Plantilla estándar**: el HTML del correo recibido es la plantilla estándar de Formspree (no personalizable en plan gratuito). Si se quiere HTML personalizado con branding Gomgora, hay que升级 a plan de pago.
- **Sin histórico descargable en plan gratuito**: los correos quedan en el inbox, no hay dashboard descargable.
- **RGPD**: los datos del visitante cruzan por servidores de Formspree. Para empresas europeas preocupadas por la residencia de datos, Formspree ofrece opción de servidores en la UE (en plan de pago).
