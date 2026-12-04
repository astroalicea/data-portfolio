import { POSITION_LABELS } from '@/lib/focus-library';
import { weeklySummary } from '@/lib/progress';

// Last-7-days pattern card. Renders nothing until there's a pattern to show.
export default function WeeklyCard({ checkIns }) {
  const s = weeklySummary(checkIns);
  if (s.sessions < 2) return null;

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="mb-3 text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        Your week
      </h2>
      <dl className="grid grid-cols-3 gap-2 text-center">
        <Item label="Sessions" value={s.sessions} />
        <Item label="Caught most" value={s.topTap ? POSITION_LABELS[s.topTap[0]] : 'Nowhere'} />
        <Item label="Focus tried" value={`${Math.round(s.attemptRate * 100)}%`} />
      </dl>
      <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">{s.takeaway}</p>
    </section>
  );
}

function Item({ label, value }) {
  return (
    // dt must precede dd in HTML; flex-col-reverse shows the value on top.
    <div className="flex flex-col-reverse">
      <dt className="text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{label}</dt>
      <dd className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{value}</dd>
    </div>
  );
}
