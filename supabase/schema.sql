-- ============================================================================
-- JanjiSuci — Schema Database Supabase
-- Jalankan di Supabase Dashboard > SQL Editor (satu kali, dari atas ke bawah).
-- Multi-tenant: setiap user hanya mengakses undangannya sendiri (RLS).
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- profiles: 1 baris per user auth
-- ----------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  phone text not null default '',
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

-- Buat profile otomatis saat user baru mendaftar
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.email, '')
  )
  on conflict (id) do nothing;
  insert into public.subscriptions (user_id, plan, status)
  values (new.id, 'free', 'active')
  on conflict do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------------
-- invitations: inti multi-tenant (satu user -> banyak undangan)
-- ----------------------------------------------------------------------------
create table public.invitations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  slug text not null unique,
  theme text not null default 'classic-elegant'
    check (theme in ('classic-elegant', 'minimal-modern', 'romantic-floral', 'luxury-gold')),
  accent_color text not null default '#b08d57',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  views bigint not null default 0,
  opening_quote text not null default '',
  closing_message text not null default '',
  hashtag text not null default '',
  livestream_link text not null default '',
  background_music_url text not null default '',
  rsvp_enabled boolean not null default true,
  rsvp_max_guests int not null default 2,
  rsvp_deadline date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index invitations_user_id_idx on public.invitations (user_id);
create index invitations_slug_idx on public.invitations (slug);

create table public.invitation_couples (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null unique references public.invitations (id) on delete cascade,
  bride_name text not null default '',
  groom_name text not null default '',
  bride_parents text not null default '',
  groom_parents text not null default '',
  love_story text not null default '',
  cover_image_url text not null default ''
);

create table public.invitation_events (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null unique references public.invitations (id) on delete cascade,
  akad_date date,
  akad_time text not null default '',
  akad_venue text not null default '',
  reception_date date,
  reception_time text not null default '',
  reception_venue text not null default '',
  maps_link text not null default ''
);

create table public.invitation_gallery (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index invitation_gallery_invitation_idx on public.invitation_gallery (invitation_id, sort_order);

-- ----------------------------------------------------------------------------
-- Interaksi tamu
-- ----------------------------------------------------------------------------
create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  name text not null,
  whatsapp text not null,
  guest_count int not null default 1 check (guest_count between 1 and 10),
  status text not null default 'attending'
    check (status in ('attending', 'not_attending', 'pending')),
  message text not null default '',
  created_at timestamptz not null default now()
);
create index rsvps_invitation_idx on public.rsvps (invitation_id, created_at desc);

create table public.guest_messages (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  name text not null,
  message text not null,
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index guest_messages_invitation_idx on public.guest_messages (invitation_id, created_at desc);

create table public.gift_accounts (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  bank_name text,
  account_number text,
  account_holder text not null default '',
  wallet_name text,
  wallet_number text,
  created_at timestamptz not null default now()
);

create table public.gift_confirmations (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  name text not null,
  amount bigint not null check (amount > 0),
  method text not null default '',
  note text not null default '',
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Langganan & white label
-- ----------------------------------------------------------------------------
create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'premium', 'business')),
  status text not null default 'active' check (status in ('active', 'expired', 'cancelled')),
  current_period_end timestamptz,
  created_at timestamptz not null default now()
);
create index subscriptions_user_idx on public.subscriptions (user_id);

create table public.white_label_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles (id) on delete cascade,
  brand_name text not null default '',
  logo_url text not null default '',
  primary_color text not null default '#b08d57',
  custom_domain text not null default '',
  hide_watermark boolean not null default false,
  created_at timestamptz not null default now()
);

-- Hitung kunjungan halaman undangan publik
create or replace function public.increment_invitation_views(inv_slug text)
returns void
language sql
security definer set search_path = public
as $$
  update public.invitations
  set views = views + 1
  where slug = inv_slug and status = 'published';
$$;

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.invitations enable row level security;
alter table public.invitation_couples enable row level security;
alter table public.invitation_events enable row level security;
alter table public.invitation_gallery enable row level security;
alter table public.rsvps enable row level security;
alter table public.guest_messages enable row level security;
alter table public.gift_accounts enable row level security;
alter table public.gift_confirmations enable row level security;
alter table public.subscriptions enable row level security;
alter table public.white_label_settings enable row level security;

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin'
  );
