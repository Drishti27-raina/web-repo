import { prefersReducedMotion } from "../core/dom.js";
import { icon } from "./icons.js";

export const initBackToTop = () => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "back-to-top";
  button.setAttribute("aria-label", "Back to top");
  button.innerHTML = icon("arrowUp");
  document.body.append(button);

  button.addEventListener("click", () => scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" }));
  let visible = false;
  addEventListener("scroll", () => {
    if (visible === scrollY > 600) return;
    visible = !visible;
    button.classList.toggle("is-visible", visible);
  }, { passive: true });
};
