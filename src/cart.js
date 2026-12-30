// Prices are whole cents to avoid floating-point rounding errors.
function lineTotal(item) {
  return item.priceCents * item.quantity;
}

function cartTotal(items) {
  return items.reduce((sum, item) => sum + lineTotal(item), 0);
}

function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

module.exports = { lineTotal, cartTotal, formatPrice };
