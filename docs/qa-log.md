# Registro de QA

Cada pasada: build → sitio servido → `npm run shots` (desktop 1440 y mobile 390, ES y EN, cada sección, estados intermedios de la línea de tiempo, estado "Antes" de servicios, ilustraciones, caso de estudio, menú mobile y 404) → revisión de las capturas → Lighthouse mobile. El script reporta además errores de consola, requests fallidos y desbordes horizontales.

## Pasada 1 · local · 2026-12-10

| Encontrado | Corrección |
|---|---|
| Hero: titular enorme en 5 líneas, botones debajo del pliegue; "Más negocio." se partía y el subrayado quedaba largo | Escala tipográfica nueva (máx. 6rem) y `white-space: nowrap` en la segunda línea |
| Línea de tiempo: el HUD de año/km no quedaba fijo | `overflow: hidden` en la sección rompía `position: sticky` → `overflow-x: clip` |
| Hito "Estás acá": chip duplicado ("Estás acá" dos veces) | Se oculta el chip de tipo en ese hito |
| Altimetría y mapa ocupaban todo el ancho de la tarjeta (muy altos) | `max-width` en las ilustraciones |
| Demos de Mozart e Iron Horse se veían vacías antes de entrar en pantalla | Muestran el estado final hasta que entran; el loop arranca al verse |
| Números: superíndices desalineados (`<sup>` nativo) | Spans alineados al tope de las cifras |
| Proceso: números decorativos cortados en la esquina | Reubicados dentro de la tarjeta |
| Mobile: badge del hero partido en 4 líneas | En mobile solo "Disponible para proyectos" |
| Argos (mobile): rótulos truncados en columnas angostas | Dos líneas y tipografía un punto menor |
| Datos sensibles: la abreviatura habitual de la región coincide con un nombre de cliente (lo detectó `check:sensitive`) | Se escribe "Latinoamérica" |

Sin desbordes horizontales ni errores de consola en las 4 combinaciones.

## Pasada 2 · rendimiento y accesibilidad · 2026-12-10

| Encontrado | Corrección |
|---|---|
| Lighthouse mobile **Performance 46**, TBT 1.960 ms | Perfil de CPU con CDP: 3,9 s en una sola función. Era la tabla y→largo de la línea de tiempo con `getPointAtLength` en loop (O(n²)). Ahora la geometría se calcula en JS con la fórmula de Bézier: 34 ms |
| LCP simulado de 6 s en local | El LCP real era 208 ms; el servidor local no comprimía (HTML de 220 KB). Se agregó gzip al servidor de preview y se mide sobre GitHub Pages |
| TBT por hidratación y medición en la carga | Hitos renderizados en servidor, línea armada al acercarse (800 px), `content-visibility: auto` en secciones de abajo, Lenis con la primera interacción |
| Contraste: blanco sobre naranja (3,1:1) en "Estás acá" y blanco sobre verde (3,4:1) en badges | `#C23300` y `#0B7A3B` (≥ 5,4:1) |
| Texto "2–17 s" se cortaba entre número y unidad | Espacio duro. **Regresión detectada:** un `sed` dejó "2–1700a0s" en un deploy; se vio en la revisión y se corrigió con el carácter real |
| 404 genérica de Next, sin estilos ni `lang` | 404 propia bilingüe (`global-not-found`) |

## Pasada 3 · local · 2026-12-10

| Encontrado | Corrección |
|---|---|
| Menú mobile abierto: el contenido de atrás se traslucía | Fondo sólido con el menú abierto |
| Servicios "Antes" (Desarrollo web): una pieza salía del recuadro | `overflow: hidden` en la ilustración |
| Mapa de The Speed Project: rótulos encima de la ruta | Rótulos reubicados |
| Contacto | Verificado con Playwright: WhatsApp con mensaje prellenado por idioma y email armado al hacer clic; no aparecen en el HTML |

Resultado: 4 combinaciones sin desbordes ni errores de consola.

## Pasada 4 · navegación y rendimiento · 2026-12-10

| Encontrado | Corrección |
|---|---|
| Anclas del nav aterrizaban mal: 168 px en vez de 88 (Lenis sumaba su offset al `scroll-padding`), hasta −233 px en desktop y muy lejos en mobile (el menú bloqueaba el scroll y las secciones con `content-visibility` cambiaban de alto) | Manejador de anclas propio: cierra el menú, desplaza, y al llegar vuelve a medir y corrige. `scripts/check-anchors.mjs`: las 8 anclas (4 desktop + 4 menú mobile) quedan a 88 px exactos |
| TBT de la home en vivo 300–480 ms | `content-visibility` también en Historia (con tamaño estimado propio) y las 4 demos de proyectos se montan recién al acercarse |
| Iron Horse: el rótulo "Sobreventa · 20" desbordaba su pastilla | Ancho calculado según el texto |

## Pasada final · URL publicada · 2026-12-10

- **Rutas y assets:** 200 en `/`, `/en/`, los 8 casos de estudio, `sitemap.xml`, `robots.txt`, imágenes OG y favicon. `/no-existe/` devuelve la 404 propia. `<html lang>` correcto por idioma, hreflang `es` / `en` / `x-default` y `og:image` por idioma.
- **Capturas** (`docs/screenshots/`, tomadas sobre https://ignacioguerin.github.io): desktop 1440 y mobile 390, ES y EN, cada sección, línea de tiempo en inicio/mitad/fin, servicios en "Antes", mapa de The Speed Project, altimetría, caso de estudio, menú mobile y 404. **Sin desbordes horizontales, sin errores de consola, sin requests fallidos** en las 4 combinaciones.
- **Anclas:** 8/8 exactas en la URL publicada.
- **Contacto:** WhatsApp con mensaje por idioma y email armados al hacer clic; ni el email ni el teléfono aparecen en el HTML publicado.
- **Datos sensibles:** `check:sensitive` limpio (también corre en CI antes de cada deploy).
- **Lighthouse mobile en GitHub Pages** (3 corridas por idioma, misma build):

| Página | Performance | Accesibilidad | Best Practices | SEO |
|---|---|---|---|---|
| `/` | 98 · 89 · 94 (mediana **94**) | 100 | 100 | 100 |
| `/en/` | 92 · 95 · 95 (mediana **95**) | 100 | 100 | 100 |
| casos de estudio (muestra) | 94–97 | 100 | 100 | 100 |

  LCP 1,7–2,4 s, CLS 0. La corrida de 89 es variancia de la máquina que corre Lighthouse (TBT 390 ms contra 170–270 en las otras); la mediana queda en 94–95.
