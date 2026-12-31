let currentRole = null;
const shipments = JSON.parse(localStorage.getItem("shahnti_shipments") || "[]");

function selectRole(role) {
  currentRole = role;
  document.getElementById("roleBadge").textContent = "حساب " + role;
  document.getElementById("shipmentCard").classList.remove("hidden");
  renderShipments();
}

function addShipment() {
  const fromCity = document.getElementById("fromCity").value.trim();
  const toCity = document.getElementById("toCity").value.trim();
  const cargoType = document.getElementById("cargoType").value.trim();
  if (!fromCity || !toCity || !cargoType) return;

  shipments.unshift({
    fromCity,
    toCity,
    cargoType,
    by: currentRole || "مستخدم"
  });
  localStorage.setItem("shahnti_shipments", JSON.stringify(shipments));
  document.getElementById("fromCity").value = "";
  document.getElementById("toCity").value = "";
  document.getElementById("cargoType").value = "";
  renderShipments();
}

function renderShipments() {
  const list = document.getElementById("shipmentsList");
  list.innerHTML = shipments.map(s =>
    `<li><strong>${s.fromCity} ← ${s.toCity}</strong> | ${s.cargoType} <small>(${s.by})</small></li>`
  ).join("");
}

renderShipments();
