'use client';

import { getCheckIns, getProfile } from '@/lib/storage';
import { useStoredValue } from '@/lib/use-stored';
import { computeWeekStreak } from '@/lib/date';
import { POSITION_LABELS } from '@/lib/focus-library';
import { attemptRate, tapCounts } from '@/lib/progress';

const EMPTY = [];

export default function StreakDisplay() {
  const checkIns = useStoredValue(getCheckIns, EMPTY);
  const profile = useStoredValue(getProfile, null);
  const goal = profile?.weekly_goal || 2;
  const streak = computeWeekStreak(checkIns, goal);
  const rate = attemptRate(checkIns);
  const taps = tapCounts(checkIns);
  const maxTaps = taps[0]?.[1] || 1;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Week streak" value={streak.weeks} />
        <Stat label="This week" value={`${streak.thisWeek}/${goal}`} />
        <Stat label="Focus tried" value={rate == null ? '–' : `${Math.round(rate * 100)}%`} />
      </div>

      {streak.freezeUsed && (
        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          ❄ A streak freeze covered a missed week. Injuries and life happen.
        </p>
      )}

      {taps.length > 0 && (
        <section className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="mb-3 text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Where you get caught · last 30 days
          </h2>
          <ul className="flex flex-col gap-2">
            {taps.map(([pos, n]) => (
              <li key={pos} className="flex items-center gap-3 text-sm">
                <span className="w-24 shrink-0 text-zinc-700 dark:text-zinc-300">{POSITION_LABELS[pos]}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900">
                  <span
                    className="block h-full rounded-full bg-zinc-900 dark:bg-zinc-50"
                    style={{ width: `${(n / maxTaps) * 100}%` }}
                  />
                </span>
                <span className="w-5 text-right tabular-nums text-zinc-500">{n}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950">
      <div className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{value}</div>
      <div className="text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {label}
      </div>
    </div>
  );
}
