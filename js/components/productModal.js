import { html } from "../core/dom.js";
import { registerActions } from "../core/actions.js";
import { getProduct } from "../data/products.js";
import { getCategory } from "../data/site.js";
import { icon } from "./icons.js";
import { rating, price } from "./ui.js";
import { buyForm, perksList } from "./productOptions.js";
import { createDialog } from "./dialog.js";

let dialog;

const template = (product) => html`
  <div class="modal-panel" data-buy-root>
    <button type="button" class="icon-btn modal-close" data-close aria-label="Close">${icon("close")}</button>
    <div class="modal-media">
      <img decoding="async" src="${product.image}" alt="${product.name}" width="600" height="600">
    </div>
    <div class="modal-info">
      <span class="product-category">${getCategory(product.category)?.label}</span>
      <h2 class="modal-title">${product.name}</h2>
      ${rating(product.rating, `${product.reviews} reviews`)}
      ${price(product, "price-lg")}
      <p class="modal-desc">${product.details}</p>
      ${buyForm(product)}
      ${perksList()}
      <a class="link-btn" href="product.html?id=${product.id}">View full details ${icon("arrowRight")}</a>
    </div>
  </div>
`;

const openProduct = (id) => {
  const product = getProduct(id);
  if (!product) return;
  dialog.element.innerHTML = template(product);
  dialog.open();
};

export const initProductModal = () => {
  dialog = createDialog("modal", "Product details");
  dialog.element.addEventListener("buy:added", () => dialog.close());
  registerActions({ "view-product": (trigger) => openProduct(trigger.dataset.id) });
};
