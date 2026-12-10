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
├── (es)/proyectos/[slug]/       → /proyectos/mozart/ …
├── (en)/layout.tsx              → <html lang="en">
├── (en)/en/page.tsx             → /en/
├── (en)/en/projects/[slug]/     → /en/projects/mozart/ …
├── global-not-found.tsx         → 404.html bilingüe
├── sitemap.ts · robots.ts
└── globals.css
```

- Un **layout raíz por idioma** (route groups) para que cada página tenga el `lang` correcto en `<html>` sin JavaScript.
- `trailingSlash: true`: cada ruta se exporta como `carpeta/index.html`, que es lo que GitHub Pages sirve sin configuración.
- **hreflang** (`es`, `en`, `x-default`), canonical, Open Graph y Twitter por página en `src/lib/metadata.ts`.
- El selector de idioma traduce la ruta actual (home ↔ home, caso ↔ caso).

## Contenido

- `src/content/es.ts` y `src/content/en.ts` implementan el tipo `Dict` (`src/content/types.ts`). La paridad la controla el compilador.
- Los componentes de servidor leen el diccionario con `getDict(lang)`. Los componentes cliente reciben **solo su porción** como props, para no meter los dos idiomas en el bundle.

## Componentes

Por defecto todo es componente de servidor (HTML estático). Islas cliente:

| Isla | Por qué es cliente |
|---|---|
| `Nav` | menú mobile, estado al scrollear, selector de idioma |
| `ServiceCard` | toggle Antes/Después y paso automático al entrar en pantalla |
| `story/Timeline` | geometría de la línea, ScrollTrigger y HUD de año/km. Los hitos (`MilestoneItem`) se renderizan en el servidor y llegan como `children` |
| `projects/*Demo` | demos animadas (Mozart, Argos, Iron Horse) e interactiva (tool·flip) |
| `Counter` | contador animado de los números |
| `ContactLinks` | arma email y WhatsApp recién al hacer clic |
| `Reveal`, `SmoothScroll` | entradas suaves y Lenis |

## Línea de tiempo

1. Cuando la sección está a 800 px de la pantalla, se mide el centro de cada marcador (`[data-marker]`).
2. Se arma un camino SVG con curvas en S que pasa por todos los marcadores. La tabla largo → (x, y) se calcula **en JS** con la fórmula de Bézier. (La primera versión usaba `getPointAtLength` en loop: O(n²), 3,9 s de CPU en mobile. Ver `qa-log.md`.)
3. ScrollTrigger (cargado con `import()` dinámico) mapea el scroll a una altura `y` sobre la pista. Con la tabla se obtiene el largo exacto y se ajusta `stroke-dashoffset`: la punta de la línea sigue siempre la altura del 62 % del viewport.
4. El hito activo actualiza el HUD fijo (año y km de carrera, con tween de GSAP), marca los hitos recorridos con `.is-on` y dispara las ilustraciones (mapa de The Speed Project, altimetría del Lanín).
5. El tramo después de "Estás acá" es punteado y aparece al llegar al presente.

Sin JavaScript se ve una línea recta de respaldo y todos los hitos completos. Con `prefers-reduced-motion`, la línea aparece dibujada entera y no hay tweens.

## Rendimiento

- GSAP y ScrollTrigger se cargan solo cuando la línea de tiempo se acerca a la pantalla. Lenis, con la primera interacción.
- `content-visibility: auto` en las secciones de abajo que no usan `sticky` ni mediciones.
- Las demos muestran su estado final hasta que entran en pantalla, y se pausan al salir.
- Fuentes autoalojadas con `next/font` (`display: swap`), foto en AVIF/WebP con `fetchpriority="high"`.
- Resultado en GitHub Pages (Lighthouse mobile): ver `qa-log.md`.

## Accesibilidad

- Navegación por teclado, `:focus-visible` visible, enlace "Saltar al contenido".
- Contraste AA verificado con Lighthouse (los acentos naranja y verde tienen variantes oscuras para texto).
- FAQ con `<details>`/`<summary>` nativos. Toggle de servicios con `aria-pressed`. Ilustraciones decorativas con `aria-hidden`, informativas con `role="img"` y `aria-label`.
- `prefers-reduced-motion`: se cortan las animaciones en CSS y en JS.

## Deploy

`.github/workflows/deploy.yml`: `npm ci` → `tsc` → `check:sensitive` → `next build` → `actions/upload-pages-artifact` → `actions/deploy-pages`. El repo es el sitio de usuario `IgnacioGuerin.github.io`, así que no hay `basePath`.

## Seguridad y privacidad

- `BRIEF.md` (nombra clientes de la agencia) está en `.gitignore` y se sacó del historial antes del primer push.
- `scripts/check-sensitive.mjs` bloquea en CI nombres de clientes y números internos (lista guardada como hashes) y el contacto en texto plano en `out/`.
- `assets-raw/` (fotos originales) nunca se sube.
