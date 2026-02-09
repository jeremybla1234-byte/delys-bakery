/* admin.js — PIN simple */
const ADMIN_PIN = "1234";

function isAuthed(){
  return localStorage.getItem("delys_admin_ok")==="1";
}
function setAuthed(v){
  localStorage.setItem("delys_admin_ok", v ? "1" : "0");
}

function renderLogin(){
  $("loginWrap").classList.remove("hidden");
  $("adminWrap").classList.add("hidden");
}
function renderAdmin(){
  $("loginWrap").classList.add("hidden");
  $("adminWrap").classList.remove("hidden");
  fillSettings();
  fillProducts();
}

function login(){
  const pin = ($("pin").value||"").trim();
  if(pin===ADMIN_PIN){
    setAuthed(true);
    renderAdmin();
    toast("Admin activado");
  }else{
    toast("PIN incorrecto");
  }
}

function logout(){
  setAuthed(false);
  renderLogin();
}

function fillSettings(){
  const s = getSettings();
  $("waPhone").value = s.waPhone;
  $("igUrl").value = s.igUrl;
  $("cityLine").value = s.cityLine;
}

function saveSettings(){
  setSettings({
    waPhone: ($("waPhone").value||"").replace(/\D/g,""),
    igUrl: ($("igUrl").value||"").trim(),
    cityLine: ($("cityLine").value||"").trim(),
  });
  toast("Ajustes guardados");
}

function imageOptions(products){
  // Build list from existing product images, plus known assets
  const known = [
    "assets/img/hero-cookie-mix.png",
    "assets/img/brownies-navidad.png",
    "assets/img/cookie-mms.png",
    "assets/img/cupcakes-surtidos.png",
    "assets/img/brownie-teamo.png",
    "assets/img/box-love.png",
    "assets/img/mesa-catering.png"
  ];
  const set = new Set(known);
  products.forEach(p=>set.add(p.img));
  return Array.from(set.values());
}

function fillProducts(){
  const products = getProducts();
  const imgs = imageOptions(products);
  const tbody = $("ptbody");
  tbody.innerHTML = "";

  products.forEach((p, idx)=>{
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td style="width:60px">${idx+1}</td>
      <td><input data-k="name" data-i="${idx}" value="${escapeHtml(p.name)}"/></td>
      <td><input data-k="price" data-i="${idx}" value="${p.price ?? ""}" inputmode="numeric"/></td>
      <td>
        <select data-k="priceLabel" data-i="${idx}">
          <option value="" ${!p.priceLabel ? "selected":""}>Normal</option>
          <option value="Consultar" ${(p.priceLabel==="Consultar") ? "selected":""}>Consultar</option>
        </select>
      </td>
      <td><input data-k="category" data-i="${idx}" value="${escapeHtml(p.category||"")}"/></td>
      <td style="min-width:220px">
        <select data-k="img" data-i="${idx}">
          ${imgs.map(src=>`<option value="${src}" ${src===p.img?"selected":""}>${src.replace("assets/img/","")}</option>`).join("")}
        </select>
      </td>
      <td><input data-k="desc" data-i="${idx}" value="${escapeHtml(p.desc||"")}"/></td>
      <td style="width:90px; text-align:center">
        <input type="checkbox" data-k="featured" data-i="${idx}" ${p.featured ? "checked":""}/>
      </td>
      <td style="width:110px">
        <button class="btn btnDanger" data-del="${idx}">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll("[data-del]").forEach(b=>{
    b.addEventListener("click", ()=>{
      const i = Number(b.dataset.del);
      const products = getProducts();
      products.splice(i,1);
      setProducts(products);
      fillProducts();
      toast("Producto eliminado");
    });
  });

  // file upload: set image as base64 for selected product
  $("imgUploadBtn").addEventListener("click", ()=>{
    const idx = Number($("imgUploadIdx").value||"0")-1;
    if(!(idx>=0)) return toast("Pon el # de fila");
    $("imgFile").click();
    $("imgFile").onchange = (e)=>{
      const file = e.target.files && e.target.files[0];
      if(!file) return;
      const rd = new FileReader();
      rd.onload = ()=>{
        const products = getProducts();
        if(!products[idx]) return toast("Fila inválida");
        products[idx].img = rd.result; // base64
        setProducts(products);
        fillProducts();
        toast("Imagen aplicada a esa fila");
      };
      rd.readAsDataURL(file);
    };
  });
}

function saveProducts(){
  const products = getProducts();
  document.querySelectorAll("#ptbody [data-k]").forEach(el=>{
    const i = Number(el.dataset.i);
    const k = el.dataset.k;
    if(!products[i]) return;

    if(el.type==="checkbox"){
      products[i][k] = el.checked;
      return;
    }
    if(k==="price"){
      const n = Number(String(el.value||"").replace(/[^0-9.]/g,""));
      products[i].price = Number.isFinite(n) ? n : 0;
      return;
    }
    products[i][k] = (el.value||"").trim();
  });

  // ensure IDs
  products.forEach((p, idx)=>{
    if(!p.id) p.id = "p"+(idx+1);
  });

  setProducts(products);
  toast("Productos guardados");
}

function addProduct(){
  const products = getProducts();
  products.push({
    id: "p" + (products.length+1),
    name: "Nuevo producto",
    price: 0,
    desc: "Edita esta descripción en Admin.",
    img: "assets/img/hero-cookie-mix.png",
    featured: false,
    category: "General"
  });
  setProducts(products);
  fillProducts();
  toast("Producto agregado");
}

function resetAll(){
  localStorage.removeItem("delys_products");
  localStorage.removeItem("delys_cart");
  localStorage.removeItem("delys_settings");
  toast("Reseteado a valores por defecto");
  fillSettings();
  fillProducts();
  updateCartBadge();
}

function escapeHtml(s){
  return String(s||"").replace(/[&<>"]/g, (c)=>({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
}

document.addEventListener("DOMContentLoaded", ()=>{
  $("loginBtn").addEventListener("click", login);
  $("logoutBtn").addEventListener("click", logout);
  $("saveSettingsBtn").addEventListener("click", saveSettings);
  $("saveProductsBtn").addEventListener("click", saveProducts);
  $("addProductBtn").addEventListener("click", addProduct);
  $("resetBtn").addEventListener("click", resetAll);

  if(isAuthed()) renderAdmin();
  else renderLogin();
});
