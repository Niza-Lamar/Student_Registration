document.addEventListener("DOMContentLoaded", () => {
  protectPage("lecturer");

  const currentUser = getCurrentUser();
  const welcomeMessage = document.getElementById("welcomeMessage");
  const userRoleDisplay = document.getElementById("userRoleDisplay");
  const logoutBtn = document.getElementById("logoutBtn");

  if (currentUser) {
    welcomeMessage.textContent = `Welcome back, ${currentUser.fullName}`;
    userRoleDisplay.textContent = "Lecturer";
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", logoutUser);
  }
});