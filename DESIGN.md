---
version: alpha
name: Nacho Guerin — Lacre y alba
description: Portfolio de Nacho Guerin, consultor de datos, automatización, IA aplicada y web para negocios. Replica el sistema visual "Lacre y alba" de Argos (mismos valores y criterios) y es el único diseño del sitio — home, Sobre mí, casos y 404 lo comparten.

colors:
  primary: "#780116"
  primary-hover: "#5C0012"
  primary-subtle: "#FCEAE8"
  surface: "#FCF9F7"
  surface-subtle: "#F6F2EF"
  surface-elevated: "#FFFEFD"
  inverse: "#181110"
  on-surface: "#191211"
  on-surface-secondary: "#4B4341"
  on-surface-muted: "#6F6763"
  on-surface-faint: "#918A87"
  border: "rgba(25, 18, 17, 0.10)"
  border-strong: "rgba(25, 18, 17, 0.20)"
  error: "#C32F27"
  error-subtle: "#FFEAE6"
  warning: "#A6560A"
  warning-subtle: "#FFF1DE"
  alba-azafran: "#F7B538"
  alba-ocre: "#DB7C26"
  alba-brasa: "#D8572A"
  alba-bermellon: "#C32F27"
  primary-dark: "#F7B538"
  primary-dark-hover: "#FDCD68"
  primary-dark-subtle: "#2D1B04"
  surface-dark: "#0B0707"
  surface-dark-subtle: "#120D0C"
  surface-dark-elevated: "#1B1614"
  on-surface-dark: "#F3EFEC"
  on-surface-dark-secondary: "#CBC6C2"
  on-surface-dark-muted: "#99928E"
  on-surface-dark-faint: "#68625E"
  border-dark: "rgba(243, 239, 236, 0.10)"
  error-dark: "#E7664F"
  error-dark-subtle: "#31120F"
  warning-dark: "#DB7C26"
  warning-dark-subtle: "#2F1A07"

typography:
  display:
    fontFamily: Inter
    fontSize: 112px
    fontWeight: 650
    lineHeight: 1.04
    letterSpacing: -0.045em
  headline-lg:
    fontFamily: Inter
    fontSize: 64px
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: -0.045em
  headline-md:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: -0.03em
  headline-sm:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.015em
  body-md:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: -0.011em
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.005em
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.005em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.14em
  data-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.01em
    fontFeature: "'tnum' 1, 'zero' 1"
  quote:
    fontFamily: Instrument Serif
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.01em

rounded:
  sm: 8px
  md: 14px
  lg: 22px
  xl: 32px
  full: 9999px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  gutter: 40px
  container: 1120px
  measure: 38rem

