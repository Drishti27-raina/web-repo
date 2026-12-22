import { $, html, render } from "../core/dom.js";
import { isEmail } from "../core/validation.js";
import { brand, author, navLinks, categories, socials, footerLinks } from "../data/site.js";
import { icon } from "./icons.js";
import { logo } from "./ui.js";
import { toast } from "./toast.js";

const linkColumn = (title, links) => html`
  <div class="footer-col">
    <h3>${title}</h3>
    <ul>${links.map(({ label, href }) => `<li><a href="${href}">${label}</a></li>`)}</ul>
  </div>
`;

export const socialLinks = () => html`
  <ul class="socials">
    ${socials.map(({ icon: name, label, href }) => html`
      <li><a href="${href}" target="_blank" rel="noopener" aria-label="${label}">${icon(name)}</a></li>
    `)}
  </ul>
`;

const template = () => html`
  <div class="container footer-grid">
    <div class="footer-brand">
      ${logo()}
      <p>${brand.tagline}</p>
      ${socialLinks()}
    </div>
    ${linkColumn("Quick Links", navLinks)}
    ${linkColumn("Shop", categories.map(({ id, label }) => ({ label, href: `products.html?category=${id}` })))}
    ${Object.entries(footerLinks).map(([title, labels]) =>
      linkColumn(title, labels.map((label) => ({ label, href: "contact.html" })))
    )}
    <div class="footer-col footer-newsletter">
      <h3>Newsletter</h3>
      <p>Get exclusive offers and new arrivals straight to your inbox.</p>
      <form class="newsletter-form" novalidate>
        <label class="visually-hidden" for="newsletter-email">Email address</label>
        <input id="newsletter-email" type="email" name="email" placeholder="you@example.com" autocomplete="email">
        <button type="submit" class="btn btn-primary btn-icon" aria-label="Subscribe">${icon("send")}</button>
      </form>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="container footer-bottom-inner">
      <p>© ${new Date().getFullYear()} ${brand.name}. All rights reserved.</p>
      <p class="footer-credit">
        Designed &amp; developed by
        <a href="${author.url}" target="_blank" rel="noopener author">${author.name}</a>
      </p>
      <ul class="footer-legal">
        <li><a href="contact.html">Terms &amp; Conditions</a></li>
        <li><a href="contact.html">Privacy Policy</a></li>
      </ul>
    </div>
  </div>
`;

export const initFooter = () => {
  const footer = $("#site-footer");
  render(footer, template());

  $(".newsletter-form", footer).addEventListener("submit", (event) => {
    event.preventDefault();
    const input = event.target.elements.email;
    if (!isEmail(input.value)) return toast("Please enter a valid email address.", { type: "error" });
    toast("Thanks for subscribing! Check your inbox for 10% off.");
    event.target.reset();
  });
};
