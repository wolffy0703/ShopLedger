const test = require('node:test');
const assert = require('node:assert/strict');
const orders = require('../lib/orders');
const ledger = require('../lib/ledger');

function fixtureOrders() {
  return { orders: [
    { id: 1, date: '31/12/2021', customer: 'Old Year' },
    { id: 2, date: '01/01/2022', customer: 'New Year' },
    { id: 3, date: '15/02/2022', customer: 'February' }
  ] };
}

test('orders sort DD/MM/YYYY dates newest calendar date first', () => {
  assert.deepEqual(orders.list(fixtureOrders(), {}).map(o => o.id), [3, 2, 1]);
});

test('ISO date range excludes dates before the range', () => {
  assert.deepEqual(orders.list(fixtureOrders(), { from: '2022-01-01', to: '2022-12-31' }).map(o => o.id), [3, 2]);
});

test('recording string ₹500 settlement adds numerically for Meera Joshi', () => {
  const db = { nextSettlementId: 501, settlements: [], customers: [{ id: 1, name: 'Meera Joshi', openingBalance: 450, totalBilled: 1982.01, totalSettled: 1200 }] };
  const result = ledger.recordSettlement(db, 1, '500', 'upi', '');
  assert.equal(result.ok, true);
  assert.equal(result.customer.totalSettled, 1700);
  assert.equal(result.customer.balance, 732.01);
  assert.equal(result.settlement.amount, 500);
});
