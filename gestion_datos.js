

// gestion_datos.js
// Objetivo: Practicar objetos, Sets y Maps para organizar y manipular datos eficientemente.

// ==============================
// TASK 1: Creación de productos
// ==============================

// Productos como objetos individuales
const product1 = {
  id: 1,
  nombre: "bottle",
  precio: 15,
};

const product2 = {
  id: 2,
  nombre: "mouse",
  precio: 20,
};

const product3 = {
  id: 3,
  nombre: "keyboard",
  precio: 30,
};

// Consolidamos los productos en una estructura tipo "objeto" (catálogo)
// Nota: la clave es solo para organizarlos; el id interno sigue siendo la clave única del producto.
const productos = {
  product1,
  product2,
  product3,
};

// =====================================
// TASK 5 (parte): Validación de productos
// =====================================

/**
 * Valida que un producto tenga:
 * - id: número entero > 0
 * - nombre: string no vacío
 * - precio: número > 0
 */
function validarProducto(producto) {
  if (!producto || typeof producto !== "object") return false;

  const { id, nombre, precio } = producto;

  const idValido = Number.isInteger(id) && id > 0;
  const nombreValido = typeof nombre === "string" && nombre.trim().length > 0;
  const precioValido = typeof precio === "number" && Number.isFinite(precio) && precio > 0;

  return idValido && nombreValido && precioValido;
}

/**
 * Valida todos los productos del catálogo y reporta errores en consola.
 */
function validarCatalogo(catalogo) {
  let todoOk = true;

  for (const key in catalogo) {
    const producto = catalogo[key];
    const esValido = validarProducto(producto);

    if (!esValido) {
      todoOk = false;
      console.error(`❌ Producto inválido en "${key}":`, producto);
    }
  }

  return todoOk;
}

// ==============================
// TASK 2: Uso de Set en JavaScript
// ==============================

let numeros = [1, 2, 3, 4, 2, 2, 6, 6, 6, 0, 0, 9, 90, 34, 56, 1, 7];

// Creamos el Set para eliminar duplicados automáticamente
const misNumeros = new Set(numeros);
console.log("✅ Set sin duplicados:", misNumeros);

// Agregamos un nuevo número
misNumeros.add(10000);
console.log("➕ Set después de add(10000):", misNumeros);

// Verificamos si existe un número específico
const existe17 = misNumeros.has(17);
console.log("🔎 ¿Existe 17 en el Set?:", existe17);

// Eliminamos un número (ejemplo: 90)
const borrado90 = misNumeros.delete(90);
console.log("🗑️ ¿Se borró 90?:", borrado90);
console.log("✅ Set después de delete(90):", misNumeros);

// Recorremos el Set con for...of
console.log("🔁 Recorriendo Set con for...of:");
for (const valor of misNumeros) {
  console.log("  -", valor);
}

// ==============================
// TASK 3: Creación de un Map
// ==============================

// Map: categoría (clave) => nombre del producto (valor)
const categorias = new Map();
categorias.set("hogar", product1.nombre);
categorias.set("computacion", product2.nombre);
categorias.set("computacion_perifericos", product3.nombre);

// ==============================
// TASK 4: Iteración de estructuras
// ==============================

// 4.1 for...in para listar propiedades/valores del objeto "productos"
console.log("\n📦 Catálogo productos (for...in):");
for (const key in productos) {
  console.log(`- ${key}:`, productos[key]);
}

// 4.2 Object.keys(), Object.values(), Object.entries()
console.log("\n🧾 Object.keys(productos):", Object.keys(productos));
console.log("🧾 Object.values(productos):", Object.values(productos));
console.log("🧾 Object.entries(productos):", Object.entries(productos));

// 4.3 forEach() para recorrer el Map
console.log("\n🗂️ Categorías y productos (Map con forEach):");
categorias.forEach((valor, clave) => {
  console.log(`- Categoría "${clave}" => Producto "${valor}"`);
});

// =====================================
// TASK 5: Pruebas finales solicitadas
// =====================================

console.log("\n==============================");
console.log("✅ PRUEBAS / RESULTADOS FINALES");
console.log("==============================");

// 1) Lista completa de productos (objeto)
console.log("\n1) Lista completa de productos (objeto):");
console.log(productos);

// 2) Lista de productos únicos (Set) -> aquí usamos el Set de números (según tarea)
console.log("\n2) Lista de números únicos (Set):");
console.log(misNumeros);

// 3) Categorías y nombres de productos (Map)
console.log("\n3) Categorías y nombres de productos (Map):");
console.log(categorias);

// Validación del catálogo
console.log("\n🔐 Validación del catálogo:");
const catalogoValido = validarCatalogo(productos);
console.log("¿Catálogo válido?:", catalogoValido ? "✅ Sí" : "❌ No");

// Extra (opcional): mostrar solo productos válidos
console.log("\n✅ Productos válidos:");
for (const [key, producto] of Object.entries(productos)) {
  if (validarProducto(producto)) console.log(`- ${key}:`, producto);
}