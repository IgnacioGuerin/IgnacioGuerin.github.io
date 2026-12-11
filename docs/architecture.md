# Arquitectura

## Decisión: Next.js 16 con export estático

El brief sugería Next.js (App Router, `output: 'export'`) o Astro. Elegí **Next.js** por tres razones:

1. **Corre en la máquina de Nacho sin instalar nada.** La versión actual de Astro pide Node ≥ 22.23 y la PC tiene Node 21.7. Next.js 16 pide Node ≥ 20.9.
2. **Es el stack que Nacho ya usa** (Mozart, Iron Horse): puede mantener el sitio sin aprender otra herramienta.
3. **El export estático alcanza:** no hay backend, todo se resuelve en build y GitHub Pages sirve HTML plano.

Contras asumidos: Next.js manda más JavaScript base que Astro (~250 KB sin comprimir de runtime). Se compensó con componentes de servidor por defecto, islas cliente chicas y carga diferida de GSAP y Lenis (ver "Rendimiento").

**Build con webpack** (`next build --webpack`): con Node 21, Turbopack evalúa el plugin de PostCSS de Tailwind 4 con `require()` de módulos ESM y falla. Webpack no tiene ese problema. En CI se usa Node 22.

## Rutas e idiomas

```
src/app/
├── (es)/layout.tsx              → <html lang="es">
├── (es)/page.tsx                → /
├── (es)/sobre-mi/               → /sobre-mi/
├── (es)/proyectos/[slug]/       → /proyectos/mozart/ …
├── (en)/layout.tsx              → <html lang="en">
├── (en)/en/page.tsx             → /en/
├── (en)/en/about/               → /en/about/
├── (en)/en/projects/[slug]/     → /en/projects/mozart/ …
├── global-not-found.tsx         → 404.html bilingüe
├── sitemap.ts · robots.ts
└── globals.css
```

- Un **layout raíz por idioma** (route groups) para que cada página tenga el `lang` correcto en `<html>` sin JavaScript.
- `trailingSlash: true`: cada ruta se exporta como `carpeta/index.html`, que es lo que GitHub Pages sirve sin configuración.
- **hreflang** (`es`, `en`, `x-default`), canonical, Open Graph y Twitter por página en `src/lib/metadata.ts`.
- El selector de idioma traduce la ruta actual (home ↔ home, Sobre mí ↔ About, caso ↔ caso).
- **Home** = solo lo profesional (servicios, proyectos, impacto, proceso). **Sobre mí** = bio, trayectoria y herramientas.

## Contenido

- `src/content/es.ts` y `src/content/en.ts` implementan el tipo `Dict` (`src/content/types.ts`). La paridad la controla el compilador.
- Los componentes de servidor leen el diccionario con `getDict(lang)`. Los componentes cliente reciben **solo su porción** como props, para no meter los dos idiomas en el bundle.

## Componentes

Por defecto todo es componente de servidor (HTML estático). Islas cliente:

| Isla | Por qué es cliente |
|---|---|
| `Nav` | menú mobile, estado al scrollear, selector de idioma |
| `ThemeToggle` | interruptor claro/oscuro (guarda la elección; sin elección, sigue al sistema) |
| `ServiceCard` | servicio expandible (`<details name="servicios">`, funciona sin JS); al abrirse, la ilustración pasa de Antes a Después |
| `story/Timeline` | medición de los marcadores, ScrollTrigger y contador de año. Los hitos (`MilestoneItem`) se renderizan en el servidor y llegan como `children` |
| `projects/*Demo` | demos animadas (Mozart, Argos, Iron Horse) e interactiva (tool·flip) |
| `Counter` | contador animado de los números |
| `ContactLinks` | arma email y WhatsApp recién al hacer clic |
| `Reveal`, `SmoothScroll` | entradas suaves y Lenis |

## Tema claro / oscuro

