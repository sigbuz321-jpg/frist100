-- =========================================================
-- First100 — Database Schema
-- Jalankan ini di Supabase SQL Editor
-- =========================================================

-- Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  target_amount bigint not null default 100000000, -- 100M IDR
  expected_return numeric(5,2) not null default 8.00, -- % p.a.
  created_at timestamptz not null default now()
);

-- Transaction type enum
do $$ begin
  create type txn_type as enum ('income', 'expense', 'investment');
exception
  when duplicate_object then null;
end $$;

-- Transactions
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type txn_type not null,
  amount bigint not null check (amount > 0),
  category text not null,
  note text,
  occurred_at date not null default current_date,
  created_at timestamptz not null default now()
);

create index if not exists transactions_user_date_idx
  on public.transactions(user_id, occurred_at desc);

-- =========================================================
-- Row Level Security
-- =========================================================
alter table public.profiles enable row level security;
alter table public.transactions enable row level security;

-- Profiles policies
drop policy if exists "own profile read" on public.profiles;
drop policy if exists "own profile upsert" on public.profiles;
drop policy if exists "own profile update" on public.profiles;

create policy "own profile read" on public.profiles
  for select using (auth.uid() = id);
create policy "own profile upsert" on public.profiles
  for insert with check (auth.uid() = id);
create policy "own profile update" on public.profiles
  for update using (auth.uid() = id);

-- Transaction policies
drop policy if exists "own txns read" on public.transactions;
drop policy if exists "own txns insert" on public.transactions;
drop policy if exists "own txns update" on public.transactions;
drop policy if exists "own txns delete" on public.transactions;

create policy "own txns read" on public.transactions
  for select using (auth.uid() = user_id);
create policy "own txns insert" on public.transactions
  for insert with check (auth.uid() = user_id);
create policy "own txns update" on public.transactions
  for update using (auth.uid() = user_id);
create policy "own txns delete" on public.transactions
  for delete using (auth.uid() = user_id);

-- =========================================================
-- Auto-create profile on signup
-- =========================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- =========================================================
-- Convenience view: user totals
-- =========================================================
create or replace view public.user_totals as
select
  user_id,
  sum(case when type = 'income'     then amount else 0 end) as total_income,
  sum(case when type = 'expense'    then amount else 0 end) as total_expense,
  sum(case when type = 'investment' then amount else 0 end) as total_invested
from public.transactions
group by user_id;

-- Ensure authenticated users can read the view
grant select on public.user_totals to authenticated;
