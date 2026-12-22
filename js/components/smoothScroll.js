import { prefersReducedMotion } from "../core/dom.js";

const SMOOTHNESS = 9;
const LINE_HEIGHT = 16;
const SETTLE = 0.4;

const scrollableParent = (element, deltaY) => {
  for (let node = element; node && node !== document.body; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    const scrollable = /auto|scroll/.test(overflowY) && node.scrollHeight > node.clientHeight;
    if (!scrollable) continue;
    const atTop = node.scrollTop <= 0;
    const atBottom = Math.ceil(node.scrollTop + node.clientHeight) >= node.scrollHeight;
    if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return node;
  }
  return null;
};

const normalizeDelta = ({ deltaY, deltaMode }) => {
  if (deltaMode === 1) return deltaY * LINE_HEIGHT;
  if (deltaMode === 2) return deltaY * innerHeight;
  return deltaY;
};

export const initSmoothScroll = () => {
  if (prefersReducedMotion() || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const root = document.documentElement;
  let current = scrollY;
  let target = scrollY;
  let lastTime = 0;
  let frame = 0;

  const maxScroll = () => root.scrollHeight - innerHeight;

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const tick = (now) => {
    if (Math.abs(scrollY - current) > 2) {
      current = target = scrollY;
      return stop();
    }
    const dt = Math.min((now - (lastTime || now)) / 1000, 0.05);
    lastTime = now;
    current += (target - current) * (1 - Math.exp(-SMOOTHNESS * dt));
    if (Math.abs(target - current) < SETTLE) current = target;
    scrollTo({ top: current, behavior: "instant" });
    if (current === target) return stop();
    frame = requestAnimationFrame(tick);
  };

  addEventListener(
    "wheel",
    (event) => {
      if (event.ctrlKey || root.classList.contains("has-overlay")) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (scrollableParent(event.target, event.deltaY)) return;

      event.preventDefault();
      if (!frame) {
        current = scrollY;
        target = scrollY;
        lastTime = 0;
      }
      target = Math.min(Math.max(target + normalizeDelta(event), 0), maxScroll());
      if (!frame) frame = requestAnimationFrame(tick);
    },
    { passive: false }
  );

  addEventListener("scroll", () => {
    if (!frame) current = target = scrollY;
  }, { passive: true });
};
