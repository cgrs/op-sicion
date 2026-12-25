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

## Asistente con acceso a carpetas

1. [Descarga el ZIP](https://github.com/cgrs/op-sicion/archive/refs/heads/main.zip) y descomprímelo.
2. Abre en tu asistente la carpeta `op-sicion` para buscar o `preparador` para estudiar.
3. Escribe «Lee el archivo INICIO.md de esta carpeta y guíame para empezar». Si ya usas Codex, también puedes invocar `$op-sicion` o `$preparador`.

Puedes consultar los [archivos y las plantillas]({{< relref "referencia.md" >}}) si quieres ver cómo funciona el proyecto por dentro.

## Subagentes

Si el asistente permite delegar, op-sicion puede repartir las fuentes por territorio y preparador puede encargar a cada subagente la extracción de una convocatoria. Se lanzan hasta tres a la vez. Solo la sesión principal consolida y escribe los archivos. Puedes pedir «hazlo en secuencial» para usar la misma pauta sin delegación. Los asistentes que carecen de esta función siguen el modo secuencial.

## Datos y preferencias

No hay una base de datos, variables de entorno ni configuración obligatoria. Indica los filtros en cada búsqueda y la disponibilidad en cada plan. Las carpetas `data/` están excluidas de Git. Si pegas bases o notas en un servicio externo, su tratamiento depende de ese servicio.
