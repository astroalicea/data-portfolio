// Run: npm test
import assert from 'node:assert/strict';
import test from 'node:test';
import { focusLibrary, POSITION_TO_AREA } from './focus-library.js';
import { getFocusForUser } from './focus.js';

const ENGINE_AREAS = {
  white: ['surviving_pressure', 'back_defense', 'guard_retention', 'mount_escape', 'side_control_escape'],
  blue: ['passing', 'back_attacks', 'sweeps', 'submissions', 'pressure_control'],
  purple: ['transitions', 'timing', 'weak_side'],
};
const now = new Date().toISOString();
const tappedIn = (pos) => ({ got_tapped: true, position_lost: pos, attempted_focus: 'yes', overall_feeling: 'some_moments', created_at: now });

test('every belt has focuses for its cold-start areas and every tap position', () => {
  for (const [belt, areas] of Object.entries(ENGINE_AREAS)) {
    for (const area of [...areas, ...Object.values(POSITION_TO_AREA)]) {
      const n = focusLibrary.filter((f) => f.belt_level === belt && f.area === area).length;
      assert.ok(n >= 4, `${belt}/${area} has ${n}`);
    }
  }
});

test('blue belt tapped from mount gets a blue mount escape, not cold start', () => {
  const f = getFocusForUser({ belt_level: 'blue', months_training: 18 }, [tappedIn('mount')], 3);
  assert.equal(f.belt_level, 'blue');
  assert.equal(f.area, 'mount_escape');
});

test('no-repeat excludes recent focuses, and repeats when everything is excluded', () => {
  const profile = { belt_level: 'purple', months_training: 36 };
  const checkIns = [tappedIn('back')];
  const first = getFocusForUser(profile, checkIns, 7);
  const second = getFocusForUser(profile, checkIns, 7, [first.focus_text]);
  assert.notEqual(second.focus_text, first.focus_text);
  assert.equal(second.area, 'back_defense');

  const all = focusLibrary.map((f) => f.focus_text);
  assert.ok(getFocusForUser(profile, checkIns, 7, all), 'falls back instead of returning null');
});

test('same seed gives the same focus', () => {
  const profile = { belt_level: 'white', months_training: 3 };
  assert.deepEqual(getFocusForUser(profile, [], 42), getFocusForUser(profile, [], 42));
});
