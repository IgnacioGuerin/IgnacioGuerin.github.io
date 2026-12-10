# Pendientes: datos que espera el sitio

Todo lo que figura acá está marcado en el código con `TODO(nacho)` o se resolvió con un criterio que conviene confirmar. **No se inventó ningún dato**: lo que falta no se muestra, o se muestra sin el detalle faltante.

Última revisión: 2026-12-10.

## 1. Datos deportivos (línea de tiempo y "Más allá del trabajo")

| Dato | Dónde | Estado hoy |
|---|---|---|
| **Primera maratón (2025):** cuál fue y tiempo | `story.milestones` → `maraton-1` (es.ts y en.ts) | Se muestra "Primera maratón · 42 km", 2025, sin nombre ni tiempo |
| **Segunda maratón (2026):** cuál fue y tiempo | `maraton-2` | Igual: sin nombre ni tiempo |
| **Ushuaia by UTMB (37 km):** año (y tiempo) | `ushuaia` | Se muestra sin fecha, ubicado entre los hitos de 2026 |
| **The Speed Project:** año | `tsp` | Se muestra sin fecha |
| **The Speed Project:** qué tramos corriste | `src/components/story/Illustrations.tsx` | El mapa es **esquemático**: los 83 km propios se reparten en 4 postas iguales. Con el dato real se ajusta el `strokeDasharray` |
| **Montaña que subiste:** cuál, cuándo y altura | no está en la web | Se omitió para no inventar. Con el dato se agrega un hito con su perfil de altimetría (ya existe el componente `Elevation`) |

Cuando tengas los datos: editá `date` y `year` del hito (y el texto si querés el nombre de la carrera), y borrá el `TODO(nacho)`.

## 2. Fotos

- **Instagram:** al construir el sitio (2026-12-09/10) no había archivos `ig-*` ni `ig-notas.md` en Descargas, y el Chrome con depuración remota (`127.0.0.1:9222`) no respondía. Se siguió sin Instagram, como pedía el brief.
- Por eso las secciones de deporte usan **ilustraciones propias** (mapa de The Speed Project, altimetría del Lanín, pictogramas de valores) en vez de fotos.
- Cuando estén las fotos:
  1. Moverlas a `assets-raw/instagram/`.
  2. Curarlas con la regla 6 del brief (temas acordados, nítidas, Nacho protagonista, sin stickers ni capturas, sin terceros en primer plano). **Fotos descartadas:** listarlas acá abajo con su motivo.
  3. Listar las aprobadas en `assets-raw/photos.json` y correr `npm run images` (mismo grade y recorte para todas).
  4. Sumarlas a los hitos de deporte o a "Más allá del trabajo".

Fotos descartadas: *ninguna todavía (no llegó ninguna foto).*

## 3. Números para confirmar

| Número | Fuente | Nota |
|---|---|---|
| **tool·flip: 111 tests** | corrí `vitest` en `C:\flip-tool\app` el 2026-12-10: 111 tests pasan | El brief decía 89, pero el README del repo está desactualizado (también dice 76 y 82 en otros docs). Se usa el número verificado |
| **Iron Horse: ~0,035 USD por análisis** | CV y `docs/pendientes.md` del repo | Según el repo, ese costo valía hasta el 30/11/2026; desde el 1/12 el modelo usado cuesta ~0,07 USD (la alternativa `flash`, ~0,01 USD). Decidir si actualizarlo |
| **Iron Horse: más de 800 tests** | conteo estático del repo: 879 funciones de test | Se mantiene "más de 800" |
| **Argos: 60–80 notificaciones por día hábil, corrida de 20–40 min, instalación en 1–2 h** | README y docs de `C:\argos` y `C:\procuracion` | Son números del producto, sin datos del cliente. Confirmar que se pueden publicar |
| **Argos: fechas** | git: primer commit de la procuración 2026-05-16, v1 en producción 2026-06-29, Argos 1.0 en septiembre de 2026 | La línea de tiempo dice "Jun 2026" y el caso "May 2026 – hoy" |
| **tool·flip: fechas** | git: 2026-08-18 a 2026-09-16 (deck: 2026-09-07) | El caso dice "Ago – Sep 2026" |

## 4. Textos para validar

- **Titular del hero:** "Menos carga manual. Más negocio." / "Less manual work. More business." (iterado desde el ejemplo del brief).
- **FAQ:** las respuestas son redacción propia a partir del brief (remoto desde Buenos Aires, tipo de negocio, plazos por etapas, mantenimiento, privacidad con el ejemplo de Mozart). Revisar que reflejen cómo querés trabajar.
- **Estudio Jurídico Escalada & Asoc.:** aparece con nombre en la línea de tiempo porque está así en el CV y no es cliente de Argos (verificado: no figura en los repos de Argos). Confirmar que está bien publicarlo.
- **Mozart:** el asistente de IA se menciona sin nombre ("Wally" no figura en el repo del dashboard).
- **ABN Digital:** solo rol y escala ("datos, medición y automatización para marcas de performance en Latinoamérica y Oceanía"). Se escribió "Latinoamérica" en vez de la abreviatura habitual, que coincide con el nombre de un cliente.

## 5. Cosas que no se hicieron a propósito

- **Testimonios:** la referencia tiene, pero no hay testimonios reales. Si algún cliente quiere dejar uno, se agrega una sección.
- **Precios:** no se muestran (decisión del brief).

## 6. Repo

- `BRIEF.md` nombra clientes de la agencia: está en `.gitignore` y **se sacó del historial** antes del primer push (los dos commits originales del brief se reescribieron sin ese archivo).
- Queda una rama local `backup/pre-filter-local` con el historial original (incluye `BRIEF.md`). **No pushearla.** Se puede borrar con `git branch -D backup/pre-filter-local` cuando ya no haga falta.
