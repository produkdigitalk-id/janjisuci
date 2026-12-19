# JanjiSuci — Platform Undangan Pernikahan Digital

Aplikasi SaaS undangan pernikahan digital: buat website undangan elegan,
bagikan link dengan nama tamu personal, kelola RSVP & ucapan, terima amplop
digital, dan pantau statistik dari dashboard. Multi-tenant — satu user dapat
memiliki banyak undangan.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · Supabase
(Auth, Database + RLS, Storage)

## Menjalankan (Mode Demo — tanpa setup)

```bash
npm install
npm run dev
```

Buka http://localhost:3000 — landing page, dashboard, builder, admin panel,
dan undangan demo (`/invite/rania-fajar?to=Bapak+%26+Ibu`) langsung bisa
dijelajahi dengan data contoh. Mode demo aktif otomatis selama variabel
Supabase belum diisi.

## Menghubungkan Supabase (Production)

1. Buat project di [supabase.com](https://supabase.com).
2. Di **SQL Editor**, jalankan `supabase/schema.sql` (tabel, RLS, trigger
   profile otomatis, fungsi hitung views, dan bucket storage:
   `cover`, `couple`, `gallery`, `white-label`).
3. Salin `.env.example` menjadi `.env.local`, isi dari
   **Settings → API**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only)
4. `npm run dev`, daftar akun lewat `/register`, lalu (opsional) jalankan
   `supabase/seed.sql` untuk data contoh milik akunmu.
5. Untuk menjadikan akun sebagai admin:
   `update public.profiles set role = 'admin' where email = 'emailmu@contoh.id';`

Setelah env terisi, middleware melindungi `/dashboard` dan `/admin`,
auth memakai Supabase Auth sungguhan, dan semua data dibaca/ditulis ke
database dengan Row Level Security per user.

## Struktur Aplikasi

```
src/
  app/
    (marketing)/        Landing page SaaS (hero, fitur, tema, harga, FAQ)
    (auth)/             Login, Register, Forgot Password
    (dashboard)/
      dashboard/        Overview, Invitations, Create/Edit (Builder),
                        RSVP, Guest Messages, Digital Gift, Theme Settings,
                        Analytics, Subscription, White Label, Account Settings
    invite/[slug]/      Halaman undangan publik (?to=NamaTamu)
    admin/              Admin panel (overview, users, invitations, subscriptions)
  components/           Navbar, Sidebar, StatCard, InvitationCard, DataTable,
                        SearchBar, ThemeSelector, BuilderSection, RSVPForm,
                        GuestMessageForm, GiftCard, PricingCard,
                        AnalyticsChart, LoadingState, EmptyState, Countdown
  lib/
    supabase/           Browser & server client (@supabase/ssr)
    queries.ts          Lapisan data (Supabase + fallback seed demo)
    actions.ts          Server Actions (RSVP, ucapan, hadiah, simpan undangan)
    themes.ts           4 tema: Classic Elegant, Minimal Modern,
                        Romantic Floral, Luxury Gold
    plans.ts            FREE / PREMIUM / BUSINESS
    seed.ts             Data contoh mode demo
  middleware.ts         Proteksi route dashboard & admin via session Supabase
supabase/
  schema.sql            Schema lengkap + RLS + storage buckets
  seed.sql              Dummy seed data
```

## Database (Supabase)

`profiles` · `invitations` · `invitation_couples` · `invitation_events` ·
`invitation_gallery` · `rsvps` · `guest_messages` · `gift_accounts` ·
`gift_confirmations` · `subscriptions` · `white_label_settings`

Relasi: `auth.users → profiles → invitations → (rsvps, guest_messages,
gift_accounts, …)`. Tamu dapat mengirim RSVP/ucapan/konfirmasi hadiah ke
undangan yang terbit; hanya pemilik undangan yang dapat membacanya.

## Paket Langganan

| Paket | Isi |
|---|---|
| FREE | 1 undangan, tema dasar, watermark |
| PREMIUM | Tema premium, amplop digital, tanpa watermark, analytics |
| BUSINESS | Undangan tanpa batas, white label, custom domain |

## Deploy

Siap deploy ke Vercel: hubungkan repo, isi environment variables yang sama
seperti `.env.local`, lalu deploy. Tambahkan domain production ke
Supabase Auth → URL Configuration (Site URL & Redirect URLs).
