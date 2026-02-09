/* contact.js */
function renderContact(){
  const s = getSettings();
  $("waNum").textContent = "+" + s.waPhone.replace(/^(\d)/,"$1").replace(/(\d{1})(\d{3})(\d{3})(\d{4})/,"$1 ($2) $3-$4");
  $("igLink").href = s.igUrl;
  $("igLink").textContent = "Abrir Instagram";
  $("waBtn").href = waLink("Hola, quiero hacer un pedido. ¿Me envías el catálogo?");
  $("cityLine").textContent = s.cityLine;
}
document.addEventListener("DOMContentLoaded", renderContact);
