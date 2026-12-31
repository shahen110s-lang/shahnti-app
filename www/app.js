const firebaseConfig = {
  apiKey: "AIzaSyAM8SPPr3aXnHq8igwwku6oJYid",
  authDomain: "shahnti-app.firebaseapp.com",
  projectId: "shahnti-app",
  storageBucket: "shahnti-app.firebasestorage.app",
  messagingSenderId: "36639841593",
  appId: "1:36639841593:web:899409653601c5c",
  measurementId: "G-PV0RFRXWCQ"
};

let currentRole = null;
const shipments = JSON.parse(localStorage.getItem("shahnti_shipments") || "[]");

function selectRole(role) {
  currentRole = role;
  const badge = document.getElementById("roleBadge");
  const card = document.getElementById("shipmentCard");
  if (badge) badge.textContent = role;
  if (card) card.style.display = "block";
  renderShipments();
}

function addShipment() {
  const fromCity = document.getElementById("fromCity")?.value?.trim();
  const toCity = document.getElementById("toCity")?.value?.trim();
  const cargoType = document.getElementById("cargoType")?.value?.trim();
  if (!fromCity || !toCity || !cargoType) return;

  shipments.unshift({
    id: Date.now().toString(),
    fromCity,
    toCity,
    cargoType,
    role: currentRole || "user",
    createdAt: new Date().toISOString()
  });

  localStorage.setItem("shahnti_shipments", JSON.stringify(shipments));
  renderShipments();
}

function renderShipments() {
  const list = document.getElementById("shipmentsList");
  if (!list) return;
  list.innerHTML = shipments
    .map((s) => `<div>${s.fromCity} -> ${s.toCity} (${s.cargoType})</div>`)
    .join("");
}
