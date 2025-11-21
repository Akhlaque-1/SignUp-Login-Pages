document.addEventListener("DOMContentLoaded", () => {
  const alertBox = document.getElementById("alertBox");

  function showAlert(msg, type) {
    alertBox.innerHTML = `<div class="alert ${type}">${msg}</div>`;
    setTimeout(() => alertBox.innerHTML = "", 3000);
  }

  // ====================
  // SHOW/HIDE PASSWORD
  // ====================
  function toggleEye(inputId, eyeId) {
    const input = document.getElementById(inputId);
    const eye = document.getElementById(eyeId);

    if (!eye) return;

    eye.addEventListener("click", () => {
      input.type = input.type === "password" ? "text" : "password";
    });
  }

  toggleEye("loginPassword", "eyeLogin");
  toggleEye("regPassword", "eyeReg");

  // ====================
  // REGISTER LOGIC
  // ====================
  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const password = document.getElementById("regPassword").value;

      if (password.length < 6) {
        showAlert("Password must be at least 6 characters!", "error");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users")) || [];

      if (users.some((u) => u.email === email)) {
        showAlert("Email already registered!", "error");
        return;
      }

      users.push({ name, email, password, transactions: [] });
      localStorage.setItem("users", JSON.stringify(users));

      showAlert("Account created successfully!", "success");

      setTimeout(() => (window.location.href = "login.html"), 1200);
    });
  }

  // ====================
  // LOGIN LOGIC
  // ====================
  const loginForm = document.getElementById("loginForm");
  const loginBtn = document.getElementById("loginBtn");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      loginBtn.classList.add("loading");

      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find((u) => u.email === email && u.password === password);

      setTimeout(() => {
        if (!user) {
          loginBtn.classList.remove("loading");
          showAlert("Invalid email or password!", "error");
          return;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));
        showAlert("Login successful!", "success");

        setTimeout(() => (window.location.href = "dashboard.html"), 1200);
      }, 800);
    });
  }
});