components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  page-subtle:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.on-surface-secondary}"
    typography: "{typography.body-md}"
  card:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  text-meta:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  eyebrow:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.label-caps}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  divider-strong:
    backgroundColor: "{colors.border-strong}"
    height: 1px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 22px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 22px
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    height: 32px
  service-toggle-open:
    backgroundColor: "{colors.on-surface}"
    textColor: "{colors.surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 40px
  stat-value:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-lg}"
  stat-data:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-secondary}"
    typography: "{typography.data-md}"
  step-current:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
  diagram-hub:
    backgroundColor: "{colors.on-surface}"
    textColor: "{colors.surface}"
    typography: "{typography.headline-sm}"
    rounded: "{rounded.lg}"
  progress-live:
    backgroundColor: "{colors.primary}"
    height: 4px
    rounded: "{rounded.full}"
  horas-manual:
    backgroundColor: "{colors.alba-brasa}"
    textColor: "{colors.on-surface}"
    typography: "{typography.data-md}"
    rounded: "{rounded.full}"
  horas-auto:
    backgroundColor: "{colors.alba-azafran}"
    textColor: "{colors.on-surface}"
    typography: "{typography.data-md}"
    rounded: "{rounded.full}"
  horas-rango:
    backgroundColor: "{colors.alba-ocre}"
    textColor: "{colors.on-surface}"
    typography: "{typography.data-md}"
    rounded: "{rounded.full}"
  estado-antes:
    backgroundColor: "{colors.alba-bermellon}"
    textColor: "{colors.surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 24px
  separator:
    backgroundColor: "{colors.on-surface-faint}"
    width: 1px
    height: 12px
  badge-error:
    backgroundColor: "{colors.error-subtle}"
    textColor: "{colors.error}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 24px
  status-warning:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.warning}"
    typography: "{typography.body-sm}"
  callout-warning:
    backgroundColor: "{colors.warning-subtle}"
    textColor: "{colors.on-surface-secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  toast:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
  page-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-surface-dark}"
    typography: "{typography.body-md}"
  page-subtle-dark:
    backgroundColor: "{colors.surface-dark-subtle}"
    textColor: "{colors.on-surface-dark-secondary}"
  card-dark:
    backgroundColor: "{colors.surface-dark-elevated}"
    textColor: "{colors.on-surface-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  text-meta-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-surface-dark-muted}"
    typography: "{typography.body-sm}"
  divider-dark:
    backgroundColor: "{colors.border-dark}"
    height: 1px
  button-primary-dark:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.surface-dark}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 22px
  button-primary-dark-hover:
    backgroundColor: "{colors.primary-dark-hover}"
    textColor: "{colors.surface-dark}"
  step-current-dark:
    backgroundColor: "{colors.primary-dark-subtle}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
  diagram-hub-dark:
    backgroundColor: "{colors.on-surface-dark}"
    textColor: "{colors.surface-dark}"
    typography: "{typography.headline-sm}"
    rounded: "{rounded.lg}"
  separator-dark:
    backgroundColor: "{colors.on-surface-dark-faint}"
    width: 1px
    height: 12px
  badge-error-dark:
    backgroundColor: "{colors.error-dark-subtle}"
    textColor: "{colors.error-dark}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 24px
  status-warning-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.warning-dark}"
    typography: "{typography.body-sm}"
  callout-warning-dark:
    backgroundColor: "{colors.warning-dark-subtle}"
    textColor: "{colors.on-surface-dark-secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  toast-dark:
    backgroundColor: "{colors.on-surface-dark}"
    textColor: "{colors.surface-dark}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
---

# Nacho Guerin — Lacre y alba

> **Este es el diseño fijo del sitio.** Todo cambio visual parte de este archivo y de `design/tokens.css`. Si algo no está acá, se agrega acá primero y después se usa. Replica el sistema de Argos (`C:\Argos\DESIGN.md`) con los mismos valores; lo que cambia es para qué se usa cada cosa en un portfolio.

## Overview

El sitio lo lee, una vez y en pocos segundos, el dueño de un negocio con poco tiempo que no necesariamente confía en la tecnología. Tiene que sentirse **institucional y sereno**, como una operación bien llevada, y **exacto**: números concretos, proyectos reales, nada de adjetivos. Se resuelve igual que en Argos: mucho aire, titulares grandes, frases cortas, cifras en mono.

La dirección es **Swiss Editorial sobre papel cálido**: grilla, alineación y tipografía cargan casi toda la jerarquía; el color aparece poco y siempre con un trabajo. Monocromo cálido más la paleta "Lacre y alba", que en el portfolio cuenta lo mismo que el trabajo de Nacho: **del desorden de la noche al día ordenado**.

Lo que se resigna, a propósito: **un color de marca constante entre temas** (lacre en claro, azafrán en oscuro, los dos a 11:1) y **toda decoración**: no hay gradientes, brillos, grillas de fondo, ilustraciones ni íconos de adorno.

## Colors

La paleta es la de Argos, sin cambios: cinco colores que recorren una noche, ordenados como una rampa real (OKLCH: tono 22° → 79°, luminosidad 0.36 → 0.82). Por eso funciona como escala de tiempo.

