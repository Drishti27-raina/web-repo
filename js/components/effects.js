import { prefersReducedMotion } from "../core/dom.js";

const FADE_SELECTOR = ":is(.product-media, .category-card, .product-gallery, .split-media) img";
const HOVER_SELECTOR = "a, button, [data-action], label, select, summary";
const VIEW_SELECTOR = ".product-media, .category-card";
const TILT = 6;
const MAGNET = 0.3;

const hasFinePointer = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

const initImageFade = () => {
  const reveal = (image) => image.classList.add("is-loaded");
  document.addEventListener("load", (event) => event.target.matches?.(FADE_SELECTOR) && reveal(event.target), true);
  document.addEventListener("error", (event) => event.target.matches?.(FADE_SELECTOR) && reveal(event.target), true);
  new MutationObserver(() => {
    document.querySelectorAll(`${FADE_SELECTOR}:not(.is-loaded)`).forEach((image) => image.complete && reveal(image));
  }).observe(document.body, { childList: true, subtree: true });
  document.querySelectorAll(FADE_SELECTOR).forEach((image) => image.complete && reveal(image));
};

const initTilt = () => {
  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest(".product-card");
    if (!card || event.buttons) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
    card.style.setProperty("--ry", `${(x - 0.5) * TILT}deg`);
    card.style.setProperty("--rx", `${(0.5 - y) * TILT}deg`);
  });

  document.addEventListener("pointerout", (event) => {
    const card = event.target.closest(".product-card");
    if (card && !card.contains(event.relatedTarget)) ["--rx", "--ry"].forEach((prop) => card.style.removeProperty(prop));
  });
};

const initMagnetic = () => {
  let active = null;
  const release = () => {
    active?.style.removeProperty("translate");
    active = null;
  };

  document.addEventListener("pointermove", (event) => {
    const target = event.target.closest("[data-magnetic]");
    if (target !== active) release();
    if (!target) return;
    active = target;
    const { left, top, width, height } = target.getBoundingClientRect();
    const dx = (event.clientX - left - width / 2) * MAGNET;
    const dy = (event.clientY - top - height / 2) * MAGNET;
    target.style.translate = `${dx}px ${dy}px`;
  });

  document.addEventListener("pointerleave", release);
};

const initCursor = () => {
  const cursor = document.createElement("div");
  cursor.className = "cursor";
  cursor.innerHTML = "<span>View</span>";
  document.body.append(cursor);

  const pointer = { x: -100, y: -100 };
  const position = { x: -100, y: -100 };

  document.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    cursor.classList.add("is-active");
    cursor.classList.toggle("is-view", Boolean(event.target.closest(VIEW_SELECTOR)) && !event.target.closest("button"));
    cursor.classList.toggle("is-hover", Boolean(event.target.closest(HOVER_SELECTOR)));
  });

  document.documentElement.addEventListener("pointerleave", () => cursor.classList.remove("is-active"));
  document.addEventListener("pointerdown", () => cursor.classList.add("is-pressed"));
  document.addEventListener("pointerup", () => cursor.classList.remove("is-pressed"));

  let frame = 0;
  const follow = () => {
    position.x += (pointer.x - position.x) * 0.2;
    position.y += (pointer.y - position.y) * 0.2;
    cursor.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
    const settled = Math.abs(pointer.x - position.x) < 0.1 && Math.abs(pointer.y - position.y) < 0.1;
    frame = settled ? 0 : requestAnimationFrame(follow);
  };
  document.addEventListener("pointermove", () => {
    if (!frame) frame = requestAnimationFrame(follow);
  });
};

const initProductLinks = () => {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-product-link]");
    const image = link?.closest(".product-card")?.querySelector(".product-media img");
    if (image) image.style.viewTransitionName = "product-image";
  });

  addEventListener("pageshow", () => {
    document.querySelectorAll(".product-media img").forEach((image) => image.style.removeProperty("view-transition-name"));
  });
};

export const initEffects = () => {
  initImageFade();
  initProductLinks();
  if (prefersReducedMotion() || !hasFinePointer()) return;
  initTilt();
  initMagnetic();
  initCursor();
};
