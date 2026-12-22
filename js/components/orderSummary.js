import { html } from "../core/dom.js";
import { formatPrice } from "../core/format.js";

const summaryRow = (label, value, className = "") => html`
  <div class="summary-row ${className}"><span>${label}</span><strong>${value}</strong></div>
`;

export const totalsRows = (totals, code = totals.code) => html`
  ${summaryRow("Subtotal", formatPrice(totals.subtotal))}
  ${totals.savings > 0 && summaryRow("You save", `−${formatPrice(totals.savings)}`, "is-positive")}
  ${totals.discount > 0 && summaryRow(`Coupon (${code})`, `−${formatPrice(totals.discount)}`, "is-positive")}
  ${summaryRow("Shipping", totals.shipping ? formatPrice(totals.shipping) : "Free")}
  ${summaryRow("Total", formatPrice(totals.total), "summary-total")}
`;

export const miniLine = ({ name, image, qty, price, size }) => html`
  <li class="mini-line">
    <span class="mini-line-img"><img decoding="async" src="${image}" alt="" width="56" height="56"><span class="mini-qty">${qty}</span></span>
    <span class="mini-line-text"><strong>${name}</strong>${size && `<small>Size ${size}</small>`}</span>
    <span class="mini-line-price">${formatPrice(price * qty)}</span>
  </li>
`;
