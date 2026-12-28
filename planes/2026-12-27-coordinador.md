# HAE-OS · Cómo se comunica el equipo

Diseño de la etapa D. El coordinador y los roles futuros aún no están implementados.

## Objetivo y decisiones
Katia eligió un único interlocutor. Cada especialista devuelve su trabajo al coordinador. El coordinador indica quién hizo qué, muestra evidencia y límites, y usa ASK para hacer una pregunta al final de cada etapa. Espera una respuesta explícita. La falta de respuesta nunca equivale a aceptar.

## Etapas y responsables propuestos
| Etapa | Quién aporta | Decisión antes de avanzar |
|---|---|---|
| Reglas | Analista | Confirmar el reto y los riesgos |
| Ideas | Analista y, en el futuro, generador de ideas | Elegir una propuesta |
| Plan | Coordinador y analista | Confirmar alcance y tiempo |
| Diseño | Arquitectura y diseño visual | Aprobar tecnología y diseño |
| Construcción | Desarrollo | Revisar el prototipo |
| Evaluación | Pruebas y jurado simulado | Corregir o preparar entrega |
| Entrega | Presentación y demo | Cerrar o revisar. Publicar y enviar requieren permisos propios |

## Cómo comparten información
El coordinador lee AGENTS.md (sección ASK), reglas.md y estado.json de la edición. Entrega a cada especialista solo el objetivo actual, restricciones, decisiones vigentes y archivos necesarios. Cada respuesta contiene etapa, autor, resultado, fuentes o prueba, incertidumbres y propuesta. Si dos respuestas discrepan, muestra ambas y conserva el bloqueo. No atribuye trabajo a agentes que no participaron.

Solo el coordinador escribe el futuro registro local eventos/<evento>/<año>/<categoría>/sesion.json. Guarda identificador de revisión, etapa, resultados con autor, decisión textual, pregunta pendiente e historial. Una aprobación vale solo para la revisión mostrada. Si cambian las reglas, reabre las decisiones afectadas sin borrar el historial. Si falla el guardado, se detiene y explica el problema.

## Ejemplo histórico de NASA
En Imagine Our Connected Earth, el analista identifica una experiencia audiovisual interactiva con imágenes y datos satelitales. El coordinador enlaza la [ficha oficial](https://www.spaceappschallenge.org/nasa-space-apps-2024/challenges/imagine-our-connected-earth/) y avisa que los pesos del jurado siguen pendientes.

> El analista comparó EarthTime y Detective del clima. Recomiendo EarthTime porque permite ver el cambio al deslizar una barra. ¿Cuál quieres desarrollar?

El sistema espera. En la práctica ya elegiste EarthTime. Al reanudar, conserva esa elección, las dos horas y la restricción de no instalar programas. La pregunta siguiente corresponde al alcance del plan. No vuelve a pedir la idea ni empieza a programar.

## Implementación futura y pruebas de aceptación
1. Probar primero que sin respuesta no se inicia la etapa siguiente. Añadir el registro local al flujo de analyst.mjs sin modificar el formato de rules.mjs.
2. Probar que dos especialistas producen una sola pregunta con ambos autores y que ajustar conserva la etapa.
3. Cerrar y reabrir un evento. Recuperar la pregunta pendiente sin duplicar aprobaciones. Rechazar una respuesta de otra edición o revisión.
4. Comprobar que una autorización de diseño nunca publica ni envía archivos. Documentar resultados en README.md y progress.json.

## Supuestos, riesgos y alcance
Se reutilizan carpetas locales excluidas de Git. Sin migraciones previstas. Si el registro se daña, volver al último estado verificado y pedir confirmación. Fuera de alcance en esta etapa: implementar el coordinador, crear más agentes y publicar. No quedan decisiones de diseño abiertas. Falta verificar el flujo real en una sesión nueva.

[Diagrama editable](2026-12-27-coordinador-flujo.mmd)

```mermaid
flowchart TD
 A["Tu objetivo"] --> B["Coordinador lee la etapa y el historial"]
 B --> C["Especialistas de la etapa actual"]
 C --> D["Coordinador verifica fuentes y resume autores y límites"]
 D --> E["ASK hace una pregunta y espera"]
 E -->|Aprobar| F["Guardar decisión y habilitar solo la etapa siguiente"]
 E -->|Ajustar| G["Registrar el cambio y revisar la misma etapa"]
 G --> C
 E -->|Pausar o sin respuesta| H["Conservar la pregunta pendiente"]
 H -->|Retomar| E
 F -->|Quedan etapas| B
 F -->|Cierre confirmado| I["Archivar resumen local"]
```
