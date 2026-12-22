export const storage = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }
};

export const createStore = (key, fallback) => {
  let state = storage.get(key, fallback);
  const listeners = new Set();
  const emit = () => listeners.forEach((listener) => listener(state));

  window.addEventListener("storage", (event) => {
    if (event.key !== key) return;
    state = storage.get(key, fallback);
    emit();
  });

  return {
    get: () => state,
    set(next) {
      state = next;
      storage.set(key, state);
      emit();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
};
