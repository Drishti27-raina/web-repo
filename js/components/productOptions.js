import { html } from "../core/dom.js";
import { MAX_QTY } from "../data/config.js";
import { icon } from "./icons.js";
import { stepper } from "./ui.js";
import { wishlistButton } from "./productCard.js";
import { addToCart } from "./shopActions.js";
import { flyToCart } from "./flyToCart.js";

const optionGroup = (name, legend, values, render) => html`
  <fieldset class="option-group">
    <legend>${legend}</legend>
    <div class="options options-${name}">
      ${values.map((value, index) => html`
        <label class="option">
          <input type="radio" name="${name}" value="${value}" ${index === 0 && "checked"}>
          ${render(value)}
        </label>
      `)}
    </div>
  </fieldset>
`;

const stockNote = ({ stock }) =>
  stock
    ? `<p class="stock-note is-low">${icon("flame")} Only ${stock} left in stock — order soon</p>`
    : `<p class="stock-note">${icon("check")} In stock and ready to ship</p>`;

export const perksList = () => html`
  <ul class="perks-list">
    <li>${icon("truck")} Free delivery on orders over ₹999</li>
    <li>${icon("rotate")} Easy 7-day returns</li>
    <li>${icon("shield")} Secure checkout</li>
  </ul>
`;

export const buyForm = (product, { buyNow = false } = {}) => html`
  <form class="buy-form" data-id="${product.id}">
    ${product.colors && optionGroup("color", "Colour", product.colors, (value) =>
      `<span class="swatch" style="--swatch: ${value}" aria-label="${value}"></span>`)}
    ${product.sizes && optionGroup("size", "Size", product.sizes, (value) => `<span class="chip">${value}</span>`)}
    ${stockNote(product)}
    <div class="buy-actions">
      ${stepper(1, "data-qty-stepper")}
      <button type="submit" class="btn btn-primary btn-lg" data-magnetic>${icon("bag")} Add to Cart</button>
      ${wishlistButton(product.id, "icon-btn icon-btn-lg")}
    </div>
    ${buyNow && `<button type="submit" class="btn btn-outline btn-lg btn-block" data-buy-now>${icon("zap")} Buy Now</button>`}
  </form>
`;

export const initBuyForms = () => {
  document.addEventListener("click", (event) => {
    const step = event.target.closest("[data-qty-stepper] [data-step]");
    if (!step) return;
    const output = step.closest("[data-qty-stepper]").querySelector("output");
    output.textContent = Math.min(Math.max(Number(output.textContent) + Number(step.dataset.step), 1), MAX_QTY);
  });

  document.addEventListener("submit", (event) => {
    const form = event.target.closest(".buy-form");
    if (!form) return;
    event.preventDefault();
    const { color, size } = form.elements;
    addToCart(form.dataset.id, {
      qty: Number(form.querySelector("[data-qty-stepper] output").textContent),
      color: color?.value ?? null,
      size: size?.value ?? null
    });
    flyToCart(form.closest("[data-buy-root]")?.querySelector("img"));
    if (event.submitter?.hasAttribute("data-buy-now")) location.href = "checkout.html";
    form.dispatchEvent(new CustomEvent("buy:added", { bubbles: true }));
  });
};
