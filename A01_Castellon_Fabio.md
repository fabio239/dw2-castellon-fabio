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
```

## Captura

![Lista de compras con sus subtotales y un total de Bs 16](a1-es6/captura.png)

## Explicación

Uní las listas de frutas y verduras con spread para recorrer toda la compra en un solo bucle.  
Usé destructuring para extraer el precio y la cantidad que necesita la función de subtotal.  
Al sumar cada subtotal, entendí por qué el acumulador se declara con `let`.  
Con los template literals pude mostrar en la consola cuánto cuesta cada producto de la lista.
