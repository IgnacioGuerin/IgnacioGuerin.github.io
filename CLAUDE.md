# CLAUDE.md — nacho-portfolio

Portfolio de Nacho Guerin (Next.js 16, export estático a GitHub Pages: https://ignacioguerin.github.io/).

## Diseño: fijo, no se reinventa

- **El único diseño del sitio es `DESIGN.md` (raíz) + `design/tokens.css`.** Replica el sistema
  "Lacre y alba" de Argos (`C:\Argos\DESIGN.md`) con los mismos valores. Cualquier cambio visual
  parte de ahí; si falta algo, se agrega primero en DESIGN.md/tokens.css y después se usa.
- Lint: `npx -y -p @google/design.md designmd lint DESIGN.md` (0 errores, 0 avisos).
- Nada de gradientes, brillos, grillas de fondo, sombras en tarjetas ni íconos de adorno.
  Acento: lacre en claro, azafrán en oscuro (`--accent*`). Inter para texto, JetBrains Mono para datos.
- Ningún color escrito a mano en un componente: `var(--token)` o `currentColor`.

## Forma de trabajo

Planificar → aprobar → aplicar → testear → verificar → corregir si hace falta → finalizar.
Nunca aplicar antes de que el plan esté aprobado.

## Reglas de contenido

- No nombrar clientes de ABN ni usar sus números internos: solo rol, tipo de trabajo y escala.
- No inventar datos: lo que falta va como `[PENDIENTE]` / `TODO(nacho)` y a PENDIENTES.md.
- Mail y teléfono ofuscados en el HTML. Instagram: solo lectura.
- `BRIEF.md` está en .gitignore; la rama local `backup/pre-filter-local` no se pushea nunca.

## Comandos

```bash
npm run build          # next build --webpack (export a out/)
npm run check:sensitive
node scripts/screenshots.mjs   # 8 combinaciones ES/EN × desktop/mobile × claro/oscuro
node scripts/check-anchors.mjs
node scripts/lighthouse.mjs
```
