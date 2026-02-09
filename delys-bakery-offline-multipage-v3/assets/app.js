/* Delys Bakery — app.js (compartido) */
(function(){
  // data.js must be loaded first in each page that uses these functions.
})();

function $(id){ return document.getElementById(id); }

function toast(msg){
  const t = $("toast");
  if(!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(()=>t.classList.remove("show"), 1800);
}

function setYear(){
  const y = $("year");
  if(y) y.textContent = new Date().getFullYear();
}

function setupBurger(){
  const btn = $("burgerBtn");
  const menu = $("mobileMenu");
  if(!btn || !menu) return;
  btn.addEventListener("click", ()=>{
    menu.classList.toggle("open");
  });
}

function setActiveNav(){
  // already handled by server-side (static) class, but keep badge synced.
}

function updateCartBadge(){
  const n = (typeof cartCount === "function") ? cartCount() : 0;
  const b = $("navCartBadge");
  const bm = $("navCartBadgeM");
  if(b) b.textContent = n;
  if(bm) bm.textContent = n;
}

document.addEventListener("DOMContentLoaded", ()=>{
  setYear();
  setupBurger();
  updateCartBadge();
});
