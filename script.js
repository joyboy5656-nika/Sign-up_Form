/* defining characters */
const btn = document.querySelector(".theme");
let mode = window.matchMedia("(prefers-color-scheme: dark)").matches;
const root = document.documentElement;
const image = document.querySelector(".theme_btn");
const Night = "./images/light.svg";
const light = "./images/dark.svg";
/* to decide the system default */
if (mode) {
  root.classList.add("dark");
  image.src = Night;
}
/* function to change the theme on user preference */
function changeTheme() {
  root.classList.toggle("dark");
  image.src = root.classList.contains("dark") ? Night : light;
}
btn.addEventListener("click", changeTheme);
