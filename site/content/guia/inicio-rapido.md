---
title: Inicio rápido
description: Empieza desde un chat de IA y encuentra convocatorias sin usar el terminal.
weight: 10
---

## 1. Descarga los archivos

[Descarga op-sicion y preparador en ZIP](https://github.com/cgrs/op-sicion/archive/refs/heads/main.zip). Abre el archivo de Descargas y elige «Extraer todo» o «Descomprimir». Dentro encontrarás dos carpetas. Usa `op-sicion` para buscar convocatorias o `preparador` si ya sabes qué oposición quieres preparar.

## 2. Abre tu chat de IA

Abre el chat que utilices habitualmente, copia el [prompt de configuración]({{< relref "configuracion.md#prompt-de-configuracion" >}}) y pégalo. El asistente te dirá qué archivos necesita. Si ves un icono de clip o un botón «+», puedes adjuntarlos. Si el chat solo acepta texto, abre cada archivo con un editor de texto y pega su contenido junto con el nombre.

Si tu asistente ya tiene acceso a carpetas, abre la del proyecto que quieras usar y pídele que lea `INICIO.md`.

## 3. Haz tu primera búsqueda

> Busca convocatorias de auxiliar administrativo C2 de acceso libre en Andalucía y Galicia. Separa las de plazo abierto de las que tienen el plazo pendiente de verificar.

Prueba cambiando el puesto y los lugares por los que te interesen. Con acceso web, el asistente consulta fuentes oficiales y prepara fichas con enlaces, plazas y plazos comprobados. Si tu chat no puede abrir páginas, adjunta los anuncios oficiales o pega su texto.

Aquí termina la búsqueda. Puedes seguir consultando y guardando convocatorias con op-sicion por sí solo.

## Opcional: preparar el estudio

[preparador]({{< relref "preparar.md" >}}) funciona de forma independiente. Si ya tienes las bases, puedes empezar aquí directamente. También admite las fichas que hayas guardado con op-sicion. Usa el mismo [prompt de configuración]({{< relref "configuracion.md#prompt-de-configuracion" >}}) e indica que quieres configurar solo preparador.

> A partir de estas bases, dime qué temas entran y propón un plan de estudio para ocho horas semanales, de lunes a jueves. Si falta la fecha del examen, pregúntame qué fecha quiero poner como objetivo.

El asistente prepara un temario y un plan. Si te los entrega como texto, cópialos a dos archivos llamados `temario.md` y `plan.md`. Son documentos de texto que puedes abrir con el Bloc de notas u otro editor. Puedes volver a adjuntarlos para actualizar el calendario.
