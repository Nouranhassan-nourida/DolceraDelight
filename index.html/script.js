let cart = JSON.parse(localStorage.getItem("cart")) || [];

function change(name, price, delta) {
  let item = cart.find(i => i.name === name);
  if (!item && delta > 0) cart.push({ name, price, qty: 1 });
  else if (item) {
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.qty > 0);
  }
  save();
}

function removeItem(name){
  cart = cart.filter(i => i.name !== name);
  save();
}

function save(){
  localStorage.setItem("cart", JSON.stringify(cart));
  updateBadge();
}

function updateBadge(){
  const badge = document.getElementById("badge");
  if(badge){
    badge.innerText = cart.reduce((a,b)=>a+b.qty,0);
  }
}

function renderCart(){
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");
  if(!container) return;

  let total = 0;
  container.innerHTML = "";

  cart.forEach(i=>{
    total += i.price * i.qty;
    container.innerHTML += `
      <div>
        ${i.name} (x${i.qty})
        <strong>$${i.price*i.qty}</strong>
        <span onclick="removeItem('${i.name}')" style="cursor:pointer">🗑</span>
      </div>`;
  });

  totalEl.innerText = "Total: $" + total;
}

updateBadge();
document.querySelectorAll("a").forEach(link => {
  if (link.href && link.origin === location.origin) {
    link.addEventListener("click", e => {
      e.preventDefault();
      document.body.classList.add("page-exit");
      setTimeout(() => {
        window.location.href = link.href;
      }, 350);
    });
  }
});
