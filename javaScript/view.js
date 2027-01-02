//variables for functionality
const KEY = "data-theme";
const root = document.documentElement;
const btn = document.querySelector(".site-header__theme-toggler");

//fetches the theme from raw local storage. if no theme found, it checks the system preference and returns either "dark" or "light".
const getTheme = () => {
  const saved = localStorage.getItem(KEY);
  if (saved === "light" || saved === "dark") return saved;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; //kontrollerar systemets färgtema och returnerar "dark" eller "light" baserat på det.
};

//sets the theme on the root element and updates the button's aria-pressed attribute.
const setTheme = (mode, persist = false) => {
  root.dataset.theme = mode;
  btn?.setAttribute("aria-pressed", String(mode === "dark"));
  if (persist) localStorage.setItem(KEY, mode);
};

//initializes the theme on page load.
setTheme(getTheme());


//adds an event listener to the button to toggle the theme when clicked.
btn?.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
});