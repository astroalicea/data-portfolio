// Run: npm test
import assert from 'node:assert/strict';
import test from 'node:test';
import { mergeById } from './storage.js';
import { priceFor, subscriptionToProfile } from '../app/api/server.js';

test('mergeById keeps every row, local wins, newest first', () => {
  const local = [{ id: 'a', v: 'local', created_at: '2026-12-02' }, { id: 'c', created_at: '2026-12-03' }];
  const remote = [{ id: 'a', v: 'remote', created_at: '2026-12-02' }, { id: 'b', created_at: '2026-12-01' }];
  const merged = mergeById(local, remote, 'created_at');
  assert.deepEqual(merged.map((r) => r.id), ['c', 'a', 'b']);
  assert.equal(merged[1].v, 'local');
});

test('priceFor only accepts known plans', () => {
  process.env.STRIPE_PRICE_ANNUAL = 'price_annual';
  assert.equal(priceFor('annual'), 'price_annual');
  assert.equal(priceFor('monthly'), null); // env unset
  assert.equal(priceFor('__proto__'), null);
  assert.equal(priceFor({ plan: 'annual' }), null);
});

test('subscriptionToProfile maps status and period end', () => {
  const sub = { status: 'trialing', items: { data: [{ current_period_end: 1800000000 }] } };
  assert.deepEqual(subscriptionToProfile(sub), { pro_status: 'trialing', pro_until: '2027-01-15T08:00:00.000Z' });
  assert.deepEqual(subscriptionToProfile({ status: 'canceled' }), { pro_status: 'canceled', pro_until: null });
});
