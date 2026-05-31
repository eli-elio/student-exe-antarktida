const themeButton = document.getElementById("themeToggle");
const menuButton = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeButton.textContent = "Gaišais režīms";
}

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeButton.textContent = "Gaišais režīms";
  } else {
    localStorage.setItem("theme", "light");
    themeButton.textContent = "Tumšais režīms";
  }
});

menuButton.addEventListener("click", () => {
  mainNav.classList.toggle("open");

  if (mainNav.classList.contains("open")) {
    menuButton.textContent = "×";
    menuButton.setAttribute("aria-label", "Aizvērt navigāciju");
  } else {
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-label", "Atvērt navigāciju");
  }
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-label", "Atvērt navigāciju");
  });
});