/* catalog.js */
function renderCatalog(){
  const products = getProducts();
  const q = ($("q").value || "").toLowerCase().trim();
  const filtered = products.filter(p=>{
    const hay = (p.name+" "+(p.desc||"")+" "+(p.category||"")).toLowerCase();
    return hay.includes(q);
  });

  $("kpiCount").textContent = filtered.length + " productos";
  $("kpiFeatured").textContent = products.filter(p=>p.featured).length + " destacados";

  const grid = $("grid");
  grid.innerHTML = "";
  filtered.forEach(p=>{
    const priceTxt = (p.priceLabel && p.priceLabel.toLowerCase()==="consultar") ? "Consultar" : formatMoney(p.price);
    const card = document.createElement("div");
    card.className = "product";
    card.innerHTML = `
      ${p.featured ? `<div class="tag">Destacado</div>` : ``}
      <div class="img"><img src="${p.img}" alt="${p.name}"></div>
      <div class="body">
        <div class="name">${p.name}</div>
        <div class="desc">${p.desc || ""}</div>
        <div class="row">
          <div>
            <div class="price">${priceTxt}</div>
            <div class="small">Precio unitario</div>
          </div>
          <button class="btn btnPrimary" data-add="${p.id}">Añadir</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll("[data-add]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      addToCart(btn.getAttribute("data-add"));
    });
  });
}

function addToCart(id){
  const cart = getCart();
  const idx = cart.findIndex(i=>i.id===id);
  if(idx>=0) cart[idx].qty = (cart[idx].qty||0)+1;
  else cart.push({id, qty:1});
  setCart(cart);
  updateCartBadge();
  toast("Añadido al carrito");
}

document.addEventListener("DOMContentLoaded", ()=>{
  $("q").addEventListener("input", renderCatalog);
  renderCatalog();
});
