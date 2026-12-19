import type { GiftConfirmation, GuestMessage, Invitation, Rsvp } from "./types";

/**
 * Data contoh (demo mode). Dipakai otomatis bila Supabase belum
 * dikonfigurasi, sehingga seluruh UI bisa dijelajahi tanpa setup.
 * Di production, data yang sama ada di supabase/seed.sql.
 */

const img = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

export const DEMO_USER = {
  id: "demo-user",
  name: "Rania Prameswari",
  email: "rania@contoh.id",
  plan: "premium" as const,
  role: "user" as const,
};

export const seedInvitations: Invitation[] = [
  {
    id: "inv-1",
    userId: "demo-user",
    title: "Pernikahan Rania & Fajar",
    slug: "rania-fajar",
    theme: "romantic-floral",
    accentColor: "#c47f8e",
    status: "published",
    publishedAt: "2026-12-01T09:00:00+07:00",
    createdAt: "2026-11-20T09:00:00+07:00",
    views: 1284,
    couple: {
      brideName: "Rania Prameswari, S.E.",
      groomName: "Fajar Ramadhan, S.T.",
      brideParents: "Putri dari Bapak H. Bambang Sutrisno & Ibu Hj. Dewi Lestari",
      groomParents: "Putra dari Bapak H. Ahmad Ramadhan & Ibu Hj. Siti Aminah",
      loveStory:
        "Berawal dari antrean kopi di sebuah kedai kecil di Bandung, Rania dan Fajar menemukan bahwa percakapan lima menit bisa terasa seperti pulang. Tiga tahun, dua kota, dan satu lamaran di bawah lampu kota kemudian — mereka memutuskan untuk menua bersama.",
      coverImage: img("photo-1519741497674-611481863552"),
    },
    event: {
      akadDate: "2027-02-14",
      akadTime: "08.00 – 10.00 WIB",
      akadVenue: "Masjid Agung Trans Studio, Bandung",
      receptionDate: "2027-02-14",
      receptionTime: "11.00 – 14.00 WIB",
      receptionVenue: "The Trans Luxury Hotel, Bandung",
      mapsLink: "https://maps.google.com/?q=The+Trans+Luxury+Hotel+Bandung",
    },
    openingQuote:
      "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya. (QS. Ar-Rum: 21)",
    closingMessage:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Wassalamu'alaikum Warahmatullahi Wabarakatuh.",
    hashtag: "#RaniaFajarMenikah",
    livestreamLink: "https://youtube.com/@contoh/live",
    backgroundMusic: "",
    gallery: [
      img("photo-1511285560929-80b456fea0bc"),
      img("photo-1465495976277-4387d4b0b4c6"),
      img("photo-1522673607200-164d1b6ce486"),
      img("photo-1520854221256-17451cc331bf"),
      img("photo-1583939003579-730e3918a45a"),
      img("photo-1606216799360-4e9c1a1a1a1a"),
    ],
    rsvpEnabled: true,
    rsvpMaxGuests: 2,
    rsvpDeadline: "2027-02-07",
    gifts: [
      { id: "gift-1", bankName: "BCA", accountNumber: "1234567890", accountHolder: "Rania Prameswari" },
      { id: "gift-2", walletName: "DANA", walletNumber: "081234567890", accountHolder: "Fajar Ramadhan" },
    ],
  },
  {
    id: "inv-2",
    userId: "demo-user",
    title: "Pernikahan Nadia & Rizky",
    slug: "nadia-rizky",
    theme: "luxury-gold",
    accentColor: "#d4af6a",
    status: "published",
    publishedAt: "2026-11-15T09:00:00+07:00",
    createdAt: "2026-11-02T09:00:00+07:00",
    views: 862,
    couple: {
      brideName: "Nadia Safira, S.Psi.",
      groomName: "Rizky Pratama, M.M.",
      brideParents: "Putri dari Bapak Ir. Hadi Safira & Ibu Ratna Wulandari",
      groomParents: "Putra dari Bapak Drs. Joko Pratama & Ibu Sri Wahyuni",
      loveStory:
        "Dipertemukan dalam satu proyek kerja, Nadia dan Rizky belajar bahwa tim terbaik di kantor bisa menjadi tim terbaik seumur hidup.",
      coverImage: img("photo-1519741497674-611481863552"),
    },
    event: {
      akadDate: "2027-03-20",
      akadTime: "09.00 – 11.00 WIB",
      akadVenue: "Hotel Mulia Senayan, Jakarta",
      receptionDate: "2027-03-20",
      receptionTime: "18.30 – 21.00 WIB",
      receptionVenue: "Hotel Mulia Senayan, Jakarta",
      mapsLink: "https://maps.google.com/?q=Hotel+Mulia+Senayan",
    },
    openingQuote: "Cinta bukan tentang menemukan orang yang sempurna, melainkan melihat kesempurnaan pada orang yang tidak sempurna.",
    closingMessage: "Kehadiran dan doa Bapak/Ibu/Saudara/i adalah hadiah terindah bagi kami.",
    hashtag: "#NadiaRizky2027",
    livestreamLink: "",
    backgroundMusic: "",
    gallery: [img("photo-1511285560929-80b456fea0bc"), img("photo-1465495976277-4387d4b0b4c6")],
    rsvpEnabled: true,
    rsvpMaxGuests: 2,
    rsvpDeadline: "2027-03-13",
    gifts: [{ id: "gift-3", bankName: "Mandiri", accountNumber: "0987654321", accountHolder: "Nadia Safira" }],
  },
  {
    id: "inv-3",
    userId: "demo-user",
    title: "Pernikahan Sinta & Bimo (Draft)",
    slug: "sinta-bimo",
    theme: "classic-elegant",
    accentColor: "#b08d57",
    status: "draft",
    publishedAt: null,
    createdAt: "2026-12-10T09:00:00+07:00",
    views: 0,
    couple: {
      brideName: "Sinta Maharani",
      groomName: "Bimo Aditama",
      brideParents: "Putri dari Bapak Slamet & Ibu Yuni",
      groomParents: "Putra dari Bapak Rudi & Ibu Ani",
      loveStory: "Cerita kami sedang ditulis…",
      coverImage: img("photo-1522673607200-164d1b6ce486"),
    },
    event: {
      akadDate: "2027-05-08", akadTime: "08.00 WIB", akadVenue: "Yogyakarta",
      receptionDate: "2027-05-08", receptionTime: "11.00 WIB", receptionVenue: "Yogyakarta",
      mapsLink: "",
    },
    openingQuote: "", closingMessage: "", hashtag: "#SintaBimo",
    livestreamLink: "", backgroundMusic: "", gallery: [],
    rsvpEnabled: true, rsvpMaxGuests: 2, rsvpDeadline: "2027-05-01",
    gifts: [],
  },
];

