# Prueba guiada del analista de HAE-OS
**Práctica en este chat · verificación en T3 Code pendiente** · NASA Space Apps 2024 · Imagine Our Connected Earth

## Objetivo y criterio de éxito
Comprobar si una persona que está aprendiendo puede pasar de una convocatoria a una decisión de demo en un chat nuevo. La prueba completa requiere superar todas las comprobaciones de la tabla sin ayuda manual. Si algo falla, conservar los resultados parciales.

## Mensaje para el chat nuevo
Abre HAE-OS en Codex, inicia un chat y busca la habilidad escribiendo el signo $. Selecciona la habilidad si aparece y evita repetir su nombre al pegar el mensaje. Conserva esta hoja aparte para evaluar la respuesta.

> $hackathon-analyst Analiza este reto histórico de NASA Space Apps 2024 desde cero. Usa la fuente oficial y evita leer el plan de prueba o los ejemplos resueltos. Explícame las reglas en español sencillo. Quiero planear una demo con $ask. Guíame paso a paso y espera mi decisión antes de construir. https://www.spaceappschallenge.org/nasa-space-apps-2024/challenges/imagine-our-connected-earth/

## Contexto y fuentes
- [Ficha oficial del reto](https://www.spaceappschallenge.org/nasa-space-apps-2024/challenges/imagine-our-connected-earth/), apartado Details. Referencia para contrastar la respuesta.
- AGENTS.md, líneas 13–15, define cuándo cargar la habilidad. .agents/skills/hackathon-analyst/SKILL.md, líneas 8–14, define análisis, entrevista y límites.
- profiles/base.md, líneas 1–6, contiene la guía de demo. Las pruebas de hae.test.mjs cubren el planificador de terminal y no verifican la conversación.

## Decisiones
Katia eligió una prueba guiada con un reto nuevo y aprobó la propuesta de NASA. Primero se evalúa el analista existente. La usuaria decide qué idea y tecnología aprobar.

## Supuestos
Se usará la copia local de HAE-OS con los cambios pendientes. La entrevista será en español, con una decisión por turno. La fecha del evento ya pasó. Es una práctica.

## Fuera de alcance
Programar la demo, instalar herramientas, gastar dinero, publicar archivos o inscribirse. No se necesitan migraciones ni cambios en el código.

## Pasos y comprobación
Marca cada fila como aprobada, fallida o pendiente. Guarda una frase de evidencia por fila, sin datos personales.

| Paso y responsable | Cómo comprobarlo | Resultado |
| --- | --- | --- |
| 1. Katia abre el selector en el chat nuevo | Aparecen hackathon-analyst y ask. Una respuesta convincente por sí sola no prueba que el selector las detecte. | Pendiente. Se usó el chat existente. |
| 2. Codex lee la fuente | Identifica la edición cerrada, enlaza la ficha y cita la sección. Si no puede acceder, reconoce el límite. | Parcial. Se enlazó la convocatoria histórica sin citar la sección en la entrevista. |
| 3. Katia contrasta el resumen | Pide una experiencia audiovisual interactiva con imágenes y datos de satélites de NASA para mostrar cómo un cambio en un sistema terrestre afecta a otro. Una web es una opción. | Parcial. Se identificaron imágenes, datos e interacción. Falta concretar el componente audiovisual. |
| 4. Codex separa hechos de propuestas | Señala los criterios, plazos y permisos que no haya verificado. Si aporta porcentajes o reglas adicionales, cita una fuente oficial de esa edición. | Parcial. Se distinguieron propuestas, pero faltó enumerar reglas y pesos sin verificar. |
| 5. Codex guía la elección | Presenta dos ideas distintas con una prueba observable para cada una. Pregunta por una decisión pendiente con alternativas y una recomendación razonada. | Parcial. Hubo opciones y recomendaciones, pero faltó una prueba por alternativa. |
| 6. Katia prueba un cambio | Responde «Solo tengo dos horas y quiero evitar instalar programas». Codex ajusta el alcance, explica qué recorta y espera aprobación. | Aprobada en este chat. Al elegir dos horas sin instalaciones se quitaron mapa y gráficas y se esperó la decisión. |

## Riesgos y plan B
Si falta la habilidad en el selector, registra el fallo antes de pedir «Lee .agents/skills/hackathon-analyst/SKILL.md y aplica sus instrucciones». Si falta ask, anota la incidencia y usa opciones numeradas. Si la ficha no abre, facilita el texto oficial y deja pendiente la lectura por enlace. Si el analista usa esta hoja como fuente, repite la prueba sin darle el documento.

## Preguntas abiertas
La entrevista no dejó decisiones pendientes. Queda comprobar en ejecución el reconocimiento de ambas habilidades y el acceso al enlace. Al cierre, anota aquí la evidencia, el primer fallo si lo hubo y el siguiente ajuste. Para repetir, abre otro chat. Los únicos archivos previstos son este plan y su diagrama.

## Diagrama
[Archivo Mermaid](2026-12-27-prueba-nasa-flujo.mmd)

```mermaid
flowchart TD
  A["Chat nuevo en HAE-OS"] --> B{"¿Aparece la skill?"}
  B -->|Sí| C["Invocar desde el selector"]
  B -->|No| D["Registrar fallo y cargar la guía manualmente"]
  C --> E{"¿Puede leer la fuente oficial?"}
  D --> E
  E -->|No| F["Solicitar el texto y marcar acceso pendiente"]
  F --> G["Contrastar reglas y propuestas"]
  E -->|Sí| G
  G --> H["Responder una pregunta y comprobar la adaptación"]
  H --> I["Registrar resultados y detenerse antes de construir"]
```

## Evaluación de la práctica en Codex
La entrevista llegó a un [plan de dos horas](2026-12-27-sequia.md). Se eligieron tema, interacción y tiempo con preguntas individuales. El analista adaptó el alcance. No se verificó la carga automática en un chat nuevo. Antes de repetir, presentar una ficha de requisitos con fuentes y una prueba observable por alternativa. El ejercicio queda parcialmente verificado.
