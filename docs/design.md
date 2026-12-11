# Diseño

> **La fuente de verdad es [`DESIGN.md`](../DESIGN.md) (raíz) + [`design/tokens.css`](../design/tokens.css).**
> Este archivo resume cómo se aplica en el sitio. Si algo cambia, se cambia primero ahí.

## Sistema: "Lacre y alba" (el mismo de Argos)

Desde diciembre de 2026 el portfolio usa el design system de Argos (`C:\Argos\DESIGN.md`) con **los mismos valores**. Es el diseño fijo del sitio: no se reinventa por sección.

- **Idea:** papel cálido y tinta, mucho aire y un solo acento que cambia con el tema.
- **Acento:**
  - lacre `#780116` en claro;
  - azafrán `#F7B538` en oscuro.
- **Rampa del alba** (`--alba-1..5`: lacre → bermellón → brasa → ocre → azafrán): se usa **solo para el tiempo**. Va en las barras de horas hombre, en el estado "Antes" y en la salida "Horas ahorradas" del hero.
- **Prohibido:**
  - gradientes, brillos y grillas de fondo;
  - sombras en tarjetas;
  - íconos de adorno;
  - colores escritos a mano en componentes (siempre `var(--token)` o `currentColor`).
- **Lint:** `npx -y -p @google/design.md designmd lint DESIGN.md` → 0 errores, 0 avisos.

## Tipografía

| Uso | Fuente |
|---|---|
| Títulos y texto | **Inter** (variable, con eje `opsz`) |
| Datos, números de paso, fechas, código | **JetBrains Mono** |

- **Títulos:**
  - peso 600–650;
  - tracking −0,03 a −0,045 em.
- **Tamaños:**
  - hero hasta 5,5rem;
  - secciones `clamp(2.25rem, 1.4rem + 3.6vw, 4rem)`;
  - cuerpo 17 px.
- **Ojos (`.kicker`):** 12 px en mayúsculas, tracking 0,14 em, sin píldora.

## Logo

- **Forma:** el asterisco de 8 rayos de Argos (`src/components/Mark.tsx`, `design/logo-mark.svg`) más el texto "Nacho Guerin".
- **Color:** siempre en tinta, sin contenedor.
- **Usos:**
  - en el nav;
  - en el favicon;
  - en las imágenes OG;
  - en el centro del diagrama del hero, donde gira a 1 vuelta cada 80 s con un pulso en acento.

## Hero: diagrama "de lo disperso a lo que queda funcionando"

Es lo primero que se ve y resume el sitio:

1. **Antes · disperso:** píldoras punteadas desalineadas (tareas a mano, planillas, WhatsApp, una web que no aparece).
2. **Mi trabajo:** el asterisco y "Automatización + IA + Web, a tu lado".
3. **Después · funcionando:** los servicios en palabras simples (procesos automáticos, agentes de IA, webs con GEO) y las horas ahorradas en azafrán.

Las líneas van en tinta. Lo que se mueve porque el sistema trabaja va en acento: los paquetes y el pulso.

El sitio se escribe para quien no sabe de tecnología: palabras simples, sin siglas sin explicar y con tono de aliado ("sigo a tu lado"), no de "vendo y me voy".

- **Escritorio:** se lee de izquierda a derecha.
- **Mobile:** se lee de arriba hacia abajo.
- **Lectores de pantalla:** el diagrama es decorativo y su contenido va en texto `sr-only`.

## Modo oscuro

- **Arranque:** usa el tema del sistema (`prefers-color-scheme`).
- **Interruptor:** el botón sol/luna del nav cambia el tema y guarda la elección.
- **Sin parpadeo:** un script en `<head>` aplica `data-theme` antes del primer pintado.

## Patrones

| Sección | Patrón |
|---|---|
| Hero | Titular centrado, botón en acento y diagrama caos → orden |
| Qué puedo hacer | 5 **servicios expandibles** (acordeón nativo, uno abierto a la vez). Cerrados: título y una línea. Abiertos: Qué es · Por qué lo necesitás · Tu ventaja competitiva · Qué incluye · Ejemplo real · Herramientas, y una ilustración que pasa sola de "Antes" (bermellón del alba) a "Después" |
| Mis proyectos | Tarjeta con texto + panel de demo (pantallas en "noche") |
| Impacto | 4 métricas y bloque de **horas hombre**: a mano en brasa, rango en ocre, automatizado en azafrán |
| Proceso, FAQ | Pasos numerados en mono, acordeón nativo |
| Contacto | Cierre centrado con el asterisco girando y botones en píldora |
| Sobre mí | Bio + ficha, línea de tiempo profesional y contador fijo de año |

## Movimiento

- **Qué se anima:** solo `transform` y `opacity`.
- **Curva:** ease-out `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Duraciones:** 180, 360, 800 y 1100 ms.
- **Aparición:** fundido + 28 px, con 90 ms de escalonado.
- **Título del hero:** **no** entra con fundido, porque es el LCP.
- **`prefers-reduced-motion`:** sin animaciones (los paquetes del diagrama se ocultan) y todo se muestra en su estado final.

## Fotos

- **Uso actual:** solo el retrato. El original es de 400 × 400, así que nunca se muestra más grande que eso.
- **Proceso:** todas las fotos pasan por `scripts/process-photos.mjs`. Ese script también genera las imágenes OG con papel, tinta, el asterisco y el botón en lacre.
