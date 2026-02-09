/* Delys Bakery — Datos y helpers (offline) */

const DEFAULT_SETTINGS = {
  waPhone: "18299437775",
  igUrl: "https://www.instagram.com/delys.bakery?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  currency: "RD$",
  cityLine: "Pedidos por WhatsApp · Santo Domingo, D.N."
};

const DEFAULT_PRODUCTS = [
  {
    id: "cookie-mix",
    name: "Cookie Pizza (mix)",
    price: 950,
    desc: "Cookie gigante con toppings variados (Oreo, chocolate, chips).",
    img: "assets/img/hero-cookie-mix.png",
    featured: true,
    category: "Cookies"
  },
  {
    id: "brownies-navidad",
    name: "Brownies decorados (Navidad)",
    price: 180,
    desc: "Brownies individuales decorados. Ideal para detalles y eventos.",
    img: "assets/img/brownies-navidad.png",
    featured: true,
    category: "Brownies"
  },
  {
    id: "cookie-mms",
    name: "Cookie Pizza (M&M’s)",
    price: 990,
    desc: "Cookie gigante con M&M’s, Oreo y chocolates.",
    img: "assets/img/cookie-mms.png",
    featured: true,
    category: "Cookies"
  },
  {
    id: "caja-brownies",
    name: "Caja surtida de brownies",
    price: 900,
    desc: "Caja surtida (varios toppings). Perfecta para compartir.",
    img: "assets/img/cupcakes-surtidos.png",
    featured: false,
    category: "Brownies"
  },
  {
    id: "brownie-teamo",
    name: "Brownie corazón (Te amo)",
    price: 650,
    desc: "Brownie en forma de corazón con topping y mensaje.",
    img: "assets/img/brownie-teamo.png",
    featured: false,
    category: "Especial"
  },
  {
    id: "box-love",
    name: "Box LOVE (4 unidades)",
    price: 750,
    desc: "Caja con 4 postres decorados para regalar.",
    img: "assets/img/box-love.png",
    featured: false,
    category: "Especial"
  },
  {
    id: "mesa-catering",
    name: "Mesa dulce / catering",
    price: 5000,
    desc: "Montaje de mesa dulce para eventos. Cotización por WhatsApp.",
    img: "assets/img/mesa-catering.png",
    featured: false,
    category: "Eventos",
    priceLabel: "Consultar"
  }
];

function lsGet(key, fallback){
  try{
    const v = localStorage.getItem(key);
    if(!v) return fallback;
    return JSON.parse(v);
  }catch(e){ return fallback; }
}
function lsSet(key, value){
  localStorage.setItem(key, JSON.stringify(value));
}

function getSettings(){
  const s = lsGet("delys_settings", null);
  return { ...DEFAULT_SETTINGS, ...(s || {}) };
}
function setSettings(partial){
  const cur = getSettings();
  lsSet("delys_settings", { ...cur, ...partial });
}

function getProducts(){
  const p = lsGet("delys_products", null);
  if(Array.isArray(p) && p.length) return p;
  return DEFAULT_PRODUCTS;
}
function setProducts(products){
  lsSet("delys_products", products);
}

function formatMoney(n){
  const s = getSettings();
  // RD$ 5,000
  try{
    return `${s.currency} ${Number(n).toLocaleString("en-US")}`;
  }catch(e){
    return `${s.currency} ${n}`;
  }
}

function getCart(){
  return lsGet("delys_cart", []);
}
function setCart(items){
  lsSet("delys_cart", items);
}
function cartCount(){
  return getCart().reduce((a,i)=>a+(i.qty||0),0);
}
function cartTotal(){
  const products = getProducts();
  const map = Object.fromEntries(products.map(p=>[p.id,p]));
  return getCart().reduce((a,i)=>{
    const p = map[i.id];
    if(!p) return a;
    const price = Number(p.price)||0;
    return a + price*(i.qty||0);
  },0);
}

function waLink(text){
  const s = getSettings();
  const phone = (s.waPhone || "").replace(/\D/g,"");
  const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
  return url;
}
