import { html, prefersReducedMotion } from "../core/dom.js";
import { icon } from "./icons.js";
import { productCard } from "./productCard.js";

export const railNav = () => html`
  <div class="rail-nav">
    <button type="button" class="icon-btn icon-btn-lg" data-rail-step="-1" aria-label="Scroll left">${icon("chevronLeft")}</button>
    <button type="button" class="icon-btn icon-btn-lg" data-rail-step="1" aria-label="Scroll right">${icon("chevronRight")}</button>
  </div>
`;

export const railTrack = (items) => `<div class="rail-track">${items.map(productCard).join("")}</div>`;

export const initRail = (section) => {
  const track = section.querySelector(".rail-track");
  const buttons = section.querySelectorAll("[data-rail-step]");
  if (!track) return;

  const sync = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    buttons.forEach((button) => {
      button.disabled = Number(button.dataset.railStep) < 0 ? track.scrollLeft <= 2 : track.scrollLeft >= max;
    });
  };

  buttons.forEach((button) =>
    button.addEventListener("click", () =>
      track.scrollBy({
        left: Number(button.dataset.railStep) * track.clientWidth * 0.8,
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      })
    )
  );
  track.addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
  sync();
};
