'use client';

import { useState, useSyncExternalStore } from 'react';
import { buildReminderIcs, getReminder, saveReminder, WEEKDAYS } from '@/lib/reminder';

const DAY_LABELS = { MO: 'M', TU: 'T', WE: 'W', TH: 'T', FR: 'F', SA: 'S', SU: 'S' };
const DAY_NAMES = { MO: 'Monday', TU: 'Tuesday', WE: 'Wednesday', TH: 'Thursday', FR: 'Friday', SA: 'Saturday', SU: 'Sunday' };

const noop = () => () => {};
const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

export default function ReminderSetup() {
  const [open, setOpen] = useState(false);
  const [days, setDays] = useState([]);
  const [time, setTime] = useState('18:00');
  const [saved, setSaved] = useState(false);
  const standalone = useSyncExternalStore(noop, isStandalone, () => true);

  // Load saved settings on open, not on render, so SSR markup matches.
  function toggleOpen() {
    if (!open) {
      const r = getReminder();
      if (r) {
        setDays(r.days);
        setTime(r.time);
      }
    }
    setOpen(!open);
  }

  function toggleDay(d) {
    setSaved(false);
    setDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d]);
  }

  function download() {
    const ics = buildReminderIcs({ days, time, url: window.location.origin });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'pinpoint-reminder.ics';
    a.click();
    URL.revokeObjectURL(a.href);
    saveReminder({ days, time });
    setSaved(true);
  }

  return (
    <section className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <button
        type="button"
        onClick={toggleOpen}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-zinc-900 dark:text-zinc-50"
      >
        Remind me before class
        <span aria-hidden className="text-zinc-500">{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div className="flex flex-col gap-4 border-t border-zinc-100 px-4 py-4 dark:border-zinc-900">
          <div className="flex justify-between gap-1" role="group" aria-label="Class days">
            {WEEKDAYS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => toggleDay(d)}
                aria-pressed={days.includes(d)}
                aria-label={DAY_NAMES[d]}
                className={`h-10 w-10 rounded-full text-sm font-semibold transition ${
                  days.includes(d)
                    ? 'bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900'
                    : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {DAY_LABELS[d]}
              </button>
            ))}
          </div>

          <label className="flex items-center justify-between text-sm text-zinc-700 dark:text-zinc-300">
            Remind me at
            <input
              type="time"
              value={time}
              onChange={(e) => {
                setSaved(false);
                setTime(e.target.value);
              }}
              className="rounded-lg border border-zinc-200 bg-transparent px-2 py-1 text-base dark:border-zinc-800"
            />
          </label>

          <button
            type="button"
            onClick={download}
            disabled={!days.length || !time}
            className="rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition active:scale-[0.98] disabled:opacity-40 dark:bg-zinc-50 dark:text-zinc-900"
          >
            {saved ? 'Added. Open the file to save it' : 'Add to my calendar'}
          </button>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Your phone&apos;s calendar will alert you on class days. To change it later, delete the old event and add a new one.
          </p>

          {!standalone && (
            <p className="rounded-lg bg-zinc-100 px-3 py-2 text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
              Tip: put PinPoint on your home screen. iPhone: Share → Add to Home Screen. Android: menu ⋮ → Install app.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
