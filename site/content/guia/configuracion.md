---
title: Configuración
description: Elige un asistente, configura el alcance de cada búsqueda y decide cómo guardar los resultados.
weight: 40
---

## Asistente con acceso a archivos

Abre la carpeta del proyecto que quieras usar e indica que lea `INICIO.md`. Las instrucciones y plantillas están en el repositorio. La skill de Codex es un acceso opcional a esas mismas instrucciones. Puedes usar otros asistentes que lean Markdown y, para buscar en directo, que tengan acceso web.

## Modo chat

Carga archivos de un solo proyecto cada vez. Si el chat admite únicamente texto, abre cada Markdown y pega su contenido indicando el nombre de archivo. Puedes usar un modelo gratuito que tenga capacidad para seguir las instrucciones y leer tus entradas.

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

## Subagentes

Si el asistente permite delegar, op-sicion puede repartir las fuentes por territorio y preparador puede encargar a cada subagente la extracción de una convocatoria. Se lanzan hasta tres a la vez. Solo la sesión principal consolida y escribe los archivos. Puedes pedir «hazlo en secuencial» para usar la misma pauta sin delegación. Los asistentes que carecen de esta función siguen el modo secuencial.

## Datos y preferencias

No hay una base de datos, variables de entorno ni configuración obligatoria. Indica los filtros en cada búsqueda y la disponibilidad en cada plan. Las carpetas `data/` están excluidas de Git. Si pegas bases o notas en un servicio externo, su tratamiento depende de ese servicio.
