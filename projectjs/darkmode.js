function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  
  document.querySelectorAll("input, select, button, #car-list li, #userList li, #promoList li").forEach(el => {
    el.classList.toggle("dark-mode");
  });


  const btn = document.getElementById("darkModeBtn");
  if(document.body.classList.contains("dark-mode")){
    btn.textContent = "☀️"; 
  } else {
    btn.textContent = "🌙"; 
  }

  
  localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
}


if(localStorage.getItem("darkMode") === "true") {
  toggleDarkMode();
}