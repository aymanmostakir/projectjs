const cars = JSON.parse(localStorage.getItem("cars")) || [];
const carList = document.getElementById("car-list");
const sessionUser = JSON.parse(localStorage.getItem("sessionUser"));
let selectedCar = "";
let pricePerDay = 0;
let displayedCars = [...cars];

cars.forEach(car => {
  const carDiv = document.createElement("div");
  carDiv.className = "car";

  // Vérifier si l'utilisateur est "user" pour afficher le bouton
  const showButton = sessionUser && sessionUser.role === "user";

  carDiv.innerHTML = `
    <img src="${car.image}" alt="${car.model}">
    <h3>${car.model}</h3>
    <p>Prix : ${car.price} € / jour</p>
    <p>Type : ${car.type}</p>
    ${showButton ? `<button onclick='openForm(${JSON.stringify(car)})'>Louer</button>` : ""}
  `;

  carList.appendChild(carDiv);
});
function openForm(car) {
  if (!sessionUser || sessionUser.role !== "user") {
    alert("Seuls les utilisateurs peuvent louer des voitures !");
    return;
  }

  selectedCar = car;
  pricePerDay = car.price;

  document.getElementById("booking-section").style.display = "block";
  document.getElementById("panneau").style.display = "none";

  document.getElementById("carName").value = car.model;
  document.getElementById("price").value = car.price + " € / jour";
  document.getElementById("bimg").src = car.image;
  document.getElementById("bimg").style.width = "300px";
  document.getElementById("bimg").style.display = "block";
  document.getElementById("bimg").style.margin = "auto";
  document.getElementById("bimg").style.objectFit = "cover";
}


function closeForm() {
    document.getElementById("booking-section").style.display = "none";
    document.getElementById("panneau").style.display = "block"
}


const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

const carsPerPage = 2; // 🔥 nombre de voitures par page
let currentPage = 1;
function renderCars(list = displayedCars) {
  carList.innerHTML = "";

  const start = (currentPage - 1) * carsPerPage;
  const end = start + carsPerPage;
  const carsToShow = list.slice(start, end);

  carsToShow.forEach(car => {
    const carDiv = document.createElement("div");
    carDiv.className = "car";

    carDiv.innerHTML = `
      <img src="${car.image}" alt="${car.model}">
      <h3>${car.model}</h3>
      <p>Prix : ${car.price} € / jour</p>
      <p>Type : ${car.type}</p>
      <button onclick='openForm(${JSON.stringify(car)})'>Louer</button>
    `;

    carList.appendChild(carDiv);
  });

  updatePagination(list);
}


function updatePagination(list) {
  const totalPages = Math.ceil(list.length / carsPerPage);
  pageInfo.textContent = `Page ${currentPage} / ${totalPages}`;

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderCars();
  }
});

nextBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(displayedCars.length / carsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderCars();
  }
});

renderCars();
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const sessionUser = JSON.parse(localStorage.getItem("sessionUser"));
  if (!sessionUser) {
    alert("Veuillez vous connecter");
    return;
  }

  const clientName = document.getElementById("clientName").value;
  const days = parseInt(document.getElementById("days").value);

  if (days <= 0) {
    alert("Nombre de jours invalide");
    return;
  }

  // ✅ Vérifier si une promo existe
  const promotions = JSON.parse(localStorage.getItem("promotions")) || [];
  const today = new Date();
  let finalPricePerDay = pricePerDay; // prix par défaut

  const promo = promotions.find(p => 
    p.carModel === selectedCar.model &&
    new Date(p.startDate) <= today &&
    new Date(p.endDate) >= today
  );

  if (promo) {
    finalPricePerDay = pricePerDay * (1 - promo.discount / 100);
  }

  const totalPrice = finalPricePerDay * days;

  // ✅ Objet réservation COMPLET avec promo
  const booking = {
    id: Date.now(),
    userEmail: sessionUser.email,
    carModel: selectedCar.model,
    pricePerDay: pricePerDay,
    discountedPricePerDay: finalPricePerDay, // prix avec promo
    days: days,
    total: totalPrice,
    image: selectedCar.image,
    date: today.toLocaleDateString(),
    appliedPromo: promo ? promo.title : null
  };

  // Sauvegarde dans localStorage
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  alert(
    "Réservation confirmée ✅\n\n" +
    "Client : " + clientName + "\n" +
    "Voiture : " + selectedCar.model + "\n" +
    (promo ? `Promotion appliquée : ${promo.title} (${promo.discount}%)\n` : "") +
    "Durée : " + days + " jours\n" +
    "Prix total : " + totalPrice.toFixed(2) + " €"
  );

  document.getElementById("bookingForm").reset();
  closeForm();
});

const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
const topCarsList = document.getElementById("topCarsList");

// Objet pour compter les réservations
const carStats = {};

// Comptage
bookings.forEach(b => {
  if (!carStats[b.carModel]) {
    carStats[b.carModel] = {
      count: 0,
      image: b.image,
      price: b.pricePerDay
    };
  }
  carStats[b.carModel].count++;
});

// Transformer en tableau + trier
const sortedCars = Object.entries(carStats)
  .sort((a, b) => b[1].count - a[1].count);

// Affichage
if (sortedCars.length === 0) {
  topCarsList.innerHTML = "<p>Aucune réservation pour le moment.</p>";
} else {
  sortedCars.forEach(([model, data], index) => {
    const div = document.createElement("div");
    div.className = "top-car";
    div.innerHTML = `
      <img src="${data.image}" alt="${model}">
      <div>
        <h3>${index + 1}. ${model}</h3>
        <p>Réservations : <strong>${data.count}</strong></p>
        <p>Prix / jour : ${data.price} €</p>
      </div>
    `;
    topCarsList.appendChild(div);
  });
}
function handleViewChange() {
  const value = document.getElementById("viewSelect").value;

  if (value === "all") {
    document.getElementById("car-list").style.display = "grid";
    document.getElementById("topCarsList").style.display = "none";
  } else {
    document.getElementById("car-list").style.display = "none";
    document.getElementById("topCarsList").style.display = "block";
    showTopCars();
  }
}
function sortCarsByPrice() {
  const value = document.getElementById("priceSort").value;

  displayedCars = [...cars];

  if (value === "asc") {
    displayedCars.sort((a, b) => a.price - b.price);
  } else if (value === "desc") {
    displayedCars.sort((a, b) => b.price - a.price);
  }

  currentPage = 1;
  renderCars();
}