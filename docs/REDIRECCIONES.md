# Redirecciones 301 — Nueva web de Gomgora

> Documento de la fase 9. Las URLs listadas son las que aparecen en el mapa inicial sugerido por `docs/ARQUITECTURA_WEB_INTERLINKING.md` §14. **Cada URL debe confirmarse contra la web de producción antes de activarse en `nginx.conf`.**

## Tabla de redirecciones

| URL antigua               | URL nueva                                           | Estado     | Notas |
| ------------------------- | --------------------------------------------------- | ---------- | ----- |
| `/servicios.php`          | `/soluciones/`                                       | Confirmada | Activa en `nginx.conf`. |
| `/contacto.php`           | `/contacto/`                                         | Confirmada | Activa en `nginx.conf`. |
| `/redes-sociales.php`     | `/soluciones/pulso-redes-sociales/`                   | Confirmada | Activa en `nginx.conf`. |
| `/tiendas-online.php`     | `/soluciones/escala-tiendas-online/`                  | Confirmada | Activa en `nginx.conf`. |
| `/diseno-web.php`         | `/soluciones/impulso-lanzamiento-digital/`            | Confirmada | Activa en `nginx.conf`. |
| `/blog.php`                | `/blog/`                                              | Confirmada | Índice histórico identificado en Search Console. El 31 de diciembre de 2026 aún respondía 404 antes del estreno del blog. |
| `/servicios/`              | `/soluciones/`                                       | Pendiente | Verificar. |
| `/posicionamiento-local-google/` | `/soluciones/territorio-seo-local/`              | Pendiente | Verificar. |
| `/videos-ugc-empresas/`   | `/soluciones/escena-videos-ugc/`                      | Pendiente | Verificar. |
| `/videos-ugc-avatares-virtuales/` | `/soluciones/escena-videos-ugc/`                | Pendiente | Confirmar si existía. |

## Estado

- Las seis direcciones confirmadas se conservan en `nginx.conf`. Las entradas históricas sin contenido equivalente siguen devolviendo 404.
- Las URLs marcadas como `Pendiente` siguen bloqueadas hasta confirmar las URLs reales de la web anterior. El usuario debe aportar un sitemap, una lista de URLs indexadas o acceso temporal al servidor para verificar cada entrada.

## Procedimiento de verificación

1. **Sitemap anterior.** Si la web anterior tiene un `sitemap.xml` público, se descarga y se cruza con esta tabla. Las URLs que no aparezcan en el sitemap pueden omitirse o marcarse con `404` directo.
2. **Google Search Console.** Si hay acceso al GSC de la web anterior, se exporta la lista de URLs indexadas y se valida.
3. **Servidor.** Si hay acceso al servidor (Apache, Nginx u otro), se extraen los `access.log` filtrando por `HTTP 200` para confirmar las URLs reales.
4. **Cruce con esta tabla.** Cada URL confirmada se mantiene con estado `301`. Las que no se confirmen se eliminan o se dejan con `404`.

## Configuración en `nginx.conf`

Las URLs `Confirmada` ya están activas en `nginx.conf` (dentro del `server` que escucha en el puerto `8080`, delante del bloque `location /`):

```nginx
# Redirecciones 301 — confirmadas
location = /servicios.php { return 301 /soluciones/; }
location = /contacto.php { return 301 /contacto/; }
location = /redes-sociales.php { return 301 /soluciones/pulso-redes-sociales/; }
location = /tiendas-online.php { return 301 /soluciones/escala-tiendas-online/; }
location = /diseno-web.php { return 301 /soluciones/impulso-lanzamiento-digital/; }
location = /blog.php { return 301 /blog/; }
```

Las URLs `Pendiente` quedan comentadas en `nginx.conf` hasta que se confirmen contra la web anterior.

## Validación posterior

Una vez aplicadas las redirecciones en producción:

1. Lanzar `curl -I https://gomgora.com/<url-antigua>` y verificar que devuelve `301` con `Location` correcto.
2. Confirmar que no hay cadenas de redirección (cada URL antigua apunta directamente a la final).
3. Verificar que Google Search Console (cuando esté conectado) registra las redirecciones como procesadas.
