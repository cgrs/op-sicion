---
title: Inicio rápido
description: Lanza una búsqueda y convierte dos convocatorias en un plan de estudio.
weight: 10
---

## 1. Abre el proyecto

[Descarga el repositorio en ZIP](https://github.com/cgrs/op-sicion/archive/refs/heads/main.zip) o clónalo:

```bash
git clone https://github.com/cgrs/op-sicion.git
```

Si tu asistente puede leer carpetas, abre `op-sicion/` y pídele que lea `INICIO.md`. En Codex también puedes invocar `$op-sicion`. Si usas un chat gratuito sin acceso a la carpeta, adjunta o pega los archivos del [modo chat]({{< relref "configuracion.md#modo-chat" >}}).

Si prefieres que el agente te guíe, usa el [prompt de configuración]({{< relref "configuracion.md#prompt-de-configuracion" >}}).

## 2. Busca convocatorias

> Busca convocatorias de auxiliar administrativo C2 de acceso libre en Andalucía y Galicia. Separa las de plazo abierto de las que tienen el plazo pendiente de verificar.

Con acceso web, el asistente consulta las fuentes oficiales. Devuelve fichas de convocatorias y un informe con las fuentes consultadas. En un chat sin navegador puedes aportar los anuncios oficiales como archivos o texto.

## 3. Prepara el estudio

Abre la carpeta `preparador/` en el asistente y pídele que lea su propio `INICIO.md`. Dale una o varias fichas, sus enlaces oficiales o directamente las bases.

> Compara estas dos fichas, separa los temas comunes y específicos y propón un plan conjunto para ocho horas semanales, de lunes a jueves. Si falta la fecha de examen, usa el 30 de junio como fecha objetivo.

El asistente prepara `temario.md` y `plan.md`. Guárdalos si trabajas desde un chat. Volver a adjuntar ambos permite ajustar el calendario y conservar el progreso registrado.