const names = [
  "Dewi Anggraini", "Budi Santoso", "Maya Putri", "Andi Wijaya", "Fitri Rahmawati",
  "Hendra Gunawan", "Laras Ayu", "Dimas Prasetyo", "Intan Permata", "Yusuf Hamdani",
  "Ratna Sari", "Galih Nugroho", "Putri Ayudia", "Raka Firmansyah", "Sari Wulandari",
];

export const seedRsvps: Rsvp[] = names.map((name, i) => ({
  id: `rsvp-${i + 1}`,
  invitationId: i < 10 ? "inv-1" : "inv-2",
  name,
  whatsapp: `0812${String(34000000 + i * 137)}`,
  guestCount: (i % 2) + 1,
  status: i % 5 === 3 ? "not_attending" : i % 7 === 5 ? "pending" : "attending",
  message: i % 3 === 0 ? "Selamat ya! Sampai jumpa di hari bahagia." : "",
  createdAt: `2026-12-${String(10 + (i % 8)).padStart(2, "0")}T10:00:00+07:00`,
}));

export const seedMessages: GuestMessage[] = [
  { id: "msg-1", invitationId: "inv-1", name: "Dewi Anggraini", message: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fii khair. Selamat Rania & Fajar!", hidden: false, createdAt: "2026-12-18T10:12:00+07:00" },
  { id: "msg-2", invitationId: "inv-1", name: "Budi Santoso", message: "Akhirnya! Dari zaman kuliah nungguin momen ini. Langgeng sampai kakek nenek ya.", hidden: false, createdAt: "2026-12-18T11:40:00+07:00" },
  { id: "msg-3", invitationId: "inv-1", name: "Maya Putri", message: "Happy wedding bestie! Semoga sakinah mawaddah warahmah.", hidden: false, createdAt: "2026-12-18T13:05:00+07:00" },
  { id: "msg-4", invitationId: "inv-1", name: "Tamu Misterius", message: "Promo pinjaman online bunga 0% klik link ini…", hidden: true, createdAt: "2026-12-18T14:20:00+07:00" },
  { id: "msg-5", invitationId: "inv-2", name: "Laras Ayu", message: "Selamat Nadia & Rizky, semoga dilancarkan sampai hari H!", hidden: false, createdAt: "2026-12-17T09:30:00+07:00" },
];

export const seedGiftConfirmations: GiftConfirmation[] = [
  { id: "gc-1", invitationId: "inv-1", name: "Dewi Anggraini", amount: 500000, method: "BCA", note: "Selamat ya!", createdAt: "2026-12-18T10:15:00+07:00" },
  { id: "gc-2", invitationId: "inv-1", name: "Andi Wijaya", amount: 300000, method: "DANA", note: "", createdAt: "2026-12-18T12:02:00+07:00" },
  { id: "gc-3", invitationId: "inv-2", name: "Galih Nugroho", amount: 1000000, method: "Mandiri", note: "Untuk Nadia & Rizky", createdAt: "2026-12-17T15:44:00+07:00" },
];

/** Kunjungan 14 hari terakhir untuk grafik analytics. */
export const seedViewsSeries = [
  { label: "6 Des", views: 42, rsvps: 3 }, { label: "7 Des", views: 58, rsvps: 5 },
  { label: "8 Des", views: 51, rsvps: 4 }, { label: "9 Des", views: 74, rsvps: 7 },
  { label: "10 Des", views: 96, rsvps: 9 }, { label: "11 Des", views: 88, rsvps: 6 },
  { label: "12 Des", views: 120, rsvps: 11 }, { label: "13 Des", views: 143, rsvps: 13 },
  { label: "14 Des", views: 131, rsvps: 10 }, { label: "15 Des", views: 158, rsvps: 14 },
  { label: "16 Des", views: 149, rsvps: 12 }, { label: "17 Des", views: 172, rsvps: 16 },
  { label: "18 Des", views: 190, rsvps: 18 }, { label: "19 Des", views: 214, rsvps: 21 },
];

export const seedAdminUsers = [
  { id: "u-1", name: "Rania Prameswari", email: "rania@contoh.id", plan: "premium", invitations: 3, joinedAt: "2026-11-20" },
  { id: "u-2", name: "WO Bahagia Selalu", email: "halo@wobahagia.id", plan: "business", invitations: 24, joinedAt: "2026-10-05" },
  { id: "u-3", name: "Dimas Prasetyo", email: "dimas@contoh.id", plan: "free", invitations: 1, joinedAt: "2026-12-02" },
  { id: "u-4", name: "Sinta Maharani", email: "sinta@contoh.id", plan: "premium", invitations: 2, joinedAt: "2026-12-10" },
  { id: "u-5", name: "Galih Nugroho", email: "galih@contoh.id", plan: "free", invitations: 1, joinedAt: "2026-12-15" },
];
