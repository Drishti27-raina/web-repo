(() => {
  const root = document.documentElement;
  try {
    const saved = JSON.parse(localStorage.getItem("shopease-theme"));
    root.dataset.theme = saved ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  } catch {
    root.dataset.theme = "light";
  }
})();
