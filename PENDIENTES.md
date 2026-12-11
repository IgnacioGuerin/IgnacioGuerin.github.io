# Pendientes: datos que espera el sitio

Todo lo que figura acá es un dato que falta, una estimación o un criterio que conviene confirmar. **No se inventó ningún dato**: lo que falta no se muestra, o se muestra sin el detalle faltante.

Última revisión: 2026-12-11.

## 1. Estimaciones para confirmar (sección Impacto)

La comparación de horas hombre usa una **estimación conservadora** que aprobaste el 2026-12-10. En la web aparece rotulada como estimación.

| Supuesto | Dónde | Cálculo que se muestra |
|---|---|---|
| **Argos:** 3 minutos por notificación a mano | `impact.hours` (es.ts y en.ts) | 60–80 notificaciones × 3 min × 21 días hábiles = **63–84 h hombre por mes** |
| **Mozart:** 1 minuto por operación cargada en planilla | `impact.hours` | ~1.760 operaciones × 1 min = **~29 h hombre en 4 meses** |

Si tenés los tiempos reales, cambiá `manualMin`, `manualMax`, `manualText`, `totalValue` y la `note` en los dos idiomas.

## 2. Datos deportivos: fuera del sitio

Desde el rediseño del 2026-12-10, las carreras (maratones, The Speed Project, Ushuaia, Lanín e Ironman) **no aparecen en el sitio**, a pedido tuyo. Ya no hace falta completar esos datos.

## 3. Fotos

- **Retrato:** el original (`assets-raw/nacho.jpg`) es de 400 × 400, así que no puede mostrarse más grande sin verse blando. Si querés una foto más nítida en "Sobre mí", pasá un original de al menos 800 × 800 y corré `npm run images`.
- **Instagram:** no se usó (no había archivos `ig-*` en Descargas). Con el enfoque profesional actual no hace falta.
- **Si se suman fotos:**
  1. Curarlas con la regla 6 del brief.
  2. Listarlas en `assets-raw/photos.json`.
  3. Correr `npm run images`.

Fotos descartadas: *ninguna todavía (no llegó ninguna foto).*

## 4. Diseño

- **Design system fijo (2026-12-11):** el sitio usa "Lacre y alba", el sistema de Argos, con los mismos valores (`DESIGN.md` + `design/tokens.css`). Reemplaza la paleta verde/mocha y el estilo Google Labs del rediseño anterior.
- **Hero:** la foto se reemplazó por el diagrama "de lo disperso a lo que queda funcionando", con el asterisco de Argos en el centro. El retrato sigue en "Sobre mí".

## 5. Números para confirmar

| Número | Fuente | Nota |
|---|---|---|
| **tool·flip: 111 tests** | corrí `vitest` en `C:\flip-tool\app` el 2026-12-10: 111 tests pasan | El brief decía 89, pero el README del repo está desactualizado (también dice 76 y 82 en otros docs). Se usa el número verificado |
| **Iron Horse: ~0,035 USD por análisis** | CV y `docs/pendientes.md` del repo | Según el repo, ese costo valía hasta el 30/11/2026; desde el 1/12 el modelo usado cuesta ~0,07 USD (la alternativa `flash`, ~0,01 USD). Decidir si actualizarlo |
| **Iron Horse: más de 800 tests** | conteo estático del repo: 879 funciones de test | Se mantiene "más de 800" |
| **Argos: 60–80 notificaciones por día hábil, corrida de 20–40 min, instalación en 1–2 h** | README y docs de `C:\argos` y `C:\procuracion` | Son números del producto, sin datos del cliente. Confirmar que se pueden publicar |
| **Argos: fechas** | git: primer commit de la procuración 2026-05-16, v1 en producción 2026-06-29, Argos 1.0 en septiembre de 2026 | La línea de tiempo dice "Jun 2026" y el caso "May 2026 – hoy" |
| **tool·flip: fechas** | git: 2026-08-18 a 2026-09-16 (deck: 2026-09-07) | El caso dice "Ago – Sep 2026" |

## 6. Textos para validar

