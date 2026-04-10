document.addEventListener("DOMContentLoaded", () => {
  const roleButtons = document.querySelectorAll(".role-btn");
  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const errorBox = document.getElementById("loginError");

  let selectedRole = "student";

  roleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      roleButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      selectedRole = button.dataset.role;

      if (errorBox) {
        errorBox.style.display = "none";
        errorBox.textContent = "";
      }
    });
  });

  const currentUser = localStorage.getItem("currentUser");
  const currentPage = window.location.pathname.split("/").pop();

  if (currentUser && (currentPage === "index.html" || currentPage === "")) {
    const parsedUser = JSON.parse(currentUser);
    redirectUserByRole(parsedUser.role);
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();

      if (!username || !password) {
        showError("Please enter both username and password.");
        return;
      }

      const matchedUser = users.find((user) => {
        return (
          user.username === username &&
          user.password === password &&
          user.role === selectedRole
        );
      });

      if (!matchedUser) {
        showError("Invalid credentials or incorrect role selected.");
        return;
      }

      localStorage.setItem("currentUser", JSON.stringify(matchedUser));
      redirectUserByRole(matchedUser.role);
    });
  }

  function redirectUserByRole(role) {
    if (role === "student") {
      window.location.href = "student-dashboard.html";
    } else if (role === "lecturer") {
      window.location.href = "lecturer-dashboard.html";
    } else if (role === "admin") {
      window.location.href = "admin-dashboard.html";
    }
  }

  function showError(message) {
    if (!errorBox) {
      alert(message);
      return;
    }

    errorBox.textContent = message;
    errorBox.style.display = "block";
  }
});