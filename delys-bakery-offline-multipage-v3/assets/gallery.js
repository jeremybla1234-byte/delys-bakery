/* gallery.js */
function renderGallery(){
  const products = getProducts();
  const images = products.map(p=>({src:p.img, title:p.name}));
  // Deduplicate by src
  const seen = new Set();
  const unique = images.filter(i => (seen.has(i.src) ? false : (seen.add(i.src), true)));

  const grid = $("ggrid");
  grid.innerHTML = "";
  unique.forEach((it, idx)=>{
    const box = document.createElement("div");
    box.className = "product";
    box.style.cursor = "pointer";
    box.innerHTML = `
      <div class="img" style="height:210px">
        <img src="${it.src}" alt="${it.title}">
      </div>
      <div class="body">
        <div class="name">${it.title}</div>
        <div class="small">Toca para ver</div>
      </div>
    `;
    box.addEventListener("click", ()=> openLightbox(it.src, it.title));
    grid.appendChild(box);
  });
  $("kpiImgs").textContent = unique.length + " fotos";
}

function openLightbox(src, title){
  $("lbTitle").textContent = title;
  $("lbImg").src = src;
  $("lightbox").classList.add("open");
}
function closeLightbox(){
  $("lightbox").classList.remove("open");
}

document.addEventListener("DOMContentLoaded", ()=>{
  renderGallery();
  $("lbClose").addEventListener("click", closeLightbox);
  $("lightbox").addEventListener("click", (e)=>{
    if(e.target.id==="lightbox") closeLightbox();
  });
});
