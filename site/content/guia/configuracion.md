---
title: Configuración
description: Usa el proyecto en tu chat habitual o abre sus archivos en un asistente con acceso a carpetas.
weight: 40
---

## Mensajes para empezar {#prompt-de-configuracion}

Ve al [inicio rápido]({{< relref "inicio-rapido.md" >}}) y copia el mensaje de la tarea que quieras hacer. El mensaje apunta a las instrucciones públicas de [op-sicion](https://github.com/cgrs/op-sicion/blob/main/op-sicion/.agents/skills/op-sicion/SKILL.md) o [preparador](https://github.com/cgrs/op-sicion/blob/main/preparador/.agents/skills/preparador/SKILL.md) para que el chat pueda consultarlas. Si el chat no puede abrir enlaces, el propio mensaje le indica cómo seguir.

## Modo chat

- **Si tu chat puede buscar en internet**, puede consultar los boletines y comprobar los enlaces oficiales.
- **Si tu chat solo recibe texto**, abre el anuncio o las bases que te indique y copia el apartado necesario. Si tienes opción de adjuntar, también puedes subir el PDF oficial.
- **Si quieres continuar otro día**, sigue en la misma conversación. Para cambiar de chat, pide un resumen y pégalo en el nuevo.

El recorrido básico transcurre en el chat. La opción de abajo añade fichas, perfiles y planes que el asistente puede guardar y actualizar en tu carpeta.

## Opciones gratuitas para empezar

Si ya usas un chat que te resulta cómodo, puedes seguir con él. Estas opciones tienen una modalidad gratuita y sus funciones o límites pueden cambiar:

- **ChatGPT Free.** Pega el mensaje en una conversación. La modalidad gratuita incluye búsqueda web y adjuntos con límites de uso. [Abrir ChatGPT](https://chatgpt.com/) · [Plan gratuito](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq)
- **Gemini.** Puedes pegar el mensaje o adjuntar las bases cuando tengas disponible la subida de archivos. [Abrir Gemini](https://gemini.google.com/) · [Límites sin suscripción](https://support.google.com/gemini/answer/16275805?hl=es) · [Cómo adjuntar archivos](https://support.google.com/gemini/answer/14903178?hl=es)
- **Claude Free.** Puedes abrir una conversación y activar la búsqueda web si necesitas consultar boletines. La búsqueda y las consultas de enlaces cuentan para su límite de uso. [Abrir Claude](https://claude.ai/) · [Búsqueda en el plan gratuito](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)

Si llegas al límite de adjuntos, copia el apartado necesario del anuncio o del anexo y pégalo en el chat.

## Asistente con acceso a carpetas

1. [Descarga el ZIP](https://github.com/cgrs/op-sicion/archive/refs/heads/main.zip) y descomprímelo.
2. Abre en tu asistente la carpeta `op-sicion` para buscar o `preparador` para estudiar.
3. Escribe «Lee el archivo INICIO.md de esta carpeta y guíame para empezar».

Puedes usar el agente que prefieras. Si buscas opciones sin suscripción:

- **OpenCode.** Tiene aplicación de escritorio y terminal. Puedes elegir un modelo gratuito disponible o conectar uno local con Ollama. Las herramientas de consulta dependen del modelo y de la configuración. [OpenCode](https://opencode.ai/) · [Modelos gratuitos y locales](https://opencode.ai/docs/models/)
- **GitHub Copilot Free en VS Code.** Si ya usas este editor, abre la carpeta y pídele que lea `INICIO.md`. El plan gratuito ofrece un cupo limitado de chat y uso de agentes. [Activar Copilot Free](https://docs.github.com/en/copilot/how-tos/manage-your-account/get-started-with-a-copilot-plan) · [Qué incluye el plan](https://docs.github.com/en/billing/concepts/product-billing/github-copilot-licenses)

Puedes consultar los [archivos y las plantillas]({{< relref "referencia.md" >}}) si quieres ver cómo funciona el proyecto por dentro.

### Actualizar una copia local

El asistente comprueba la versión cuando lee `INICIO.md` y te indica cómo actualizar según el estado de la carpeta. Si la descargaste como ZIP, descomprime el ZIP nuevo en otra carpeta y conserva tus archivos de `data/`. Las instrucciones cubren también clones Git, ramas con cambios y comprobaciones sin conexión. {{< archivo "ACTUALIZAR.md" "Ver instrucciones de actualización" >}}.

## Subagentes

Si el asistente permite delegar, op-sicion puede repartir las fuentes por territorio y preparador puede encargar a cada subagente la extracción de una convocatoria. Se lanzan hasta tres a la vez. Solo la sesión principal consolida y escribe los archivos. Puedes pedir «hazlo en secuencial» para usar la misma pauta sin delegación. Los asistentes que carecen de esta función siguen el modo secuencial.

## Datos y preferencias

No hay una base de datos, variables de entorno ni configuración obligatoria. Indica los filtros en cada búsqueda y la disponibilidad en cada plan. Las carpetas `data/` están excluidas de Git. Si pegas bases o notas en un servicio externo, su tratamiento depende de ese servicio.
