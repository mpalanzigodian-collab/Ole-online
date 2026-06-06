// FILE: app.js
// DESCRIPTION: Handles business listing, store loading, and WhatsApp ordering (no database)

let businesses = JSON.parse(localStorage.getItem("biz")) || [];

// ---------------- HOME PAGE ----------------
if (document.getElementById("businessList")) {

  const list = document.getElementById("businessList");

  businesses.forEach(b => {
    list.innerHTML += `
      <div class="card">
        <h3>${b.name}</h3>
        <button onclick="openStore('${b.id}')">Open Store</button>
      </div>
    `;
  });
}

function openStore(id) {
  window.location.href = "store.html?id=" + id;
}

// ---------------- STORE PAGE ----------------
if (document.getElementById("products")) {

  const id = new URLSearchParams(window.location.search).get("id");

  const biz = businesses.find(b => b.id == id);

  const container = document.getElementById("products");

  biz.products.forEach(p => {

    container.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>Tsh ${p.price}</p>

        <button onclick="order('${p.name}','${p.price}','${biz.phone}')">
          Order on WhatsApp
        </button>
      </div>
    `;
  });
}

// ---------------- WHATSAPP ENGINE ----------------
function order(name, price, phone) {

  const msg =
`🧾 ORDER
Product: ${name}
Price: Tsh ${price}

Please confirm.`;

  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`
  );
}