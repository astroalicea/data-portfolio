import { getAdmin, getStripe, json, stripeConfigured, subscriptionToProfile } from '../../server.js';

const SUBSCRIPTION_EVENTS = new Set([
  'customer.subscription.created',
  'customer.subscription.updated',
  'customer.subscription.deleted',
  'customer.subscription.paused',
  'customer.subscription.resumed',
]);

// Stripe → us. Signature-verified; the only writer of profiles.pro_status.
export async function POST(request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripeConfigured() || !secret) return json({ error: 'Payments are not set up yet.' }, 503);

  const payload = await request.text(); // raw body: signature is over the exact bytes
  let event;
  try {
    event = getStripe().webhooks.constructEvent(payload, request.headers.get('stripe-signature'), secret);
  } catch {
    return json({ error: 'Bad signature.' }, 400);
  }

  if (!SUBSCRIPTION_EVENTS.has(event.type)) return json({ received: true });

  // Re-fetch: events can arrive out of order, the live subscription can't.
  const sub = await getStripe().subscriptions.retrieve(event.data.object.id);
  const update = subscriptionToProfile(sub);
  const admin = getAdmin();
  const userId = sub.metadata?.user_id;
  const query = userId
    ? admin.from('profiles').update(update).eq('id', userId)
    : admin.from('profiles').update(update).eq('stripe_customer_id', sub.customer);
  const { error } = await query;
  // 500 makes Stripe retry, so a transient DB failure doesn't lose a payment.
  if (error) return json({ error: 'Could not update profile.' }, 500);
  return json({ received: true });
}
