# Guía de despliegue en Coolify con Dockerfile

Este documento describe los pasos para desplegar la web de Gomgora Marketing Online en Coolify usando el `Dockerfile` del repositorio.

## 1. Requisitos previos

- Proyecto basado en Astro con salida estática (`output: 'static'`).
- Repositorio conectado a Coolify (GitHub, GitLab o fuente privada).
- Dominio o subdominio configurado apuntando al servidor de Coolify.
- Acceso al panel de Coolify para crear y gestionar recursos.

## 2. Dockerfile del proyecto

El `Dockerfile` construye el sitio en tres fases:

1. **deps**: instala las dependencias con `npm ci`.
2. **build**: ejecuta `npm run build` para generar la carpeta `dist/`.
3. **runtime**: sirve los archivos estáticos con Nginx en el puerto `8080`.

La imagen final:

- Usa `nginx:1.27-alpine`.
- Expone el puerto `8080`.
- Ejecuta el proceso como usuario no privilegiado (`app`).
- Incluye un `HEALTHCHECK` en `http://localhost:8080/`.

Archivos relacionados:

- `Dockerfile`
- `nginx.conf`
- `astro.config.mjs`
- `package.json`

## 3. Configuración de la URL del sitio

Astro genera las URL canónicas y el sitemap usando la variable de entorno `SITE_URL`. Si no se define, el valor por defecto es:

```
https://gomgora.com
```

En el `Dockerfile` no se inyecta `SITE_URL` durante el build, salvo que se defina en Coolify. Para producción, configura la variable de entorno en Coolify con el dominio real:

```
SITE_URL=https://dominio.com
```

Si el dominio de producción es diferente a `https://gomgora.com`, es obligatorio establecer `SITE_URL` antes del despliegue para evitar sitemap y enlaces canónicos incorrectos.

## 4. Pasos en Coolify

1. Entra al panel de Coolify y selecciona el servidor destino.
2. Crea un nuevo recurso del tipo **Aplicación** o **Servicio basado en Dockerfile**.
3. Selecciona el repositorio del proyecto y la rama de despliegue (normalmente `main`).
4. En la configuración, elige la opción de despliegue por `Dockerfile`.
5. Confirma que el puerto expuesto es `8080`.
6. Añade la variable de entorno `SITE_URL` con el dominio definitivo.
7. Configura el dominio en la sección **Domains**.
8. Activa HTTPS / SSL desde el panel de Coolify.
9. Define el healthcheck sobre `http://localhost:8080/` si Coolify no lo detecta automáticamente.
10. Guarda y ejecuta el despliegue.

## 5. Verificación tras el despliegue

Una vez publicado:

- Comprueba que el dominio responde con `200 OK`.
- Revisa que `robots.txt` y `sitemap.xml` son accesibles.
- Valida que las URL canónicas apuntan al dominio de producción.
- Verifica que las redirecciones definidas en `nginx.conf` y `docs/REDIRECCIONES.md` funcionan correctamente.
- Ejecuta Lighthouse o PageSpeed para confirmar que el rendimiento no se ha degradado.

## 6. Solución de problemas

### Error "Bad Gateway" al acceder al dominio

Este error suele deberse a una discrepancia entre el puerto en el que escucha el contenedor y el puerto configurado en Coolify.

El contenedor de este proyecto escucha en el puerto `8080` (definido en `nginx.conf` con `listen 8080;` y declarado con `EXPOSE 8080` en el `Dockerfile`).

Comprueba en Coolify, en **Configuration → General → Ports Exposes**, que el valor configurado sea `8080` y no `80`. Si está en `80`, el proxy de Coolify intenta conectar a un puerto donde Nginx no escucha, y devuelve Bad Gateway.

Pasos para corregirlo:

1. Entra en **Configuration → General**.
2. Cambia **Ports Exposes** de `80` a `8080`.
3. Guarda los cambios.
4. Vuelve a desplegar la aplicación (o reinicia el contenedor).

No es necesario definir **Port Mappings**; ese campo solo es útil para exponer el puerto directamente en el host, algo innecesario cuando se usa el proxy y los dominios gestionados por Coolify.

## 7. Notas importantes

- El sitio es completamente estático: no requiere base de datos, panel de administración ni backend.
- No se deben incluir credenciales, tokens ni secretos en el `Dockerfile`, `nginx.conf` ni en archivos de configuración pública.
- Si se cambian las URL antiguas, actualiza `docs/REDIRECCIONES.md` y `nginx.conf` antes del despliegue, usando redirecciones `301`.
- La cache de assets versionados está en `/_astro/`, con un año de vigencia. No modificar a mano archivos en esa carpeta sin invalidar la cache.
