const test = require('node:test');
const assert = require('node:assert');
const { lineTotal, cartTotal, formatPrice } = require('../src/cart');

test('lineTotal multiplies price by quantity', () => {
  assert.strictEqual(lineTotal({ priceCents: 250, quantity: 3 }), 750);
});

test('cartTotal adds every line', () => {
  const items = [
    { priceCents: 250, quantity: 3 },
    { priceCents: 1000, quantity: 1 },
  ];
  assert.strictEqual(cartTotal(items), 1750);
});

test('cartTotal of an empty cart is zero', () => {
  assert.strictEqual(cartTotal([]), 0);
});

test('formatPrice shows dollars and cents', () => {
  assert.strictEqual(formatPrice(1750), '$17.50');
});
