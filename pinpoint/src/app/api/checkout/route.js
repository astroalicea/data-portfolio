import { getAdmin, getStripe, getUserFromRequest, json, priceFor, siteUrl, stripeConfigured } from '../server.js';

// POST { plan: 'annual' | 'monthly' } with a Supabase bearer token → { url } of a Stripe Checkout page.
export async function POST(request) {
  if (!stripeConfigured()) return json({ error: 'Payments are not set up yet.' }, 503);
  const user = await getUserFromRequest(request);
  if (!user) return json({ error: 'Sign in first.' }, 401);

  const body = await request.json().catch(() => ({}));
  const plan = body?.plan;
  const price = priceFor(plan);
  if (!price) return json({ error: 'Unknown plan.' }, 400);

  const stripe = getStripe();
  const admin = getAdmin();
  const { data: profile, error } = await admin
    .from('profiles')
    .select('stripe_customer_id')
    .eq('id', user.id)
    .maybeSingle();
  if (error) return json({ error: 'Could not load your profile.' }, 500);

  let customer = profile?.stripe_customer_id;
  if (!customer) {
    customer = (await stripe.customers.create({ email: user.email, metadata: { user_id: user.id } })).id;
    // Upsert: the profile row may not exist yet if the user never finished onboarding on a signed-in device.
    const { error: saveError } = await admin
      .from('profiles')
      .upsert({ id: user.id, stripe_customer_id: customer, belt_level: 'white', months_training: 0 }, { onConflict: 'id', ignoreDuplicates: true });
    if (saveError) return json({ error: 'Could not save your billing account.' }, 500);
    await admin.from('profiles').update({ stripe_customer_id: customer }).eq('id', user.id);
  }

  const site = siteUrl(request);
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer,
    client_reference_id: user.id,
    line_items: [{ price, quantity: 1 }],
    subscription_data: {
      metadata: { user_id: user.id },
      ...(plan === 'annual' ? { trial_period_days: 14 } : {}),
    },
    allow_promotion_codes: true,
    success_url: `${site}/pro?success=1`,
    cancel_url: `${site}/pro`,
  });
  return json({ url: session.url });
}
