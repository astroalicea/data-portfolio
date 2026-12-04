import { getAdmin, getStripe, getUserFromRequest, json, siteUrl, stripeConfigured } from '../server.js';

// POST with a Supabase bearer token → { url } of the Stripe billing portal (pause, cancel, change plan).
export async function POST(request) {
  if (!stripeConfigured()) return json({ error: 'Payments are not set up yet.' }, 503);
  const user = await getUserFromRequest(request);
  if (!user) return json({ error: 'Sign in first.' }, 401);

  const { data: profile } = await getAdmin()
    .from('profiles')
    .select('stripe_customer_id')
    .eq('id', user.id)
    .maybeSingle();
  if (!profile?.stripe_customer_id) return json({ error: 'No subscription found.' }, 404);

  const session = await getStripe().billingPortal.sessions.create({
    customer: profile.stripe_customer_id,
    return_url: `${siteUrl(request)}/pro`,
  });
  return json({ url: session.url });
}
