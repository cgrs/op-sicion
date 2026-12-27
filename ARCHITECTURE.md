# Arquitectura

El repositorio contiene dos flujos de trabajo en Markdown y una web estática de documentación. El asistente elegido por la persona interpreta los flujos y usa las herramientas que tenga disponibles. GitHub aloja el código y GitHub Pages sirve la documentación. La web funciona sin un servidor de aplicación, una base de datos ni claves de IA propias del proyecto.

## Entradas

| Cómo empieza la persona | Qué lee el asistente | Qué obtiene la persona |
|---|---|---|
| Copia un mensaje del [inicio rápido](site/content/guia/inicio-rapido.md) | El mensaje contiene las instrucciones mínimas y el enlace directo a la skill pública de la herramienta | Respuesta en el mismo chat y un resumen que puede llevar a otra conversación |
| Abre la carpeta [op-sicion](op-sicion/README.md) | Su [skill](op-sicion/.agents/skills/op-sicion/SKILL.md) o [INICIO.md](op-sicion/INICIO.md) dirige la petición a los modos de búsqueda y consulta oficial | Fichas, perfiles e informes guardados en Markdown |
| Abre la carpeta [preparador](preparador/README.md) | Su [skill](preparador/.agents/skills/preparador/SKILL.md) o [INICIO.md](preparador/INICIO.md) dirige la petición a extracción, comparación y planificación | Temario y calendario con referencias y progreso conservado |

Las skills contienen enlaces absolutos para los chats que pueden leer archivos públicos. Los modos y plantillas son los recursos que usan los agentes con acceso a la carpeta. Si el chat carece de navegador, la persona aporta el texto oficial o adjunta el documento cuando se pueda.

## Flujos y datos

- **op-sicion.** La sesión principal resuelve los filtros de la petición y, si se solicita, los del perfil guardado. Reparte las consultas por fuentes o territorio, comprueba las publicaciones y reúne las que pertenecen al mismo proceso. Guarda las fichas en `op-sicion/data/convocatorias/`, los informes de cobertura en `op-sicion/data/busquedas/` y el perfil opcional en `op-sicion/data/perfil.md`.
- **preparador.** Cada encargo de extracción toma las bases y sus correcciones para registrar los epígrafes y el formato de la prueba con su procedencia. La sesión principal reúne los bloques comunes y específicos y planifica según disponibilidad y fechas. Guarda `temario.md` y `plan.md` en la carpeta del plan bajo `preparador/data/`.
- **Materiales de estudio.** El modo opcional de preparador trabaja por bloque del programa. La sesión principal documenta fuentes y lagunas, desarrolla las unidades, revisa el respaldo y deriva práctica de las unidades elegibles. Los resultados y el punto de reanudación se guardan en `materiales/` dentro de la carpeta del plan, o se devuelven como Markdown.
- **Intercambio opcional.** Una ficha de op-sicion enlaza a las bases, el anexo y las correcciones conocidas. preparador acepta esa ficha para localizar el programa. También acepta directamente las bases, un PDF o el texto del anexo.
- **Delegación.** Las sesiones compatibles pueden lanzar hasta tres encargos independientes a la vez. Cada trabajador devuelve hallazgos de solo lectura y la sesión principal los valida y escribe. Los modos describen el mismo trabajo para una ejecución secuencial.

Los archivos de `data/` pertenecen a la persona y quedan fuera del repositorio. Un checkout nuevo contiene instrucciones y plantillas. Para retomar una búsqueda o un plan en otra máquina o sesión, la persona debe aportar los documentos de trabajo que quiera continuar.

## Web y publicación

- `site/content/guia/` contiene las guías. `site/assets/prompts/` contiene los mensajes listos para pegar. El shortcode `mensaje-chat` los muestra y permite copiarlos íntegros.
- `site/layouts/` contiene las plantillas. `site/static/` contiene los estilos y el JavaScript para copiar mensajes y seleccionar el tema. El tema por defecto sigue el sistema. La preferencia explícita se guarda en el navegador.
- El [workflow de Pages](.github/workflows/pages.yml) fija la versión de Hugo, compila en un ejecutor Ubuntu y publica el resultado con GitHub Actions. Se ejecuta al actualizar `main` si cambian `site/**` o el propio workflow. También admite ejecución manual. El artefacto `site/public/` se genera en la compilación y queda fuera de Git.

## Iterar desde la nube

Abre [cgrs/op-sicion](https://github.com/cgrs/op-sicion) en el entorno de trabajo en la nube que prefieras. Crea una rama para el cambio. Desde la raíz, ejecuta `hugo server --source site` para previsualizar la web y `hugo --source site --minify --panicOnWarning` para comprobar la compilación. Si Hugo no está disponible, utiliza la versión indicada en el workflow para reproducir la comprobación.

Revisa el diff y publica la rama o abre una solicitud de cambios según el flujo acordado. Tras integrar un cambio de la web en `main`, comprueba el [workflow de GitHub Actions](https://github.com/cgrs/op-sicion/actions/workflows/pages.yml) y la [web pública](https://cgrs.github.io/op-sicion/). La compilación de producción se ejecuta en GitHub. No requiere que el ordenador personal esté conectado.
