import { html } from "../core/dom.js";
import { formatPrice } from "../core/format.js";
import { icon } from "./icons.js";
import { stepper } from "./ui.js";

const variant = ({ size, color }) => html`
  ${size && `<span>Size ${size}</span>`}
  ${color && `<span class="swatch-dot" style="--swatch: ${color}" aria-label="Colour ${color}"></span>`}
`;

export const cartLine = (line) => html`
  <li class="cart-line" data-key="${line.key}">
    <img decoding="async" class="cart-line-img" src="${line.product.image}" alt="${line.product.name}" width="96" height="96" loading="lazy">
    <div class="cart-line-info">
      <a href="product.html?id=${line.id}" class="cart-line-name">${line.product.name}</a>
      <div class="cart-line-meta">${formatPrice(line.product.price)} ${variant(line)}</div>
      ${stepper(line.qty, `data-key="${line.key}"`)}
    </div>
    <div class="cart-line-end">
      <strong>${formatPrice(line.product.price * line.qty)}</strong>
      <button type="button" class="icon-btn icon-btn-sm danger" data-action="remove-line" data-key="${line.key}" aria-label="Remove ${line.product.name}">
        ${icon("trash")}
      </button>
    </div>
  </li>
`;

export const shippingProgress = ({ subtotal, remainingForFree }) => {
  const percent = Math.min((subtotal / (subtotal + remainingForFree || 1)) * 100, 100);
  return html`
    <div class="ship-progress">
      <p>${remainingForFree > 0
        ? `Add <strong>${formatPrice(remainingForFree)}</strong> more for <strong>free shipping</strong>`
        : `${icon("truck")} You've unlocked <strong>free shipping!</strong>`}</p>
      <div class="ship-bar"><span style="--progress: ${percent}%"></span></div>
    </div>
  `;
};
