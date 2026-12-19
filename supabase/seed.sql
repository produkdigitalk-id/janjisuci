-- ============================================================================
-- JanjiSuci — Dummy Seed Data
-- Jalankan SETELAH schema.sql. Ganti email di bawah dengan email user yang
-- sudah mendaftar lewat halaman Register, agar undangan contoh menjadi
-- milik akun tersebut. (Di mode demo tanpa Supabase, data yang sama sudah
-- tersedia dari src/lib/seed.ts.)
-- ============================================================================

do $$
declare
  owner_id uuid;
  inv1 uuid;
  inv2 uuid;
begin
  select id into owner_id from public.profiles where email = 'rania@contoh.id' limit 1;
  if owner_id is null then
    select id into owner_id from public.profiles order by created_at limit 1;
  end if;
  if owner_id is null then
    raise notice 'Belum ada user terdaftar. Daftar dulu lewat /register, lalu jalankan seed ini lagi.';
    return;
  end if;

  update public.subscriptions set plan = 'premium' where user_id = owner_id;

  insert into public.invitations
    (user_id, title, slug, theme, accent_color, status, published_at, views,
     opening_quote, closing_message, hashtag, rsvp_enabled, rsvp_max_guests, rsvp_deadline)
  values
    (owner_id, 'Pernikahan Rania & Fajar', 'rania-fajar', 'romantic-floral', '#c47f8e',
     'published', now(), 1284,
     'Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya. (QS. Ar-Rum: 21)',
     'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.',
     '#RaniaFajarMenikah', true, 2, '2027-02-07')
  on conflict (slug) do update set views = excluded.views
  returning id into inv1;

  insert into public.invitation_couples
    (invitation_id, bride_name, groom_name, bride_parents, groom_parents, love_story, cover_image_url)
  values
    (inv1, 'Rania Prameswari, S.E.', 'Fajar Ramadhan, S.T.',
     'Putri dari Bapak H. Bambang Sutrisno & Ibu Hj. Dewi Lestari',
     'Putra dari Bapak H. Ahmad Ramadhan & Ibu Hj. Siti Aminah',
     'Berawal dari antrean kopi di sebuah kedai kecil di Bandung, Rania dan Fajar menemukan bahwa percakapan lima menit bisa terasa seperti pulang.',
     'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop')
  on conflict (invitation_id) do nothing;

  insert into public.invitation_events
    (invitation_id, akad_date, akad_time, akad_venue,
     reception_date, reception_time, reception_venue, maps_link)
  values
    (inv1, '2027-02-14', '08.00 – 10.00 WIB', 'Masjid Agung Trans Studio, Bandung',
     '2027-02-14', '11.00 – 14.00 WIB', 'The Trans Luxury Hotel, Bandung',
     'https://maps.google.com/?q=The+Trans+Luxury+Hotel+Bandung')
  on conflict (invitation_id) do nothing;

  insert into public.invitation_gallery (invitation_id, image_url, sort_order) values
    (inv1, 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop', 0),
    (inv1, 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop', 1),
    (inv1, 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop', 2);

  insert into public.gift_accounts
    (invitation_id, bank_name, account_number, account_holder)
  values (inv1, 'BCA', '1234567890', 'Rania Prameswari');
  insert into public.gift_accounts
    (invitation_id, wallet_name, wallet_number, account_holder)
  values (inv1, 'DANA', '081234567890', 'Fajar Ramadhan');

  insert into public.rsvps (invitation_id, name, whatsapp, guest_count, status, message) values
    (inv1, 'Dewi Anggraini', '081234000000', 2, 'attending', 'Selamat ya! Sampai jumpa di hari bahagia.'),
    (inv1, 'Budi Santoso', '081234000137', 1, 'attending', ''),
    (inv1, 'Maya Putri', '081234000274', 2, 'attending', 'Happy wedding bestie!'),
    (inv1, 'Andi Wijaya', '081234000411', 1, 'not_attending', 'Maaf berhalangan, doa terbaik untuk kalian.'),
    (inv1, 'Fitri Rahmawati', '081234000548', 2, 'pending', '');

  insert into public.guest_messages (invitation_id, name, message) values
    (inv1, 'Dewi Anggraini', 'Barakallahu lakuma wa baraka alaikuma wa jamaa bainakuma fii khair.'),
    (inv1, 'Budi Santoso', 'Akhirnya! Langgeng sampai kakek nenek ya.'),
    (inv1, 'Maya Putri', 'Semoga sakinah mawaddah warahmah.');

  insert into public.gift_confirmations (invitation_id, name, amount, method, note) values
    (inv1, 'Dewi Anggraini', 500000, 'BCA', 'Selamat ya!'),
    (inv1, 'Andi Wijaya', 300000, 'DANA', '');

  insert into public.invitations
    (user_id, title, slug, theme, accent_color, status, published_at, views, hashtag)
  values
    (owner_id, 'Pernikahan Nadia & Rizky', 'nadia-rizky', 'luxury-gold', '#d4af6a',
     'published', now(), 862, '#NadiaRizky2027')
  on conflict (slug) do nothing
  returning id into inv2;

  if inv2 is not null then
    insert into public.invitation_couples
      (invitation_id, bride_name, groom_name, bride_parents, groom_parents, love_story)
    values
      (inv2, 'Nadia Safira, S.Psi.', 'Rizky Pratama, M.M.',
       'Putri dari Bapak Ir. Hadi Safira & Ibu Ratna Wulandari',
       'Putra dari Bapak Drs. Joko Pratama & Ibu Sri Wahyuni',
       'Dipertemukan dalam satu proyek kerja, Nadia dan Rizky belajar bahwa tim terbaik di kantor bisa menjadi tim terbaik seumur hidup.')
    on conflict (invitation_id) do nothing;

    insert into public.invitation_events
      (invitation_id, akad_date, akad_time, akad_venue,
       reception_date, reception_time, reception_venue, maps_link)
    values
      (inv2, '2027-03-20', '09.00 – 11.00 WIB', 'Hotel Mulia Senayan, Jakarta',
       '2027-03-20', '18.30 – 21.00 WIB', 'Hotel Mulia Senayan, Jakarta',
       'https://maps.google.com/?q=Hotel+Mulia+Senayan')
    on conflict (invitation_id) do nothing;
  end if;

  raise notice 'Seed JanjiSuci selesai untuk user %', owner_id;
end $$;
