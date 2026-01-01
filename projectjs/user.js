const session = JSON.parse(localStorage.getItem("sessionUser"));

if (!session || session.role !== "user") {
  window.location.href = "user.html";
}


document.getElementById("userEmail").textContent =
  "Email : " + session.email;


function logout() {
  localStorage.removeItem("sessionUser");
  window.location.href = "home.html";
}