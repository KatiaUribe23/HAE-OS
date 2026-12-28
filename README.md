# HAE-OS

A personal hackathon toolkit for Codex and T3 Code. Start with a judging criterion, choose a visible result and rehearse it before adding features.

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
