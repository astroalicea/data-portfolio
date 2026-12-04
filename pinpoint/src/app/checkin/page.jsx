'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import CheckInForm from '@/components/CheckInForm';
import { addCheckIn, getCheckIns, getProfile } from '@/lib/storage';
import { computeWeekStreak } from '@/lib/date';
import { POSITION_LABELS } from '@/lib/focus-library';
import { tapCounts } from '@/lib/progress';
import { useStoredValue } from '@/lib/use-stored';
import { isPro } from '@/lib/pro';

export default function CheckInPage() {
  const router = useRouter();
  const profile = useStoredValue(getProfile, undefined); // undefined = not read yet (hydration), null = no profile
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    if (profile === null) {
      router.replace('/onboarding');
    }
  }, [profile, router]);

  function handleComplete(answers) {
    addCheckIn(answers);
    const all = getCheckIns();
    setSummary({
      streak: computeWeekStreak(all, getProfile()?.weekly_goal).weeks,
      top: tapCounts(all.slice(0, 10), Infinity)[0],
      // Soft upsell once the app has shown it learns (research: paywall after value, not at signup).
      upsell: all.length >= 3 && !isPro() ? all.length : 0,
    });
  }

  if (!profile) return null;

  if (summary) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        <div className="text-4xl">✓</div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Logged. Rest up.
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {summary.streak >= 1 ? `${summary.streak}-week streak. ` : ''}
          {summary.top && summary.top[1] > 1
            ? `${POSITION_LABELS[summary.top[0]]} keeps catching you (${summary.top[1]} times lately). Your next focus will work on it.`
            : 'Your next focus will be ready before your next session.'}
        </p>
        {summary.upsell > 0 && (
          <Link
            href="/pro"
            className="w-full rounded-xl border border-zinc-200 bg-white p-4 text-left text-sm transition hover:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-50"
          >
            <span className="block text-zinc-900 dark:text-zinc-50">
              You&apos;ve logged {summary.upsell} sessions. PinPoint is learning your patterns.
            </span>
            <span className="mt-1 block font-semibold text-zinc-900 dark:text-zinc-50">
              Start 14-day free trial →
            </span>
          </Link>
        )}
        <Link
          href="/"
          className="mt-4 rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Back home
        </Link>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col gap-6">
      <header className="flex items-baseline justify-between">
        <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Check-in
        </h1>
        <Link
          href="/"
          className="text-xs text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          Cancel
        </Link>
      </header>
      <CheckInForm onComplete={handleComplete} />
    </main>
  );
}
