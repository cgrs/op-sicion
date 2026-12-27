# preparador

Convierte las bases de una o varias oposiciones en un temario trazable y un plan de estudio semanal. También permite desarrollar y practicar un bloque con fuentes comprobables. Funciona con cualquier asistente capaz de seguir instrucciones Markdown, incluidos modelos gratuitos. Las operaciones disponibles dependen de si el asistente puede abrir enlaces, leer adjuntos, editar archivos o delegar.

- **Con un chat normal.** Copia el mensaje para estudiar del [inicio rápido](https://cgrs.github.io/op-sicion/guia/inicio-rapido/#quiero-organizar-mi-estudio) y pégalo en el chat. También puedes abrir [el mensaje en texto](../site/assets/prompts/preparar.txt). Basta con aportar las bases y tu disponibilidad.
- **Con acceso a la carpeta.** Si quieres guardar y actualizar tus planes, abre este proyecto en el agente que prefieras y pídele que lea [INICIO.md](INICIO.md).

> Compara estas dos fichas de auxiliar administrativo C2, conserva las referencias de cada epígrafe y prepara un plan conjunto para ocho horas semanales de lunes a jueves.

Las fichas de op-sicion son opcionales. También puedes empezar con unas bases oficiales. La sesión principal reúne las extracciones de hasta tres subagentes en paralelo cuando el asistente puede delegar. Los resultados se guardan en `data/<nombre-del-plan>/` o se devuelven en el chat para guardarlos a mano.

## Material de estudio

- **Con un chat normal.** Copia el [mensaje para generar material](https://cgrs.github.io/op-sicion/guia/inicio-rapido/#quiero-generar-material-de-estudio) y aporta las bases, el epígrafe con su procedencia o los archivos de la sesión anterior.
- **Con acceso a la carpeta.** Pide desarrollar un bloque desde [INICIO.md](INICIO.md). El [modo de materiales](modes/material.md) guarda el dossier, el tema y su revisión dentro de `data/<nombre-del-plan>/materiales/`. Conserva `temario.md` como inventario del programa oficial.

Empieza por un bloque manejable. Consulta la cobertura, las referencias y las incidencias antes de estudiar. La revisión automática y la revisión humana tienen estados separados.

- [Ejemplo con fuentes del BOE](examples/piloto-auxiliar-2024/README.md) para un bloque histórico de Auxiliar del Estado.
- [Caso reproducible](tests/materiales.md) para comprobar lagunas, excepciones, recuperación de una sesión y actualización selectiva.
