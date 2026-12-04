// localStorage is the source of truth for the UI. When the user is signed in
// to Supabase, every write is also pushed to the cloud (fire-and-forget), and
// syncWithCloud() merges both ways on login. All reads are SSR-safe (return defaults on the server) and stable across
// re-renders (cached by raw string) so they're safe to pass to
// `useSyncExternalStore`.

import { getSession, getSupabase } from './supabase.js';

const KEYS = {
  pro: 'pinpoint:pro',
  profile: 'pinpoint:profile',
  checkIns: 'pinpoint:check_ins',
  focusHistory: 'pinpoint:focus_history',
};

// Stable empty references — `useSyncExternalStore` compares snapshots by
// identity, so returning a fresh `[]` each call would loop forever.
const EMPTY_ARRAY = Object.freeze([]);

// Cache parsed JSON keyed by raw string. As long as the underlying string
// hasn't changed, callers get the same object reference back.
const parseCache = new Map();

function isBrowser() {
  return typeof window !== 'undefined';
}

function readJSON(key, emptyValue) {
  if (!isBrowser()) return emptyValue;
  let raw;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return emptyValue;
  }
  if (raw == null) return emptyValue;
  const cached = parseCache.get(key);
  if (cached && cached.raw === raw) return cached.parsed;
  try {
    const parsed = JSON.parse(raw);
    parseCache.set(key, { raw, parsed });
    return parsed;
  } catch {
    return emptyValue;
  }
}

function writeJSON(key, value) {
  if (!isBrowser()) return;
  try {
    const raw = JSON.stringify(value);
    window.localStorage.setItem(key, raw);
    parseCache.set(key, { raw, parsed: value });
  } catch {
    // Quota or private-mode failure — fail silent for the MVP.
  }
}

export function getProfile() {
  return readJSON(KEYS.profile, null);
}

export function saveProfile(profile) {
  writeJSON(KEYS.profile, profile);
  pushProfile(profile);
  return profile;
}

export function getCheckIns() {
  return readJSON(KEYS.checkIns, EMPTY_ARRAY);
}

export function addCheckIn(checkIn) {
  const all = getCheckIns();
  const entry = {
    ...checkIn,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  writeJSON(KEYS.checkIns, [entry, ...all]);
  pushRows('check_ins', [entry]);
  return entry;
}

export function getFocusHistory() {
  return readJSON(KEYS.focusHistory, EMPTY_ARRAY);
}

export function recordFocusDelivered(focus) {
  const history = getFocusHistory();
  const entry = {
    id: crypto.randomUUID(),
    focus_text: focus.focus_text,
    focus_area: focus.area,
    belt_level: focus.belt_level,
    reason: focus.reason ?? null,
    delivered_at: new Date().toISOString(),
  };
  writeJSON(KEYS.focusHistory, [entry, ...history]);
  pushRows('focus_history', [entry]);
  return entry;
}

export function resetAll() {
  if (!isBrowser()) return;
  Object.values(KEYS).forEach((k) => {
    window.localStorage.removeItem(k);
    parseCache.delete(k);
  });
}

// Cached Stripe subscription status from the user's cloud profile.
export function getProStatus() {
  return readJSON(KEYS.pro, null);
}

// ───── Cloud sync (no-ops unless Supabase is configured and signed in) ─────

const PROFILE_FIELDS = ['belt_level', 'months_training', 'training_frequency', 'primary_goal', 'weekly_goal'];

// Union two lists of rows by id, newest first. Local copies win on conflict.
export function mergeById(local, remote, dateKey) {
  const byId = new Map(remote.map((r) => [r.id, r]));
  local.forEach((r) => byId.set(r.id, r));
  return [...byId.values()].sort((a, b) => new Date(b[dateKey]) - new Date(a[dateKey]));
}

function pick(obj, keys) {
  return Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));
}

async function pushRows(table, rows) {
  const session = await getSession();
  if (!session || !rows.length) return;
  // Insert-only; an id already in the cloud is skipped. Failures are retried by the next sync.
  const { error } = await getSupabase().from(table).upsert(rows, { onConflict: 'id', ignoreDuplicates: true });
  if (error) console.warn(`[pinpoint] sync ${table} failed`, error.message);
}

async function pushProfile(profile) {
  const session = await getSession();
  if (!session || !profile) return;
  const supabase = getSupabase();
  const fields = pick(profile, PROFILE_FIELDS);
  // Insert creates the row once; update never touches subscription columns (they're not granted).
  await supabase.from('profiles').upsert(
    { id: session.user.id, created_at: profile.created_at, ...fields },
    { onConflict: 'id', ignoreDuplicates: true },
  );
  const { error } = await supabase.from('profiles').update(fields).eq('id', session.user.id);
  if (error) console.warn('[pinpoint] sync profile failed', error.message);
}

// Two-way merge on login (and on demand). Never deletes local data.
// Returns { ok, error? }.
export async function syncWithCloud() {
  const session = await getSession();
  if (!session) return { ok: false, error: 'Not signed in' };
  const supabase = getSupabase();
  const uid = session.user.id;

  const [profileRes, checkInsRes, historyRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', uid).maybeSingle(),
    supabase.from('check_ins').select('*').order('created_at', { ascending: false }),
    supabase.from('focus_history').select('*').order('delivered_at', { ascending: false }),
  ]);
  const failed = [profileRes, checkInsRes, historyRes].find((r) => r.error);
  if (failed) return { ok: false, error: failed.error.message };

  const remoteProfile = profileRes.data;
  const localProfile = getProfile();
  if (!localProfile && remoteProfile) {
    writeJSON(KEYS.profile, { ...pick(remoteProfile, PROFILE_FIELDS), created_at: remoteProfile.created_at });
  } else if (localProfile) {
    await pushProfile(localProfile);
  }
  writeJSON(KEYS.pro, remoteProfile ? { status: remoteProfile.pro_status, until: remoteProfile.pro_until } : null);

  const strip = ({ user_id, ...row }) => row;
  const checkIns = mergeById(getCheckIns(), checkInsRes.data.map(strip), 'created_at');
  const history = mergeById(getFocusHistory(), historyRes.data.map(strip), 'delivered_at');
  writeJSON(KEYS.checkIns, checkIns);
  writeJSON(KEYS.focusHistory, history);
  await Promise.all([pushRows('check_ins', checkIns), pushRows('focus_history', history)]);
  return { ok: true };
}
