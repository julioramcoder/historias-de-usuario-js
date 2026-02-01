// Configuración API
const apiBaseUrl = "http://localhost:3000/products";
const storageKey = "productsApp.products";

// DOM
const productForm = document.querySelector("#productForm");
const nameInput = document.querySelector("#nameInput");
const priceInput = document.querySelector("#priceInput");
const descInput = document.querySelector("#descInput");
const productList = document.querySelector("#productList");
const messageBox = document.querySelector("#messageBox");

const promptAddBtn = document.querySelector("#promptAddBtn");
const syncGetBtn = document.querySelector("#syncGetBtn");
const syncPushBtn = document.querySelector("#syncPushBtn");

// Estado global
let products = [];

// Mensajes
function showMessage(text, type) {
  messageBox.textContent = text;
}

// LocalStorage
function saveStorage() {
  localStorage.setItem(storageKey, JSON.stringify(products));
}

function loadStorage() {
  const data = localStorage.getItem(storageKey);
  products = data ? JSON.parse(data) : [];
}

// Render DOM
function renderProducts() {
  productList.innerHTML = "";

  products.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = `${p.name} - $${p.price}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";

    deleteBtn.addEventListener("click", () => {
      products = products.filter((x) => x.id !== p.id);
      saveStorage();
      renderProducts();
    });

    li.appendChild(deleteBtn);
    productList.appendChild(li);
  });
}

// Agregar producto
productForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const price = priceInput.value.trim();

  if (!name || price <= 0) {
    showMessage("Datos inválidos");
    return;
  }

  const newProduct = {
    id: Date.now(),
    name,
    price,
    description: descInput.value.trim(),
  };

  products.push(newProduct);
  saveStorage();
  renderProducts();
  showMessage("Agregado");
});

// Prompt
promptAddBtn.addEventListener("click", () => {
  const name = prompt("Nombre:");
  const price = prompt("Precio:");

  if (!name || price <= 0) return;

  products.push({
    id: Date.now(),
    name,
    price,
    description: "",
  });

  saveStorage();
  renderProducts();
});

// GET API
async function getApi() {
  try {
    const res = await fetch(apiBaseUrl);
    const data = await res.json();
    console.log("GET:", data);
  } catch (err) {
    console.log("Error GET:", err);
  }
}

// POST API
async function postApi() {
  try {
    for (const p of products) {
      await fetch(apiBaseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p),
      });
    }
    console.log("POST exitoso");
  } catch (err) {
    console.log("Error POST:", err);
  }
}

syncGetBtn.addEventListener("click", getApi);
syncPushBtn.addEventListener("click", postApi);

// Inicio
loadStorage();
renderProducts();

