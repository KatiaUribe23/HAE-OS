# Evaluación de reglas

La comprobación inicial falló porque faltaba el módulo. Las pruebas de rules.test.mjs usan datos preparados. Verifican la comparación y el informe, no la navegación autónoma de un chat nuevo.

| Caso | Resultado esperado y observado |
|---|---|
| NASA | El ejemplo identifica una edición cerrada, distingue web opcional de requisitos y deja los pesos sin confirmar. |
| A | La aclaración de 90 segundos aparece y el límite de otra edición queda fuera. |
| B | Se muestran las dos horas incompatibles y se propone consultar al organizador. |
| C | El documento inaccesible queda pendiente sin una cita inventada. |
| D | Solo se marca cumplido tras revisar la evidencia. Se corrigió el cambio prematuro de estado. |
| E | Repetir conserva la nota y no duplica filas. Cambiar la regla exige revisión. No se mezcla el estado de otra edición. |

Fuente de la práctica: extracto indexado de [Details](https://www.spaceappschallenge.org/nasa-space-apps-2024/challenges/imagine-our-connected-earth/) y [anuncio de ganadores](https://www.nasa.gov/learning-resources/stem-engagement-at-nasa/nasa-international-space-apps-challenge-announces-2024-global-winners/). No se pudo abrir la ficha completa. A–E son simulaciones. La comparación depende de que el analista agrupe el mismo requisito y normalice los valores equivalentes. Falta probar la invocación desde un chat nuevo de T3 Code.
