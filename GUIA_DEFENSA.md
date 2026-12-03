# Guía de exposición y defensa de RedPepper

Esta guía propone una distribución equilibrada del tiempo entre los cinco integrantes. No certifica quién realizó las entrevistas ni quién aprobó los requisitos. Antes de exponer, el grupo debe contrastar las atribuciones propuestas y las decisiones abiertas con sus registros y con Jerry.

| Integrante | Parte sugerida | Evidencia que debe mostrar |
|---|---|---|
| Gabriel Pajuelo | Problema, alcance y educción | Fuente Jerry, eventos EV-PRE/EV-ENT, técnica y preguntas. |
| Armando Enriquez | Ilación y reglas de costo | E-PRE-05 → I-PRE-05 → R-PRE-02; diferencia entre dato y conclusión. |
| Victor Lupinta | Especificación y procesos | Pedido → comanda → venta; criterios de verificación y diagrama de flujo. |
| Jose Chino | Prototipo de caja y cocina | Crear borrador, confirmar una vez y mostrar la misma ID en cocina y reporte. |
| José Choquehuanca | Riesgos, control y cierre | RE-01/02/21/34, índice P×I y efecto de un cambio sobre pruebas e interfaces. |

## Demostración en cinco pasos

1. Abrir el [catálogo integral](pdf/Requisitos_RedPepper.pdf) y explicar los códigos E, I, R, RF-P/RNF-P, RE y V. Abrir las tablas de trazabilidad de la sección 8.
2. Elegir **RF-P11**. Mostrar E-PRE-05 y E-ENT2-14, luego I-PRE-05 e I-ENT2-14, R-PRE-02 y R-ENT2-07, y la prueba de S/500 entre cuatro jornadas de S/125. Explicar que Jerry aún debe aprobar calendario y política de costo.
3. Mostrar **RE-01 y RE-02**: contradicción sobre objeto del reparto y número de jornadas. Explicar por qué P e I son estimaciones iniciales y qué evidencia permitiría cambiarlas.
4. Abrir [el prototipo](prototipo/index.html). En Caja, agregar un producto y confirmarlo; en Cocina, localizar la comanda con el mismo ID; en Reportes, localizar la venta. En Compras, contrastar modalidad semanal y adicional.
5. Mostrar la tabla C-01 a C-06. Explicar qué documentos se revisan si Jerry cambia el corte de caja. Usar E-OBS-02/03/04 para definir cómo comprobar RNF-P07, RNF-P14 y RNF-P15. Mostrar la diferencia entre tiempo de captura, llegada de la comanda y espera de cocina.

## Respuestas que deben estar listas

| Pregunta posible | Respuesta sustentada |
|---|---|
| ¿Jerry aprobó los requisitos? | El material es una versión de trabajo; las reglas abiertas aparecen como pendientes. La fuente de necesidades es Jerry; los análisis y el prototipo son propuestas del equipo. |
| ¿Por qué hay RF y RF-P? | RF conserva el catálogo F-02; RF-P es una selección priorizada posterior. La conciliación formal entre ambas series sigue pendiente. |
| ¿Por qué se valoran cortes de luz y servidor si no se entrevistó sobre la arquitectura? | Son hipótesis explícitas de continuidad para revisión. No se presentan como incidentes observados ni como arquitectura confirmada. |
| ¿Cómo se calculó el índice? | P e I usan 1 a 3 y el índice es P×I. Es una priorización ordinal del equipo; no una frecuencia estadística. |
| ¿El prototipo funciona como sistema final? | Solo simula flujos con datos locales. No cobra, autentica, emite comprobantes ni calcula impuestos. |

## Preparación previa

Cada integrante debe poder recorrer al menos una cadena E → I → R → RF-P → RE → prueba, explicar su incertidumbre y localizarla en el PDF. El equipo debe solicitar a Jerry y al contador las decisiones pendientes antes de presentar reglas fiscales o contables como definitivas.
