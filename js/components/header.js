import { $, $$, html, render } from "../core/dom.js";
import { cart } from "../core/cart.js";
import { wishlist } from "../core/wishlist.js";
import { auth, initials } from "../core/auth.js";
import { toggleTheme } from "../core/theme.js";
import { registerActions } from "../core/actions.js";
import { brand, navLinks } from "../data/site.js";
import { icon } from "./icons.js";
import { logo } from "./ui.js";
import { toast } from "./toast.js";

const HIDE_AFTER = 320;
const PROTECTED_PAGES = ["account", "checkout"];

const shortcutLabel = () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K");

const accountMenu = (user) => html`
  <button type="button" class="account-btn" popovertarget="account-menu" aria-label="Account menu">
    <span class="avatar avatar-sm">${initials(user.name)}</span>
  </button>
  <div class="account-menu" id="account-menu" popover>
    <div class="account-menu-head">
      <span class="avatar">${initials(user.name)}</span>
      <div><strong>${user.name}</strong><small>${user.email}</small></div>
    </div>
    <a href="account.html#profile">${icon("user")} My Account</a>
    <a href="account.html#orders">${icon("package")} My Orders</a>
    <a href="account.html#wishlist">${icon("heart")} Wishlist</a>
    <button type="button" data-action="sign-out">${icon("logout")} Sign out</button>
  </div>
`;

const signInLink = () => html`
  <a class="icon-btn" href="login.html" aria-label="Sign in">${icon("user")}</a>
`;

const template = (page) => html`
  <div class="announcement">
    <p>${icon("sparkles")} ${brand.announcement}</p>
  </div>
  <div class="header-bar">
    <div class="container header-inner">
      ${logo()}
      <nav class="main-nav" id="main-nav" aria-label="Main">
        <ul>
          ${navLinks.map((link) => html`
            <li><a class="nav-link" href="${link.href}" ${link.page === page && 'aria-current="page"'}>${link.label}</a></li>
          `)}
        </ul>
      </nav>
      <div class="header-actions">
        <button type="button" class="search-trigger" data-action="open-search" aria-label="Search products">
          ${icon("search")}<span>Search products…</span><kbd>${shortcutLabel()}</kbd>
        </button>
        <a class="icon-btn" href="products.html?wishlist=1" aria-label="Wishlist">
          ${icon("heart")}<span class="badge" data-count="wishlist"></span>
        </a>
        <button type="button" class="icon-btn" data-action="open-cart" aria-label="Open cart">
          ${icon("bag")}<span class="badge" data-count="cart"></span>
        </button>
        <div class="account-slot"></div>
        <button type="button" class="icon-btn theme-toggle" data-action="toggle-theme" aria-label="Toggle dark mode">
          ${icon("sun", "icon-sun")}${icon("moon", "icon-moon")}
        </button>
        <button type="button" class="icon-btn menu-toggle" data-action="toggle-menu" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav">
          ${icon("menu", "icon-open")}${icon("close", "icon-close")}
        </button>
      </div>
    </div>
  </div>
`;

const setBadge = (name, count) => {
  const badge = $(`[data-count="${name}"]`);
  if (!badge) return;
  badge.textContent = count > 9 ? "9+" : count;
  badge.hidden = count === 0;
  badge.classList.remove("bump");
  requestAnimationFrame(() => badge.classList.add("bump"));
};

export const initHeader = () => {
  const header = $("#site-header");
  const page = document.body.dataset.page;
  render(header, template(page));

  const menuToggle = $(".menu-toggle", header);
  const setMenu = (open) => {
    header.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", open);
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  const renderAccount = () => {
    const user = auth.user();
    render($(".account-slot", header), user ? accountMenu(user) : signInLink());
  };

  registerActions({
    "toggle-menu": () => setMenu(!header.classList.contains("menu-open")),
    "toggle-theme": (button) => toggleTheme(button),
    "sign-out": () => {
      auth.signOut();
      toast("You have been signed out.", { type: "info" });
      if (PROTECTED_PAGES.includes(page)) location.href = "index.html";
    }
  });

  $$(".nav-link", header).forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => event.key === "Escape" && setMenu(false));

  let lastY = scrollY;
  let ticking = false;
  const setClass = (name, active) => header.classList.contains(name) !== active && header.classList.toggle(name, active);
  const update = () => {
    const y = scrollY;
    setClass("is-scrolled", y > 40);
    if (Math.abs(y - lastY) > 4) {
      setClass("is-hidden", y > lastY && y > HIDE_AFTER && !header.classList.contains("menu-open"));
      lastY = y;
    }
    ticking = false;
  };
  addEventListener("scroll", () => {
    if (!ticking) requestAnimationFrame(update);
    ticking = true;
  }, { passive: true });
  update();

  const syncCart = () => {
    setBadge("cart", cart.count());
    header.classList.remove("is-hidden");
  };
  const syncWishlist = () => setBadge("wishlist", wishlist.count());
  cart.subscribe(syncCart);
  wishlist.subscribe(syncWishlist);
  auth.subscribe(renderAccount);
  syncCart();
  syncWishlist();
  renderAccount();
};
