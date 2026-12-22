export const $ = (selector, root = document) => root.querySelector(selector);

export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const toMarkup = (value) => {
  if (Array.isArray(value)) return value.join("");
  if (value === null || value === undefined || value === false) return "";
  return value;
};

export const html = (strings, ...values) =>
  strings.reduce((markup, string, index) => markup + string + (index < values.length ? toMarkup(values[index]) : ""), "");

const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ENTITIES[char]);

export const render = (target, markup) => {
  if (target) target.innerHTML = markup;
};

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const debounce = (fn, wait = 200) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
};

export const onVisible = (elements, callback, options = { threshold: 0.4 }) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      callback(entry.target);
      observer.unobserve(entry.target);
    });
  }, options);
  elements.forEach((element) => observer.observe(element));
};
