const session = JSON.parse(localStorage.getItem("sessionUser"));
if (!session || session.role !== "admin") {
  window.location.href = "login.html";
}

function addUser() {
  const email = document.getElementById("newEmail").value;
  const password = document.getElementById("newPassword").value;
  const role = document.getElementById("newRole").value;

  if (!email || !password) {
    alert("Champs obligatoires");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.some(u => u.email === email)) {
    alert("Utilisateur déjà existant");
    return;
  }

  users.push({ email, password, role });
  localStorage.setItem("users", JSON.stringify(users));

  document.getElementById("newEmail").value = "";
  document.getElementById("newPassword").value = "";

  displayUsers();
  renderSelectedChart(); // Met à jour les graphiques à chaque ajout
}

function displayUsers() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const list = document.getElementById("userList");
  list.innerHTML = "";
  users.forEach(u => {
    const li = document.createElement("li");
    li.textContent = `${u.email} (${u.role})`;
    list.appendChild(li);
  });
}

let cars = JSON.parse(localStorage.getItem("cars")) || [];
function addCar() {
  const model = document.getElementById("carModel").value;
  const price = document.getElementById("carPrice").value;
  const image = document.getElementById("carImage").value;

  if (!model || !price || !image) return alert("Tous les champs sont obligatoires");

  cars.push({ id: Date.now(), model, price: Number(price), image });
  localStorage.setItem("cars", JSON.stringify(cars));
  renderCars();

  document.getElementById("carModel").value = "";
  document.getElementById("carPrice").value = "";
  document.getElementById("carImage").value = "";

  renderSelectedChart();
}

function renderCars() {
  const list = document.getElementById("articleList");
  list.innerHTML = "";
  cars.forEach(car => {
    list.innerHTML += `
      <li>
        <img src="${car.image}" width="120"><br>
        <strong>${car.model}</strong><br>
        ${car.price} € / jour<br>
        <button onclick="editCar(${car.id})">✏️</button>
        <button onclick="deleteCar(${car.id})">🗑️</button>
      </li>
    `;
  });
}

function editCar(id) {
  const car = cars.find(c => c.id === id);
  if (!car) return;
  const model = prompt("Modèle", car.model);
  const price = prompt("Prix / jour", car.price);
  const image = prompt("Image", car.image);

  if (model && price && image) {
    car.model = model;
    car.price = Number(price);
    car.image = image;
    localStorage.setItem("cars", JSON.stringify(cars));
    renderCars();
    renderSelectedChart();
  }
}

function deleteCar(id) {
  if (!confirm("Supprimer cette voiture ?")) return;
  cars = cars.filter(c => c.id !== id);
  localStorage.setItem("cars", JSON.stringify(cars));
  renderCars();
  renderSelectedChart();
}

let promotions = JSON.parse(localStorage.getItem("promotions")) || [];
function addPromotion() {
  const title = document.getElementById("promoTitle").value;
  const carModel = document.getElementById("promoCarModel").value;
  const discount = document.getElementById("promoDiscount").value;
  const startDate = document.getElementById("promoStartDate").value;
  const endDate = document.getElementById("promoEndDate").value;

  if (!title || !carModel || !discount || !startDate || !endDate) return alert("Tous les champs sont obligatoires");

  promotions.push({ id: Date.now(), title, carModel, discount: Number(discount), startDate, endDate });
  localStorage.setItem("promotions", JSON.stringify(promotions));
  renderPromotions();
}

function renderPromotions() {
  const list = document.getElementById("promoList");
  list.innerHTML = "";
  promotions.forEach((p, index) => {
    list.innerHTML += `<li>${p.title} (${p.carModel}) - ${p.discount}% <button onclick="deletePromotion(${index})">🗑️</button></li>`;
  });
}

function deletePromotion(index) {
  promotions.splice(index, 1);
  localStorage.setItem("promotions", JSON.stringify(promotions));
  renderPromotions();
}

let currentChart = null;
let additionalChart1 = null;
let additionalChart2 = null;

function renderSelectedChart() {
  const choice = document.getElementById("statSelect").value;
  if (!choice) return;

  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  if (currentChart) currentChart.destroy();
  if (additionalChart1) additionalChart1.destroy();
  if (additionalChart2) additionalChart2.destroy();

  if (choice === "cars") drawTopCarsChart(bookings);
  if (choice === "revenue") drawRevenueChart(bookings);
  if (choice === "users") drawUsersChart(bookings);
  if (choice === "revenueByUser") drawRevenueByUserChart(bookings);
  if (choice === "bookingsByCar") drawBookingsByCarChart(bookings);
}

function drawTopCarsChart(bookings) {
  const stats = {};
  bookings.forEach(b => stats[b.carModel] = (stats[b.carModel] || 0) + 1);
  const labels = Object.keys(stats);
  const data = Object.values(stats);
  const ctx = document.getElementById("statsChart").getContext("2d");
  currentChart = new Chart(ctx, { type: 'bar', data: { labels, datasets: [{ label: 'Réservations', data, backgroundColor: '#1e90ff' }] }, options: { responsive: true } });

  const ctx1 = document.getElementById("additionalChart1").getContext("2d");
  additionalChart1 = new Chart(ctx1, { type: 'line', data: { labels, datasets: [{ label: 'Revenue (€)', data: data.map(v => v*100), borderColor: '#ff9800', fill: false }] }, options: { responsive: true } });

  const ctx2 = document.getElementById("additionalChart2").getContext("2d");
  additionalChart2 = new Chart(ctx2, { type: 'pie', data: { labels, datasets: [{ label: 'Réservations', data, backgroundColor: ['#007bff','#28a745','#ffc107','#dc3545'] }] }, options: { responsive: true } });
}

