// Toggle Mobile Menu Script
const btn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile");

btn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Dark Mode
const darkToggle = document.querySelector("#dark-toggle");
const html = document.querySelector("html");
const toggleCircle = document.querySelector(".toggle-circle");
const toggleCircleMobile = document.querySelector(".toggle-circle-mobile");

// 🔁 Saat halaman dimuat, cek preferensi
if (localStorage.getItem("theme") === "dark") {
  html.classList.add("dark");
  darkToggle.checked = true;
  toggleCircle?.classList.add("translate-x-3");
  toggleCircleMobile?.classList.add("translate-x-3");
}

// 🌓 Event toggle
darkToggle.addEventListener("click", function () {
  if (darkToggle.checked) {
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
    toggleCircle?.classList.add("translate-x-3");
    toggleCircleMobile?.classList.add("translate-x-3");
  } else {
    html.classList.remove("dark");
    localStorage.setItem("theme", "light");
    toggleCircle?.classList.remove("translate-x-3");
    toggleCircleMobile?.classList.remove("translate-x-3");
  }
});
