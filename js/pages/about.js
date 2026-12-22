import { $$, onVisible, prefersReducedMotion } from "../core/dom.js";
import { formatNumber } from "../core/format.js";

const DURATION = 1600;

const animateCounter = (element) => {
  const target = Number(element.dataset.counter);
  const suffix = element.dataset.suffix ?? "";
  const decimals = Number(element.dataset.decimals ?? 0);
  const show = (value) => (element.textContent = `${decimals ? value.toFixed(decimals) : formatNumber(Math.round(value))}${suffix}`);

  if (prefersReducedMotion()) return show(target);

  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / DURATION, 1);
    show(target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

export const init = () => onVisible($$("[data-counter]"), animateCounter);