function drawRevenueChart(bookings) {
  const stats = {};
  bookings.forEach(b => stats[b.carModel] = (stats[b.carModel] || 0) + b.total);
  const labels = Object.keys(stats);
  const data = Object.values(stats);
  const ctx = document.getElementById("statsChart").getContext("2d");
  currentChart = new Chart(ctx, { type: 'pie', data: { labels, datasets: [{ label: 'Revenus (€)', data, backgroundColor: ['#007bff','#28a745','#ffc107','#dc3545'] }] }, options: { responsive: true } });

  const ctx1 = document.getElementById("additionalChart1").getContext("2d");
  additionalChart1 = new Chart(ctx1, { type: 'bar', data: { labels, datasets: [{ label: 'Réservations', data: data.map(v => v/100), backgroundColor: '#34d399' }] }, options: { responsive: true } });

  const ctx2 = document.getElementById("additionalChart2").getContext("2d");
  additionalChart2 = new Chart(ctx2, { type: 'line', data: { labels, datasets: [{ label: 'Revenue Trend', data, borderColor: '#f59e0b', fill: false }] }, options: { responsive: true } });
}

function drawUsersChart(bookings) {
  const stats = {};
  bookings.forEach(b => stats[b.userEmail] = (stats[b.userEmail] || 0) + 1);
  const labels = Object.keys(stats);
  const data = Object.values(stats);
  const ctx = document.getElementById("statsChart").getContext("2d");
  currentChart = new Chart(ctx, { type: 'doughnut', data: { labels, datasets: [{ label: 'Réservations / utilisateur', data, backgroundColor: ['#007bff','#28a745','#ffc107','#dc3545'] }] }, options: { responsive: true } });

  const ctx1 = document.getElementById("additionalChart1").getContext("2d");
  additionalChart1 = new Chart(ctx1, { type: 'bar', data: { labels, datasets: [{ label: 'Réservations', data, backgroundColor: '#ff9800' }] }, options: { responsive: true } });

  const ctx2 = document.getElementById("additionalChart2").getContext("2d");
  additionalChart2 = new Chart(ctx2, { type: 'pie', data: { labels, datasets: [{ label: 'Revenue (€)', data: data.map(v => v*100), backgroundColor: ['#007bff','#28a745','#ffc107','#dc3545'] }] }, options: { responsive: true } });
}
function drawRevenueByUserChart(bookings) {
  const stats = {};
  bookings.forEach(b => stats[b.userEmail] = (stats[b.userEmail] || 0) + b.total);

  const labels = Object.keys(stats);
  const data = Object.values(stats);
  const ctx = document.getElementById("statsChart").getContext("2d");
  currentChart = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets: [{ label: "Revenus (€)", data, backgroundColor: '#34d399' }] },
    options: { responsive: true }
  });

  const ctx1 = document.getElementById("additionalChart1").getContext("2d");
  additionalChart1 = new Chart(ctx1, {
    type: 'pie',
    data: { labels, datasets: [{ label: "Revenus (%)", data, backgroundColor: ['#007bff','#28a745','#ffc107','#dc3545'] }] },
    options: { responsive: true }
  });

  const ctx2 = document.getElementById("additionalChart2").getContext("2d");
  additionalChart2 = new Chart(ctx2, {
    type: 'line',
    data: { labels, datasets: [{ label: "Tendance revenus", data, borderColor: '#f59e0b', fill: false }] },
    options: { responsive: true }
  });
}

function drawBookingsByCarChart(bookings) {
  const stats = {};
  bookings.forEach(b => stats[b.carModel] = (stats[b.carModel] || 0) + 1);

  const labels = Object.keys(stats);
  const data = Object.values(stats);
  const ctx = document.getElementById("statsChart").getContext("2d");
  currentChart = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ label: "Réservations", data, backgroundColor: ['#007bff','#28a745','#ffc107','#dc3545'] }] },
    options: { responsive: true }
  });

  const ctx1 = document.getElementById("additionalChart1").getContext("2d");
  additionalChart1 = new Chart(ctx1, {
    type: 'bar',
    data: { labels, datasets: [{ label: "Réservations", data, backgroundColor: '#ff9800' }] },
    options: { responsive: true }
  });

  const ctx2 = document.getElementById("additionalChart2").getContext("2d");
  additionalChart2 = new Chart(ctx2, {
    type: 'pie',
    data: { labels, datasets: [{ label: "Réservations (%)", data, backgroundColor: ['#007bff','#28a745','#ffc107','#dc3545'] }] },
    options: { responsive: true }
  });
}

function showSection(sectionId, el) {
  document.querySelectorAll(".admin-section").forEach(s => s.style.display = "none");
  document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));
  document.getElementById(sectionId).style.display = "block";
  el.classList.add("active");
}

function logout() {
  localStorage.removeItem("sessionUser");
  window.location.href = "home.html";
}

displayUsers();
renderCars();
renderPromotions();
renderSelectedChart();
