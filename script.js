var open = document.getElementById("open");
var navLinks = document.getElementById("navLinks");
function showMenu() {
  navLinks.style.right = "0";
  open.style.opacity = "0";
  navLinks.classList.remove("hide");
}
function hideMenu() {
  navLinks.style.right = "-220px";
  open.style.opacity = "1";
  navLinks.classList.add("hide");
}
document.addEventListener("scroll", hideMenu);


