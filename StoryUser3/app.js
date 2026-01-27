
"use strict";

/* =========================
   TASK 2: Selección e inspección
   - Usamos al menos 2 métodos de selección: getElementById y querySelector
========================= */

// getElementById
const inputNota = document.getElementById("inputNota");
const btnAgregar = document.getElementById("btnAgregar");

// querySelector
const ulLista = document.querySelector("#listaNotas");

// Logs para confirmar que existen
console.log("Referencias DOM:", { inputNota, btnAgregar, ulLista });

/* =========================
   TASK 5: Persistencia
   - Arreglo en memoria
========================= */
let notas = [];


function guardarEnLocalStorage() {
  localStorage.setItem("notas", JSON.stringify(notas));
  console.log(" Guardado en Local Storage. Total notas:", notas.length);
}

/**
 * Crea un <li> (con botón Eliminar) y lo inserta al <ul>.
 * TASK 3: appendChild + textContent
 * TASK 4: removeChild
 */
function renderizarNota(texto) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.className = "nota-texto";
  span.textContent = texto; // (criterio) modificar contenido con textContent

  const btnEliminar = document.createElement("button");
  btnEliminar.type = "button";
  btnEliminar.textContent = "Eliminar";


  // TASK 4: Eliminar notas del DOM


  btnEliminar.addEventListener("click", () => {
    // Quitamos del DOM usando removeChild desde la <ul>
    ulLista.removeChild(li);

    // Quitamos del arreglo en memoria (primera coincidencia)
    const idx = notas.indexOf(texto);
    if (idx !== -1) notas.splice(idx, 1);

    guardarEnLocalStorage();
    console.log(" Nota eliminada:", texto);
  });

  li.appendChild(span);
  li.appendChild(btnEliminar);
  ulLista.appendChild(li);
}

/**
 * Renderiza todas las notas del arreglo (útil al cargar desde Local Storage).
 */
function renderizarTodas() {
  // Limpiar la lista actual por si acaso
  ulLista.textContent = "";

  for (const nota of notas) {
    renderizarNota(nota);
  }
}

/* =========================
   TASK 3: Agregar notas al DOM (click en Agregar)
========================= */

btnAgregar.addEventListener("click", () => {
  const texto = inputNota.value.trim();

  // Validación input no vacío
  if (texto === "") {
    console.log(" Input vacío: no se agregó nada.");
    alert("Por favor escribe una nota antes de agregar.");
    inputNota.focus();
    return;
  }

  // Actualizar arreglo en memoria
  notas.push(texto);

  // Insertar al DOM
  renderizarNota(texto);

  // Persistir
  guardarEnLocalStorage();

  // Limpia y enfoca
  inputNota.value = "";
  inputNota.focus();

  console.log("➕ Nota agregada:", texto);
});

/* =========================
   TASK 5 (parte 2): Al cargar la página, recuperar y renderizar
========================= */
(function init() {
  const guardadas = localStorage.getItem("notas");

  if (guardadas) {
    try {
      const parsed = JSON.parse(guardadas);
      if (Array.isArray(parsed)) {
        notas = parsed;
      }
    } catch (e) {
      console.log(" Error al parsear Local Storage:", e);
      notas = [];
    }
  }

  renderizarTodas();
  console.log(" Notas cargadas:", notas.length);
})();