$$;

-- profiles: user mengelola profilnya sendiri; admin melihat semua
create policy "profiles_select_own" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
create policy "profiles_update_own" on public.profiles
  for update using (id = auth.uid());

-- invitations: pemilik CRUD penuh; publik hanya membaca yang published
create policy "invitations_owner_all" on public.invitations
  for all using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());
create policy "invitations_public_read" on public.invitations
  for select using (status = 'published');

-- Tabel turunan undangan mengikuti kepemilikan undangannya
create policy "couples_owner_all" on public.invitation_couples
  for all using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and (i.user_id = auth.uid() or public.is_admin())
  )) with check (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.user_id = auth.uid()
  ));
create policy "couples_public_read" on public.invitation_couples
  for select using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.status = 'published'
  ));

create policy "events_owner_all" on public.invitation_events
  for all using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and (i.user_id = auth.uid() or public.is_admin())
  )) with check (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.user_id = auth.uid()
  ));
create policy "events_public_read" on public.invitation_events
  for select using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.status = 'published'
  ));

create policy "gallery_owner_all" on public.invitation_gallery
  for all using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and (i.user_id = auth.uid() or public.is_admin())
  )) with check (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.user_id = auth.uid()
  ));
create policy "gallery_public_read" on public.invitation_gallery
  for select using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.status = 'published'
  ));

create policy "gifts_owner_all" on public.gift_accounts
  for all using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and (i.user_id = auth.uid() or public.is_admin())
  )) with check (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.user_id = auth.uid()
  ));
create policy "gifts_public_read" on public.gift_accounts
  for select using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.status = 'published'
  ));

-- RSVP: tamu boleh mengirim ke undangan published; hanya pemilik yang membaca
create policy "rsvps_public_insert" on public.rsvps
  for insert with check (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.status = 'published' and i.rsvp_enabled
  ));
create policy "rsvps_owner_read" on public.rsvps
  for select using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and (i.user_id = auth.uid() or public.is_admin())
  ));

-- Ucapan: tamu boleh mengirim; publik membaca yang tidak disembunyikan;
-- pemilik memoderasi (hide) ucapannya
create policy "messages_public_insert" on public.guest_messages
  for insert with check (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.status = 'published'
  ));
create policy "messages_public_read" on public.guest_messages
  for select using (
    hidden = false and exists (
      select 1 from public.invitations i
      where i.id = invitation_id and i.status = 'published'
    )
  );
create policy "messages_owner_all" on public.guest_messages
  for all using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and (i.user_id = auth.uid() or public.is_admin())
  ));

-- Konfirmasi hadiah: tamu mengirim, pemilik membaca
create policy "gift_conf_public_insert" on public.gift_confirmations
  for insert with check (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and i.status = 'published'
  ));
create policy "gift_conf_owner_read" on public.gift_confirmations
  for select using (exists (
    select 1 from public.invitations i
    where i.id = invitation_id and (i.user_id = auth.uid() or public.is_admin())
  ));

-- Langganan & white label: milik user sendiri
create policy "subscriptions_own" on public.subscriptions
  for select using (user_id = auth.uid() or public.is_admin());
create policy "white_label_own" on public.white_label_settings
  for all using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid());

-- ============================================================================
-- Supabase Storage buckets: cover, couple, gallery, white-label
-- ============================================================================
insert into storage.buckets (id, name, public)
values
  ('cover', 'cover', true),
  ('couple', 'couple', true),
  ('gallery', 'gallery', true),
  ('white-label', 'white-label', true)
on conflict (id) do nothing;

create policy "storage_public_read" on storage.objects
  for select using (bucket_id in ('cover', 'couple', 'gallery', 'white-label'));
create policy "storage_auth_upload" on storage.objects
  for insert to authenticated
  with check (bucket_id in ('cover', 'couple', 'gallery', 'white-label'));
create policy "storage_auth_update" on storage.objects
  for update to authenticated
  using (bucket_id in ('cover', 'couple', 'gallery', 'white-label'));
create policy "storage_auth_delete" on storage.objects
  for delete to authenticated
  using (bucket_id in ('cover', 'couple', 'gallery', 'white-label'));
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
