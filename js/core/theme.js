import { storage } from "./storage.js";
import { prefersReducedMotion } from "./dom.js";
import { STORAGE_KEYS } from "../data/config.js";

const root = document.documentElement;

const currentTheme = () => root.dataset.theme ?? "light";

const applyTheme = (theme) => {
  root.dataset.theme = theme;
  storage.set(STORAGE_KEYS.theme, theme);
};

export const toggleTheme = (origin) => {
  const next = currentTheme() === "dark" ? "light" : "dark";

  if (!document.startViewTransition || prefersReducedMotion()) return applyTheme(next);

  const { left, top, width, height } = origin.getBoundingClientRect();
  root.style.setProperty("--reveal-x", `${left + width / 2}px`);
  root.style.setProperty("--reveal-y", `${top + height / 2}px`);
  root.classList.add("theme-transition");
  document.startViewTransition(() => applyTheme(next)).finished.finally(() => root.classList.remove("theme-transition"));
};
