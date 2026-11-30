'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import CheckInForm from '@/components/CheckInForm';
import JournalStep from '@/components/JournalStep';
import { computeStreak } from '@/lib/date';
import { getFocusForUser } from '@/lib/focus';
import { STORAGE_KEYS, addCheckIn, addJournalEntry, getCheckIns } from '@/lib/storage';
import { useIsClient, useStoredJSON } from '@/lib/use-stored';

// Flow: 4 taps (saved immediately) → optional journal → result.
export default function CheckInPage() {
  const router = useRouter();
  const isClient = useIsClient();
  const profile = useStoredJSON(STORAGE_KEYS.profile, null);
  const [phase, setPhase] = useState('taps');
  const [checkIn, setCheckIn] = useState(null);
  const [journaled, setJournaled] = useState(false);

  useEffect(() => {
    if (isClient && profile === null) {
      router.replace('/onboarding');
    }
  }, [isClient, profile, router]);

  function handleTaps(answers) {
    setCheckIn(addCheckIn(answers));
    setPhase('journal');
  }

  function handleJournal(entry) {
    if (entry) {
      addJournalEntry({ checkInId: checkIn?.id, note: entry.note, photoPath: entry.photoPath });
      setJournaled(true);
    }
    setPhase('result');
  }

  if (!profile) return null;

  if (phase === 'journal') return <JournalStep onDone={handleJournal} />;
  if (phase === 'result') return <CheckInResult profile={profile} checkIn={checkIn} journaled={journaled} />;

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
      <CheckInForm onComplete={handleTaps} />
    </main>
  );
}

function CheckInResult({ profile, checkIn, journaled }) {
  const all = getCheckIns();
  const recent = all.slice(0, 5);
  const attempted = recent.filter(
    (c) => c.attempted_focus === 'yes' || c.attempted_focus === 'tried',
  ).length;
  const streak = computeStreak(all);
  const next = getFocusForUser(profile, all, 0);

  const headline =
    checkIn?.attempted_focus === 'yes'
      ? 'You ran the focus. That’s the whole game.'
      : checkIn?.attempted_focus === 'tried'
        ? 'You tried it. Reps under pressure count.'
        : 'Forgot happens. Tomorrow’s will be easier to remember.';

  return (
    <main className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col items-center gap-3 pt-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900 text-2xl text-white dark:bg-zinc-50 dark:text-zinc-900">
          ✓
        </div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{headline}</h1>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Stat value={`${attempted}/${recent.length}`} label="focus attempted, last classes" />
        <Stat value={streak} label="day streak" />
      </div>

      {next?.reason && (
        <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            What PinPoint learned
          </div>
          <p className="text-base leading-snug text-zinc-900 dark:text-zinc-50">{next.reason}</p>
        </section>
      )}

      {journaled && (
        <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
          Saved to your <Link href="/journal" className="underline">journal</Link>.
        </p>
      )}

      <Link
        href="/"
        className="mt-auto block rounded-xl bg-zinc-900 px-6 py-4 text-center text-base font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Done
      </Link>
    </main>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950">
      <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{value}</div>
      <div className="text-xs text-zinc-500 dark:text-zinc-400">{label}</div>
    </div>
  );
}
