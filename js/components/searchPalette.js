import { $, $$, html, render, escapeHtml } from "../core/dom.js";
import { formatPrice } from "../core/format.js";
import { registerActions } from "../core/actions.js";
import { searchProducts, featuredProducts } from "../data/products.js";
import { getCategory } from "../data/site.js";
import { icon } from "./icons.js";
import { createDialog } from "./dialog.js";

const MAX_RESULTS = 6;

const template = () => html`
  <div class="palette-panel">
    <label class="palette-search">
      ${icon("search")}
      <input type="search" placeholder="Search products, categories…" aria-label="Search products" autocomplete="off">
      <kbd>Esc</kbd>
    </label>
    <p class="palette-heading"></p>
    <ul class="palette-results" role="listbox"></ul>
    <footer class="palette-foot">
      <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
      <span><kbd>↵</kbd> open</span>
      <a class="palette-all" href="products.html">See all products ${icon("arrowRight")}</a>
    </footer>
  </div>
`;

const resultItem = (product, index) => html`
  <li role="option" class="palette-item" data-id="${product.id}" aria-selected="${index === 0}">
    <img decoding="async" src="${product.image}" alt="" width="48" height="48">
    <span class="palette-item-text">
      <strong>${product.name}</strong>
      <small>${getCategory(product.category)?.label}</small>
    </span>
    <span class="palette-item-price">${formatPrice(product.price)}</span>
  </li>
`;

const isTyping = (target) => target.closest("input, textarea, select, [contenteditable]");

export const initSearchPalette = () => {
  const dialog = createDialog("palette", "Search products");
  render(dialog.element, template());

  const input = $("input", dialog.element);
  const list = $(".palette-results", dialog.element);
  const heading = $(".palette-heading", dialog.element);
  const allLink = $(".palette-all", dialog.element);
  let active = 0;

  const items = () => $$(".palette-item", list);

  const setActive = (index) => {
    const options = items();
    if (!options.length) return;
    active = (index + options.length) % options.length;
    options.forEach((option, i) => option.setAttribute("aria-selected", i === active));
    options[active].scrollIntoView({ block: "nearest" });
  };

  const update = () => {
    const query = input.value.trim();
    const results = (query ? searchProducts(query) : featuredProducts()).slice(0, MAX_RESULTS);
    heading.textContent = query ? `Results for “${query}”` : "Trending now";
    allLink.href = `products.html${query ? `?q=${encodeURIComponent(query)}` : ""}`;
    active = 0;
    render(list, results.length
      ? results.map(resultItem).join("")
      : `<li class="palette-empty">No products match “${escapeHtml(query)}”.</li>`);
  };

  const choose = (item) => {
    if (!item) return (location.href = allLink.href);
    location.href = `product.html?id=${item.dataset.id}`;
  };

  const open = () => {
    input.value = "";
    update();
    dialog.open();
    input.focus();
  };

  input.addEventListener("input", update);
  input.addEventListener("keydown", (event) => {
    const keys = {
      ArrowDown: () => setActive(active + 1),
      ArrowUp: () => setActive(active - 1),
      Enter: () => choose(items()[active])
    };
    if (!keys[event.key]) return;
    event.preventDefault();
    keys[event.key]();
  });

  list.addEventListener("click", (event) => choose(event.target.closest(".palette-item")));
  list.addEventListener("mousemove", (event) => {
    const item = event.target.closest(".palette-item");
    if (item) setActive(items().indexOf(item));
  });

  document.addEventListener("keydown", (event) => {
    const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
    const slash = event.key === "/" && !isTyping(event.target);
    if (!shortcut && !slash) return;
    event.preventDefault();
    dialog.isOpen() ? dialog.close() : open();
  });

  registerActions({ "open-search": open });
};
