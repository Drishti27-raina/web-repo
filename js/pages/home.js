import { $, $$, html, render, prefersReducedMotion } from "../core/dom.js";
import { pluralize } from "../core/format.js";
import { featuredProducts, products, productsInCategory } from "../data/products.js";
import { brand, categories, brands, testimonials, perks } from "../data/site.js";
import { icon } from "../components/icons.js";
import { productGrid } from "../components/productCard.js";
import { rating } from "../components/ui.js";
import { initSlider } from "../components/slider.js";
import { railTrack, initRail } from "../components/rail.js";
import { recent } from "../core/recent.js";

const perkCard = ({ icon: name, title, text }) => html`
  <li class="perk reveal">
    <span class="perk-icon">${icon(name)}</span>
    <div><strong>${title}</strong><span>${text}</span></div>
  </li>
`;

const categoryCard = ({ id, label, image, blurb }) => html`
  <a class="category-card reveal" href="products.html?category=${id}">
    <img decoding="async" src="${image}" alt="${label}" loading="lazy" width="600" height="600">
    <div class="category-info">
      <span class="category-count">${pluralize(productsInCategory(id).length, "product")}</span>
      <h3>${label}</h3>
      <p>${blurb}</p>
      <span class="category-link">Shop now ${icon("arrowRight")}</span>
    </div>
  </a>
`;

const NEW_ARRIVALS = 10;

const exploreCard = () => html`
  <a class="category-card category-explore panel-gradient reveal" href="products.html">
    <div class="category-info">
      <span class="category-count">${pluralize(products.length, "product")}</span>
      <h3>Explore everything</h3>
      <p>Browse the full ${brand.name} collection</p>
      <span class="category-link">View all products ${icon("arrowRight")}</span>
    </div>
  </a>
`;

const testimonialCard = ({ name, city, rating: stars, quote }) => html`
  <figure class="testimonial reveal">
    ${rating(stars)}
    <blockquote>“${quote}”</blockquote>
    <figcaption>
      <span class="avatar">${name.split(" ").map((part) => part[0]).join("")}</span>
      <span><strong>${name}</strong><small>${city}</small></span>
    </figcaption>
  </figure>
`;

const brandTrack = () => {
  const items = brands.map((name) => `<li>${icon("sparkles")}${name}</li>`).join("");
  return `<ul>${items}</ul><ul aria-hidden="true">${items}</ul>`;
};

const startCountdown = (root) => {
  const units = $$("[data-unit]", root);
  const tick = () => {
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    const remaining = Math.max(end - Date.now(), 0) / 1000;
    const values = { hours: remaining / 3600, minutes: (remaining % 3600) / 60, seconds: remaining % 60 };
    units.forEach((unit) => (unit.textContent = String(Math.floor(values[unit.dataset.unit])).padStart(2, "0")));
  };
  tick();
  setInterval(tick, 1000);
};

const initScrollButtons = () => {
  $$("[data-scroll-to]").forEach((button) =>
    button.addEventListener("click", (event) => {
      event.preventDefault();
      $(button.dataset.scrollTo)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    })
  );
};

export const init = () => {
  initSlider($("#hero-slider"));
  render($("#perks"), perks.map(perkCard).join(""));
  render($("#featured-grid"), productGrid(featuredProducts()));
  render($("#category-grid"), categories.map(categoryCard).join("") + exploreCard());
  render($("#new-arrivals-rail"), railTrack(products.slice(-NEW_ARRIVALS).reverse()));
  initRail($("#new-arrivals"));
  const recentSection = $("#recent-section");
  const recentItems = recent.products();
  recentSection.hidden = !recentItems.length;
  render($("#recent-rail"), railTrack(recentItems));
  initRail(recentSection);
  render($("#brand-marquee"), brandTrack());
  render($("#testimonials"), testimonials.map(testimonialCard).join(""));
  startCountdown($("#countdown"));
  initScrollButtons();
};
