const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');

function order(id, items, coupon, totals) {
  return Object.assign({ id, date: '01/01/2022', customer: 'Fixture', paymentMode: 'cash', status: 'completed', items, coupon }, totals || {});
}

test('order #1004 invoice uses HSN 5% and applies SAVE10 ₹150 maximum cap', () => {
  const o = order(1004, [{ id: 5, name: 'Groundnut Oil', sku: 'OIL-002', hsn: '1508', price: 1120, qty: 2 }], 'SAVE10', { subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5 });
  const figures = invoice.computeInvoiceFigures(o);
  assert.equal(figures.rows[0].gstPercent, 5);
  assert.equal(figures.tax, 104.5);
  assert.equal(figures.discount, 150);
  assert.equal(figures.total, 2194.5);
});

test('order #1001 invoice uses the 18% and 5% HSN slabs', () => {
  const o = order(1001, [{ id: 8, name: 'Tea', sku: 'BEV-001', hsn: '0902', price: 140, qty: 2 }, { id: 2, name: 'Dal', sku: 'GRN-002', hsn: '0713', price: 165, qty: 2 }], '', { subtotal: 610, discount: 0, tax: 66.9, total: 676.9 });
  const figures = invoice.computeInvoiceFigures(o);
  assert.deepEqual(figures.rows.map(row => row.gstPercent), [18, 5]);
  assert.equal(figures.tax, 66.9);
  assert.equal(figures.total, 676.9);
});

test('order #1007 invoice uses the 12% and 5% HSN slabs', () => {
  const o = order(1007, [{ id: 6, name: 'Ghee', sku: 'DRY-001', hsn: '0405', price: 450, qty: 2 }, { id: 4, name: 'Sunflower Oil', sku: 'OIL-001', hsn: '1512', price: 190, qty: 2 }], '', { subtotal: 1280, discount: 0, tax: 127, total: 1407 });
  const figures = invoice.computeInvoiceFigures(o);
  assert.deepEqual(figures.rows.map(row => row.gstPercent), [12, 5]);
  assert.equal(figures.tax, 127);
  assert.equal(figures.total, 1407);
});
