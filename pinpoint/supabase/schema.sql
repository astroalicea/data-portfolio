-- PinPoint schema. Run once in the Supabase SQL editor.
-- Every table is locked to its owner with row level security.
-- Subscription columns are written only by the Stripe webhook (service role).

create table if not exists profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  belt_level text not null check (belt_level in ('white', 'blue', 'purple')),
  months_training int not null check (months_training between 0 and 600),
  training_frequency text check (training_frequency in ('1-2x', '3-4x', '5x+')),
  primary_goal text check (primary_goal in ('survive', 'submit', 'compete')),
  weekly_goal int check (weekly_goal between 1 and 7),
  stripe_customer_id text unique,
  pro_status text not null default 'free', -- free | Stripe subscription status
  pro_until timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists check_ins (
  id uuid primary key, -- generated on the device, so offline writes merge cleanly
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  got_tapped boolean not null,
  position_lost text check (position_lost in ('guard', 'side_control', 'back', 'mount', 'standing')),
  attempted_focus text not null check (attempted_focus in ('yes', 'tried', 'forgot')),
  overall_feeling text not null check (overall_feeling in ('lost', 'some_moments', 'felt_decent')),
  created_at timestamptz not null default now()
);

create table if not exists focus_history (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  focus_text text not null,
  focus_area text not null,
  belt_level text not null,
  reason text,
  delivered_at timestamptz not null default now()
);
alter table focus_history add column if not exists reason text;

create index if not exists check_ins_user_created on check_ins (user_id, created_at desc);
create index if not exists focus_history_user_delivered on focus_history (user_id, delivered_at desc);

alter table profiles enable row level security;
alter table check_ins enable row level security;
alter table focus_history enable row level security;

create policy "own profile read" on profiles for select using (id = auth.uid());
create policy "own profile insert" on profiles for insert with check (id = auth.uid());
create policy "own profile update" on profiles for update using (id = auth.uid()) with check (id = auth.uid());

create policy "own check_ins read" on check_ins for select using (user_id = auth.uid());
create policy "own check_ins insert" on check_ins for insert with check (user_id = auth.uid());

create policy "own focus_history read" on focus_history for select using (user_id = auth.uid());
create policy "own focus_history insert" on focus_history for insert with check (user_id = auth.uid());

-- Users may edit their training profile but never their own subscription fields.
revoke insert, update on profiles from authenticated, anon;
grant insert (id, belt_level, months_training, training_frequency, primary_goal, weekly_goal, created_at)
  on profiles to authenticated;
grant update (belt_level, months_training, training_frequency, primary_goal, weekly_goal)
  on profiles to authenticated;
