import { focusLibrary, POSITION_TO_AREA } from './focus-library.js';

const COLD_START_AREAS = {
  white: {
    early: ['surviving_pressure', 'back_defense'],
    later: ['guard_retention', 'mount_escape', 'side_control_escape'],
  },
  blue: {
    early: ['passing', 'back_attacks'],
    later: ['sweeps', 'submissions', 'pressure_control'],
  },
  purple: {
    early: ['transitions', 'timing'],
    later: ['weak_side'],
  },
};

const FEELING_TO_DIFFICULTY_BIAS = {
  lost: 'beginner',
  some_moments: 'intermediate',
  felt_decent: null,
};

function pickOne(list, seed = Date.now()) {
  if (!list.length) return null;
  const index = Math.abs(Math.floor(seed)) % list.length;
  return list[index];
}

// The one place recent focuses get excluded. If that would leave nothing,
// repeating beats returning no focus.
function filterByLevelAndArea(beltLevel, area, difficulty, exclude = new Set()) {
  const matches = focusLibrary.filter((f) => {
    if (f.belt_level !== beltLevel) return false;
    if (area && f.area !== area) return false;
    if (difficulty && f.difficulty !== difficulty) return false;
    return true;
  });
  const fresh = matches.filter((f) => !exclude.has(f.focus_text));
  return fresh.length ? fresh : matches;
}

function identifyProblemArea(recentCheckIns) {
  const positions = recentCheckIns
    .filter((c) => c.got_tapped && c.position_lost)
    .map((c) => c.position_lost);
  if (!positions.length) return null;
  const counts = positions.reduce((acc, p) => {
    acc[p] = (acc[p] || 0) + 1;
    return acc;
  }, {});
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return POSITION_TO_AREA[top[0]] || null;
}

function calculateAttemptRate(recentCheckIns) {
  if (!recentCheckIns.length) return 1;
  const attempts = recentCheckIns.filter(
    (c) => c.attempted_focus === 'yes' || c.attempted_focus === 'tried',
  );
  return attempts.length / recentCheckIns.length;
}

function dominantFeeling(recentCheckIns) {
  if (!recentCheckIns.length) return null;
  const counts = recentCheckIns.reduce((acc, c) => {
    acc[c.overall_feeling] = (acc[c.overall_feeling] || 0) + 1;
    return acc;
  }, {});
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return top[0];
}

function getColdStartFocus(beltLevel, monthsTraining, seed, exclude) {
  const buckets = COLD_START_AREAS[beltLevel] || COLD_START_AREAS.white;
  const pool = monthsTraining < 6 ? buckets.early : [...buckets.early, ...buckets.later];
  const area = pickOne(pool, seed);
  const candidates = filterByLevelAndArea(beltLevel, area, 'beginner', exclude);
  if (candidates.length) return pickOne(candidates, seed);
  return pickOne(filterByLevelAndArea(beltLevel, area, null, exclude), seed);
}

function getSimplerFocus(beltLevel, area, seed, exclude) {
  const candidates = filterByLevelAndArea(beltLevel, area, 'beginner', exclude);
  if (candidates.length) return pickOne(candidates, seed);
  return pickOne(filterByLevelAndArea(beltLevel, area, null, exclude), seed);
}

function getTargetedFocus(beltLevel, area, difficulty, seed, exclude) {
  const matches = filterByLevelAndArea(beltLevel, area, difficulty, exclude);
  if (matches.length) return pickOne(matches, seed);
  // Fall back to any difficulty in this area at this belt level.
  const anyDifficulty = filterByLevelAndArea(beltLevel, area, null, exclude);
  if (anyDifficulty.length) return pickOne(anyDifficulty, seed);
  // Last resort: cold start.
  return getColdStartFocus(beltLevel, 12, seed, exclude);
}

/**
 * Pick the next focus for a user.
 * profile: { belt_level, months_training, ... }
 * recentCheckIns: most recent first; we look at the last 10.
 * seed: numeric, so the same day returns the same focus.
 * recentFocusTexts: focus_text of recently delivered focuses, to avoid repeats.
 */
export function getFocusForUser(profile, recentCheckIns = [], seed = Date.now(), recentFocusTexts = []) {
  const window = recentCheckIns.slice(0, 10);
  const exclude = new Set(recentFocusTexts);

  if (!window.length) {
    return getColdStartFocus(profile.belt_level, profile.months_training, seed, exclude);
  }

  const problemArea = identifyProblemArea(window);
  const attemptRate = calculateAttemptRate(window);
  const feeling = dominantFeeling(window);

  if (attemptRate < 0.5) {
    return getSimplerFocus(
      profile.belt_level,
      problemArea || COLD_START_AREAS[profile.belt_level]?.early[0],
      seed,
      exclude,
    );
  }

  const difficultyBias = FEELING_TO_DIFFICULTY_BIAS[feeling];
  const area = problemArea || pickOne(COLD_START_AREAS[profile.belt_level]?.early || [], seed);
  return getTargetedFocus(profile.belt_level, area, difficultyBias, seed, exclude);
}

export const _internal = {
  identifyProblemArea,
  calculateAttemptRate,
  dominantFeeling,
  getColdStartFocus,
  getSimplerFocus,
  getTargetedFocus,
};