- Los tokens del sistema "Lacre y alba" viven en `design/tokens.css` (copia exacta de Argos; ver `DESIGN.md`).
- `globals.css` los importa en la capa más baja: `@layer tokens;` va antes de `@import "tailwindcss";` y después viene `@import "../../design/tokens.css" layer(tokens);`.
  - Si un nombre choca con una variable de tema de Tailwind (`--text-*`, `--radius-*`, `--shadow-*`…), gana Tailwind. Por eso los tamaños tipográficos del sistema se escriben literales en las clases.
- `@theme inline` mapea los tokens semánticos (`--bg`, `--bg-elevated`, `--fg`, `--accent`, `--alba-1..5`…) a utilidades (`bg-paper`, `text-ink`, `bg-accent`, `bg-alba-5`…).
- `@theme static` fija los colores "noche" de las pantallas de las demos, que los SVG usan por `var()`.
- Los tokens cambian según `data-theme` en `<html>`.
- Las reglas propias que van sin capa (`.flow-line`, `.tl-card`…) **no** fijan `position` ni nada que el componente ponga con una utilidad, porque sin capa le ganan a Tailwind.
- Un script en `<head>` (antes del primer pintado) pone `data-theme` según la elección guardada en `localStorage` o, si no hay, según `prefers-color-scheme`. Así no hay parpadeo.
- Sin JavaScript manda `prefers-color-scheme` por CSS.
- Todas las secciones siguen el tema. Solo las "pantallas" de las demos son siempre oscuras ("noche").

## Línea de tiempo (Sobre mí)

1. Cuando la sección está a 800 px de la pantalla, se mide el centro de cada marcador (`[data-marker]`).
2. Se dibuja una línea vertical que pasa por todos los marcadores. ScrollTrigger (cargado con `import()` dinámico) mapea el scroll a una altura y ajusta `stroke-dashoffset`: la punta sigue la altura del 62 % del viewport.
3. El hito activo actualiza el contador fijo de año y marca los hitos recorridos con `.is-on`.
4. Después de "Hoy", un tramo punteado indica que el recorrido sigue.

Sin JavaScript se ve una línea de respaldo y todos los hitos completos. Con `prefers-reduced-motion`, la línea aparece dibujada entera.

## Rendimiento

- GSAP y ScrollTrigger se cargan solo cuando la línea de tiempo se acerca a la pantalla. Lenis, con la primera interacción.
- `content-visibility: auto` en las secciones de abajo que no usan `sticky` ni mediciones.
- Las demos muestran su estado final hasta que entran en pantalla, y se pausan al salir.
- Inter (variable, con eje `opsz`) y JetBrains Mono, autoalojadas con `next/font` (`display: swap`). Foto en AVIF/WebP con `fetchpriority="high"`.
- El título del hero es el LCP: no entra con fundido (con `opacity: 0` al inicio, el LCP se atrasaba ~2,6 s).
- Resultado en GitHub Pages (Lighthouse mobile): ver `qa-log.md`.

## Accesibilidad

- Navegación por teclado, `:focus-visible` visible, enlace "Saltar al contenido".
- Contraste AA verificado con Lighthouse en los dos temas. `--fg-muted` no va sobre elementos atenuados (por ejemplo, las tarjetas inactivas de la línea de tiempo, al 82 %): ahí se usa `--fg-secondary`.
- FAQ con `<details>`/`<summary>` nativos. Toggle de servicios con `aria-pressed`. Ilustraciones decorativas con `aria-hidden`, informativas con `role="img"` y `aria-label`.
- `prefers-reduced-motion`: se cortan las animaciones en CSS y en JS.

## Deploy

`.github/workflows/deploy.yml`: `npm ci` → `tsc` → `check:sensitive` → `next build` → `actions/upload-pages-artifact` → `actions/deploy-pages`. El repo es el sitio de usuario `IgnacioGuerin.github.io`, así que no hay `basePath`.

## Seguridad y privacidad

- `BRIEF.md` (nombra clientes de la agencia) está en `.gitignore` y se sacó del historial antes del primer push.
- `scripts/check-sensitive.mjs` bloquea en CI nombres de clientes y números internos (lista guardada como hashes) y el contacto en texto plano en `out/`.
- `assets-raw/` (fotos originales) nunca se sube.
