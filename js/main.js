const themeToggle = document.querySelector("#theme-toggle");

function updateThemeButton() {
  themeToggle.textContent = document.body.classList.contains("light-mode")
    ? "Dark mode"
    : "Light mode";
}

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
}

updateThemeButton();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  const isLight = document.body.classList.contains("light-mode");

  localStorage.setItem("theme", isLight ? "light" : "dark");

  updateThemeButton();
});
