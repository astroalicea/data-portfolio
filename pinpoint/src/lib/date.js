// Pure date helpers. All date math uses local time so a "training day"
// matches the user's calendar day, not UTC.

export function startOfLocalDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function todayKey() {
  const d = startOfLocalDay(new Date());
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

// Local Monday 00:00 of the week containing `date`.
export function startOfWeek(date) {
  const d = startOfLocalDay(date);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

/**
 * Week streak: consecutive Mon-start weeks with >= weeklyGoal check-ins,
 * counting back from this week (or last week if this one isn't met yet).
 * One freeze per calendar month bridges a single missed week, derived from
 * history only (month = month of the missed week's Monday).
 */
export function computeWeekStreak(checkIns, weeklyGoal = 2, now = new Date()) {
  const goal = weeklyGoal || 2;
  const counts = {};
  (checkIns || []).forEach((c) => {
    const k = startOfWeek(c.created_at).getTime();
    counts[k] = (counts[k] || 0) + 1;
  });
  const met = (d) => (counts[d.getTime()] || 0) >= goal;

  const cursor = startOfWeek(now);
  const thisWeek = counts[cursor.getTime()] || 0;
  if (thisWeek < goal) cursor.setDate(cursor.getDate() - 7);

  const frozenMonths = new Set();
  let weeks = 0;
  for (;;) {
    if (met(cursor)) {
      weeks += 1;
    } else {
      const month = `${cursor.getFullYear()}-${cursor.getMonth()}`;
      const prev = new Date(cursor);
      prev.setDate(prev.getDate() - 7);
      if (frozenMonths.has(month) || !met(prev)) break;
      frozenMonths.add(month);
    }
    cursor.setDate(cursor.getDate() - 7); // setDate, not ms math, so DST weeks stay aligned
  }
  return { weeks, freezeUsed: frozenMonths.size > 0, thisWeek };
}

export function daysSince(iso) {
  const then = startOfLocalDay(iso).getTime();
  const now = startOfLocalDay(new Date()).getTime();
  return Math.floor((now - then) / (24 * 60 * 60 * 1000));
}
