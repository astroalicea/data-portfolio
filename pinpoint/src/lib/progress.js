// Progress + insight helpers. Pure functions over check-ins (most recent first).
import { daysSince } from './date.js';
import { POSITION_LABELS, POSITION_TO_AREA } from './focus-library.js';

export function checkedInToday(checkIns) {
  return checkIns.some((c) => daysSince(c.created_at) === 0);
}

// [[position, count], ...] most-caught first, over the last `days` days.
export function tapCounts(checkIns, days = 30) {
  const counts = {};
  checkIns
    .filter((c) => c.got_tapped && c.position_lost && daysSince(c.created_at) < days)
    .forEach((c) => {
      counts[c.position_lost] = (counts[c.position_lost] || 0) + 1;
    });
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

// Share of sessions where the focus was tried, or null with no data.
export function attemptRate(checkIns, days = 30) {
  const recent = checkIns.filter((c) => daysSince(c.created_at) < days);
  if (!recent.length) return null;
  return recent.filter((c) => c.attempted_focus !== 'forgot').length / recent.length;
}

// Last 7 days at a glance, for the weekly pattern card.
export function weeklySummary(checkIns) {
  const week = checkIns.filter((c) => daysSince(c.created_at) < 7);
  const [topTap = null] = tapCounts(week, 7);
  const rate = attemptRate(week, 7);
  let takeaway;
  if (topTap && topTap[1] >= 2) {
    takeaway = `${POSITION_LABELS[topTap[0]]} caught you ${topTap[1]} times this week. That's where your focus goes next.`;
  } else if (rate != null && rate < 0.5) {
    takeaway = 'You forgot the focus most sessions. Read it right before you bow in.';
  } else {
    takeaway = 'Solid week. Keep stacking sessions.';
  }
  return { sessions: week.length, topTap, attemptRate: rate, takeaway };
}

// One plain sentence explaining why this focus was picked. Mirrors the
// engine in focus.js, which looks at the last 10 check-ins.
export function focusReason(focus, checkIns, beltLevel) {
  const window = checkIns.slice(0, 10);
  if (!window.length) return `A starter focus for ${beltLevel} belts. It adapts after your first check-in.`;
  if (attemptRate(window, Infinity) < 0.5) {
    return "Kept simple: it's been hard to remember the focus mid-roll lately.";
  }
  const [top] = tapCounts(window, Infinity);
  if (top && POSITION_TO_AREA[top[0]] === focus?.area) {
    return `You got caught in ${POSITION_LABELS[top[0]]} ${top[1]} of your last ${window.length} sessions.`;
  }
  return `Based on your last ${window.length} check-in${window.length === 1 ? '' : 's'}.`;
}
