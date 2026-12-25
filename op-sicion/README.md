# op-sicion

Busca oposiciones a petición y guarda las convocatorias verificadas como fichas Markdown. Funciona con cualquier asistente capaz de seguir instrucciones Markdown, incluidos modelos gratuitos. La búsqueda en directo requiere acceso web.

- **Con un chat normal.** Copia el mensaje para buscar del [inicio rápido](https://cgrs.github.io/op-sicion/guia/inicio-rapido/#quiero-encontrar-convocatorias) y pégalo en el chat. También puedes abrir [el mensaje en texto](../site/assets/prompts/buscar.txt). Si tu chat no puede navegar, pega el texto del anuncio oficial.
- **Con acceso a la carpeta.** Si quieres que el asistente guarde fichas y perfiles, abre este proyecto y pídele que lea [INICIO.md](INICIO.md). En Codex también puedes invocar la skill con `$op-sicion`.

> Usa op-sicion para buscar convocatorias de auxiliar administrativo C2 de acceso libre en Madrid, Andalucía y Galicia. Separa las que tengan el plazo abierto de las que estén por verificar.

La sesión principal puede usar hasta tres subagentes en paralelo para consultar fuentes oficiales. También puedes pedir «haz la búsqueda en secuencial». Las fichas aparecen en `data/convocatorias/` y la cobertura de cada búsqueda en `data/busquedas/`. Una ficha se puede copiar a preparador o indicar por su ruta.

Para actualizar una ficha, indica su ruta o referencia al asistente. Cada informe refleja las fuentes que se pudieron revisar.
