# Práctica del analista · Chrome Built-in AI Challenge 2024

**Convocatoria cerrada.** Análisis histórico de las [bases oficiales](https://googlechromeai.devpost.com/rules). El [anuncio de Chrome](https://developer.chrome.com/blog/ai-challenge) confirma el cierre. Este ejemplo sirve para aprender a leer una convocatoria.

## Filtros antes de puntuar

- **§§2 y 5.** Había requisitos de mayoría de edad y residencia, con condiciones específicas por territorio. El plazo de proyectos terminó el 3 de diciembre de 2024 a las 23:45 del Pacífico. El 31 de diciembre correspondía a comentarios sobre las API.
- **§6.** La aplicación web o extensión debía crearse durante el concurso y emplear al menos una API de IA integrada en Chrome. Una llamada exclusiva a un servicio externo no demostraría ese requisito. El uso de asistentes para programar y de simulaciones no queda aclarado en los apartados revisados.
- **§6.** Se pedían descripción y video en inglés, problema, funciones y API utilizadas, video público en YouTube o Vimeo, repositorio público de GitHub con licencia abierta y acceso funcional gratuito para el jurado. Duración inferior a tres minutos e instrucciones de prueba eran recomendaciones. Los comentarios técnicos eran opcionales.
- **§7.** Primero se comprobaba la pertinencia del proyecto y el uso de la tecnología. Después se evaluaban cinco criterios con igual peso (20 % cada uno por cálculo). El propósito decidía el desempate.

## Estrategia propuesta para practicar

Una persona selecciona un aviso escolar y obtiene un resumen junto al original. La demo permite comprobar un dato importante sin cambiar de pestaña.

| Criterio del §7 | Qué mostrar |
| --- | --- |
| Propósito | Una persona encuentra la fecha de entrega en dos avisos diferentes. |
| Funcionalidad | Probar avisos de una escuela y de un club. |
| Contenido | Resaltar la fecha en el texto original. |
| Experiencia de uso | Llegar al resultado con una acción y poder volver al original. |
| Ejecución técnica | Identificar la API integrada que produjo el resumen y mostrar qué sucede si falta. |

**Prueba propuesta.** Si el aviso dice 12 de mayo, el resumen debe conservar esa fecha. Si no hay fecha, no debe inventarla. Si la API falla, conservar el texto y avisar. Recortar primero el resaltado.

**Alternativa.** Reescribir un aviso difícil en lenguaje sencillo. Aprobar solo si conserva fecha y lugar. Esta opción prioriza comprensión y permite comparar los dos textos. Ninguna de las dos demos se ha implementado.

## Pregunta de planificación de ejemplo

¿Qué quieres practicar primero?

1. Resumir avisos (recomendado porque puedes comprobar la fecha de inmediato).
2. Simplificar textos (útil si quieres evaluar la comprensión con otra persona).

La elección queda pendiente. Esta práctica no requiere enviar nada al concurso.
