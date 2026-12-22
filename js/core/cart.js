import { createStore } from "./storage.js";
import { getProduct } from "../data/products.js";
import { STORAGE_KEYS, SHIPPING, COUPONS, MAX_QTY } from "../data/config.js";

const store = createStore(STORAGE_KEYS.cart, []);
const couponStore = createStore(STORAGE_KEYS.coupon, null);

const lineKey = ({ id, size, color }) => [id, size, color].filter(Boolean).join("|");
const clampQty = (qty) => Math.min(Math.max(qty, 1), MAX_QTY);

export const cart = {
  subscribe: store.subscribe,

  items: () =>
    store
      .get()
      .map((line) => ({ ...line, product: getProduct(line.id) }))
      .filter((line) => line.product),

  count: () => store.get().reduce((total, line) => total + line.qty, 0),

  find: (key) => store.get().find((line) => line.key === key),

  add(id, { qty = 1, size = null, color = null } = {}) {
    const key = lineKey({ id, size, color });
    const lines = store.get();
    const existing = lines.find((line) => line.key === key);
    store.set(
      existing
        ? lines.map((line) => (line.key === key ? { ...line, qty: clampQty(line.qty + qty) } : line))
        : [...lines, { key, id, size, color, qty: clampQty(qty) }]
    );
  },

  update(key, qty) {
    if (qty < 1) return cart.remove(key);
    store.set(store.get().map((line) => (line.key === key ? { ...line, qty: clampQty(qty) } : line)));
  },

  remove(key) {
    store.set(store.get().filter((line) => line.key !== key));
  },

  clear() {
    store.set([]);
    couponStore.set(null);
  },

  coupon: () => couponStore.get(),

  applyCoupon(code) {
    const normalized = code.trim().toUpperCase();
    if (!COUPONS[normalized]) return false;
    couponStore.set(normalized);
    return true;
  },

  removeCoupon: () => couponStore.set(null),

  subscribeCoupon: couponStore.subscribe,

  totals() {
    const subtotal = cart.items().reduce((sum, line) => sum + line.product.price * line.qty, 0);
    const savings = cart.items().reduce((sum, line) => sum + (line.product.oldPrice - line.product.price) * line.qty, 0);
    const code = couponStore.get();
    const discount = Math.round(subtotal * (COUPONS[code] ?? 0));
    const shipping = subtotal === 0 || subtotal >= SHIPPING.freeAbove ? 0 : SHIPPING.fee;
    const remainingForFree = Math.max(SHIPPING.freeAbove - subtotal, 0);
    return { subtotal, savings, discount, shipping, remainingForFree, total: subtotal - discount + shipping };
  }
};
