# Seleccionar y combinar programas

Acepta fichas Markdown de op-sicion, referencias oficiales o bases aportadas como PDF o texto. Para cada convocatoria, identifica las bases, el anexo y las correcciones conocidas. Si hay varias publicaciones del mismo proceso, mantenlas en el mismo encargo. Pide las bases o el texto de un anexo inaccesible cuando sea necesario para completar el temario.

## Extraer

Prepara un encargo por convocatoria con `modes/extraer-programa.md` y sus entradas. Lanza hasta tres subagentes de lectura en paralelo si hay más de un encargo y el asistente ofrece delegación nativa. Inicia los encargos de la tanda antes de esperar sus resultados y libera las plazas antes de abrir otra tanda. Con una convocatoria, si la persona pide ejecución secuencial o si no se puede delegar, aplica las mismas instrucciones en la sesión principal. Un encargo fallido se reintenta una vez. Conserva los resultados válidos de los demás y presenta como parcial cualquier temario con convocatorias o anexos pendientes.

## Combinar

- Usa `templates/temario.md`. Mantén la redacción oficial o una transcripción fiel de cada epígrafe con su procedencia. Cada epígrafe verificable debe aparecer como común, específico o repartido entre ambos.
- Usa el nombre de la materia para localizar candidatos a coincidencia. Compara los epígrafes y los límites publicados (artículos, entidad, competencias o nivel) antes de compartir trabajo. Registra el encaje como completo, parcial o pendiente y anota por qué. Para un encaje parcial, deja en común solo el tramo confirmado y en cada convocatoria lo que falte. Conserva separados los epígrafes dudosos hasta poder contrastarlos con las bases. Evita presentar coincidencias de materia como porcentajes de temario o de esfuerzo.
- Si hay una corrección, contrasta su alcance con la extracción anterior. Señala qué bloques se añadieron, cambiaron o retiraron y conserva la referencia de la versión anterior en el historial cuando el temario ya tuviera un plan.
- Usa identificadores locales estables por bloque de estudio. Si actualizas un temario, conserva los identificadores de los bloques equivalentes y revisa el progreso ligado a los bloques modificados. Distingue referencias comprobadas de texto aportado cuya edición no se pudo contrastar.
- Para un trabajo nuevo, usa `data/<nombre-del-plan>/temario.md`, con un nombre legible basado en los procesos seleccionados. Si esa ruta pertenece a otro trabajo, escoge un nombre distinto. Para actualizar, usa la ruta ya indicada. Conserva las notas personales. Solo la sesión principal escribe.
- Si se pidió también un plan, aplica `modes/planificar.md` al resultado. Si faltan fuentes, distingue un calendario parcial de un plan de cobertura completa.
