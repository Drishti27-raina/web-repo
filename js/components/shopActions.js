import { $$ } from "../core/dom.js";
import { cart } from "../core/cart.js";
import { wishlist } from "../core/wishlist.js";
import { registerActions } from "../core/actions.js";
import { getProduct } from "../data/products.js";
import { icon } from "./icons.js";
import { toast } from "./toast.js";
import { flyToCart } from "./flyToCart.js";

const openCart = () => document.dispatchEvent(new CustomEvent("cart:open"));

export const addToCart = (id, options) => {
  const product = getProduct(id);
  cart.add(id, options);
  toast(`<strong>${product.name}</strong> added to your cart.`, { actionLabel: "View cart", action: openCart });
};

const defaultOptions = ({ sizes, colors }) => ({ size: sizes?.[0] ?? null, color: colors?.[0] ?? null });

const flashAdded = (button) => {
  if (button.classList.contains("is-added")) return;
  const original = button.innerHTML;
  button.classList.add("is-added");
  button.innerHTML = `${icon("check")} Added`;
  setTimeout(() => {
    button.classList.remove("is-added");
    button.innerHTML = original;
  }, 1400);
};

const syncWishlistButtons = () => {
  $$('[data-action="toggle-wishlist"]').forEach((button) => {
    const active = wishlist.has(button.dataset.id);
    button.setAttribute("aria-pressed", active);
    button.setAttribute("aria-label", active ? "Remove from wishlist" : "Add to wishlist");
  });
};

const stepCartLine = (event) => {
  const button = event.target.closest(".stepper[data-key] [data-step]");
  if (!button) return;
  const { key } = button.closest(".stepper").dataset;
  const line = cart.find(key);
  if (line) cart.update(key, line.qty + Number(button.dataset.step));
};

export const initShopActions = () => {
  registerActions({
    "add-to-cart": (button) => {
      addToCart(button.dataset.id, defaultOptions(getProduct(button.dataset.id)));
      flyToCart(button.closest(".product-card, [data-buy-root]")?.querySelector("img"));
      flashAdded(button);
    },
    "toggle-wishlist": (button) => {
      const added = wishlist.toggle(button.dataset.id);
      toast(added ? "Saved to your wishlist." : "Removed from your wishlist.", { type: added ? "success" : "info" });
    },
    "remove-line": (button) => {
      const line = cart.find(button.dataset.key);
      cart.remove(button.dataset.key);
      toast("Item removed from cart.", {
        type: "info",
        actionLabel: "Undo",
        action: () => cart.add(line.id, line)
      });
    },
    "open-cart": openCart
  });

  document.addEventListener("click", stepCartLine);
  wishlist.subscribe(syncWishlistButtons);
};
