const actions = new Map();

export const registerActions = (handlers) => {
  Object.entries(handlers).forEach(([name, handler]) => actions.set(name, handler));
};

export const initActions = () => {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-action]");
    const handler = trigger && actions.get(trigger.dataset.action);
    if (!handler) return;
    event.preventDefault();
    handler(trigger, event);
  });
};
