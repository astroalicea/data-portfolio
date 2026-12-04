'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { paymentsEnabled, useIsPro } from '@/lib/pro';
import { syncWithCloud } from '@/lib/storage';
import { getSession } from '@/lib/supabase';
import { useStoredValue } from '@/lib/use-stored';

// Display copy only. What Stripe charges comes from the server's price ids.
const PLANS = {
  annual: { label: 'Annual', price: '$59.99/yr', note: '≈ $5/mo · 14-day free trial', cta: 'Start 14-day free trial' },
  monthly: { label: 'Monthly', price: '$7.99/mo', note: 'Billed monthly', cta: 'Subscribe monthly' },
};

const FEATURES = [
  ['One focus before every class', true, true],
  ['4-tap check-in and streaks', true, true],
  ['Focus picked from where you actually get caught', false, true],
  ['30-day insights: tap map and focus attempt rate', false, true],
  ['Weekly pattern report', false, true],
];

export default function ProPage() {
  const router = useRouter();
  const pro = useIsPro();
  const [plan, setPlan] = useState('annual');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const justPaid = useStoredValue(returnedFromStripe, false);
  const [, setSyncs] = useState(0); // re-render after a sync so the cached status is re-read

  // Back from Stripe: the webhook may land a moment after the redirect, so sync twice.
  useEffect(() => {
    if (!justPaid) return;
    const sync = () => syncWithCloud().then(() => setSyncs((n) => n + 1));
    sync();
    const t = setTimeout(sync, 4000);
    return () => clearTimeout(t);
  }, [justPaid]);

  async function go(path, payload) {
    setBusy(true);
    setError('');
    const session = await getSession();
    if (!session) {
      setBusy(false);
      router.push('/login?next=/pro');
      return;
    }
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify(payload ?? {}),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.url) {
      window.location.href = data.url;
      return;
    }
    setError(data.error || 'Something went wrong. Try again.');
    setBusy(false);
  }

  return (
    <main className="flex flex-1 flex-col gap-6">
      <header className="flex items-baseline justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">PinPoint Pro</h1>
        <Link href="/" className="text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">
          Home
        </Link>
      </header>

      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        A coach who remembers every roll. Pro picks your focus from where you keep getting caught, and shows you it working.
      </p>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <th className="pb-2 text-left font-medium">
              <span className="sr-only">Feature</span>
            </th>
            <th className="w-14 pb-2 font-medium">Free</th>
            <th className="w-14 pb-2 font-medium">Pro</th>
          </tr>
        </thead>
        <tbody>
          {FEATURES.map(([name, free, isPro]) => (
            <tr key={name} className="border-t border-zinc-100 dark:border-zinc-900">
              <td className="py-2 pr-2 text-zinc-800 dark:text-zinc-200">{name}</td>
              <td className="text-center">{mark(free)}</td>
              <td className="text-center">{mark(isPro)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {!paymentsEnabled() ? (
        <p className="rounded-xl bg-zinc-100 p-4 text-center text-sm text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50">
          Pro is free for everyone during the beta.
        </p>
      ) : pro ? (
        <div className="flex flex-col gap-3">
          <p role="status" className="rounded-xl bg-zinc-100 p-4 text-center text-sm text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50">
            {justPaid ? "You're in. Welcome to Pro." : "You're on Pro."}
          </p>
          <button type="button" disabled={busy} onClick={() => go('/api/portal')} className={SECONDARY}>
            Manage, pause or cancel
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {justPaid && (
            <p role="status" className="text-center text-sm text-zinc-500">
              Activating your subscription… this takes a few seconds.
            </p>
          )}
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="sr-only">Choose a plan</legend>
            {Object.entries(PLANS).map(([key, p]) => (
              <label
                key={key}
                className={`cursor-pointer rounded-xl border p-4 transition ${
                  plan === key
                    ? 'border-zinc-900 bg-zinc-50 dark:border-zinc-50 dark:bg-zinc-900'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <input
                  type="radio"
                  name="plan"
                  value={key}
                  checked={plan === key}
                  onChange={() => setPlan(key)}
                  className="sr-only"
                />
                <span className="block text-xs uppercase tracking-wider text-zinc-500">{p.label}</span>
                <span className="block text-lg font-semibold text-zinc-900 dark:text-zinc-50">{p.price}</span>
                <span className="block text-xs text-zinc-500">{p.note}</span>
              </label>
            ))}
          </fieldset>
          <button type="button" disabled={busy} onClick={() => go('/api/checkout', { plan })} className={PRIMARY}>
            {busy ? 'Opening checkout…' : PLANS[plan].cta}
          </button>
          <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">Cancel or pause anytime. Injuries happen.</p>
        </div>
      )}

      {error && (
        <p role="alert" className="text-center text-sm text-red-600">
          {error}
        </p>
      )}
    </main>
  );
}

const PRIMARY =
  'block w-full rounded-xl bg-zinc-900 px-5 py-4 text-center text-base font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200';
const SECONDARY =
  'block w-full rounded-xl border border-zinc-200 px-5 py-4 text-center text-base font-semibold text-zinc-900 transition hover:border-zinc-900 disabled:opacity-60 dark:border-zinc-800 dark:text-zinc-50';

function returnedFromStripe() {
  return new URLSearchParams(window.location.search).has('success');
}

function mark(included) {
  return included ? <span aria-label="Included">✓</span> : <span aria-label="Not included">–</span>;
}
