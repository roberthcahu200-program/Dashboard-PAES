# Anillo de progreso — ponderación estratégica

Visualización interactiva del avance de estudio por materia. Cada sector del anillo tiene un ángulo fijo según su ponderación estratégica, y se rellena de color proporcionalmente a los temas aprendidos.

## Uso

Abre `index.html` en el navegador. No requiere build ni dependencias.

- Escribe la cantidad de temas aprendidos en cada campo numérico.
- Pasa el cursor sobre el anillo para ver el nombre, la ponderación y el avance de cada área en un tooltip.
- El número central muestra el avance total ponderado.

## Editar las métricas

Las materias, totales de temas y ponderaciones son fijas y se definen en `script.js`, en el arreglo `data`:

```js
const data = [
  { name: 'Matemática M1', total: 16, weight: 35, color: '#33d1ff', learned: 0 },
  ...
];
```

Cambia `total`, `weight` o agrega/quita objetos para ajustar tus propias materias.

## Estructura

- `index.html` — estructura de la página
- `style.css` — estilo oscuro/tecnológico
- `script.js` — dibujo del anillo en SVG y lógica interactiva
