// Server-only helpers for the Stripe routes. Never import this from client code.
import { createClient } from '@supabase/supabase-js';
import Stripe from 'stripe';

const PRICE_ENV = { monthly: 'STRIPE_PRICE_MONTHLY', annual: 'STRIPE_PRICE_ANNUAL' };

export function stripeConfigured() {
  return Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
      process.env.NEXT_PUBLIC_SUPABASE_URL,
  );
}

export function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY);
}

// Service-role client: bypasses row level security. Server use only.
export function getAdmin() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

// Price id for a plan name from the request, or null. The client never sends amounts.
export function priceFor(plan) {
  return Object.hasOwn(PRICE_ENV, plan) ? process.env[PRICE_ENV[plan]] || null : null;
}

// Verifies the caller's Supabase access token. Returns the user or null.
export async function getUserFromRequest(request) {
  const token = request.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return null;
  const { data, error } = await getAdmin().auth.getUser(token);
  return error ? null : data.user;
}

// Where Stripe sends the user back. A fixed site URL beats trusting the Host header.
export function siteUrl(request) {
  return process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
}

// Stripe subscription → the profile columns the webhook writes.
export function subscriptionToProfile(sub) {
  const periodEnd = sub.items?.data?.[0]?.current_period_end;
  return {
    pro_status: sub.status,
    pro_until: periodEnd ? new Date(periodEnd * 1000).toISOString() : null,
  };
}

export function json(body, status = 200) {
  return Response.json(body, { status });
}
