const sessionUser = JSON.parse(localStorage.getItem("sessionUser"));
const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
const bookingList = document.getElementById("bookingList");

// 🔐 Protection
if (!sessionUser) {
  window.location.href = "connexion.html";
}

// 🎯 Filtrer les réservations de l'utilisateur
const userBookings = bookings.filter(
  b => b.userEmail === sessionUser.email
);

if (userBookings.length === 0) {
  bookingList.innerHTML = "<p>Aucune réservation trouvée.</p>";
} else {
  userBookings.forEach(booking => {
    bookingList.innerHTML += `
      <div class="booking-card">
        <img src="${booking.image}" width="150">
        <h3>${booking.carModel}</h3>
        <p>Prix / jour : ${booking.pricePerDay} €</p>
        <p>Jours : ${booking.days}</p>
        <p><strong>Total : ${booking.total} €</strong></p>
        <p>Date : ${booking.date}</p>
      </div>
    `;
  });
}

function goBack() {
  window.history.back();
}
