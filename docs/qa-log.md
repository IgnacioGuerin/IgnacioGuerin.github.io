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

## Pasada 5 · rediseño profesional · local · 2026-12-11

Cambios:
- **Home:** solo lo profesional, con títulos directos.
- **Sobre mí:** página nueva con la línea de tiempo profesional.
- **Impacto:** horas hombre a mano vs. automatizado.
- **Diseño:** paleta nueva y modo oscuro.

Capturas: 1440 y 390 px, ES y EN, claro y oscuro (8 combinaciones), con home, Sobre mí (línea en inicio, mitad y fin), caso, menú y 404.

| Encontrado | Corrección |
|---|---|
| Mozart (demo): la fila del libro se partía en 4 líneas con la fuente nueva, más ancha | Fila con `flex-wrap` y piezas que no se cortan |
| tool·flip (demo): "US$ 119.430" partido en dos líneas | Columna de resultados más ancha y valores sin corte |
| Sobre mí, mobile: el contador fijo de año era translúcido y se leía el texto de atrás | Fondo sólido con sombra |
| Sobre mí: la foto (original de 400 px) se estiraba a ~450 px y se veía blanda | Máximo 400 px en pantalla |
| Sobre mí: "In parallel" partido en dos líneas en la ficha | Rótulos sin corte |
| Proceso: "Acompañamiento" tocaba el borde de la tarjeta | Título un punto menor |
| Ancla "Proyectos" en mobile aterrizaba a 64 px (no 88). Las tarjetas de servicios pasan solas de "Antes" a "Después" y cambiaban de alto después de la corrección | Las dos listas se superponen en la misma celda: alto fijo, sin saltos. Las 8 anclas, a 88 px |
| Lighthouse Accesibilidad 96 en Sobre mí: hitos no activos con opacidad 0,55 (contraste 2,9:1) y la "N" del logo como texto fuera del nombre accesible | Opacidad 0,82 (≥ 4,5:1) y logo en SVG decorativo → 100 |

Resultado local:
- **Capturas:** 8 combinaciones sin desbordes, sin errores de consola y con el tema esperado aplicado.
- **Datos sensibles:** `check:sensitive` limpio.
- **Lighthouse mobile local:** Performance 92–93, y 100 en Accesibilidad, Best Practices y SEO, en `/`, `/en/`, `/sobre-mi/` y `/en/about/`.

## Pasada 5 · URL publicada · 2026-12-11

- **Rutas:**
  - 200 en `/`, `/en/`, `/sobre-mi/`, `/en/about/`, los casos de estudio, `sitemap.xml`, la OG nueva y el favicon.
  - `/no-existe/` devuelve la 404 propia.
