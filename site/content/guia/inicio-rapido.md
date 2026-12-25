---
title: Inicio rápido
description: Copia el prompt, pégalo en tu asistente de IA y cambia el cuerpo o las comunidades que te interesen.
weight: 10
---

{{< prompt >}}
Usa op-sicion para buscar convocatorias de auxiliar administrativo C2 de acceso libre en Andalucía y Galicia. Revisa las publicaciones de los últimos 30 días y las anteriores cuyo plazo pueda seguir abierto.
Si tienes acceso a archivos o a la web, lee las instrucciones de https://github.com/cgrs/op-sicion/tree/main/op-sicion y consulta el BOE, el Punto de Acceso General y los diarios oficiales de ambas comunidades. Sigue las referencias a las bases y sus correcciones cuando corresponda. Si no puedes navegar, pídeme los anuncios oficiales o su texto.
Devuélveme una ficha Markdown por convocatoria con organismo, territorio, plazas, referencias oficiales, enlace a las bases y plazo. Separa los plazos abiertos comprobados de los pendientes de verificar. Indica qué fuentes y fechas revisaste.
{{< /prompt >}}

## Usar los archivos del proyecto

[Descarga el repositorio en ZIP](https://github.com/cgrs/op-sicion/archive/refs/heads/main.zip) o clónalo:

```bash
git clone https://github.com/cgrs/op-sicion.git
```

Si tu asistente puede leer carpetas, abre `op-sicion/` y pídele que lea `INICIO.md`. En Codex también puedes invocar `$op-sicion`. Para tener las mismas plantillas en un chat sin acceso a la carpeta, adjunta o pega los archivos del [modo chat]({{< relref "configuracion.md#modo-chat" >}}).

## Preparar el estudio

Abre la carpeta `preparador/` en el asistente y pídele que lea su propio `INICIO.md`. Dale una o varias fichas, sus enlaces oficiales o directamente las bases.

> Compara estas dos fichas, separa los temas comunes y específicos y propón un plan conjunto para ocho horas semanales, de lunes a jueves. Si falta la fecha de examen, usa el 30 de junio como fecha objetivo.

El asistente prepara `temario.md` y `plan.md`. Guárdalos si trabajas desde un chat. Volver a adjuntar ambos permite ajustar el calendario y conservar el progreso registrado.
