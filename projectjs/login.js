function initDefaultUsers() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const defaultUsers = [
    { email: "admin@app.com", password: "admin123", role: "admin" },
    { email: "user@app.com", password: "user123", role: "user" }
  ];

  defaultUsers.forEach(defUser => {
    const exists = users.some(u => u.email === defUser.email);
    if (!exists) {
      users.push(defUser);
    }
  });

  localStorage.setItem("users", JSON.stringify(users));
}

initDefaultUsers();

const users = JSON.parse(localStorage.getItem("users")) || [];



function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    localStorage.setItem("sessionUser", JSON.stringify(user));
     if (user.role === "admin") {
      window.location.href = "adminvue.html";
    } else {
      window.location.href = "user.html";
    }

    ;}
  

  else {
    error.textContent = "Email ou mot de passe incorrect";
  }
}