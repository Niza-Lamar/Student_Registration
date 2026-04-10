document.addEventListener("DOMContentLoaded", () => {
  protectPage("admin");

  const currentUser = getCurrentUser();
  const welcomeMessage = document.getElementById("welcomeMessage");
  const userRoleDisplay = document.getElementById("userRoleDisplay");
  const logoutBtn = document.getElementById("logoutBtn");

  if (currentUser) {
    welcomeMessage.textContent = `Welcome back, ${currentUser.fullName}`;
    userRoleDisplay.textContent = "Admin";
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", logoutUser);
  }
});