- **Titular del hero:** "Menos carga manual. Más negocio." / "Less manual work. More business." (iterado desde el ejemplo del brief).
- **Hero en lenguaje simple y tono de aliado (2026-12-11, segunda vuelta):**
  - **Ojo:** "Automatización de procesos · Agentes de IA · Webs con GEO · Datos".
  - **Bajada:** "Automatizo las tareas repetitivas, sumo agentes de IA y armo webs que aparecen en Google y en las respuestas de la IA. Y sigo a tu lado para que todo crezca con tu negocio." (Se sacó "te dejo", que sonaba a vender e irse).
  - **Botón:** "Contame tu caso" / "Tell me your case".
  - **Diagrama:**
    - Entradas: tareas a mano, planillas, WhatsApp y una web que no aparece. Son genéricas y no corresponden a ningún cliente.
    - Salidas: los servicios (procesos automáticos, agentes de IA, webs con GEO) y "Horas ahorradas 63–84 h/mes" (la estimación de la sección 1).
- **Servicios (2026-12-11):**
  - Son 5 y se expanden:
    1. Automatización de procesos.
    2. Agentes de IA.
    3. Webs con GEO (reemplaza a "Desarrollo web").
    4. Datos y tableros.
    5. Medición de publicidad (antes "Martech").
  - Los textos de "Qué es", "Por qué lo necesitás", "Tu ventaja competitiva" y "Qué incluye" son redacción propia. **Revisá que cada "Qué incluye" sea algo que ofrecés hoy.**
  - **Ejemplos reales:** Argos (automatización), Mozart (agentes y tableros) y ABN Digital (medición; solo rol, sin clientes).
  - **Webs con GEO, `TODO(nacho)`:** todavía no hay un caso de GEO con resultados medidos. El ejemplo es este mismo sitio (SEO 100 en Lighthouse, datos estructurados de persona, servicios y preguntas frecuentes, dos idiomas). Cuando tengas un cliente con visitas que lleguen desde una IA, se reemplaza por ese caso.
  - **Herramientas de GEO:** se listan Next.js, Schema.org y GA4. Si usás otras (Search Console, por ejemplo), sumalas.
- **Proceso y FAQ:**
  - El último paso pasó a llamarse "Sigo a tu lado".
  - La pregunta de mantenimiento ahora es "¿Qué pasa después de la entrega?".
  - Se sumó "¿Qué es GEO y por qué me importa?".
- **Sección eliminada:** "Así ordeno los datos de tu negocio" (5 pasos). Repetía el diagrama y sumaba información.
- **FAQ:** las respuestas son redacción propia a partir del brief (remoto desde Buenos Aires, tipo de negocio, plazos por etapas, mantenimiento, privacidad con el ejemplo de Mozart). Revisar que reflejen cómo querés trabajar.
- **Estudio Jurídico Escalada & Asoc.:** aparece con nombre en la línea de tiempo porque está así en el CV y no es cliente de Argos (verificado: no figura en los repos de Argos). Confirmar que está bien publicarlo. Ahora figura en "Sobre mí".
- **Títulos nuevos (2026-12-10):**
  - "Qué puedo hacer por tu negocio."
  - "Mis proyectos."
  - "El impacto, en números."
  - "Cómo trabajamos, paso a paso."
  - "Preguntas frecuentes."
- **Hitos nuevos en "Sobre mí":**
  - "Creo mi primera web" (2020).
  - "Empiezo con análisis de datos y programación analítica" (2021).
  - Los textos son genéricos porque no hay más detalle. Si querés, sumá para quién fue esa primera web o con qué herramientas empezaste.
- **Mozart:** el asistente de IA se menciona sin nombre ("Wally" no figura en el repo del dashboard).
- **ABN Digital:** solo rol y escala ("datos, medición y automatización para marcas de performance en Latinoamérica y Oceanía"). Se escribió "Latinoamérica" en vez de la abreviatura habitual, que coincide con el nombre de un cliente.

## 7. Cosas que no se hicieron a propósito

- **Testimonios:** la referencia tiene, pero no hay testimonios reales. Si algún cliente quiere dejar uno, se agrega una sección.
- **Precios:** no se muestran (decisión del brief).

## 8. Repo

- `BRIEF.md` nombra clientes de la agencia: está en `.gitignore` y **se sacó del historial** antes del primer push (los dos commits originales del brief se reescribieron sin ese archivo).
- Queda una rama local `backup/pre-filter-local` con el historial original (incluye `BRIEF.md`). **No pushearla.** Se puede borrar con `git branch -D backup/pre-filter-local` cuando ya no haga falta.
