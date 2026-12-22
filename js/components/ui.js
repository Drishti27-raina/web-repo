import { html } from "../core/dom.js";
import { formatPrice, discountPercent } from "../core/format.js";
import { brand } from "../data/site.js";
import { icon } from "./icons.js";

export const logo = () => html`
  <a class="logo" href="index.html" aria-label="${brand.name} home">
    <span class="logo-mark">${icon("bag")}</span>
    <span class="logo-text">${brand.logo[0]}<span>${brand.logo[1]}</span></span>
  </a>
`;

export const rating = (value, reviews) => html`
  <div class="rating" aria-label="Rated ${value} out of 5">
    <span class="rating-stars">
      ${Array.from({ length: 5 }, (_, index) => icon("star", index < Math.round(value) ? "is-filled" : ""))}
    </span>
    <span class="rating-value">${value}</span>
    ${reviews !== undefined && `<span class="rating-count">(${reviews})</span>`}
  </div>
`;

export const price = (product, className = "") => html`
  <div class="price ${className}">
    <strong class="price-now">${formatPrice(product.price)}</strong>
    ${product.oldPrice > product.price && html`
      <s class="price-old">${formatPrice(product.oldPrice)}</s>
      <span class="price-off">${discountPercent(product)}% off</span>
    `}
  </div>
`;

export const stepper = (qty, attrs = "") => html`
  <div class="stepper" ${attrs}>
    <button type="button" class="stepper-btn" data-step="-1" aria-label="Decrease quantity">${icon("minus")}</button>
    <output class="stepper-value" aria-live="polite">${qty}</output>
    <button type="button" class="stepper-btn" data-step="1" aria-label="Increase quantity">${icon("plus")}</button>
  </div>
`;

export const emptyState = ({ iconName, title, text, action = "" }) => html`
  <div class="empty-state">
    <span class="empty-icon">${icon(iconName)}</span>
    <h3>${title}</h3>
    <p>${text}</p>
    ${action}
  </div>
`;
