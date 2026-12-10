# Fotos y datos de Instagram (Claude in Chrome)

**Estado:** lanzado por Nacho el 2026-12-09, ~23:35, en la extensión Claude in Chrome. Está en curso y puede terminar después de que arranque la corrida.

**Qué produce** (en `C:\Users\user1\Downloads\`):
- Fotos `ig-<tema>-NN.jpg`. Temas: `tsp`, `maraton2025`, `maraton2026`, `ushuaia`, `montana`, `misiones`, `entreno`.
- `ig-notas.md`: lista de fotos con el link a cada post, y datos deportivos con su fuente. Lo que no encontró figura como "no encontrado".

**Qué hacer con eso:**
1. Mover las fotos a `assets-raw/instagram/`. `assets-raw/` está en `.gitignore`: al repo solo entran las versiones optimizadas que use el sitio.
2. Pasar a `BRIEF.md` (sección 6, tabla de hitos) los datos de `ig-notas.md`, y borrar los `[PENDIENTE]` resueltos.
3. Si a mitad de la corrida todavía no hay archivos, seguir con ilustraciones y volver a revisar Descargas antes de cerrar.

---

## Prompt usado

Estoy armando mi portfolio personal y necesito fotos y datos de **mi propio** Instagram, @nachoguerin. Abrí https://www.instagram.com/nachoguerin/ (ya tengo la sesión iniciada) y hacé esto. **Solo lectura**: no des likes, no comentes, no sigas a nadie, no publiques ni mandes mensajes.

**1. Recorré mis posts** (scrolleá hasta el final del perfil) y elegí **entre 8 y 15 fotos** donde aparezca yo, de estos temas:
- **The Speed Project** (carrera en equipo Los Ángeles → Las Vegas, 550 km; yo corrí 83 km)
- **Maratones 2025 y 2026**
- **Ushuaia by UTMB** (trail de 37 km)
- **Montaña** (una que subí)
- **Misiones / Posadas** y fotos de entrenamiento o de deporte en general

Prioridad: fotos con buena resolución, buena luz y yo visible. Las horizontales sirven más. Evitá capturas de pantalla, fotos con mucho texto encima y fotos donde se vea más a otras personas que a mí.

**2. Descargá cada foto** en la máxima resolución disponible, con estos nombres:
`ig-tsp-01.jpg`, `ig-maraton2025-01.jpg`, `ig-maraton2026-01.jpg`, `ig-ushuaia-01.jpg`, `ig-montana-01.jpg`, `ig-misiones-01.jpg`, `ig-entreno-01.jpg` (numerá si hay más de una por tema).

**3. Juntá estos datos de los textos de los posts** y de lo que se vea en las fotos (dorsales, medallas, relojes):
- Año de The Speed Project
- Qué maratón fue cada una (2025 y 2026) y el tiempo, si aparece
- Año de Ushuaia by UTMB y el tiempo, si aparece
- Qué montaña subí, cuándo y qué altura tiene
- Cualquier otro logro deportivo que encuentres

**4. Al final, descargá un archivo `ig-notas.md`** con:
- La lista de fotos descargadas, con una línea de descripción de cada una y el link al post de origen.
- Los datos del paso 3, cada uno con el link al post de donde salió. Lo que no encuentres va como "no encontrado". **No inventes nada.**
