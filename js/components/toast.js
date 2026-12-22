import { html } from "../core/dom.js";
import { icon } from "./icons.js";

const DURATION = 3200;
let region;

const ensureRegion = () => {
  if (!region) {
    region = Object.assign(document.createElement("div"), { className: "toast-region", popover: "manual" });
    region.setAttribute("role", "status");
    region.setAttribute("aria-live", "polite");
    document.body.append(region);
  }
  if (region.showPopover) {
    if (region.matches(":popover-open")) region.hidePopover();
    region.showPopover();
  }
  return region;
};

export const toast = (message, { type = "success", actionLabel, action } = {}) => {
  const element = document.createElement("div");
  element.className = `toast toast-${type}`;
  element.innerHTML = html`
    <span class="toast-icon">${icon(type === "error" ? "alert" : "check")}</span>
    <p>${message}</p>
    ${actionLabel && `<button type="button" class="toast-action">${actionLabel}</button>`}
  `;

  const dismiss = () => {
    element.classList.add("is-leaving");
    element.addEventListener("animationend", () => element.remove(), { once: true });
  };

  element.querySelector(".toast-action")?.addEventListener("click", () => {
    action?.();
    dismiss();
  });

  ensureRegion().append(element);
  setTimeout(dismiss, DURATION);
};