- **Lacre (#780116) — `primary`.** Acento en el tema claro: el botón primario, el foco, el paso activo, los paquetes de datos que viajan en un diagrama. Contra el papel da 11:1, sirve como texto. Hover #5C0012, fondo suave #FCEAE8 para lo seleccionado.
- **Bermellón (#C32F27) — `error` y `alba-bermellon`.** Error en claro (5.3:1). En la rampa, el extremo "urgente" del tiempo.
- **Brasa (#D8572A) — `alba-brasa`.** Solo en la rampa: el trabajo manual, las horas que se van.
- **Ocre (#DB7C26) — `alba-ocre`, `warning-dark`.** En la rampa, la transición; en oscuro, el aviso. En claro el aviso es #A6560A (4.8:1).
- **Azafrán (#F7B538) — `primary-dark`, `alba-azafran`.** Acento en el tema oscuro (de noche el lacre desaparece, 1.7:1). En la rampa, el tiempo recuperado: lo automatizado.
- **Papel (#FCF9F7 · #F6F2EF · #FFFEFD) — `surface`.** Blanco con traza cálida. Nunca blanco puro.
- **Tinta (#191211) — `on-surface`.** Negro con traza de lacre. Secundario #4B4341, apagado #6F6763 (AA), tenue #918A87 (3:1, solo separadores y adornos).
- **Noche (#0B0707 · #120D0C · #1B1614) — `surface-dark`.** El oscuro es una noche con brasas, no un gris azulado. Lo elevado se aclara en vez de proyectar sombra.

Ningún neutro tiene R = G = B. Todos los pares de texto cumplen AA (4.5:1) en los dos temas.

**Los tres trabajos del color**, y ninguno más:

1. **Acento** — la acción y lo que el sistema está haciendo ahora (CTA, foco, paso activo, paquetes de datos). Lacre en claro, azafrán en oscuro. Menos del 5 % de cualquier pantalla.
2. **Señales** — error y aviso, siempre junto a su forma.
3. **Alba** — el tiempo: la comparación de horas hombre (manual en brasa → automatizado en azafrán) y, en movimiento, el recorrido de un dato. Solo como relleno, con su texto: azafrán, ocre y brasa llevan tinta; bermellón y lacre llevan papel.

## Typography

Tres familias, cada una con un trabajo. **Una tipografía por texto**: un titular, una frase o un párrafo se escriben en una sola familia de punta a punta.

**Inter** (variable, con tamaño óptico) carga la voz y la interfaz. Tracking muy negativo en tamaños grandes (−0.045em en display), titulares con `text-wrap: balance`, nunca una palabra "de acento" en otro color ni en otra fuente.

**JetBrains Mono** carga los datos: cifras (`~1.760`, `63–84 h`), años, horarios, dominios, nombres técnicos de herramientas cuando se muestran como dato. Cifras tabulares y cero con barra. Puede ir dentro de una frase en Inter.

**Instrument Serif itálica** queda reservada para citar completo un texto ajeno (un testimonio, por ejemplo). Hoy el sitio no la usa.

Escala de 12 a 112 px; los tamaños grandes son fluidos (`clamp`): display 48→112, titular de sección 36→64, subtítulo 28→40. Cuerpo 17 px, interlineado 1.55. Etiquetas en mayúsculas +0.14em.

## Layout

Medida de lectura 38 rem, contenedor 1120 px, margen fluido de 16 a 40 px. Una idea por sección, con 96 a 180 px de padding vertical. Espacio en base 4 (`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 144`). El hero va centrado: eyebrow, titular display, bajada, CTAs y debajo el diagrama.

## Elevation & Depth

La profundidad se sugiere, no se dibuja: 1) espacio, 2) reglas finas de 1 px (`border` 10 %, `border-strong` 20 %), 3) paso tonal (papel → `surface-subtle` en secciones alternas → `surface-elevated` en tarjetas). Sombras solo para lo que flota de verdad (maqueta de un producto en un caso, menú móvil, modal, toast), con luz cenital y color de tinta cálida. En oscuro no hay sombras. La nav es vidrio con desenfoque al 74 %: la única transparencia del sistema.

## Shapes

8 px (pasos, días) · 14 px (campos, avisos) · 22 px (tarjetas) · 32 px (bloques grandes de maqueta) · pill (todo lo que se aprieta). Cuanto más interactivo, más redondo. Bordes de control 1 px `border-strong`; hover `on-surface`; foco `primary` con anillo de 3 px al 30 %.

## Components

**Botones.** Primario (relleno de acento, uno solo por pantalla: "Contame tu caso"), secundario (contorno `border-strong`), ghost (texto con flecha). Pill, 44 px mínimo. Hover oscurece, sin sombra ni escala; al presionar 97 %.

**Logo.** El asterisco de ocho rayos de Argos (`design/logo-mark.svg`: 8 rayos a 45°, cada uno un trapecio de 1.8 u en el centro y 9.6 u en la punta, lienzo de 100 u) + wordmark "Nacho Guerin" en Inter 600 (−0.035em). Siempre en tinta (`currentColor`), sin fondo ni contenedor. Nunca de color, con gradiente, rotado como pose fija, deformado ni con otra cantidad de rayos. En el hero el asterisco es el centro del diagrama: solo, del tamaño del nodo, girando muy lento (80 s por vuelta) con el pulso en acento alrededor.

**Diagrama.** Nodos con borde `border-strong` sobre `surface-elevated`, líneas de 1.25 px en tinta al 28 %, el nodo central sólido en tinta (`diagram-hub`). Lo que se mueve porque el sistema trabaja (paquetes, pulso) va en acento. Todo lo demás, quieto y en tinta.

**Antes / después.** El "antes" usa contorno punteado y texto `on-surface-muted`; el "después", tarjeta llena con dato en mono. La diferencia la hacen la forma y el peso, no el color.

**Stat.** Número grande en Inter tabular + etiqueta `on-surface-muted`; si el número es un dato técnico, en mono.

**Horas hombre.** Barra manual en brasa (`horas-manual`), su rango hasta el máximo en ocre (`horas-rango`), barra automatizada en azafrán (`horas-auto`), con la cifra en mono al lado (rampa del alba = tiempo).

**Antes / después en servicios.** La etiqueta "Antes" es un relleno bermellón con papel (`estado-antes`): el extremo urgente de la rampa. "Después" es tinta llena con un punto (ok).

**Servicio expandible.** Cada servicio es una tarjeta (`card`) que se abre como acordeón nativo (`<details>`, uno abierto a la vez, funciona sin JavaScript). Cerrada muestra solo número en mono, título y una línea simple, más el botón "Ver más" en contorno `border-strong`. Abierta, el botón pasa a tinta llena (`service-toggle-open`) y aparecen, siempre en el mismo orden: Qué es · Por qué lo necesitás · Tu ventaja competitiva · Qué incluye (✓ en tinta) · Ejemplo real (bloque `surface-subtle`, con enlace al caso si existe) · Herramientas (chips). Al abrirse, la ilustración pasa sola de "Antes" a "Después". Se escribe para quien no sabe de tecnología: palabras simples, nada de siglas sin explicar.

**Tarjetas.** `surface-elevated`, borde `border`, radio 22, padding 32, sin sombra. Solo para objetos comparables (un proyecto, un servicio).

**Señales.** ok = punto lleno (tinta) · aviso = círculo vacío (`warning`) · error = círculo rayado (`error`). Nunca color solo.

**Movimiento.** Solo `transform` y `opacity`, curvas `ease-out` (0.22, 1, 0.36, 1) y `ease-in-out`, duraciones 180 / 360 / 800 / 1100 ms. Revelados: fundido + 24 px, escalonados de a 90 ms. Con `prefers-reduced-motion`, todo visible y quieto.

## Do's and Don'ts

- **Do** usar el acento solo para la acción primaria, el foco y lo que el sistema está haciendo ahora.
- **Don't** usar lacre en oscuro ni azafrán como texto en claro: los tokens `--accent*` ya lo resuelven.
- **Don't** usar gradientes, brillos, grillas de fondo, sombras en tarjetas ni íconos de adorno.
- **Don't** usar la rampa del alba como decoración: solo donde se muestra tiempo.
- **Don't** escribir un color a mano en un componente. Siempre `var(--token)` o `currentColor`; los hex viven en `design/tokens.css`.
- **Don't** usar `#FFFFFF` ni `#000000`.
- **Do** poner cifras, años y datos técnicos en JetBrains Mono con cifras tabulares.
- **Don't** colorear el logo ni mezclar familias o colores dentro de un titular.
- **Do** escribir con `on-surface-muted` el texto secundario que haya que leer; `on-surface-faint` es solo para separadores.
