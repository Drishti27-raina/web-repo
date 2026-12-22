const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export const formatPrice = (value) => currency.format(value);

export const discountPercent = ({ price, oldPrice }) => (oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0);

export const pluralize = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

export const formatNumber = (value) => new Intl.NumberFormat("en-IN").format(value);

export const formatDate = (timestamp, options = { day: "numeric", month: "short", year: "numeric" }) =>
  new Intl.DateTimeFormat("en-IN", options).format(timestamp);
