import { html } from "../core/dom.js";
import { cart } from "../core/cart.js";
import { formatPrice } from "../core/format.js";
import { icon } from "./icons.js";
import { emptyState } from "./ui.js";
import { cartLine, shippingProgress } from "./cartLine.js";
import { createDialog } from "./dialog.js";

const filled = (items, totals) => html`
  ${shippingProgress(totals)}
  <ul class="cart-lines drawer-lines">${items.map(cartLine)}</ul>
  <footer class="drawer-foot">
    <div class="summary-row summary-total"><span>Subtotal</span><strong>${formatPrice(totals.subtotal)}</strong></div>
    <p class="muted">Shipping and coupons are applied at checkout.</p>
    <div class="drawer-buttons">
      <a class="btn btn-outline" href="cart.html">View Cart</a>
      <a class="btn btn-primary" href="cart.html#summary">Checkout ${icon("arrowRight")}</a>
    </div>
  </footer>
`;

const template = () => {
  const items = cart.items();
  return html`
    <div class="drawer-panel">
      <header class="drawer-head">
        <h2>Your Cart <span class="pill">${cart.count()}</span></h2>
        <button type="button" class="icon-btn" data-close aria-label="Close cart">${icon("close")}</button>
      </header>
      ${items.length
        ? filled(items, cart.totals())
        : emptyState({
            iconName: "bag",
            title: "Your cart is empty",
            text: "Looks like you haven't added anything yet.",
            action: '<a class="btn btn-primary" href="products.html">Start Shopping</a>'
          })}
    </div>
  `;
};

export const initCartDrawer = () => {
  const dialog = createDialog("drawer", "Shopping cart");
  const update = () => {
    dialog.element.innerHTML = template();
  };

  cart.subscribe(update);
  document.addEventListener("cart:open", () => {
    update();
    dialog.open();
  });
};
