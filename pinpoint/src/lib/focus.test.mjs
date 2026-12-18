import assert from 'node:assert/strict';
import test from 'node:test';
import { BELT_LEVELS, POSITIONS, POSITION_TO_AREA } from './focus-library.js';
import { getFocusForUser } from './focus.js';

test('every belt always gets a focus, and the reason matches it', () => {
  for (const belt_level of BELT_LEVELS) {
    const profile = { belt_level, months_training: 120 };
    for (let seed = 0; seed < 12; seed += 1) {
      assert.ok(getFocusForUser(profile, [], seed)?.focus_text, `${belt_level} cold start`);
      for (const position_lost of [null, ...POSITIONS]) {
        for (const attempted_focus of ['yes', 'forgot']) {
          for (const overall_feeling of ['lost', 'some_moments', 'felt_decent']) {
            const checkIn = { got_tapped: !!position_lost, position_lost, attempted_focus, overall_feeling };
            const focus = getFocusForUser(profile, [checkIn], seed);
            assert.ok(focus?.focus_text, `${belt_level} ${position_lost} ${attempted_focus}`);
            if (focus.reason.includes('Fix the leak')) {
              assert.equal(focus.area, POSITION_TO_AREA[position_lost]);
            }
          }
        }
      }
    }
  }
});
