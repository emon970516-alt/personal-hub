const clock = document.querySelector("#clock");
const date = document.querySelector("#date");
const year = document.querySelector("#year");
const themeButton = document.querySelector("#themeButton");

function updateTime() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  date.textContent = now.toLocaleDateFormat
    ? now.toLocaleDateFormat()
    : now.toISOString().slice(0, 10).replaceAll("-", ".");
  year.textContent = now.getFullYear();
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") document.body.classList.add("light");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
});

updateTime();
setInterval(updateTime, 1000);
