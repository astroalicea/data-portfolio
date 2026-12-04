'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import FocusCard from '@/components/FocusCard';
import StreakDisplay from '@/components/StreakDisplay';
import WeeklyCard from '@/components/WeeklyCard';
import ReminderSetup from '@/components/ReminderSetup';
import { getFocusForUser } from '@/lib/focus';
import {
  getCheckIns,
  getFocusHistory,
  getProfile,
  recordFocusDelivered,
} from '@/lib/storage';
import { todayKey } from '@/lib/date';
import { useStoredValue } from '@/lib/use-stored';
import { checkedInToday, focusReason } from '@/lib/progress';
import { paymentsEnabled, useIsPro } from '@/lib/pro';
import { isSupabaseConfigured } from '@/lib/supabase';

const EMPTY = [];

export default function HomePage() {
  const router = useRouter();
  const profile = useStoredValue(getProfile, undefined); // undefined = not read yet (hydration), null = no profile
  const checkIns = useStoredValue(getCheckIns, EMPTY);
  const history = useStoredValue(getFocusHistory, EMPTY);
  const pro = useIsPro();

  const focus = useMemo(() => {
    if (!profile) return null;
    const today = todayKey();
    const todays = history.find((h) => sameLocalDay(h.delivered_at, today));
    if (todays) {
      return {
        focus_text: todays.focus_text,
        area: todays.focus_area,
        belt_level: todays.belt_level,
        reason: todays.reason,
      };
    }
    const seed = hashKey(today + profile.belt_level);
    const picked = getFocusForUser(profile, checkIns, seed, history.slice(0, 5).map((h) => h.focus_text));
    // Freeze the reason with the focus so it stays true all day.
    return picked && { ...picked, reason: focusReason(picked, checkIns, profile.belt_level) };
  }, [profile, checkIns, history]);

  // Side effects: redirect if no profile, and persist today's focus once.
  useEffect(() => {
    if (profile === null) {
      router.replace('/welcome');
    }
  }, [profile, router]);

  useEffect(() => {
    if (!profile || !focus) return;
    const today = todayKey();
    const alreadyLogged = history.some((h) => sameLocalDay(h.delivered_at, today));
    if (!alreadyLogged) {
      recordFocusDelivered(focus);
    }
  }, [profile, focus, history]);

  if (!profile) return <Skeleton />;

  return (
    <main className="flex flex-1 flex-col gap-6">
      <header className="flex items-baseline justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          PinPoint
        </h1>
        <Link
          href="/onboarding"
          aria-label="Change belt and profile"
          className="text-xs uppercase tracking-wider text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-400"
        >
          {beltLabel(profile.belt_level)} belt
        </Link>
      </header>

      <FocusCard focus={focus} reason={focus?.reason} />

      <StreakDisplay />

      {pro ? (
        <WeeklyCard checkIns={checkIns} />
      ) : (
        checkIns.length >= 2 && (
          <Link
            href="/pro"
            className="rounded-xl border border-dashed border-zinc-300 p-4 text-center text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-300"
          >
            🔒 Your weekly pattern report is ready. <span className="font-semibold underline">Try Pro free</span>
          </Link>
        )
      )}

      <ReminderSetup />

      {(isSupabaseConfigured() || paymentsEnabled()) && (
        <nav className="flex justify-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          {isSupabaseConfigured() && <Link href="/login" className="underline-offset-4 hover:underline">Back up your sessions</Link>}
          {paymentsEnabled() && <Link href="/pro" className="underline-offset-4 hover:underline">{pro ? 'Manage Pro' : 'PinPoint Pro'}</Link>}
        </nav>
      )}

      <div className="mt-auto flex flex-col gap-3 pt-6">
        {checkedInToday(checkIns) ? (
          <>
            <p className="rounded-xl bg-zinc-100 px-5 py-4 text-center text-base font-semibold text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50">
              ✓ Checked in today
            </p>
            <Link
              href="/checkin"
              className="text-center text-xs text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-400"
            >
              Trained again? Log another session
            </Link>
          </>
        ) : (
          <>
            <Link
              href="/checkin"
              className="block w-full rounded-xl bg-zinc-900 px-5 py-4 text-center text-base font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              I just finished training
            </Link>
            <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
              Phone away. Train. Come back when you&apos;re done.
            </p>
          </>
        )}
      </div>
    </main>
  );
}

function Skeleton() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="h-8 w-32 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-48 animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-20 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800" />
    </div>
  );
}

function beltLabel(belt) {
  return belt.charAt(0).toUpperCase() + belt.slice(1);
}

function sameLocalDay(iso, key) {
  const d = new Date(iso);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}` === key;
}

function hashKey(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}
