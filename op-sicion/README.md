# op-sicion

Busca oposiciones a petición y guarda las convocatorias verificadas como fichas Markdown. Funciona con cualquier asistente capaz de seguir instrucciones Markdown, incluidos modelos gratuitos. La búsqueda en directo requiere acceso web.

- **Con acceso a la carpeta.** Abre este proyecto en tu asistente y pídele que lea [INICIO.md](INICIO.md). En Codex también puedes invocar la skill con `$op-sicion`.
- **Solo con un chat.** Adjunta o pega [INICIO.md](INICIO.md), [el modo de búsqueda](modes/buscar.md), [el encargo de consulta](modes/consultar-fuentes.md) y las plantillas de [ficha](templates/convocatoria.md) e [informe](templates/busqueda.md). Si el chat no puede navegar, aporta las publicaciones oficiales como adjuntos o texto. Guarda el Markdown devuelto y vuelve a adjuntarlo para actualizarlo.

> Usa op-sicion para buscar convocatorias de auxiliar administrativo C2 de acceso libre en Madrid, Andalucía y Galicia. Separa las que tengan el plazo abierto de las que estén por verificar.

La sesión principal puede usar hasta tres subagentes en paralelo para consultar fuentes oficiales. También puedes pedir «haz la búsqueda en secuencial». Las fichas aparecen en `data/convocatorias/` y la cobertura de cada búsqueda en `data/busquedas/`. Una ficha se puede copiar a preparador o indicar por su ruta.

Para actualizar una ficha, indica su ruta o referencia al asistente. Cada informe refleja las fuentes que se pudieron revisar.
