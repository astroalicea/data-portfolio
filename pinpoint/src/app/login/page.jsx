'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { syncWithCloud } from '@/lib/storage';
import { getSupabase, isSupabaseConfigured } from '@/lib/supabase';
import { useStoredValue } from '@/lib/use-stored';

// Only same-site paths, so a crafted link can't bounce users to another site.
function safeNext() {
  const next = new URLSearchParams(window.location.search).get('next');
  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/';
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | syncing | synced | error
  const [message, setMessage] = useState('');
  const next = useStoredValue(safeNext, '/');

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    // Fires on load (including right after the magic link lands) and on sign-in/out.
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (session && (event === 'SIGNED_IN' || event === 'INITIAL_SESSION')) {
        setStatus('syncing');
        syncWithCloud().then((res) => {
          setStatus(res.ok ? 'synced' : 'error');
          setMessage(res.ok ? '' : `Sync failed: ${res.error}. Your data is safe on this phone.`);
        });
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    const redirect = `${window.location.origin}/login?next=${encodeURIComponent(next)}`;
    const { error } = await getSupabase().auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: redirect },
    });
    setStatus(error ? 'error' : 'sent');
    setMessage(error ? error.message : '');
  }

  async function handleSignOut() {
    await getSupabase().auth.signOut();
    setStatus('idle');
  }

  if (!isSupabaseConfigured()) {
    return (
      <Shell>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Accounts aren&apos;t switched on yet. Your check-ins are saved on this phone.
        </p>
      </Shell>
    );
  }

  if (user) {
    return (
      <Shell>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Signed in as <strong>{user.email}</strong>.
        </p>
        <p role="status" className="text-sm text-zinc-500 dark:text-zinc-400">
          {status === 'syncing' && 'Syncing your sessions…'}
          {status === 'synced' && 'Your sessions are backed up.'}
          {status === 'error' && message}
        </p>
        <Link href={next} className={PRIMARY}>
          Continue
        </Link>
        <button type="button" onClick={handleSignOut} className="text-xs text-zinc-500 underline-offset-4 hover:underline">
          Sign out
        </button>
      </Shell>
    );
  }

  return (
    <Shell>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Back up your sessions and keep them across phones. We&apos;ll email you a sign-in link. No password.
      </p>
      {status === 'sent' ? (
        <p role="status" className="rounded-xl bg-zinc-100 p-4 text-sm text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50">
          Check your email for the sign-in link.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label htmlFor="email" className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
          />
          <button type="submit" disabled={status === 'sending'} className={PRIMARY}>
            {status === 'sending' ? 'Sending…' : 'Email me a link'}
          </button>
          {status === 'error' && (
            <p role="alert" className="text-sm text-red-600">
              {message}
            </p>
          )}
        </form>
      )}
    </Shell>
  );
}

const PRIMARY =
  'block w-full rounded-xl bg-zinc-900 px-5 py-4 text-center text-base font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200';

function Shell({ children }) {
  return (
    <main className="flex flex-1 flex-col gap-6">
      <header className="flex items-baseline justify-between">
        <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Your account</h1>
        <Link href="/" className="text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">
          Home
        </Link>
      </header>
      {children}
    </main>
  );
}
