# Refinamiento visual y README

## Intención

Hacer que el espacio de enfoque se sienta más editorial y menos como una interfaz
generada: eliminar copy prescindible, dar aire al encabezado y reforzar la jerarquía
de la cuadrícula sin modificar sus herramientas ni sus cuatro temas.

## Objetivos

- Sustituir el README de plantilla por una presentación clara del proyecto, sus
  funcionalidades y sus comandos locales.
- Eliminar el nombre de la app del encabezado, el texto “Tu mesa, a tu ritmo” y el
  estado inicial “Se guarda solo”.
- Mejorar la lectura visual mediante un encabezado compacto, proporciones de cards,
  espaciado y detalles de borde/sombra coherentes con cada tema.

## No objetivos

- No cambiar la funcionalidad del temporizador, notas, objetivos, audio o persistencia.
- No rediseñar la estructura bento ni sustituir las tipografías o temas existentes.
- No añadir dependencias.

## Enfoques considerados

1. **Refinamiento sobrio — elegido.** Conserva la estructura y los temas existentes,
   pero deja que la interfaz y sus herramientas sean la identidad. Es el menor cambio
   con la mayor mejora de calidad percibida.
2. **Rediseño integral.** Cambiaría la composición y el lenguaje de las superficies.
   Se descarta porque ampliaría el alcance y perdería decisiones ya establecidas en
   el producto.

## Diseño propuesto

- El encabezado conserva el símbolo como detalle de orientación, elimina bloque de
  marca y etiqueta en vivo, y da protagonismo al selector de ambiente.
- La cuadrícula recibe un ritmo de espaciado más intencional y cards con acabados
  discretos —bordes, sombras y contraste— definidos por los tokens de tema.
- Los estados persistentes de notas solo comunican acción, éxito o error; no incluyen
  promesas genéricas de producto.
- El README usa español y documenta propósito, funciones principales, stack y comandos
  `npm`.

## Validación

- Ejecutar `npm run lint` y `npm run build`.
- Revisar escritorio y móvil para confirmar que el encabezado compacto mantiene
  controles accesibles y que la cuadrícula no pierde legibilidad.
