# Redirecciones 301 — Nueva web de Gomgora

> Documento de la fase 9. Las URLs listadas son las que aparecen en el mapa inicial sugerido por `docs/ARQUITECTURA_WEB_INTERLINKING.md` §14. **Cada URL debe confirmarse contra la web de producción antes de activarse en `nginx.conf`.**

## Tabla de redirecciones

| URL antigua               | URL nueva                                           | Estado    | Notas |
| ------------------------- | --------------------------------------------------- | --------- | ----- |
| `/servicios.php`          | `/soluciones/`                                       | Pendiente | `.php` sugiere web legacy en PHP. Verificar. |
| `/servicios/`              | `/soluciones/`                                       | Pendiente | Verificar. |
| `/diseno-web/`             | `/soluciones/impulso-lanzamiento-digital/`            | Pendiente | Verificar. |
| `/tiendas-online/`         | `/soluciones/escala-tiendas-online/`                  | Pendiente | Verificar. |
| `/redes-sociales/`         | `/soluciones/pulso-redes-sociales/`                   | Pendiente | Verificar. |
| `/posicionamiento-local-google/` | `/soluciones/territorio-seo-local/`              | Pendiente | Verificar. |
| `/videos-ugc-empresas/`   | `/soluciones/escena-videos-ugc/`                      | Pendiente | Verificar. |
| `/videos-ugc-avatares-virtuales/` | `/soluciones/escena-videos-ugc/`                | Pendiente | Confirmar si existía. |

## Estado

- **Bloqueado hasta confirmar las URLs reales** de la web anterior. El usuario debe aportar un sitemap, una lista de URLs indexadas o acceso temporal al servidor para verificar cada entrada.
- Las URLs marcadas como `Pendiente` no se han añadido todavía a `nginx.conf`. La fase 12 (Docker, Nginx, Coolify) las integrará.

## Procedimiento de verificación

1. **Sitemap anterior.** Si la web anterior tiene un `sitemap.xml` público, se descarga y se cruza con esta tabla. Las URLs que no aparezcan en el sitemap pueden omitirse o marcarse con `404` directo.
2. **Google Search Console.** Si hay acceso al GSC de la web anterior, se exporta la lista de URLs indexadas y se valida.
3. **Servidor.** Si hay acceso al servidor (Apache, Nginx u otro), se extraen los `access.log` filtrando por `HTTP 200` para confirmar las URLs reales.
4. **Cruce con esta tabla.** Cada URL confirmada se mantiene con estado `301`. Las que no se confirmen se eliminan o se dejan con `404`.

## Configuración en `nginx.conf`

Cuando se confirmen las URLs, se integrarán en `nginx.conf` con estado 301. Estructura prevista:

```nginx
server {
  listen 80;
  server_name gomgora.com www.gomgora.com;
  return 301 https://gomgora.com$request_uri;
}

server {
  listen 443 ssl http2;
  server_name gomgora.com;

  # Redirecciones 301 — fase 9
  location = /servicios.php { return 301 /soluciones/; }
  location = /servicios/ { return 301 /soluciones/; }
  location = /diseno-web/ { return 301 /soluciones/impulso-lanzamiento-digital/; }
  location = /tiendas-online/ { return 301 /soluciones/escala-tiendas-online/; }
  location = /redes-sociales/ { return 301 /soluciones/pulso-redes-sociales/; }
  location = /posicionamiento-local-google/ { return 301 /soluciones/territorio-seo-local/; }
  location = /videos-ugc-empresas/ { return 301 /soluciones/escena-videos-ugc/; }
  location = /videos-ugc-avatares-virtuales/ { return 301 /soluciones/escena-videos-ugc/; }

  # Resto de la configuración (fase 12)
  root /usr/share/nginx/html;
  index index.html;
  # ...
}
```

## Validación posterior

Una vez aplicadas las redirecciones en producción:

1. Lanzar `curl -I https://gomgora.com/<url-antigua>` y verificar que devuelve `301` con `Location` correcto.
2. Confirmar que no hay cadenas de redirección (cada URL antigua apunta directamente a la final).
3. Verificar que Google Search Console (cuando esté conectado) registra las redirecciones como procesadas.
