const frutas = [
  { nombre: "Manzana", precio: 3, cantidad: 2 },
  { nombre: "Plátano", precio: 1, cantidad: 4 },
];
const verduras = [{ nombre: "Zanahoria", precio: 2, cantidad: 3 }];
const compras = [...frutas, ...verduras];

const calcularSubtotal = ({ precio, cantidad }) => precio * cantidad;
const describirCompra = ({ nombre, cantidad }, subtotal) =>
  `${nombre} × ${cantidad} = Bs ${subtotal}`;

let total = 0;
const lineas = [];
for (const producto of compras) {
  const subtotal = calcularSubtotal(producto);
  total += subtotal;
  lineas.push(describirCompra(producto, subtotal));
}
lineas.push(`Total de la compra = Bs ${total}`);
const resultado = lineas.join("\n");
console.log(resultado);
document.querySelector("#resultado").textContent = resultado;
