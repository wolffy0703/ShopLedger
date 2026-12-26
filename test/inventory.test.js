const test = require('node:test');
const assert = require('node:assert/strict');
const inventory = require('../lib/inventory');
const orders = require('../lib/orders');

function products(stock, reserved) {
  return [{ id: 1, name: 'Fixture product', stock, reserved }];
}

test('inventory.check accepts qty 1 when sellable stock is exactly 1', () => {
  assert.equal(inventory.check(products(1, 0), [{ id: 1, qty: 1 }]).ok, true);
});

test('inventory.check rejects qty 2 when sellable stock is 1', () => {
  assert.equal(inventory.check(products(1, 0), [{ id: 1, qty: 2 }]).ok, false);
});

test('inventory.check rejects qty 0 when sellable stock is 1', () => {
  assert.equal(inventory.check(products(1, 0), [{ id: 1, qty: 0 }]).ok, false);
});

test('inventory.check accepts qty 1 with stock 4 and reserved 3', () => {
  assert.equal(inventory.check(products(4, 3), [{ id: 1, qty: 1 }]).ok, true);
});

test('inventory.check aggregates duplicate product lines before accepting stock', () => {
  assert.equal(inventory.check(products(4, 0), [{ id: 1, qty: 3 }, { id: '1', qty: 2 }]).ok, false);
});

test('cancelling pending order after reserve restores stock and preserves reserved stock', () => {
  const db = { nextOrderId: 1001, products: products(4, 3), orders: [] };
  const items = [{ id: 1, name: 'Fixture product', price: 10, qty: 1 }];
  const before = { stock: db.products[0].stock, reserved: db.products[0].reserved };
  inventory.reserve(db.products, items);
  const afterReserve = { stock: db.products[0].stock, reserved: db.products[0].reserved };
  const order = orders.add(db, { status: 'pending', items, subtotal: 10, discount: 0, tax: 0, total: 10 });
  assert.equal(orders.cancel(db, order.id, 'fixture').ok, true);
  const afterCancel = { stock: db.products[0].stock, reserved: db.products[0].reserved };
  assert.deepEqual({ before, afterReserve, afterCancel }, {
    before: { stock: 4, reserved: 3 },
    afterReserve: { stock: 3, reserved: 3 },
    afterCancel: { stock: 4, reserved: 3 }
  });
});
