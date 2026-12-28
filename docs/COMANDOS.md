# Referencia técnica de HAE-OS

[Volver al inicio](../README.md) · [Investigación histórica](archivo/RESEARCH.md)

## Analizar un hackatón con Codex

Abre HAE-OS en Codex o T3 Code. Copia uno de estos mensajes en el chat. Adjunta las bases o pega el enlace oficial.

- **Para entender las reglas:** «Usa $hackathon-analyst para analizar las bases adjuntas. Dime qué es obligatorio, cómo puntúan y qué riesgos hay».
- **Para decidir qué construir:** «Usa $hackathon-analyst y $ask con estas bases. Hazme preguntas con opciones y recomienda una antes de planear».
- **Para practicar sin archivos:** «Lee docs/ANALYST-EXAMPLE.md y usa $ask para guiarme en esta práctica histórica».

El análisis devuelve un informe en español. ASK espera tu respuesta en cada etapa. Estos mensajes no envían una candidatura. Si el selector no muestra la habilidad, abre un chat nuevo en el proyecto o escribe «Lee .agents/skills/hackathon-analyst/SKILL.md y sigue sus instrucciones». La habilidad ask se instala por separado en cada equipo.

[Ver un análisis de ejemplo](ANALYST-EXAMPLE.md)

## Guía de comandos

Abre una terminal (por ejemplo, PowerShell) en la carpeta HAE-OS donde está **hae.mjs**. Copia un comando a la vez y pulsa Enter. En T3 Code, el cuadro de chat sirve para el mensaje de arriba.

### Comprobar que tienes Node.js

```sh
node --version
```

Muestra la versión del programa que ejecuta HAE-OS. Usa Node.js 22 o superior. Si Windows no reconoce el comando, comprueba la instalación de Node.js y vuelve a abrir la terminal.

### Comprobar que el planificador funciona

```sh
node --test hae.test.mjs
```

Ejecuta las pruebas automáticas del planificador. Comprueba que los perfiles se combinen en orden, funcionen por separado y rechacen entradas incorrectas. Busca **fail 0** al final para confirmar que ninguna prueba falló.

Sin Node.js puedes leer el [plan base](../profiles/base.md) y los [perfiles](../profiles/) directamente.

[Ejemplo de desarrollo web e IA](ANALYST-EXAMPLE.md)

### Guardar y subir cambios a GitHub

Desde la carpeta HAE-OS, ejecuta cada paso por separado. Antes de publicar, revisa los archivos y confirma que estás en la rama correcta.

1. `git status -sb` muestra la rama y los archivos pendientes. Para este flujo debes estar en **main**.
2. `git add README.md docs/COMANDOS.md` prepara los dos archivos de documentación para la siguiente versión. Ajusta la lista si solo quieres incluir algunos.
3. `git diff --cached` muestra exactamente qué vas a guardar. Si aparece información privada, detente. Pulsa **q** si necesitas salir del visor.
4. `git commit -m "Documentar comandos de HAE-OS"` guarda una versión local. Cambia el mensaje entre comillas para describir tu trabajo.
5. `git push origin main` sube los cambios guardados de la rama principal a GitHub. Si Git rechaza la subida, revisa el motivo antes de continuar.
6. `git pull --ff-only origin main` descarga cambios que ya están en GitHub y actualiza tu rama actual si puede hacerlo sin mezclar historiales. Úsalo en **main** cuando no tengas cambios pendientes y quieras actualizar tu copia.

## Verificar las reglas de un evento

En el chat de HAE-OS escribe «Usa $hackathon-analyst para revisar estas bases. Consulta fuentes oficiales, guarda la lista por evento y dime qué falta». Añade el enlace o archivo. El analista investiga y prepara datos. La herramienta local compara esos datos y genera la lista. No comprueba por sí sola que un enlace sea oficial.

Desde la carpeta HAE-OS puedes usar estos comandos:

| Comando | Qué hace |
|---|---|
| `node rules.mjs examples/nasa.json` | Reproduce el ejemplo histórico sin internet. Muestra el resumen y guarda reglas.md y estado.json en eventos/nasa-space-apps/2024/connected-earth/. Si cambia el informe, conserva la versión anterior de la lista. Para otro evento sustituye examples/nasa.json por su archivo preparado. |
| `node --test rules.test.mjs` | Comprueba los seis casos de gestión de reglas sin contactar con la NASA. Espera seis pruebas aprobadas. |
| `node --test hae.test.mjs rules.test.mjs` | Ejecuta también las tres pruebas del planificador. Espera nueve aprobadas. |
| `python tools/progress_check.py` | Con Python 3 instalado, ejecuta las verificaciones de progress.json y actualiza ese registro. Revisa los comandos de verificación antes de ejecutarlos. |

Guarda los avances como note y proof en los datos de entrada. Usa reviewed únicamente al revisar la evidencia. La lista se regenera, así que no edites directamente las filas. Mantén en privado tus archivos de evento. [Resultados de las pruebas](ANALYST-CHECKS.md).

## Simulación guiada con ASK

En el chat del proyecto escribe «Usa $hackathon-analyst y $ask para revisar estas bases» y añade el enlace. Al final de cada etapa el agente debe mostrarte el resultado, hacer una pregunta y esperar. Puedes avanzar, pedir cambios o pausar. Esta pausa depende de las instrucciones de Codex. Los comandos de terminal solo calculan resultados.

