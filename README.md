# GuíaIA — versión para alojamiento

Sitio estático (HTML, CSS y JavaScript). No necesita servidor de aplicaciones ni base de datos.

## Contenido del proyecto
- `index.html`: portada (11 herramientas, 10 categorías y comparativa ChatGPT/Claude).
- `herramientas/<nombre>/index.html`: las once fichas (`chatgpt`, `perplexity`, `adobe-firefly`, `runway`, `notebooklm`, `github-copilot`, `gamma`, `elevenlabs`, `canva`, `zapier`, `claude`).
- `privacidad/`, `cookies/`, `enlaces-externos/`: páginas legales.
- `style.css`, `app.js`: estilos, menú y cookies. `404.html`: página de error. `sitemap.xml`, `robots.txt`.
- `poner_dominio.py`: sustituye el dominio provisional. `poner_datos.py` y `datos-titular.json`: insertan los datos del titular en la política de privacidad.

## Probar en local
Dentro de esta carpeta: `python3 -m http.server 8000` y abre http://localhost:8000
(las rutas parten de la raíz del sitio: no abras los archivos con doble clic).

## Configurar el dominio
El proyecto no incluye ningún dominio real. Los canonical, el sitemap y robots.txt usan `https://DOMINIO-PENDIENTE`.
Ejecuta una sola vez, antes de subir: `python3 poner_dominio.py https://tudominio.com` (sin barra final). Sustituye el dominio en todos los archivos.

## Datos del titular (obligatorio antes de monetizar)
La web no tiene página «Aviso legal»: la ley no exige ese nombre, pero sí que el titular sea identificable. Rellena `datos-titular.json` (nombre o razón social, NIF, domicilio y correo) y ejecuta `python3 poner_datos.py`: añade el apartado «Titular de la web y contacto» a la política de privacidad, que está enlazada en el pie de todas las páginas. Hazlo antes de publicar y de solicitar AdSense.

## Subir al alojamiento
Antes de subir puedes borrar `poner_dominio.py`, `poner_datos.py` y `datos-titular.json`. Sube el contenido de esta carpeta (no la carpeta en sí) a la raíz pública del sitio (`public_html`, `www` o similar). Si tu alojamiento lo permite, configura `404.html` como página de error.

## Comprobar el sitemap
Abre `https://tudominio.com/sitemap.xml`: debe listar 15 direcciones (portada, 11 fichas y 3 páginas legales) y todas deben abrirse sin error. Después puedes enviarlo desde Google Search Console.

## Actualizar el contenido
Cada ficha es un archivo HTML editable. Al cambiar precios o planes, actualiza también la línea «Última comprobación» con la fecha real de la verificación y comprueba los datos en la página oficial de la herramienta. La comparativa está en `index.html`.

## Cookies y publicidad (preparación)
- El banner actual es una demostración: guarda tu elección en localStorage (`consent`). No es una CMP certificada por Google.
- No hay analítica, anuncios ni códigos de seguimiento. `app.js` incluye `GUIAIA_CONFIG` con todo desactivado.
- Para AdSense en el Espacio Económico Europeo necesitarás una cuenta aprobada y una CMP certificada por Google y compatible con TCF. Cuando exista, sustituye el banner por esa CMP y carga AdSense o la analítica solo tras el consentimiento.
- En el HTML hay un comentario `Espacio publicitario futuro` que marca dónde reservar el hueco, separado del contenido y de la navegación.
- AdSense exige una política de privacidad visible. Cuando integres anuncios, amplíala para indicar que Google y otros proveedores pueden usar cookies para mostrar anuncios, enlaza a los proveedores y explica cómo desactivar la publicidad personalizada (Configuración de anuncios de Google o aboutads.info). Hazla revisar por un profesional.
