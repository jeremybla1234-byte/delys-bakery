/* index.js */
function renderFeatured(){
  const products = getProducts().filter(p=>p.featured).slice(0,6);
  const grid = document.getElementById("featuredGrid");
  grid.innerHTML = "";
  products.forEach(p=>{
    const priceTxt = (p.priceLabel && p.priceLabel.toLowerCase()==="consultar") ? "Consultar" : formatMoney(p.price);
    const el = document.createElement("div");
    el.className = "product";
    el.innerHTML = `
      <div class="img"><img src="${p.img}" alt="${p.name}"></div>
      <div class="body">
        <div class="name">${p.name}</div>
        <div class="desc">${p.desc || ""}</div>
        <div class="row">
          <div>
            <div class="price">${priceTxt}</div>
            <div class="small">Precio unitario</div>
          </div>
          <a class="btn btnPrimary" href="catalog.html">Ver</a>
        </div>
      </div>
    `;
    grid.appendChild(el);
  });
}
document.addEventListener("DOMContentLoaded", renderFeatured);
