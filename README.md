# HAE-OS

A personal hackathon toolkit for Codex and T3 Code. Start with a judging criterion, choose a visible result and rehearse it before adding features.

## Analizar un hackatón con Codex

Abre HAE-OS en Codex o T3 Code. Copia uno de estos mensajes en el chat. Adjunta las bases o pega el enlace oficial.

- **Para entender las reglas:** «Usa $hackathon-analyst para analizar las bases adjuntas. Dime qué es obligatorio, cómo puntúan y qué riesgos hay».
- **Para decidir qué construir:** «Usa $hackathon-analyst y $ask con estas bases. Hazme preguntas con opciones y recomienda una antes de planear».
- **Para practicar sin archivos:** «Lee docs/ANALYST-EXAMPLE.md y usa $ask para guiarme en esta práctica histórica».

El análisis devuelve un informe en español. La entrevista solo pregunta por decisiones pendientes. Estos mensajes no envían una candidatura. Si el selector no muestra la habilidad, abre un chat nuevo en el proyecto o escribe «Lee .agents/skills/hackathon-analyst/SKILL.md y sigue sus instrucciones». La habilidad ask se instala por separado en cada equipo.

[Ver un análisis de ejemplo](docs/ANALYST-EXAMPLE.md)

## First run

Open this folder in T3 Code and ask in Spanish:

> Lee AGENTS.md. Usa los perfiles ai-ml e iot. El reto es detectar fallas en un sensor. Tenemos seis horas. Propón una demo y espera mi decisión.

## Guía de comandos

Abre una terminal (por ejemplo, PowerShell) en la carpeta HAE-OS donde está **hae.mjs**. Copia un comando a la vez y pulsa Enter. En T3 Code, el cuadro de chat sirve para el mensaje de arriba.

### 1. Comprobar que tienes Node.js

```sh
node --version
```

Muestra la versión del programa que ejecuta HAE-OS. Usa Node.js 22 o superior. Si Windows no reconoce el comando, comprueba la instalación de Node.js y vuelve a abrir la terminal.

### 2. Preparar una demo

`node` ejecuta el archivo `hae.mjs`. La instrucción `init` muestra un plan base seguido de los perfiles que elijas. Incluye al menos uno. El plan aparece en pantalla. No crea archivos, consume créditos de IA ni conecta dispositivos.

| Comando para copiar | Para qué sirve |
| --- | --- |
| `node hae.mjs init ai-ml` | Prepara pruebas para comprobar si la IA usa la fuente correcta y reconoce cuándo falta información. |
| `node hae.mjs init web` | Prepara una prueba de la interfaz y del aviso que verá la persona si se pierde la conexión. |
| `node hae.mjs init iot` | Planifica pruebas de un dispositivo con datos simulados, datos reales y una desconexión. |
| `node hae.mjs init ai-ml iot` | Combina IA y dispositivos. Úsalo si tu demo explica los datos de un sensor. |
| `node hae.mjs init iot ai-ml` | Muestra primero las pruebas del dispositivo, como en el [ejemplo de seis horas](docs/DEMO.md). |
| `node hae.mjs init ai-ml web iot` | Reúne los tres perfiles para una aplicación web que interpreta datos de sensores con IA. |

Puedes combinar perfiles en cualquier orden. Si repites uno, aparece una sola vez. Si ves **Uso:** en vez del plan, revisa que hayas incluido al menos un perfil y escrito su nombre exactamente como aparece en la tabla.

### 3. Comprobar que el planificador funciona

```sh
node --test hae.test.mjs
```

Ejecuta las pruebas automáticas del planificador. Comprueba que los perfiles se combinen en orden, funcionen por separado y rechacen entradas incorrectas. Busca **fail 0** al final para confirmar que ninguna prueba falló.

Sin Node.js puedes leer el [plan base](profiles/base.md) y los [perfiles](profiles/) directamente.

[Winner research](docs/RESEARCH.md) · [Worked example](docs/DEMO.md)

### 4. Guardar y subir cambios a GitHub

Desde la carpeta HAE-OS, ejecuta cada paso por separado. Antes de publicar, revisa los archivos y confirma que estás en la rama correcta.

1. `git status -sb` muestra la rama y los archivos pendientes. Para este flujo debes estar en **main**.
2. `git add README.md AGENTS.md docs profiles hae.mjs hae.test.mjs` prepara estos archivos y el contenido de ambas carpetas para la siguiente versión. Ajusta la lista si solo quieres incluir algunos.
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

Guarda los avances como note y proof en los datos de entrada. Usa reviewed únicamente al revisar la evidencia. La lista se regenera, así que no edites directamente las filas. Mantén en privado tus archivos de evento. [Resultados de las pruebas](docs/ANALYST-CHECKS.md).

## Simulación guiada con ASK

En el chat del proyecto escribe «Usa $hackathon-analyst y $ask para revisar estas bases» y añade el enlace. Al final de cada etapa el agente debe mostrarte el resultado, hacer una pregunta y esperar. Puedes avanzar, pedir cambios o pausar. Esta pausa depende de las instrucciones de Codex. Los comandos de terminal solo calculan resultados.

Desde HAE-OS, genera primero la lista de la NASA con el comando de la sección anterior.

| Comando | Para qué sirve |
|---|---|
| `node analyst.mjs eventos/nasa-space-apps/2024/connected-earth/estado.json examples/simulation.json` | Reproduce la decisión histórica de EarthTime con dos horas. Muestra opciones, fuentes, tareas y recortes sin cambiar archivos. Para otro reto usa su estado y una propuesta preparada por el analista. |
| `node --test analyst.test.mjs` | Verifica cuatro casos de elección, tiempo, evidencia y conflictos. |
| `node --test hae.test.mjs rules.test.mjs analyst.test.mjs` | Comprueba las trece pruebas del proyecto sin usar internet. |

El analista investiga y redacta las propuestas. El programa comprueba sus datos y calcula el tiempo. Una elección vacía (null) deja el plan en espera.
