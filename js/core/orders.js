import { createStore } from "./storage.js";
import { STORAGE_KEYS, DELIVERY_DAYS } from "../data/config.js";

const store = createStore(STORAGE_KEYS.orders, []);
const DAY = 24 * 60 * 60 * 1000;

const STEPS = [
  { label: "Order placed", offset: 0 },
  { label: "Packed", offset: 1 },
  { label: "Shipped", offset: 2 },
  { label: "Out for delivery", offset: DELIVERY_DAYS - 1 },
  { label: "Delivered", offset: DELIVERY_DAYS }
];

const orderNumber = () => `DL${Date.now().toString(36).toUpperCase().slice(-6)}`;

export const orders = {
  forUser: (userId) => store.get().filter((order) => order.userId === userId).sort((a, b) => b.createdAt - a.createdAt),

  find: (id) => store.get().find((order) => order.id === id),

  create({ userId, lines, totals, address, payment }) {
    const order = {
      id: orderNumber(),
      userId,
      items: lines.map(({ id, qty, size, color, product }) => ({
        id, qty, size, color, name: product.name, price: product.price, image: product.image
      })),
      totals,
      address,
      payment,
      createdAt: Date.now()
    };
    store.set([order, ...store.get()]);
    return order;
  },

  timeline: ({ createdAt }) =>
    STEPS.map(({ label, offset }) => {
      const date = createdAt + offset * DAY;
      return { label, date, done: Date.now() >= date };
    }),

  status: (order) => orders.timeline(order).filter((step) => step.done).at(-1).label,

  deliveryDate: ({ createdAt }) => createdAt + DELIVERY_DAYS * DAY
};
