-- PinPoint migration 002: training journal + photos.
-- Run once in the Supabase SQL Editor (after schema.sql).
-- Safe to re-run.
--
-- Until this runs, the app still works: journal entries and photos stay
-- on the device and sync up automatically once the table exists.

-- ─────────────────────────────────────────────────────────────
-- journal_entries: optional note/photo attached to a check-in
-- ─────────────────────────────────────────────────────────────
create table if not exists journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  check_in_id uuid,
  note text,
  photo_path text,
  created_at timestamptz not null default now()
);

create index if not exists journal_entries_user_created_idx
  on journal_entries (user_id, created_at desc);

alter table journal_entries enable row level security;

drop policy if exists "users read their own journal" on journal_entries;
create policy "users read their own journal"
  on journal_entries for select using (auth.uid() = user_id);
drop policy if exists "users insert their own journal" on journal_entries;
create policy "users insert their own journal"
  on journal_entries for insert with check (auth.uid() = user_id);
drop policy if exists "users delete their own journal" on journal_entries;
create policy "users delete their own journal"
  on journal_entries for delete using (auth.uid() = user_id);

-- "Reset all data" in Settings also needs delete on the original tables.
drop policy if exists "users delete their own check_ins" on check_ins;
create policy "users delete their own check_ins"
  on check_ins for delete using (auth.uid() = user_id);
drop policy if exists "users delete their own focus_history" on focus_history;
create policy "users delete their own focus_history"
  on focus_history for delete using (auth.uid() = user_id);
drop policy if exists "users delete their own profile" on profiles;
create policy "users delete their own profile"
  on profiles for delete using (auth.uid() = id);

-- ─────────────────────────────────────────────────────────────
-- Storage: private bucket, each user can only touch <their id>/...
-- ─────────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('journal-photos', 'journal-photos', false)
on conflict (id) do nothing;

drop policy if exists "users read their own journal photos" on storage.objects;
create policy "users read their own journal photos"
  on storage.objects for select
  using (bucket_id = 'journal-photos' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "users upload their own journal photos" on storage.objects;
create policy "users upload their own journal photos"
  on storage.objects for insert
  with check (bucket_id = 'journal-photos' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "users delete their own journal photos" on storage.objects;
create policy "users delete their own journal photos"
  on storage.objects for delete
  using (bucket_id = 'journal-photos' and (storage.foldername(name))[1] = auth.uid()::text);