Desde HAE-OS, genera primero la lista de la NASA con el comando de la sección anterior.

| Comando | Para qué sirve |
|---|---|
| `node analyst.mjs eventos/nasa-space-apps/2024/connected-earth/estado.json examples/simulation.json` | Reproduce la decisión histórica de EarthTime con dos horas. Muestra opciones, fuentes, tareas y recortes sin cambiar archivos. Para otro reto usa su estado y una propuesta preparada por el analista. |
| `node --test analyst.test.mjs` | Verifica cuatro casos de elección, tiempo, evidencia y conflictos. |
| `node --test hae.test.mjs rules.test.mjs analyst.test.mjs` | Comprueba las trece pruebas del proyecto sin usar internet. |

El analista investiga y redacta las propuestas. El programa comprueba sus datos y calcula el tiempo. Una elección vacía (null) deja el plan en espera.

## Retomar un hackatón con el coordinador

En un chat nuevo del proyecto escribe «Usa $coordinator para retomar nasa-space-apps/2024/connected-earth». Si no existe una sesión guardada, verás la etapa inicial. El coordinador solo guarda sesiones que pasan por él. No importa chats antiguos de forma automática.

La memoria se guarda en eventos/<evento>/<año>/<categoria>/sesion.json, fuera de Git. Conserva autores, resultados, evidencia, límites, preguntas y decisiones. No incluyas secretos. Los nombres de etapa son Reglas, Ideas, Plan, Diseño, Construcción, Evaluación, Entrega y Cerrada.

### Comandos del coordinador

Desde HAE-OS en PowerShell. Son ejemplos para una sesión ficticia. Normalmente Codex ejecuta estos pasos por ti. Primero consulta el estado. Usa reunir solo si no hay una pregunta pendiente.

```powershell
node coordinator.mjs demo/2024/web ver
'[{"author":"Analista","result":"Comparar dos fechas","evidence":"Ejemplo ficticio","limits":"Sin datos reales"}]' | node coordinator.mjs demo/2024/web reunir
```

El primer comando lee sin modificar. El segundo guarda los aportes y abre una sola pregunta. Para marcar una contradicción añade el campo conflict con valor true. La respuesta incluye revision, un identificador único de esa pregunta. Reemplaza REVISION por el valor que viste y ejecuta **solo una** opción después de decidir.

```powershell
'"Continuar"' | node coordinator.mjs demo/2024/web aprobar REVISION
'"Cambiar fechas"' | node coordinator.mjs demo/2024/web ajustar REVISION
'"Volver luego"' | node coordinator.mjs demo/2024/web pausar REVISION
```

Aprobar avanza una etapa. Ajustar conserva la etapa para preparar otra propuesta. Pausar guarda la misma pregunta para retomarla. Las tres acciones registran la respuesta y renuevan el identificador. Al terminar se cierra la sesión local sin publicar nada. El programa confía en la acción que elige el coordinador.

- `node --test coordinator.test.mjs` ejecuta cinco pruebas temporales de memoria, decisiones y errores.
- `node --test hae.test.mjs rules.test.mjs analyst.test.mjs coordinator.test.mjs` comprueba las 18 pruebas del proyecto.

## Atajos de terminal

En la raíz del proyecto, con Node.js 22 o superior, usa `node hae web` para ver las pruebas de interfaz, `node hae ia` para evaluar el modelo o `node hae web ia` para combinar ambas listas. Solo imprimen texto. Para compatibilidad, `node hae.mjs init web ai-ml` muestra las mismas listas combinadas. También se acepta `ai` como alias de `ia`. El perfil de dispositivos se retiró. Los ejemplos anteriores se conservan en el [archivo histórico](archivo/DEMO.md).

## Mensajes del chat

Los atajos son mensajes que interpreta Codex cuando llegan al chat de HAE-OS. No registran comandos nativos ni funcionan en PowerShell. Si la aplicación captura la barra inicial, usa el prefijo HAE como en estos ejemplos. En T3 Code, si no aparece `$hae`, busca **Restart agent session** en la paleta de comandos ([guía de T3 Code](https://github.com/pingdotgg/t3code/blob/main/docs/user/composer.md)).

| Mensaje | Alternativa | Resultado |
|---|---|---|
| HAE /start | Empezar | Elegir web, IA o ambas. Puedes añadir web, ia o web ia para elegir directamente. |
| HAE /analyze | Analizar bases | Revisar reglas y guardar la lista local. |
| HAE /ideas | Proponer ideas | Comparar propuestas del analista. |
| HAE /plan | Hacer un plan | Distribuir el tiempo disponible. |
| HAE /build | Construir | Editar el proyecto solo con el diseño aprobado. |
| HAE /review | Revisar | Evaluar el prototipo y explicar resultados. |
| HAE /pitch | Preparar presentación | Redactar una presentación sin enviarla. |
| HAE /resume | Retomar | Leer el estado guardado y recuperar la pregunta. |

En la terminal del proyecto, `node chat.mjs "Empezar web con IA"` muestra la interpretación del mensaje sin ejecutar acciones. `node --test chat.test.mjs` verifica las equivalencias. `node --test` ejecuta toda la suite del proyecto.
