'use client';

// Pro access. While accounts or payments aren't switched on, everyone is Pro.
// shortcut: the status is cached in localStorage, so a determined user can fake it
// on their own device. Fine while all features run client-side; check
// profiles.pro_status on the server once any Pro feature runs there.
import { isSupabaseConfigured } from './supabase.js';
import { getProStatus } from './storage.js';
import { useStoredValue } from './use-stored.js';

const PRO_STATUSES = ['active', 'trialing', 'past_due'];

export function paymentsEnabled() {
  return isSupabaseConfigured() && process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === 'true';
}

export function isPro(cached = getProStatus()) {
  if (!paymentsEnabled()) return true;
  return PRO_STATUSES.includes(cached?.status);
}

export function useIsPro() {
  const cached = useStoredValue(getProStatus, null);
  return isPro(cached);
}
