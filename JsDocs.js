const page = document.getElementById("body");
const theme = document.getElementById("toggle");
const sideBar = document.getElementById("side");

function darkTheme() {
  page.style.backgroundColor = "black";
  page.style.color = "white";
  sideBar.style.backgroundColor = "black";
  localStorage.setItem("theme", "dark");
}
function lightTheme() {
  page.style.backgroundColor = "white";
  page.style.color = "black";
  sideBar.style.backgroundColor = "#f0f0f0";
  localStorage.setItem("theme", "light");
}
theme.addEventListener("click", () => {
  if (
    page.style.backgroundColor === "white" ||
    page.style.backgroundColor === ""
  ) {
    darkTheme();
  } else {
    lightTheme();
  }
});
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  darkTheme();
}
