const menuIcon = document.querySelector("#menuIcon");
const menuOverlay = document.querySelector("#menuOverlay");
const closeMenu = document.querySelector("#closeMenu");

menuIcon.addEventListener("click", () => {
  menuOverlay.classList.add("active");
});

closeMenu.addEventListener("click", () => {
  menuOverlay.classList.remove("active");
});

menuOverlay.addEventListener("click", (e) => {
  if (e.target === menuOverlay) {
    menuOverlay.classList.remove("active");
  }
});