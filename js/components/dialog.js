export const createDialog = (className, label) => {
  const dialog = document.createElement("dialog");
  dialog.className = className;
  dialog.setAttribute("aria-label", label);
  document.body.append(dialog);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-close]")) dialog.close();
  });

  dialog.addEventListener("close", () => document.documentElement.classList.remove("has-overlay"));

  return {
    element: dialog,
    open() {
      if (!dialog.open) dialog.showModal();
      document.documentElement.classList.add("has-overlay");
    },
    close: () => dialog.close(),
    isOpen: () => dialog.open
  };
};
