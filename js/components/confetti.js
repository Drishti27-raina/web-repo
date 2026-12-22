import { prefersReducedMotion } from "../core/dom.js";

const COLORS = ["#b8893f", "#e6c784", "#161412", "#f3efe8", "#d4a85a"];
const COUNT = 160;
const GRAVITY = 0.18;
const DURATION = 4200;

export const launchConfetti = () => {
  if (prefersReducedMotion()) return;

  const canvas = document.createElement("canvas");
  canvas.className = "confetti";
  document.body.append(canvas);
  const context = canvas.getContext("2d");
  const ratio = devicePixelRatio || 1;
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  context.scale(ratio, ratio);

  const pieces = Array.from({ length: COUNT }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 200,
    y: innerHeight / 3,
    vx: (Math.random() - 0.5) * 14,
    vy: Math.random() * -12 - 4,
    size: Math.random() * 8 + 4,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.3,
    color: COLORS[Math.floor(Math.random() * COLORS.length)]
  }));

  const start = performance.now();
  const frame = (now) => {
    const elapsed = now - start;
    context.clearRect(0, 0, innerWidth, innerHeight);
    context.globalAlpha = Math.max(1 - elapsed / DURATION, 0);
    pieces.forEach((piece) => {
      piece.vy += GRAVITY;
      piece.vx *= 0.99;
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.rotation += piece.spin;
      context.save();
      context.translate(piece.x, piece.y);
      context.rotate(piece.rotation);
      context.fillStyle = piece.color;
      context.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
      context.restore();
    });
    if (elapsed < DURATION) requestAnimationFrame(frame);
    else canvas.remove();
  };
  requestAnimationFrame(frame);
};
