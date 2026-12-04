import Link from 'next/link';
import { AREA_LABELS, focusLibrary } from '@/lib/focus-library';

export const metadata = {
  title: "PinPoint · Don't freeze when rolling starts",
};

const SAMPLE = focusLibrary.find((f) => f.belt_level === 'white' && f.area === 'back_defense');

const STEPS = [
  ['Before class', 'Open PinPoint. Get one thing to focus on. Just one.'],
  ['On the mats', 'Phone away. Train. Try the focus when rolling starts.'],
  ['After class', '4 taps. Under 10 seconds. Your next focus adapts.'],
];

export default function WelcomePage() {
  return (
    <main className="flex flex-1 flex-col gap-8">
      <header className="flex flex-col gap-3">
        <span className="text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-50">PinPoint</span>
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-zinc-50">
          Stop freezing when rolling starts.
        </h1>
        <p className="text-base text-zinc-600 dark:text-zinc-400">
          For white and blue belts. One focus before class, so your head is clear when it counts.
        </p>
      </header>

      {SAMPLE && (
        <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Example focus
            </span>
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
              {AREA_LABELS[SAMPLE.area]}
            </span>
          </div>
          <p className="text-lg leading-relaxed text-zinc-900 dark:text-zinc-50">{SAMPLE.focus_text}</p>
        </section>
      )}

      <ol className="flex flex-col gap-4">
        {STEPS.map(([title, text], i) => (
          <li key={title} className="flex gap-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-sm font-semibold text-white dark:bg-zinc-50 dark:text-zinc-900">
              {i + 1}
            </span>
            <div>
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-auto flex flex-col gap-3 pt-4">
        <Link
          href="/onboarding"
          className="block w-full rounded-xl bg-zinc-900 px-5 py-4 text-center text-base font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Get my first focus
        </Link>
        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">Free. No account needed.</p>
        <Link
          href="/"
          className="text-center text-xs text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-400"
        >
          Already use PinPoint? Open app
        </Link>
      </div>
    </main>
  );
}
