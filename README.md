# Nacho Guerin · Portfolio

Sitio personal de Nacho Guerin: freelance en desarrollo web, martech, datos y automatización con IA para pymes y negocios tradicionales.

- **Publicado:** https://ignacioguerin.github.io/ (ES) · https://ignacioguerin.github.io/en/ (EN)
- **Páginas:** home profesional (`/`, `/en/`), Sobre mí (`/sobre-mi/`, `/en/about/`) y un caso de estudio por proyecto
- **Stack:** Next.js 16 (export estático) · TypeScript estricto · Tailwind CSS 4 · GSAP + ScrollTrigger · Lenis
- **Tema:** claro y oscuro (sigue al sistema; interruptor en el nav)
- **Deploy:** GitHub Actions → GitHub Pages en cada push a `main`

## Correrlo en local

Requiere Node 20.9 o superior (probado con Node 21 y 22).

```bash
npm install
npm run dev        # desarrollo en http://localhost:3000
npm run build      # export estático en out/
npm start          # sirve out/ en http://localhost:4173 (con gzip, como Pages)
```

> El build usa webpack (`next build --webpack`). Con Node 21, Turbopack no puede cargar Tailwind 4.
> Con Node 22 o superior también funciona Turbopack, pero no hace falta cambiar nada.

## Editar el contenido

Todo el texto vive en dos archivos, uno por idioma:

| Archivo | Ruta del sitio |
|---|---|
| `src/content/es.ts` | `/`, `/sobre-mi/` y `/proyectos/<slug>/` |
| `src/content/en.ts` | `/en/`, `/en/about/` y `/en/projects/<slug>/` |

Los dos cumplen el tipo `Dict` de `src/content/types.ts`: si agregás un campo en uno y no en el otro, TypeScript no compila. Así se mantiene la paridad ES/EN.

Qué se edita dónde:

- **Sobre mí:** `about` (bio, ficha y herramientas). Los hitos de la línea de tiempo están en `about.timeline.milestones`: cada uno tiene `date` (texto visible), `year` (contador fijo), `kind` (`trabajo`, `estudio`, `proyecto` o `presente`), `link` opcional a un caso y `special: "here"` para el hito de hoy.
- **Proyectos:** `projects.items` (tarjeta, caso de estudio y textos de las demos en `projects.demos`).
- **Impacto:** `impact.items` (métricas) e `impact.hours` (comparación de horas hombre, con la estimación explicada en `note`). Solo números de proyectos propios, nunca de clientes de la agencia.
- **FAQ, proceso, servicios, contacto:** cada uno en su bloque.

Lo que espera un dato de Nacho o es una estimación está listado en [`PENDIENTES.md`](PENDIENTES.md).

### Colores y tema

El diseño es fijo: el sistema "Lacre y alba" de Argos, documentado en [`DESIGN.md`](DESIGN.md) con los tokens en [`design/tokens.css`](design/tokens.css).
- Acento: lacre en claro, azafrán en oscuro.
- Fuentes: Inter y JetBrains Mono.

Cualquier cambio visual empieza ahí: primero el token o el componente en DESIGN.md, después el código. Lint: `npx -y -p @google/design.md designmd lint DESIGN.md`. Resumen de cómo se aplica en [`docs/design.md`](docs/design.md).

### Contacto

El email y el WhatsApp **no** están en texto plano en el HTML: se arman en el navegador al hacer clic (`src/lib/contact.ts`). Para cambiarlos, regenerá los códigos con el comando del comentario de ese archivo.

### Fotos

Las fotos originales van en `assets-raw/` (está en `.gitignore`, nunca se suben). Para procesarlas:

```bash
npm run images
```

`scripts/process-photos.mjs` aplica a todas el mismo tratamiento (grade cálido, recortes consistentes, AVIF + WebP) y genera también las imágenes para compartir (`og-es.jpg`, `og-en.jpg`). Las fotos extra entran solo si pasaron la curaduría y están listadas en `assets-raw/photos.json` (formato en el comentario del script).

## Calidad

```bash
npm run lint              # TypeScript estricto
npm run check:sensitive   # sin nombres de clientes, números internos ni contacto en texto plano
npm run shots             # capturas Playwright: desktop 1440 y mobile 390, ES y EN, claro y oscuro → docs/screenshots/
node scripts/lighthouse.mjs [url...]   # Lighthouse mobile (por defecto, el sitio local)
node scripts/check-anchors.mjs [base]  # las anclas del nav aterrizan exactas (desktop y mobile)
```

`npm run shots` necesita el sitio corriendo (`npm start`). Acepta `--base=https://ignacioguerin.github.io` para revisar lo publicado y `--only=es-mobile-dark,en-desktop-light` para una parte.

El chequeo de datos sensibles corre también en CI: si falla, no se publica. La lista negra está guardada como hashes para no publicar los nombres en el propio repo.

## Deploy

Cada push a `main` dispara `.github/workflows/deploy.yml`: instala, chequea tipos y datos sensibles, buildea y publica `out/` en GitHub Pages. No hace falta nada más.

Para un deploy manual: pestaña **Actions** → *Deploy a GitHub Pages* → *Run workflow*.

## Documentación

- [`docs/architecture.md`](docs/architecture.md): decisiones técnicas.
- [`DESIGN.md`](DESIGN.md) + [`design/tokens.css`](design/tokens.css): el design system (fuente de verdad).
- [`docs/design.md`](docs/design.md): cómo se aplica (hero, patrones, movimiento).
- [`docs/qa-log.md`](docs/qa-log.md): qué se encontró y corrigió en cada pasada de QA.
- [`docs/screenshots/`](docs/screenshots/): capturas finales.
