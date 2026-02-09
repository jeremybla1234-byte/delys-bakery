/* cart.js */
function renderCart(){
  const products = getProducts();
  const map = Object.fromEntries(products.map(p=>[p.id,p]));
  const cart = getCart();
  const wrap = $("cartList");
  wrap.innerHTML = "";

  if(!cart.length){
    wrap.innerHTML = `<div class="notice">Tu carrito está vacío. Ve al <a href="catalog.html">catálogo</a> y añade productos.</div>`;
  } else {
    cart.forEach(line=>{
      const p = map[line.id];
      if(!p) return;
      const row = document.createElement("div");
      row.className = "itemRow";
      const priceTxt = (p.priceLabel && p.priceLabel.toLowerCase()==="consultar") ? "Consultar" : formatMoney(p.price);
      row.innerHTML = `
        <div class="thumb"><img src="${p.img}" alt="${p.name}"></div>
        <div>
          <div style="font-weight:800; font-size:13px">${p.name}</div>
          <div class="small">${priceTxt}</div>
        </div>
        <div class="qty">
          <button class="btn" data-dec="${p.id}">-</button>
          <b>${line.qty||0}</b>
          <button class="btn btnPrimary" data-inc="${p.id}">+</button>
          <button class="btn btnDanger" data-del="${p.id}">✕</button>
        </div>
      `;
      wrap.appendChild(row);
    });
  }

  // totals
  const total = cartTotal();
  $("subtotal").textContent = cart.length ? formatMoney(total) : "Consultar";

  // handlers
  wrap.querySelectorAll("[data-inc]").forEach(b=>b.addEventListener("click", ()=>chgQty(b.dataset.inc, +1)));
  wrap.querySelectorAll("[data-dec]").forEach(b=>b.addEventListener("click", ()=>chgQty(b.dataset.dec, -1)));
  wrap.querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click", ()=>delLine(b.dataset.del)));
}

function chgQty(id, delta){
  const cart = getCart();
  const idx = cart.findIndex(i=>i.id===id);
  if(idx<0) return;
  cart[idx].qty = Math.max(0, (cart[idx].qty||0) + delta);
  if(cart[idx].qty===0) cart.splice(idx,1);
  setCart(cart);
  updateCartBadge();
  renderCart();
}

function delLine(id){
  const cart = getCart().filter(i=>i.id!==id);
  setCart(cart);
  updateCartBadge();
  renderCart();
}

function clearCart(){
  setCart([]);
  updateCartBadge();
  renderCart();
  toast("Carrito vaciado");
}

function buildMessage(){
  const products = getProducts();
  const map = Object.fromEntries(products.map(p=>[p.id,p]));
  const cart = getCart();

  const name = ($("name").value||"").trim();
  const delivery = $("delivery").value;
  const address = ($("address").value||"").trim();
  const notes = ($("notes").value||"").trim();

  let lines = [];
  lines.push("Hola, quiero hacer este pedido:");
  lines.push("");
  cart.forEach(i=>{
    const p = map[i.id];
    if(!p) return;
    const qty = i.qty||0;
    const priceTxt = (p.priceLabel && p.priceLabel.toLowerCase()==="consultar") ? "Consultar" : formatMoney(p.price);
    lines.push(`• ${qty} x ${p.name} — ${priceTxt}`);
  });
  lines.push("");
  if(name) lines.push("Nombre: " + name);
  lines.push("Entrega: " + delivery);
  if(address) lines.push("Dirección / referencia: " + address);
  if(notes) lines.push("Notas: " + notes);

  const total = cartTotal();
  lines.push("");
  lines.push("Subtotal aprox.: " + formatMoney(total));
  lines.push("");
  lines.push("Gracias.");

  return lines.join("\n");
}

function sendWhatsApp(){
  const cart = getCart();
  if(!cart.length){
    toast("Tu carrito está vacío");
    return;
  }
  const msg = buildMessage();
  const url = waLink(msg);
  window.open(url, "_blank");
}

document.addEventListener("DOMContentLoaded", ()=>{
  $("clearBtn").addEventListener("click", clearCart);
  $("sendBtn").addEventListener("click", sendWhatsApp);
  renderCart();
});
