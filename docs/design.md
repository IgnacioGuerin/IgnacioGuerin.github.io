# Diseño

## Dirección (rediseño de diciembre 2026)

El objetivo es una impronta más profesional, para alguien que tiene un negocio y poco tiempo. Por eso los títulos son directos y la home muestra solo lo profesional; la trayectoria vive en "Sobre mí".

La referencia de estilo fue Google Stitch (Loop). La página pide iniciar sesión con Google, así que no se pudo inspeccionar. Se tomó el lenguaje general de los productos de Google Labs:

- mucho aire;
- tipografía sans limpia;
- tarjetas muy redondeadas con bordes finos;
- grilla de fondo suave;
- brillos con gradiente;
- modo oscuro de primera clase.

No se copió ningún texto, imagen ni componente.

## Tipografía

| Uso | Fuente | Por qué |
|---|---|---|
| Todo (títulos, texto y números) | **Google Sans Flex** (variable) | Una sola familia sobria y legible, la del ecosistema de la referencia. Es variable en peso: títulos a 600–650 con tracking −0,035 / −0,045 em y texto a 400–500. Se autoaloja con `next/font` y es un solo archivo latino. |

- **Escala:**
  - títulos de sección: `clamp(2.125rem, 5.2vw, 3.75rem)`;
  - hero: hasta 5,25rem;
  - cuerpo: 16–19 px con `text-wrap: pretty`.
- **Fallback:** `system-ui`, Segoe UI y Arial.

## Paleta

Colores de marca (los pasó Nacho):

| Token | Valor | Uso |
|---|---|---|
| `aquamarine` | `#95F9E3` | gradientes, brillos, acentos sobre oscuro |
| `turquoise` | `#69EBD0` | gradientes, barras |
| `emerald` | `#49D49D` | botón principal, línea de tiempo, barras |
| `jungle` | `#558564` | final de gradientes, tipo "Trabajo" en la línea de tiempo |
| `mocha` | `#433937` | base de los fondos oscuros y del texto secundario en claro |

Los verdes claros **no** se usan como texto chico sobre fondo claro, porque no llegan al contraste AA. Para eso está `--accent-ink`:
- **Claro:** `#2F6A48` (6,4:1 sobre blanco).
- **Oscuro:** `#95F9E3`.

### Tokens por tema

| Token | Claro | Oscuro |
|---|---|---|
| `--bg` | `#F6F8F6` | `#121010` |
| `--surface` (tarjetas) | `#FFFFFF` | `#1B1817` |
| `--surface-2` | `#EDF3EF` | `#252120` |
| `--fg` | `#1D1817` | `#F4F1EE` |
| `--fg-soft` | `#433937` (mocha) | `#D4CDC9` |
| `--fg-mute` | `#625855` | `#A89F9B` |
| `--line` | `#DCE5DF` | `#2F2928` |
| `--accent-ink` | `#2F6A48` | `#95F9E3` |

Las secciones **Impacto** y **Contacto** son siempre oscuras (mocha casi negro con brillo verde) para dar ritmo a la página en los dos temas.

## Modo oscuro

- **Arranque:** usa el tema del sistema (`prefers-color-scheme`).
- **Interruptor:** el botón sol/luna del nav cambia el tema y guarda la elección en el navegador.
- **Sin parpadeo:** un script en `<head>` aplica el tema antes del primer pintado.

## Patrones

| Sección | Patrón |
|---|---|
| Hero | Titular con la segunda línea en gradiente, badge "Disponible", foto en tarjeta con borde de gradiente y herramientas que flotan unidas por un circuito animado |
| Así ordeno los datos | 5 tarjetas con íconos SVG animados |
| Qué puedo hacer | Tarjetas con toggle **Antes / Después**: las piezas pasan de desordenadas a ordenadas |
| Mis proyectos | Tarjeta con texto + panel de demo animada (o interactiva en tool·flip) |
| Impacto | 4 métricas con contador y un bloque de **horas hombre** con barras a mano vs. automatizado |
| Proceso, FAQ, Contacto | Tarjetas numeradas, acordeón nativo, botones de contacto |
| Sobre mí | Bio + ficha, **línea de tiempo profesional** que se dibuja con el scroll y contador fijo de año, herramientas por área |

## Movimiento

- **Una idea por animación**, siempre ligada al contenido:
  - el caos se ordena;
  - la línea avanza con vos;
  - las barras de horas crecen al verse;
  - la operación de Mozart viaja del chat al libro.
- **Curvas:** `cubic-bezier(0.16, 1, 0.3, 1)` para las salidas largas y un resorte suave para los hovers.
- **`prefers-reduced-motion`:** no hay animaciones y todo se muestra en su estado final.

## Fotos

- **Uso actual:** solo el retrato. El original es de 400 × 400, así que nunca se muestra más grande que eso.
- **Tratamiento común:** todas las fotos pasan por `scripts/process-photos.mjs` con el mismo grade cálido. Ese script también genera las imágenes OG con la paleta nueva.
