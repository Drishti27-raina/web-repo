import { createStore } from "./storage.js";
import { getProduct } from "../data/products.js";
import { STORAGE_KEYS, RECENT_LIMIT } from "../data/config.js";

const store = createStore(STORAGE_KEYS.recent, []);

export const recent = {
  track: (id) => store.set([id, ...store.get().filter((item) => item !== id)].slice(0, RECENT_LIMIT)),
  products: (excludeId) => store.get().filter((id) => id !== excludeId).map(getProduct).filter(Boolean)
};
