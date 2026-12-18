'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import JournalStep from '@/components/JournalStep';
import { AREA_LABELS } from '@/lib/focus-library';
import { getPhotoUrl } from '@/lib/photos';
import { STORAGE_KEYS, addJournalEntry } from '@/lib/storage';
import { useStoredJSON } from '@/lib/use-stored';

const EMPTY_LIST = [];

const ATTEMPT_LABELS = { yes: 'Ran the focus', tried: 'Tried the focus', forgot: 'Forgot the focus' };

export default function JournalPage() {
  const journal = useStoredJSON(STORAGE_KEYS.journal, EMPTY_LIST);
  const checkIns = useStoredJSON(STORAGE_KEYS.checkIns, EMPTY_LIST);
  const history = useStoredJSON(STORAGE_KEYS.focusHistory, EMPTY_LIST);

  const [writing, setWriting] = useState(false);

  const checkInById = new Map(checkIns.map((c) => [c.id, c]));

  function handleDone(entry) {
    if (entry) addJournalEntry(entry);
    setWriting(false);
  }

  return (
    <main className="flex flex-1 flex-col gap-6">
      <header className="flex items-baseline justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Journal
        </h1>
        <Link
          href="/"
          className="text-xs uppercase tracking-wider text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Home
        </Link>
      </header>

      {writing ? (
        <JournalStep onDone={handleDone} skipLabel="Cancel" />
      ) : (
        <>
          <button
            type="button"
            onClick={() => setWriting(true)}
            className="w-full rounded-xl bg-zinc-900 px-5 py-4 text-base font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            + New entry
          </button>

          {journal.length === 0 && (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Nothing yet. Add a note or a photo whenever you like.
            </p>
          )}

          <ul className="flex flex-col gap-4">
            {journal.map((entry) => (
              <JournalItem
                key={entry.id}
                entry={entry}
                checkIn={checkInById.get(entry.check_in_id)}
                focus={
                  entry.check_in_id &&
                  history.find((h) => sameLocalDay(h.delivered_at, entry.created_at))
                }
              />
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

function JournalItem({ entry, checkIn, focus }) {
  const date = new Date(entry.created_at).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <li className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        <span className="font-semibold">{date}</span>
        {focus && <span>{AREA_LABELS[focus.focus_area] || focus.focus_area}</span>}
      </div>
      {focus && (
        <p className="mb-2 text-sm italic text-zinc-500 dark:text-zinc-400">“{focus.focus_text}”</p>
      )}
      {checkIn && (
        <p className="mb-2 text-xs text-zinc-500 dark:text-zinc-400">
          {ATTEMPT_LABELS[checkIn.attempted_focus]}
          {checkIn.got_tapped && checkIn.position_lost
            ? ` · tapped from ${checkIn.position_lost.replace('_', ' ')}`
            : checkIn.got_tapped === false
              ? ' · no taps'
              : ''}
        </p>
      )}
      {entry.note && (
        <p className="whitespace-pre-wrap text-base leading-relaxed text-zinc-900 dark:text-zinc-50">
          {entry.note}
        </p>
      )}
      {entry.photo_path && <JournalPhoto path={entry.photo_path} />}
    </li>
  );
}

function JournalPhoto({ path }) {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let created = null;
    getPhotoUrl(path).then((u) => {
      if (cancelled) return;
      if (u?.startsWith('blob:')) created = u;
      setUrl(u);
    });
    return () => {
      cancelled = true;
      if (created) URL.revokeObjectURL(created);
    };
  }, [path]);

  if (!url) {
    return <div className="mt-3 h-40 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-900" />;
  }
  // eslint-disable-next-line @next/next/no-img-element -- blob or signed URL
  return <img src={url} alt="Journal photo" className="mt-3 w-full rounded-xl object-cover" />;
}

function sameLocalDay(a, b) {
  return new Date(a).toDateString() === new Date(b).toDateString();
}
