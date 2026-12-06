(() => {
  const themeToggle = document.querySelector(".theme-toggle");
  const themeLabel = themeToggle.querySelector(".theme-label");
  const themeIcon = themeToggle.querySelector("[aria-hidden]");

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("tools-theme", theme);
    const dark = theme === "dark";
    themeToggle.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
    themeLabel.textContent = dark ? "Light" : "Dark";
    themeIcon.textContent = dark ? "☀" : "◐";
  }

  const savedTheme = localStorage.getItem("tools-theme");
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  setTheme(savedTheme || systemTheme);

  themeToggle.addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
})();
