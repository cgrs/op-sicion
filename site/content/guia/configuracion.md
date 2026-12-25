---
title: Configuración
description: Elige un asistente, configura el alcance de cada búsqueda y decide cómo guardar los resultados.
weight: 40
---

## Prompt de configuración {#prompt-de-configuracion}

Copia este prompt en el asistente que quieras usar. El agente comprobará qué herramientas tiene y te ayudará a preparar el primer uso.

```text
Ayúdame a configurar la herramienta que necesite de este repositorio:
https://github.com/cgrs/op-sicion

Comprueba si puedes leer carpetas o adjuntos, consultar la web y guardar
archivos. Pregúntame si quiero buscar convocatorias, preparar un plan de
estudio o hacer las dos cosas. Si ya puedes deducirlo, pasa al siguiente paso.

Si puedes acceder al proyecto, lee INICIO.md en la carpeta correspondiente.
Si aún no tengo los archivos, ayúdame a descargarlos o abrirlos. Si estamos
en un chat sin acceso a la carpeta, dime qué archivos debo adjuntar o pegar
según la guía: https://cgrs.github.io/op-sicion/guia/configuracion/#modo-chat
Si tampoco puedes abrir esa guía, pídeme que pegue su sección «Modo chat».
preparador es opcional e independiente. Si solo quiero buscar convocatorias,
guíame con op-sicion. Si solo quiero estudiar, empieza con mis bases.

Pídeme solo lo que falte para empezar. Para op-sicion, el cuerpo y el
territorio que me interesan. Para preparador, las bases o fichas que quiero
usar y mi disponibilidad. Si no puedes navegar, pídeme el texto o los
documentos oficiales. Si no puedes guardar archivos, dime cómo guardar el
Markdown que me devuelvas.

Cuando esté todo listo, dame una primera petición concreta que pueda usar.
No necesitas instalar paquetes, configurar claves API ni usar Codex.
```

## Modo chat

Empieza por los archivos del proyecto que quieras usar. Puedes adjuntar archivos desde tu carpeta Descargas, después de extraer el ZIP, o abrir los enlaces «Markdown» de abajo y copiar el texto al chat. Markdown es texto con formato sencillo. Los archivos terminan en `.md`.

**Para buscar** adjunta o pega:

- {{< archivo "op-sicion/INICIO.md" "Entrada de op-sicion" true >}}
- {{< archivo "op-sicion/modes/buscar.md" "Modo de búsqueda" true >}}
- {{< archivo "op-sicion/modes/consultar-fuentes.md" "Consulta de fuentes" true >}}
- {{< archivo "op-sicion/templates/convocatoria.md" "Plantilla de convocatoria" true >}} y {{< archivo "op-sicion/templates/busqueda.md" "plantilla de informe" true >}}

**Para preparar** adjunta o pega:

- {{< archivo "preparador/INICIO.md" "Entrada de preparador" true >}}
- {{< archivo "preparador/modes/preparar.md" "Preparación" true >}}, {{< archivo "preparador/modes/extraer-programa.md" "extracción" true >}} y {{< archivo "preparador/modes/planificar.md" "planificación" true >}}
- {{< archivo "preparador/templates/temario.md" "Plantilla de temario" true >}} y {{< archivo "preparador/templates/plan.md" "plantilla de plan" true >}}

Pide que te devuelva cada resultado como un bloque Markdown con nombre de archivo. Guarda los resultados en tu equipo para reutilizarlos. Si el chat carece de navegador, adjunta los documentos oficiales o pega su texto. Las fuentes que queden por consultar se reflejan en el informe.

## Asistente con acceso a carpetas

Abre la carpeta del proyecto que quieras usar e indica que lea `INICIO.md`. Si ya usas Codex, también puedes invocarlo con `$op-sicion` o `$preparador`. Si prefieres descargar los archivos con Git, ejecuta:

```bash
git clone https://github.com/cgrs/op-sicion.git
```

## Subagentes

Si el asistente permite delegar, op-sicion puede repartir las fuentes por territorio y preparador puede encargar a cada subagente la extracción de una convocatoria. Se lanzan hasta tres a la vez. Solo la sesión principal consolida y escribe los archivos. Puedes pedir «hazlo en secuencial» para usar la misma pauta sin delegación. Los asistentes que carecen de esta función siguen el modo secuencial.

## Datos y preferencias

No hay una base de datos, variables de entorno ni configuración obligatoria. Indica los filtros en cada búsqueda y la disponibilidad en cada plan. Las carpetas `data/` están excluidas de Git. Si pegas bases o notas en un servicio externo, su tratamiento depende de ese servicio.