- **Sin carreras:** ni la home ni "Sobre mí" (ES/EN) mencionan maratones, The Speed Project, Ushuaia, Lanín, Ironman ni km de carrera.
- **Capturas** (`docs/screenshots/`, tomadas sobre https://ignacioguerin.github.io):
  - 8 combinaciones: ES/EN, desktop/mobile, claro/oscuro.
  - Sin desbordes, sin errores de consola, sin requests fallidos y con el tema correcto aplicado.
- **Tema:** el interruptor cambia de claro a oscuro y la elección se mantiene al navegar a otra página. El `aria-label` se actualiza.
- **Anclas:** 8/8 a 88 px exactos (desktop y menú mobile).
- **Contacto:** ni el email ni el teléfono aparecen en el HTML publicado.
- **Lighthouse mobile en GitHub Pages:**

| Página | Performance | Accesibilidad | Best Practices | SEO |
|---|---|---|---|---|
| `/` | 96 · 97 · 97 (mediana **97**) | 100 | 100 | 100 |
| `/en/` | 97 · 97 · 96 (mediana **97**) | 100 | 100 | 100 |
| `/sobre-mi/` · `/en/about/` | 96 · 97 | 100 | 100 | 100 |
| `/proyectos/mozart/` | 98 | 100 | 100 | 100 |

  LCP 2,4–2,6 s, TBT 40–130 ms, CLS 0.

## Pasada 6 · design system "Lacre y alba" + hero nuevo · local · 2026-12-11

| Hallazgo | Corrección |
|---|---|
| Las líneas del diagrama del hero no se veían (solo los paquetes, apilados) | `.flow-line` fijaba `position: relative` sin capa y le ganaba a la utilidad `absolute` de Tailwind. Ahora la posición la pone solo el componente |
| LCP ~3 s (Performance 83–91): el título del hero entraba con `opacity: 0` y Chrome no lo contaba hasta terminar el fundido (2,6 s de "render delay") | El título del hero ya no entra con fundido. Lo demás sí. Performance 93–94 |
| Accesibilidad 96 en "Sobre mí": la fecha de los hitos en `--fg-muted` quedaba en 4,33:1 sobre las tarjetas atenuadas (82 %) en oscuro | La fecha pasa a `--fg-secondary`. Accesibilidad 100 |
| La salida "Bot con IA · 60+ por día" mezclaba Mozart (el bot) con el número de Argos | Ahora dice "Flujo con IA" / "AI workflow" |
| `check-anchors.mjs` buscaba "Hablemos" en el nav de escritorio, que ya no está | Para `#contacto` usa el botón principal del hero |

- **Capturas:**
  - 8 combinaciones (ES/EN × desktop/mobile × claro/oscuro): sin desbordes y sin errores.
  - Se revisaron hero, servicios, proyectos, impacto, contacto, Sobre mí, línea de tiempo, caso, 404 y menú mobile.
- **Anclas:** 8/8 a 88 px.
- **Datos sensibles:** `check:sensitive` OK.
- **Design system:** `designmd lint DESIGN.md` da 0 errores y 0 avisos. `tsc` OK.
- **Lighthouse mobile local:**

| Página | Performance | Accesibilidad | Best Practices | SEO |
|---|---|---|---|---|
| `/` | 93 | 100 | 100 | 100 |
| `/en/` | 94 | 100 | 100 | 100 |
| `/sobre-mi/` · `/en/about/` | 93 · 95 | 100 | 100 | 100 |
| `/proyectos/mozart/` | 93 | 100 | 100 | 100 |

## Pasada 6 · URL publicada · 2026-12-11

- **Deploy:** GitHub Actions OK.
- **Rutas:**
  - 200 en `/`, `/en/`, `/sobre-mi/`, `/en/about/`, el caso de Mozart, el favicon y la OG nueva.
  - `/no-existe/` devuelve 404.
- **Capturas** sobre https://ignacioguerin.github.io (8 combinaciones): sin desbordes y sin errores. El diagrama del hero se ve completo en claro y oscuro, desktop y mobile.
- **Anclas:** 8/8 a 88 px.
- **Contacto:** ni el email ni el teléfono aparecen en el HTML publicado (ES/EN, home y Sobre mí).
- **Lighthouse mobile en GitHub Pages:**

| Página | Performance | Accesibilidad | Best Practices | SEO |
|---|---|---|---|---|
| `/` | 96 | 100 | 100 | 100 |
| `/en/` | 95 | 100 | 100 | 100 |
| `/sobre-mi/` · `/en/about/` | 95 · 97 | 100 | 100 | 100 |
| `/proyectos/mozart/` | 95 | 100 | 100 | 100 |

  LCP 2,0–2,4 s, CLS 0.

## Pasada 7 · lenguaje simple, servicios expandibles y Webs con GEO · local · 2026-12-11

| Hallazgo | Corrección |
|---|---|
| "Una web que nadie encuentra" no entraba en su píldora del diagrama | Ahora dice "Web que no aparece" / "Hidden website" |
| En mobile, el ojo del hero cortaba "Agentes de / IA" | Cada servicio del ojo va entero (`whitespace-nowrap` por ítem, `text-balance`) |
| En mobile, el servicio abierto mostraba la ilustración y el ejemplo antes de explicar qué es | En mobile va primero el texto (Qué es, Por qué…), después la ilustración y el ejemplo |

- **Capturas:** 8 combinaciones sin desbordes ni errores. Se suman `02b-servicio-abierto` y `02b-servicio-geo` (acordeón abierto).
- **Anclas:** 8/8 a 88 px.
- **Datos sensibles:** `check:sensitive` OK.
- **`tsc`:** OK.
- **DESIGN.md:** lint con 0 errores y 0 avisos (con el componente nuevo `service-toggle-open`).
- **Lighthouse mobile local:**
  - `/`: 95 · 100 · 100 · 100.
  - `/en/`: 94 · 100 · 100 · 100.

## Pasada 7 · URL publicada · 2026-12-11

- **Deploy:** GitHub Actions OK.
- **Rutas:** 200 en `/`, `/en/`, `/sobre-mi/` y `/proyectos/argos/`.
- **Contenido publicado:** el HTML ya trae "Webs con GEO" y el JSON-LD con `FAQPage` y el catálogo de servicios.
- **Contacto:** ni el email ni el teléfono aparecen en el HTML (ES/EN).
- **Capturas:** 8 combinaciones sin desbordes ni errores.
- **Anclas:** 8/8 a 88 px.
- **Lighthouse mobile en GitHub Pages:**
  - Accesibilidad, Best Practices y SEO: 100 en `/`, `/en/` y `/sobre-mi/`.
  - Performance: `/` 85 · 84 · 90; `/en/` 91; `/sobre-mi/` 89 · 92.
  - LCP 2,4–2,6 s, CLS 0.
  - El TBT varió entre 280 y 500 ms incluso en "Sobre mí", que no cambió, así que se lee como variación de la máquina que corre Lighthouse. En local, en la misma pasada: `/` 91–95 y `/sobre-mi/` 94.
  - Queda para seguir: si la mediana de `/` se mantiene debajo de 90 en próximas pasadas, revisar la hidratación de las 5 tarjetas de servicio (hoy cada una es un componente cliente).
