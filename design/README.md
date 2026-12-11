# Nacho Guerin · Design system

Fuente única del sistema visual del portfolio. Replica el sistema **"Lacre y alba"** de
Argos (mismos valores y criterios). La razón de cada valor, en formato DESIGN.md (tokens
+ criterio, para personas y agentes), está en **[`../DESIGN.md`](../DESIGN.md)**.

```
design/
├── tokens.css      variables CSS: color (claro/oscuro), tipografía, espacio, forma, movimiento
└── logo-mark.svg   el asterisco de ocho rayos (el mismo de Argos), en currentColor
```

- `tokens.css` es la fuente; el sitio la importa desde `src/app/globals.css`.
- Ningún componente escribe un color a mano: `var(--token)` o `currentColor`.
- Lint del criterio: `npx -y -p @google/design.md designmd lint DESIGN.md`.
