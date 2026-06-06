// FILE: admin.js
// DESCRIPTION: Handles creation of businesses + products using LocalStorage (no backend)

let businesses = JSON.parse(localStorage.getItem("biz")) || [];

function addBusiness() {
  const name = document.getElementById("bizName").value;
  const phone = document.getElementById("bizPhone").value;

  businesses.push({
    id: Date.now(),
    name,
    phone,
    products: []
  });

  localStorage.setItem("biz", JSON.stringify(businesses));

  render();
}

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  businesses.forEach(b => {
    list.innerHTML += `
      <div class="card">
        <h3>${b.name}</h3>
        <p>${b.phone}</p>

        <button onclick="addProduct(${b.id})">Add Product</button>
      </div>
    `;
  });
}

function addProduct(id) {
  const name = prompt("Product name");
  const price = prompt("Price");

  let biz = businesses.find(b => b.id == id);

  biz.products.push({ name, price });

  localStorage.setItem("biz", JSON.stringify(businesses));

  alert("Product added!");
}

render();