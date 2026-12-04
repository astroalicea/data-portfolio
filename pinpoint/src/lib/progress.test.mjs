// Run: node --test src/lib/progress.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { attemptRate, checkedInToday, focusReason, tapCounts, weeklySummary } from './progress.js';
import { computeWeekStreak } from './date.js';

const now = new Date().toISOString();
const old = new Date(Date.now() - 40 * 864e5).toISOString();
const ci = (over) => ({ got_tapped: true, position_lost: 'mount', attempted_focus: 'yes', created_at: now, ...over });

test('tapCounts ranks positions and drops old/untapped', () => {
  const rows = [ci({ position_lost: 'back' }), ci(), ci(), ci({ got_tapped: false, position_lost: null }), ci({ created_at: old })];
  assert.deepEqual(tapCounts(rows), [['mount', 2], ['back', 1]]);
});

test('attemptRate and checkedInToday', () => {
  assert.equal(attemptRate([]), null);
  assert.equal(attemptRate([ci(), ci({ attempted_focus: 'forgot' })]), 0.5);
  assert.equal(checkedInToday([ci({ created_at: old })]), false);
  assert.equal(checkedInToday([ci()]), true);
});

test('focusReason explains the pick', () => {
  assert.match(focusReason(null, [], 'white'), /starter focus for white/);
  assert.match(focusReason({ area: 'mount_escape' }, [ci(), ci()], 'white'), /Mount 2 of your last 2/);
  assert.match(focusReason({ area: 'x' }, [ci({ attempted_focus: 'forgot' })], 'white'), /Kept simple/);
});

// Fixed "now": Wed 1 Apr 2026. Mondays back: Mar 30, 23, 16, 9, 2, Feb 23, 16, 9.
const NOW = new Date(2026, 3, 1, 20);
const weekOf = (m, d, n = 2) => Array.from({ length: n }, () => ({ created_at: new Date(2026, m, d, 12).toISOString() }));

test('computeWeekStreak counts goal-met weeks', () => {
  const rows = [...weekOf(2, 31), ...weekOf(2, 23), ...weekOf(2, 16)];
  assert.deepEqual(computeWeekStreak(rows, 2, NOW), { weeks: 3, freezeUsed: false, thisWeek: 2 });
  // This week not met yet: start from last week.
  assert.deepEqual(computeWeekStreak([...weekOf(2, 31, 1), ...weekOf(2, 23)], 2, NOW), { weeks: 1, freezeUsed: false, thisWeek: 1 });
  assert.equal(computeWeekStreak(weekOf(2, 23, 2), 3, NOW).weeks, 0);
  assert.deepEqual(computeWeekStreak([], undefined, NOW), { weeks: 0, freezeUsed: false, thisWeek: 0 });
});

test('computeWeekStreak freeze: one missed week per month', () => {
  // Miss Mar 16 → bridged.
  assert.deepEqual(computeWeekStreak([...weekOf(2, 23), ...weekOf(2, 9)], 2, NOW), { weeks: 2, freezeUsed: true, thisWeek: 0 });
  // Two misses in a row → no bridge.
  assert.equal(computeWeekStreak([...weekOf(2, 23), ...weekOf(2, 2)], 2, NOW).weeks, 1);
  // Misses Mar 16 and Mar 2 (same month) → second one ends it.
  assert.equal(computeWeekStreak([...weekOf(2, 23), ...weekOf(2, 9), ...weekOf(1, 23)], 2, NOW).weeks, 2);
  // Misses Mar 2 and Feb 16 (different months) → both bridged.
  assert.equal(computeWeekStreak([...weekOf(2, 23), ...weekOf(2, 16), ...weekOf(2, 9), ...weekOf(1, 23), ...weekOf(1, 9)], 2, NOW).weeks, 5);
});

test('weeklySummary', () => {
  const s = weeklySummary([ci(), ci(), ci({ attempted_focus: 'forgot', position_lost: 'back' }), ci({ created_at: old })]);
  assert.equal(s.sessions, 3);
  assert.deepEqual(s.topTap, ['mount', 2]);
  assert.match(s.takeaway, /Mount caught you 2 times/);
  assert.match(weeklySummary([ci({ got_tapped: false, attempted_focus: 'forgot' })]).takeaway, /forgot the focus/);
});
