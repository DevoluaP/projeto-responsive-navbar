const btn = document.getElementById("hamburger");
const menu = document.getElementById("mobileMenu");
btn.addEventListener("click", () => {
  btn.classList.toggle("open");
  menu.classList.toggle("open");
});
