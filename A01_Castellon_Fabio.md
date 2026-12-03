# Actividad 01 · JavaScript moderno ES6+

**Estudiante:** Castellon Fabio  
**Repositorio:** [dw2-castellon-fabio](https://github.com/fabio239/dw2-castellon-fabio)

## Checklist

- [x] Repositorio público dw2-castellon-fabio
- [x] const / let
- [x] 2 o más arrow functions
- [x] Template literals
- [x] Destructuring de un objeto
- [x] Spread para unir dos arrays

## Código principal

```js
// Actividad 01 · JavaScript moderno ES6+
const materia = "Diseño Web II";
const estudiante = { nombre: "Fabio", apellido: "Castellon" };
const { nombre, apellido } = estudiante;

// Notas de ejemplo para probar el cálculo.
const practicas = [80, 94];
const evaluaciones = [90];
const notas = [...practicas, ...evaluaciones];

const saludar = (persona) => `Hola, ${persona}. Bienvenido a ${materia}.`;
const calcularPromedio = (valores) => {
  let suma = 0;
  for (const valor of valores) {
    suma += valor;
  }
  return suma / valores.length;
};

const promedio = calcularPromedio(notas);
const mensajes = [
  saludar(`${nombre} ${apellido}`),
  `Estudiante: ${apellido} ${nombre} | Materia: ${materia}`,
  `Notas de ejemplo: ${notas.join(", ")}`,
  `Promedio: ${promedio.toFixed(2)}`,
  `Resultado: ${promedio >= 51 ? "Aprobado" : "Reprobado"}`,
];

for (const mensaje of mensajes) {
  console.log(mensaje);
}
document.querySelector("#resultado").textContent = mensajes.join("\n");
```

## Captura

![Consola con el promedio de Fabio Castellon](a1-es6/captura.png)

## Explicación

Guardé mi nombre y apellido en un objeto y usé destructuring para preparar el saludo.  
Con spread uní las notas de prácticas y evaluaciones en un solo array.  
Escribí dos funciones flecha: una para saludar y otra para sumar las notas y calcular el promedio.  
Aprendí a usar template literals para mostrar el promedio y el resultado en la consola.
