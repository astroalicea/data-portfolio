import { AREA_LABELS } from '@/lib/focus-library';

export default function FocusCard({ focus, locked, onLockIn }) {
  if (!focus) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950">
        Loading your focus...
      </div>
    );
  }

  const areaLabel = AREA_LABELS[focus.area] || focus.area;

  return (
    <section
      className={`rounded-2xl border p-6 shadow-sm transition-colors duration-150 ${
        locked
          ? 'border-zinc-900 bg-zinc-900 dark:border-zinc-50 dark:bg-zinc-50'
          : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950'
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span
          className={`text-xs font-semibold uppercase tracking-wider ${
            locked ? 'text-zinc-400 dark:text-zinc-500' : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          {locked ? 'Locked in for tonight' : 'Tonight’s focus'}
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${
            locked
              ? 'bg-zinc-800 text-zinc-300 dark:bg-zinc-200 dark:text-zinc-700'
              : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          {areaLabel}
        </span>
      </div>

      <p
        className={`text-xl leading-relaxed sm:text-2xl ${
          locked ? 'text-white dark:text-zinc-900' : 'text-zinc-900 dark:text-zinc-50'
        }`}
      >
        {focus.focus_text}
      </p>

      {focus.reason && (
        <p
          className={`mt-4 border-t pt-3 text-sm leading-snug ${
            locked
              ? 'border-zinc-700 text-zinc-400 dark:border-zinc-300 dark:text-zinc-600'
              : 'border-zinc-100 text-zinc-500 dark:border-zinc-900 dark:text-zinc-400'
          }`}
        >
          <span className="font-semibold">Why this: </span>
          {focus.reason}
        </p>
      )}

      {onLockIn && !locked && (
        <button
          type="button"
          onClick={onLockIn}
          className="mt-5 w-full rounded-xl border border-zinc-900 px-5 py-3 text-sm font-semibold text-zinc-900 transition active:scale-[0.97] hover:bg-zinc-900 hover:text-white dark:border-zinc-50 dark:text-zinc-50 dark:hover:bg-zinc-50 dark:hover:text-zinc-900"
        >
          Lock it in
        </button>
      )}

      {locked && (
        <p className="mt-5 text-center text-sm font-medium text-zinc-300 dark:text-zinc-700">
          Phone away. One thing. Go train.
        </p>
      )}
    </section>
  );
}
