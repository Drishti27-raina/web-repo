import { $, $$, html, render, prefersReducedMotion } from "../core/dom.js";

const INTERVAL = 5500;
const SWIPE_THRESHOLD = 50;

export const initSlider = (root) => {
  const slides = $$(".slide", root);
  const dots = $(".slider-dots", root);
  let current = 0;
  let timer;

  render(dots, slides.map((_, index) => html`
    <button type="button" class="slider-dot" aria-label="Go to slide ${index + 1}"></button>
  `).join(""));

  const go = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
      slide.inert = i !== current;
    });
    $$(".slider-dot", root).forEach((dot, i) => dot.setAttribute("aria-current", i === current));
  };

  const stop = () => clearInterval(timer);
  const start = () => {
    stop();
    if (!prefersReducedMotion()) timer = setInterval(() => go(current + 1), INTERVAL);
  };

  root.addEventListener("click", (event) => {
    const dot = event.target.closest(".slider-dot");
    const arrow = event.target.closest("[data-slide]");
    if (dot) go($$(".slider-dot", root).indexOf(dot));
    if (arrow) go(current + (arrow.dataset.slide === "next" ? 1 : -1));
    if (dot || arrow) start();
  });

  root.addEventListener("keydown", (event) => {
    const moves = { ArrowRight: 1, ArrowLeft: -1 };
    if (!moves[event.key]) return;
    go(current + moves[event.key]);
    start();
  });

  let startX = null;
  root.addEventListener("pointerdown", (event) => (startX = event.clientX));
  root.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const delta = event.clientX - startX;
    startX = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    go(current + (delta < 0 ? 1 : -1));
    start();
  });

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  go(0);
  start();
};
