// Ejercicio 2: una función que calcula un precio
// precio = metros * tarifa por metro, con un mínimo
function calcularPrecio(metros, tarifaPorMetro, minimo) {
  if (metros <= 0) return minimo;
  return Math.max(metros * tarifaPorMetro, minimo);
}

console.log(calcularPrecio(50, 1.5, 40)); // 75
console.log(calcularPrecio(10, 1.5, 40)); // 40 (mínimo)
console.log(calcularPrecio(0, 1.5, 40));  // 40
