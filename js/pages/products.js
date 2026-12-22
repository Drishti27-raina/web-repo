import { $, $$, html, render, debounce, escapeHtml } from "../core/dom.js";
import { formatPrice, pluralize } from "../core/format.js";
import { wishlist } from "../core/wishlist.js";
import { products, searchProducts } from "../data/products.js";
import { categories } from "../data/site.js";
import { productGrid } from "../components/productCard.js";
import { emptyState } from "../components/ui.js";

const PAGE_SIZE = 12;

const MAX_PRICE = Math.ceil(Math.max(...products.map((p) => p.price)) / 1000) * 1000;

const DEFAULTS = { q: "", category: "all", maxPrice: MAX_PRICE, minRating: 0, sort: "featured", wishlist: false };

const sorters = {
  featured: (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  discount: (a, b) => b.oldPrice - b.price - (a.oldPrice - a.price)
};

const readUrlState = () => {
  const params = new URLSearchParams(location.search);
  return {
    ...DEFAULTS,
    q: params.get("q") ?? DEFAULTS.q,
    category: params.get("category") ?? DEFAULTS.category,
    sort: params.get("sort") ?? DEFAULTS.sort,
    wishlist: params.has("wishlist")
  };
};

const writeUrlState = (state) => {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category !== "all") params.set("category", state.category);
  if (state.sort !== DEFAULTS.sort) params.set("sort", state.sort);
  if (state.wishlist) params.set("wishlist", "1");
  history.replaceState(null, "", `${location.pathname}${params.size ? `?${params}` : ""}`);
};

const applyFilters = (state) =>
  searchProducts(state.q)
    .filter((p) => state.category === "all" || p.category === state.category)
    .filter((p) => p.price <= state.maxPrice)
    .filter((p) => p.rating >= state.minRating)
    .filter((p) => !state.wishlist || wishlist.has(p.id))
    .sort(sorters[state.sort] ?? sorters.featured);

const categoryChips = () => html`
  <button type="button" class="chip" data-category="all">All <span>${products.length}</span></button>
  ${categories.map(({ id, label }) => html`
    <button type="button" class="chip" data-category="${id}">
      ${label} <span>${products.filter((p) => p.category === id).length}</span>
    </button>
  `)}
`;

const noResults = () => emptyState({
  iconName: "search",
  title: "No products found",
  text: "Try a different search term or clear some filters.",
  action: '<button type="button" class="btn btn-primary" data-reset-filters>Clear filters</button>'
});

export const init = () => {
  const state = readUrlState();
  const grid = $("#product-grid");
  const form = $("#filters-form");
  const searchInput = $("#product-search");
  const sortSelect = $("#sort");
  const priceRange = form.elements.maxPrice;
  const priceOutput = $("#price-output");
  const chipRow = $("#category-filters");
  const filtersPanel = $("#filters");

  render(chipRow, categoryChips());
  priceRange.max = MAX_PRICE;

  const syncControls = () => {
    searchInput.value = state.q;
    sortSelect.value = state.sort;
    priceRange.value = state.maxPrice;
    priceRange.style.setProperty("--fill", `${(state.maxPrice / MAX_PRICE) * 100}%`);
    priceOutput.textContent = formatPrice(state.maxPrice);
    form.elements.minRating.value = state.minRating;
    form.elements.wishlist.checked = state.wishlist;
    $$(".chip", chipRow).forEach((chip) => chip.setAttribute("aria-pressed", chip.dataset.category === state.category));
  };

  const loadMore = $("#load-more");
  let results = [];
  let shown = 0;

  const syncLoadMore = () => {
    loadMore.hidden = !results.length;
    $(".load-more-text", loadMore).textContent = `Showing ${shown} of ${results.length} products`;
    $(".load-more-bar span", loadMore).style.setProperty("--progress", `${(shown / results.length) * 100}%`);
    $("button", loadMore).hidden = shown >= results.length;
  };

  const showMore = () => {
    const next = results.slice(shown, shown + PAGE_SIZE);
    grid.insertAdjacentHTML("beforeend", productGrid(next));
    shown += next.length;
    syncLoadMore();
  };

  const update = () => {
    results = applyFilters(state);
    shown = 0;
    syncControls();
    writeUrlState(state);
    render(grid, results.length ? "" : noResults());
    showMore();
    $("#result-count").innerHTML = state.q
      ? `${pluralize(results.length, "product")} for “<strong>${escapeHtml(state.q)}</strong>”`
      : `Showing ${pluralize(results.length, "product")}`;
  };

  const setState = (patch) => {
    Object.assign(state, patch);
    update();
  };

  const reset = () => setState({ ...DEFAULTS });

  searchInput.addEventListener("input", debounce(() => setState({ q: searchInput.value.trim() })));
  sortSelect.addEventListener("change", () => setState({ sort: sortSelect.value }));
  chipRow.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-category]");
    if (chip) setState({ category: chip.dataset.category });
  });

  form.addEventListener("input", () =>
    setState({
      maxPrice: Number(priceRange.value),
      minRating: Number(form.elements.minRating.value),
      wishlist: form.elements.wishlist.checked
    })
  );
  form.addEventListener("reset", (event) => {
    event.preventDefault();
    reset();
  });

  grid.addEventListener("click", (event) => event.target.closest("[data-reset-filters]") && reset());
  $("button", loadMore).addEventListener("click", showMore);

  const toggleFilters = (open) => filtersPanel.classList.toggle("is-open", open);
  $("#filters-toggle").addEventListener("click", () => toggleFilters(true));
  $$("[data-close-filters]").forEach((el) => el.addEventListener("click", () => toggleFilters(false)));

  wishlist.subscribe(() => state.wishlist && update());
  update();
};
