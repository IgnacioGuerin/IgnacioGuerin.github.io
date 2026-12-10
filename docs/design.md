# Diseño

Referencia de estilo: loopreturns.com (home y /lp/covered-through-q5/). Se tomó el **lenguaje visual** (crema cálido, display ultra-bold, bordes de tinta, tarjetas con ilustraciones, stats grandes con superíndices, línea de tiempo por fases con "You are here"). No se copió ningún texto, ilustración, archivo Rive, logo ni fuente: todo es original.

## Tipografía

| Uso | Fuente | Por qué |
|---|---|---|
| Display (títulos, números) | **Bricolage Grotesque 800** | Grotesca con carácter: terminaciones cálidas y un poco irregulares que se leen "hechas a mano", como el tono híbrido técnico + humano del brief. A 800 tiene el peso compacto y ultra-bold que pide la referencia (ABC Ginto Ultra, comercial), sin ser una copia. Tiene eje óptico, así que se mantiene firme en tamaños enormes. |
| Cuerpo | **Inter** | Máxima legibilidad en pantallas chicas, números tabulares (`tabular-nums`) para contadores, fechas y la calculadora. Neutra, deja el protagonismo al display. |

Se descartó *Archivo Black* (más mecánica y fría) y *Manrope* (muy redonda al lado de Bricolage). Ambas se sirven autoalojadas con `next/font`.

Escala: títulos de sección `clamp(2.5rem, 7vw, 5.25rem)`, interlineado 0.95 y tracking −0.03em. Cuerpo 16–20 px con `text-wrap: pretty`.

## Paleta

| Token | Valor | Uso |
|---|---|---|
| `cream` | `#F6F2E9` | fondo base |
| `sand` | `#EEE7DB` | fondos alternos, chips |
| `paper` | `#FFFCF7` | tarjetas |
| `ink` | `#201F0F` | texto y bordes (charcoal cálido) |
| `ink-soft` / `ink-mute` | `#4A4636` / `#6B6656` | texto secundario (AA sobre crema) |
| `blue` | `#0466E8` | botones, sección Números. Se oscureció apenas el `#0472FF` de la referencia para que el texto blanco pase AA (5,2:1) |
| `blue-ink` | `#0052C2` | links y texto azul sobre crema |
| `orange` | `#FF4300` | acento decorativo (línea de tiempo, subrayado, puntos) |
| `orange-ink` | `#C23300` | naranja con texto blanco encima (AA) |
| `navy` / `navy-deep` | `#0A285A` / `#071D42` | Historia, contacto |
| verde | `#0B7A3B` | estados "resuelto" con texto blanco (AA); `#12A150` solo decorativo |

Cada tipo de hito de la línea de tiempo tiene su color (vida, trabajo, estudio, proyecto, deporte, valores), siempre acompañado de texto, nunca como única señal.

## Patrones (referencia → este sitio)

| Referencia | Acá |
|---|---|
| Hero con titular enorme, 2 botones, cielo | "Menos carga manual. Más negocio." sobre un cielo suave, foto en un arco con sombra dura y un pipeline de herramientas que circula alrededor |
| Fila de pasos ilustrados | "Cómo ayudo": Captura → Ordena → Automatiza → Mide → Decide, con íconos SVG animados y flechas |
| "From chaotic to covered" | Servicios con toggle **Antes / Después**: las mismas piezas pasan de desordenadas a ordenadas |
| Línea de tiempo con fases y "You are here" | La carrera como una carrera de larga distancia: cada hito es un km, HUD con año y km, **"Estás acá"** con pulso y el futuro punteado |
| Stats con superíndices | Números con `~`, `<`, `+`, `ms`, `km` en amarillo |
| FAQ en acordeón, footer en columnas | Igual, con `<details>` nativo |

## Movimiento

- **Una idea por animación**, siempre ligada al contenido: el caos se ordena, la línea avanza con vos, la operación de Mozart viaja del chat al libro, las velas de Iron Horse se dibujan y la IA interpreta al final.
- Curvas: `cubic-bezier(0.16, 1, 0.3, 1)` (salidas largas) y un resorte suave para hovers.
- Las animaciones continuas son chicas (pipeline del hero, íconos de pasos). Las demos se pausan fuera de pantalla.
- `prefers-reduced-motion`: sin animaciones; todo se muestra en su estado final.

## Fotos

Hoy solo se usa el retrato (400 × 400, nunca estirado), enmarcado en un arco. Todas las fotos pasan por `scripts/process-photos.mjs` con el mismo grade cálido. Las secciones de deporte usan ilustraciones propias (mapa de The Speed Project, altimetría del Lanín) hasta que haya fotos que pasen la curaduría (ver `PENDIENTES.md`).
