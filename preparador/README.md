# preparador

Convierte las bases de una o varias oposiciones en un temario trazable y un plan de estudio semanal. Funciona con cualquier asistente capaz de seguir instrucciones Markdown, incluidos modelos gratuitos. Las operaciones disponibles dependen de si el asistente puede abrir enlaces, leer adjuntos, editar archivos o delegar.

- **Con un chat normal.** Copia el mensaje para estudiar del [inicio rápido](https://cgrs.github.io/op-sicion/guia/inicio-rapido/#quiero-organizar-mi-estudio) y pégalo en el chat. También puedes abrir [el mensaje en texto](../site/assets/prompts/preparar.txt). Basta con aportar las bases y tu disponibilidad.
- **Con acceso a la carpeta.** Si quieres que el asistente guarde y actualice tus planes, abre este proyecto y pídele que lea [INICIO.md](INICIO.md). En Codex también puedes invocar la skill con `$preparador`.

> Compara estas dos fichas de auxiliar administrativo C2, conserva las referencias de cada epígrafe y prepara un plan conjunto para ocho horas semanales de lunes a jueves.

Las fichas de op-sicion son opcionales. También puedes empezar con unas bases oficiales. La sesión principal reúne las extracciones de hasta tres subagentes en paralelo cuando el asistente puede delegar. Los resultados se guardan en `data/<nombre-del-plan>/` o se devuelven en el chat para guardarlos a mano.
