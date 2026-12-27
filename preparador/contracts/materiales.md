# Contrato Markdown de materiales · esquema 1

El inventario oficial y sus IDs proceden de `temario.md` o de un programa delimitado con el [modo de extracción](../modes/extraer-programa.md). Registra la convocatoria, cuerpo, turno, epígrafes literales, bases y correcciones con localizadores, ámbito, fecha o edición aplicable y formato de prueba conocido. Si trabajas con un bloque común, indica a qué convocatoria y a qué parte del epígrafe se aplica cada unidad. Una fecha objetivo de estudio no fija la edición de una fuente.

## Archivos

Los nombres son relativos al plan privado en `data/<nombre-del-plan>/`. En chat se entregan las mismas rutas sugeridas y el índice indica qué documentos hay que volver a aportar. Escribe solo los archivos que correspondan a etapas iniciadas. Enlaza únicamente archivos existentes y conserva `temario.md`, `plan.md`, las notas y el progreso previos.

| Ruta | Plantilla | Registro principal |
|---|---|---|
| `materiales/indice.md` | [Índice](../templates/materiales-indice.md) | Punto de reanudación, versiones vigentes y cambios |
| `materiales/<ID-bloque>/dossier.md` | [Dossier](../templates/dossier-fuentes.md) | Alcance, unidades, fuentes, evidencias y lagunas |
| `materiales/<ID-bloque>/tema.md` | [Tema](../templates/tema-desarrollado.md) | Desarrollo y registro de afirmaciones |
| `materiales/<ID-bloque>/revision.md` | [Revisión](../templates/revision.md) | Controles, elegibilidad, incidencias y revisión humana |
| `materiales/<ID-bloque>/resumen.md` | [Resumen](../templates/resumen.md) | Repaso derivado por unidad y versión |
| `materiales/<ID-bloque>/preguntas.md` | [Banco](../templates/preguntas.md) | Ítems originales con clave separada |
| `materiales/<ID-bloque>/sesiones.md` | [Sesión](../templates/sesion-practica.md) | Historial de prácticas y errores por ítem |

Cada carpeta corresponde a un único ámbito del bloque, identificado por convocatoria y programa aplicable. Si se estudia el mismo ID para un ámbito distinto, conserva la carpeta anterior y usa otro plan. Si el ID del bloque no es seguro como segmento de ruta, registra en el índice un nombre de carpeta local seguro y único. Conserva el ID original en el contenido.

## Identificadores y versiones

| Objeto | Ejemplo | Referencia mínima |
|---|---|---|
| Programa | `C-01@v01` | Identificador oficial si consta, fuentes de las bases y correcciones |
| Epígrafe | `C-01@v01/E-01` | Numeración literal, texto y localizador oficial |
| Bloque | `B-001` | ID de inventario y uno o más epígrafes |
| Unidad | `B-001/U01` | ID del bloque, epígrafe, subcontenido y límites |
| Fuente | `F-001@v01` | Identificador de la fuente y edición concreta |
| Evidencia | `EV-001` | Fuente y versión, localizador, contenido consultado y límites |
| Afirmación | `B-001/A01` | Versión del tema, unidad, texto, evidencia y aplicabilidad |
| Incidencia | `INC-001` | Objeto y versión, gravedad, evidencia, acción y estado |
| Pregunta | `Q-B-001-001@v01` | Versión del tema, unidades, afirmaciones, clave y explicación |
| Sesión | `S-001` | Fecha, orden de preguntas, versiones, respuestas y resultado |
| Cambio | `CH-001` | Versiones anterior y nueva, diferencia, aplicabilidad e impacto |

Los IDs de fuentes, evidencias, incidencias, preguntas, sesiones y cambios son únicos dentro del plan. Reutiliza el ID de una fuente al registrar otra edición y deja las evidencias anteriores vinculadas a la edición que realmente se consultó. Una redacción o clave materialmente modificada exige nueva versión del tema o pregunta, según proceda. Los documentos históricos referenciados se conservan en su archivo o en una copia Markdown versionada enlazada desde el índice. Usa `pendiente` para datos desconocidos y `no_aplica` para los que no corresponden, con el motivo cuando afecte al dictamen.

## Estados y dependencias

| Campo | Valores |
|---|---|
| Acceso a fuente | `candidata`, `consultada`, `aportada_sin_contraste_en_origen`, `inaccesible`, `descartada` |
| Cobertura documental | `sin_documentar`, `parcial`, `documentada`, `pendiente_de_delimitar` |
| Contraste de afirmación | `no_comprobada`, `respaldada`, `contradicha`, `ambigua`, `no_aplicable` |
| Revisión de artefacto | `borrador`, `en_revision`, `revision_automatica_superada`, `bloqueado`, `requiere_actualizacion` |
| Revisión humana | `no_realizada`, `realizada_con_incidencias`, `validada_en_alcance` |
| Elegibilidad por unidad | `elegible`, `bloqueada`, `pendiente`, `requiere_actualizacion` |
| Pregunta | `borrador`, `activa`, `bloqueada`, `requiere_actualizacion` |
| Incidencia | `abierta`, `resuelta` |

El informe distingue la base de contraste `origen_oficial`, `texto_aportado` o `mixta`. Solo asigna `consultada` si se ha leído efectivamente la edición de referencia en origen. El material basado en texto aportado puede servir para estudiar y practicar dentro del alcance contrastable con ese texto si se pueden resolver edición, aplicabilidad y excepciones. Señala la procedencia y la falta de contraste en origen en el informe y la práctica. Si no está clara la aplicabilidad, o falta el pasaje pertinente, la unidad afectada queda pendiente o bloqueada.

Cada afirmación examinable enlaza unidades y evidencias localizadas. El informe indica unidades documentadas, desarrolladas y revisadas, con denominadores del bloque o `no calculable` si siguen pendientes sus límites. Una unidad solo es elegible si está desarrollada, sus afirmaciones críticas tienen evidencia suficiente y aplicable, y no le afectan incidencias críticas o altas abiertas. Solo se puede marcar el bloque completo como `revision_automatica_superada` cuando todas las unidades obligatorias son elegibles y el alcance está delimitado. Los derivados de un bloque parcial enumeran sus unidades elegibles y omitidas. La revisión humana registra fecha, versión, alcance y resultado a partir de la comprobación declarada por una persona. Registra su alias si la persona lo autoriza.

Una pregunta activa requiere una unidad elegible, referencias vigentes al tema y la evidencia, y una solución revisada. Ante un cambio material, recorre `fuente@versión → evidencia → afirmación → unidad y derivados → sesiones` y marca solo los elementos afectados como `requiere_actualizacion`. Si el contraste confirma que la regla y su aplicabilidad siguen vigentes para una pregunta no afectada, puedes conservar su versión y registrar esa compatibilidad. Si falta información para delimitar el impacto, registra la incertidumbre y aplaza la práctica de los ítems potencialmente afectados. Conserva las respuestas con su clave histórica e indica aparte el efecto de una invalidación en las sesiones previas.
