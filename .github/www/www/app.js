const MENU = [
  { id: 1, name: "ข้าวกะเพราหมูกรอบ", cat: "food", price: 65 },
  { id: 2, name: "ข้าวผัดต้มยำกุ้ง", cat: "food", price: 75 },
  { id: 3, name: "อเมริกาโน่เย็น", cat: "drink", price: 50 },
  { id: 4, name: "ชาไทยนมสด", cat: "drink", price: 45 }
];

let cart = [];
let currentCat = "all";

function renderMenu() {
  const el = document.getElementById("menu-list");
  const list = MENU.filter(m => currentCat === "all" || m.cat === currentCat);
  el.innerHTML = list.map(item => `
    <div class="card">
      <div><strong>${item.name}</strong></div>
      <div class="price">${item.price} บาท</div>
      <button onclick="addToCart(${item.id})">+ เพิ่มลงตะกร้า</button>
    </div>
  `).join("");
}

function addToCart(id) {
  const item = MENU.find(m => m.id === id);
  const found = cart.find(c => c.id === id);
  if (found) found.qty += 1;
  else cart.push({ ...item, qty: 1 });
  renderCart();
}

function renderCart() {
  const listEl = document.getElementById("cart-items");
  const countEl = document.getElementById("cart-count");
  const totalEl = document.getElementById("cart-total");

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.qty * i.price, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = totalPrice;
  listEl.innerHTML = cart.map(i => `<li>${i.name} x${i.qty} (${i.price * i.qty} บ.)</li>`).join("");
}

document.querySelectorAll(".tabs button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCat = btn.dataset.cat;
    renderMenu();
  });
});

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (!cart.length) return alert("ยังไม่ได้เลือกเมนูครับ");
  const total = cart.reduce((s, i) => s + i.qty * i.price, 0);
  alert(`ส่งออเดอร์ FlashPlate4 เรียบร้อย ยอดรวม ${total} บาท`);
  cart = [];
  renderCart();
});

renderMenu();
renderCart();
