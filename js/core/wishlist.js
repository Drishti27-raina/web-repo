import { createStore } from "./storage.js";
import { STORAGE_KEYS } from "../data/config.js";

const store = createStore(STORAGE_KEYS.wishlist, []);

export const wishlist = {
  subscribe: store.subscribe,
  ids: () => store.get(),
  count: () => store.get().length,
  has: (id) => store.get().includes(id),
  toggle(id) {
    const added = !wishlist.has(id);
    store.set(added ? [...store.get(), id] : store.get().filter((item) => item !== id));
    return added;
  }
};
