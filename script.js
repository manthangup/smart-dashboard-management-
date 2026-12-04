const toggleBtn = document.getElementById("theme-toggle");
const themeIcon = toggleBtn.querySelector(".theme-icon");
const themeLabel = toggleBtn.querySelector(".theme-label");
const rootElement = document.documentElement;

// Load saved preference or default to system preference
const savedTheme = localStorage.getItem("campus-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

applyTheme(initialTheme);

toggleBtn.addEventListener("click", () => {
  const currentTheme = rootElement.getAttribute("data-theme");
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("campus-theme", nextTheme);
});

function applyTheme(theme) {
  rootElement.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
  toggleBtn.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
}