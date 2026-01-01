let selectedCar = "";
let pricePerDay = 0;
const carsp = JSON.parse(localStorage.getItem("cars"));


// Ouvrir le formulaire
function openForm(button) {
  const carDiv = button.closest('.car'); // get parent car div
  const img = carDiv.querySelector('img'); // get the image inside that car div
  const carName = carDiv.querySelector('h3').textContent;
  const priceText = carDiv.querySelector('p').textContent;
  const price = parseInt(priceText.match(/\d+/)[0]); // extract number
    
  selectedCar = carName;
  pricePerDay = price;

  // Set image in booking form
  const bimg = document.getElementById("bimg");
  bimg.src = img.src;
  bimg.style.width="400px";
  bimg.style.position = 'flexible';
  bimg.style.margin = "50px 250px"
  



  // Fill form fields
  document.getElementById("carName").value = carName;
  document.getElementById("price").value = price + " € / jour";

  // Show booking section
  document.getElementById("panneau").style.display = "none";
  document.getElementById("booking-section").style.display = "block";

  
}

// Fermer le formulaire
function closeForm() {
    document.getElementById("booking-section").style.display = "none";
    document.getElementById("panneau").style.display = "block"
}

// Confirmation de réservation
document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();
    
    const clientName = document.getElementById("clientName").value;
    const days = document.getElementById("days").value;

    if (days <= 0) {
        alert("Nombre de jours invalide");
        return;
    }

    const totalPrice = days * pricePerDay;

    // Objet réservation
    const booking = {
        car: selectedCar,
        client: clientName,
        days: days,
        total: totalPrice,
        date: new Date().toLocaleDateString()
    };

    // Sauvegarde dans localStorage
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));
  

    alert(
        "Réservation confirmée ✅\n\n" +
        "Client : " + clientName + "\n" +
        "Voiture : " + selectedCar + "\n" +
        "Durée : " + days + " jours\n" +
        "Prix total : " + totalPrice + " €"
    );
    const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    console.log(savedBookings);

    // Reset
    document.getElementById("bookingForm").reset();
    
    closeForm();
});
const cars = document.querySelectorAll(".car");
const carsPerPage = 2;
let currentPage = 1;

function showPage(page) {
  const start = (page - 1) * carsPerPage;
  const end = start + carsPerPage;

  cars.forEach((car, index) => {
    car.style.display = (index >= start && index < end) ? "block" : "none";
  });

  document.getElementById("pageInfo").textContent =
    `Page ${currentPage} / ${Math.ceil(cars.length / carsPerPage)}`;

  document.getElementById("prevBtn").disabled = currentPage === 1;
  document.getElementById("nextBtn").disabled =
    currentPage === Math.ceil(cars.length / carsPerPage);
}

document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    showPage(currentPage);
  }
});

document.getElementById("nextBtn").addEventListener("click", () => {
  if (currentPage < Math.ceil(cars.length / carsPerPage)) {
    currentPage++;
    showPage(currentPage);
  }
});

// Initialisation
showPage(currentPage);