import { $, html, render } from "../core/dom.js";
import { cart } from "../core/cart.js";
import { pluralize } from "../core/format.js";
import { auth, loginUrl } from "../core/auth.js";
import { products } from "../data/products.js";
import { icon } from "../components/icons.js";
import { emptyState } from "../components/ui.js";
import { cartLine, shippingProgress } from "../components/cartLine.js";
import { productGrid } from "../components/productCard.js";
import { totalsRows } from "../components/orderSummary.js";
import { toast } from "../components/toast.js";

const RECOMMENDED_COUNT = 4;

const couponBlock = (code) =>
  code
    ? html`
      <div class="coupon-applied">
        ${icon("tag")}<span><strong>${code}</strong> applied</span>
        <button type="button" class="link-btn" data-remove-coupon>Remove</button>
      </div>`
    : html`
      <form class="coupon-form" data-coupon-form novalidate>
        <label class="visually-hidden" for="coupon">Coupon code</label>
        <input id="coupon" name="coupon" placeholder="Coupon code (try SAVE10)" autocomplete="off">
        <button type="submit" class="btn btn-outline">Apply</button>
      </form>`;

const summary = (totals, code) => html`
  <h2>Order Summary</h2>
  ${shippingProgress(totals)}
  ${totalsRows(totals, code)}
  ${couponBlock(code)}
  <a class="btn btn-primary btn-lg btn-block" href="${auth.user() ? "checkout.html" : loginUrl("checkout.html")}" data-magnetic>
    Proceed to Checkout ${icon("arrowRight")}
  </a>
  <p class="secure-note">${icon(auth.user() ? "shield" : "lock")} ${auth.user() ? "Safe &amp; secure checkout" : "You'll be asked to sign in to continue"}</p>
`;

const layout = (items) => html`
  <section class="cart-panel card" aria-labelledby="cart-items-title">
    <header class="cart-panel-head">
      <h2 id="cart-items-title">${pluralize(cart.count(), "item")}</h2>
      <button type="button" class="link-btn danger" data-clear-cart>${icon("trash")} Clear cart</button>
    </header>
    <ul class="cart-lines">${items.map(cartLine)}</ul>
    <a class="btn btn-ghost" href="products.html">${icon("chevronLeft")} Continue Shopping</a>
  </section>
  <aside class="summary card" id="summary">${summary(cart.totals(), cart.coupon())}</aside>
`;

const emptyCart = () => emptyState({
  iconName: "bag",
  title: "Your cart is empty",
  text: "Explore our collection and add your favourites to the cart.",
  action: `<a class="btn btn-primary" href="products.html">Start Shopping ${icon("arrowRight")}</a>`
});

const recommended = () => {
  const inCart = new Set(cart.items().map((line) => line.id));
  return products.filter((p) => !inCart.has(p.id)).sort((a, b) => b.rating - a.rating).slice(0, RECOMMENDED_COUNT);
};

export const init = () => {
  const root = $("#cart-root");

  const update = () => {
    const items = cart.items();
    root.classList.toggle("is-empty", !items.length);
    render(root, items.length ? layout(items) : emptyCart());
    render($("#recommended"), productGrid(recommended()));
  };

  root.addEventListener("submit", (event) => {
    event.preventDefault();
    const applied = cart.applyCoupon(event.target.elements.coupon.value);
    toast(applied ? "Coupon applied successfully!" : "That coupon code is not valid.", { type: applied ? "success" : "error" });
  });

  root.addEventListener("click", (event) => {
    if (event.target.closest("[data-remove-coupon]")) cart.removeCoupon();
    if (event.target.closest("[data-clear-cart]")) cart.clear();
  });

  cart.subscribe(update);
  cart.subscribeCoupon(update);
  update();
  if (location.hash) $(location.hash)?.scrollIntoView({ block: "start" });
};
