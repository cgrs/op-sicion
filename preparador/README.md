# preparador

Convierte las bases de una o varias oposiciones en un temario trazable y un plan de estudio semanal. Funciona con cualquier asistente capaz de seguir instrucciones Markdown, incluidos modelos gratuitos. Las operaciones disponibles dependen de si el asistente puede abrir enlaces, leer adjuntos, editar archivos o delegar.

- **Con acceso a la carpeta.** Abre este proyecto en tu asistente y pídele que lea [INICIO.md](INICIO.md). En Codex también puedes invocar la skill con `$preparador`.
- **Solo con un chat.** Adjunta o pega [INICIO.md](INICIO.md), [el modo de preparación](modes/preparar.md), [el modo de extracción](modes/extraer-programa.md), [el modo de planificación](modes/planificar.md) y las plantillas de [temario](templates/temario.md) y [plan](templates/plan.md). Aporta las bases o pega el programa y sus correcciones si el chat no puede abrirlos. Guarda el Markdown devuelto y vuelve a adjuntarlo para replanificar.

> Compara estas dos fichas de auxiliar administrativo C2, conserva las referencias de cada epígrafe y prepara un plan conjunto para ocho horas semanales de lunes a jueves.

Las fichas de op-sicion son opcionales. También puedes empezar con unas bases oficiales. La sesión principal reúne las extracciones de hasta tres subagentes en paralelo cuando el asistente puede delegar. Los resultados se guardan en `data/<nombre-del-plan>/` o se devuelven en el chat para guardarlos a mano.
