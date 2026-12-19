-- JanjiSuci — tabel pembayaran Midtrans
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  order_id text not null unique,
  plan text not null check (plan in ('premium', 'business')),
  amount integer not null,
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'failed', 'expired', 'cancelled')),
  payment_type text,
  midtrans_transaction_id text,
  snap_token text,
  raw_notification jsonb,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists payments_user_idx on public.payments (user_id, created_at desc);
alter table public.payments enable row level security;
drop policy if exists "payments_own_select" on public.payments;
create policy "payments_own_select" on public.payments
  for select using (user_id = auth.uid() or public.is_admin());
-- Insert/update hanya lewat service role (API route server), tidak ada policy tulis untuk user.
