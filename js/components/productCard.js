import { html } from "../core/dom.js";
import { discountPercent } from "../core/format.js";
import { wishlist } from "../core/wishlist.js";
import { getCategory } from "../data/site.js";
import { icon } from "./icons.js";
import { rating, price } from "./ui.js";

export const wishlistButton = (id, className = "wish-btn") => html`
  <button type="button" class="${className}" data-action="toggle-wishlist" data-id="${id}"
    aria-pressed="${wishlist.has(id)}" aria-label="Add to wishlist">${icon("heart")}</button>
`;

export const productCard = (product) => html`
  <article class="product-card reveal" data-id="${product.id}">
    <div class="product-media">
      <a href="product.html?id=${product.id}" data-product-link tabindex="-1" aria-hidden="true">
        <img decoding="async" src="${product.image}" alt="${product.name}" loading="lazy" width="400" height="400">
      </a>
      <div class="product-tags">
        ${product.badge && `<span class="tag tag-accent">${product.badge}</span>`}
        ${discountPercent(product) > 0 && `<span class="tag">-${discountPercent(product)}%</span>`}
      </div>
      ${wishlistButton(product.id)}
      <button type="button" class="quick-view" data-action="view-product" data-id="${product.id}">
        ${icon("eye")} Quick view
      </button>
    </div>
    <div class="product-body">
      <span class="product-category">${getCategory(product.category)?.label}</span>
      <h3 class="product-name">
        <a href="product.html?id=${product.id}" data-product-link>${product.name}</a>
      </h3>
      <p class="product-desc">${product.description}</p>
      ${rating(product.rating, product.reviews)}
      ${price(product)}
      <div class="product-actions">
        <button type="button" class="btn btn-outline btn-sm" data-action="view-product" data-id="${product.id}">View Details</button>
        <button type="button" class="btn btn-primary btn-sm" data-action="add-to-cart" data-id="${product.id}">
          ${icon("bag")} Add
        </button>
      </div>
    </div>
  </article>
`;

export const productGrid = (items) => items.map(productCard).join("");
