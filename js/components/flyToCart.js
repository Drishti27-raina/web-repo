import { prefersReducedMotion } from "../core/dom.js";

export const flyToCart = (image) => {
  const target = document.querySelector('.site-header [data-action="open-cart"]');
  if (!image || !target || prefersReducedMotion()) return;

  const from = image.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const headerShift = parseFloat(getComputedStyle(target.closest(".site-header")).translate.split(" ")[1]) || 0;
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top - headerShift + to.height / 2 - (from.top + from.height / 2);

  const clone = image.cloneNode();
  clone.className = "fly-image";
  Object.assign(clone.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
  document.body.append(clone);

  clone
    .animate(
      [
        { transform: "translate(0, 0) scale(1)", opacity: 1, borderRadius: "16px" },
        { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 120}px) scale(0.45)`, opacity: 0.95, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.06)`, opacity: 0.3, borderRadius: "50%" }
      ],
      { duration: 850, easing: "cubic-bezier(0.55, 0, 0.3, 1)" }
    )
    .finished.then(() => {
      clone.remove();
      target.animate([{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 400, easing: "ease-out" });
    });
};
