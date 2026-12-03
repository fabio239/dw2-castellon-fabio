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
