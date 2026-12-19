import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BarChart3, Check, Gift, Heart, MailOpen, MessageSquareHeart,
  Music, Palette, Send, Sparkles, TicketCheck, Timer,
} from "lucide-react";
import AnalyticsChart from "@/components/AnalyticsChart";
import PricingCard from "@/components/PricingCard";
import ThemeSelector from "@/components/ThemeSelector";
import { PLANS } from "@/lib/plans";
import { seedViewsSeries } from "@/lib/seed";

const features = [
  { icon: Palette, title: "Tema Elegan Siap Pakai", text: "Classic Elegant, Minimal Modern, Romantic Floral, hingga Luxury Gold. Ganti tema kapan saja tanpa mengulang isi." },
  { icon: TicketCheck, title: "RSVP Otomatis", text: "Tamu konfirmasi kehadiran, jumlah tamu, dan nomor WhatsApp langsung masuk ke dashboard. Tanpa rekap manual." },
  { icon: MessageSquareHeart, title: "Ucapan & Doa Tamu", text: "Buku tamu digital yang hidup — ucapan tampil di undangan dan bisa dimoderasi dari dashboard." },
  { icon: Gift, title: "Amplop Digital", text: "Rekening bank dan e-wallet dengan tombol salin, plus formulir konfirmasi pengiriman hadiah." },
  { icon: Timer, title: "Countdown & Peta Lokasi", text: "Hitung mundur hari bahagia, tombol Google Maps, dan tautan livestream untuk tamu yang berhalangan." },
  { icon: Music, title: "Musik & Galeri Foto", text: "Lagu latar pilihanmu dan galeri momen berdua yang tersimpan aman di cloud storage." },
];

const steps = [
  { icon: Sparkles, title: "1. Buat Akun Gratis", text: "Daftar dalam hitungan detik, tanpa kartu kredit." },
  { icon: MailOpen, title: "2. Isi & Pilih Tema", text: "Builder terpandu: data mempelai, acara, galeri, amplop digital, lalu pilih tema favorit." },
  { icon: Send, title: "3. Bagikan Link", text: "Satu link cantik dengan nama tamu personal, siap kirim lewat WhatsApp." },
  { icon: BarChart3, title: "4. Pantau dari Dashboard", text: "RSVP, ucapan, hadiah, dan statistik kunjungan terpantau real-time." },
];

const testimonials = [
  { name: "Rania & Fajar", role: "Menikah di Bandung", text: "Undangan kami terasa seperti website pernikahan sungguhan. RSVP masuk rapi, tamu-tamu memuji desainnya. Jauh lebih praktis daripada undangan cetak!" },
  { name: "WO Bahagia Selalu", role: "Wedding Organizer, Jakarta", text: "Paket Business mengubah cara kami bekerja. Semua klien dalam satu dashboard, white label dengan logo kami sendiri. Klien merasa ini produk kami." },
  { name: "Nadia & Rizky", role: "Menikah di Jakarta", text: "Amplop digitalnya sangat membantu. Konfirmasi hadiah tercatat otomatis, kami tinggal mengucapkan terima kasih. Tema Luxury Gold-nya mewah sekali." },
];

const faqs = [
  { q: "Apakah benar-benar bisa gratis?", a: "Bisa. Paket FREE memberi 1 undangan aktif dengan tema dasar, RSVP, dan ucapan tamu — selamanya gratis, hanya ada watermark kecil JanjiSuci." },
  { q: "Bagaimana cara membagikan undangan ke tamu?", a: "Setiap undangan punya link seperti janjisuci.id/invite/rania-fajar. Tambahkan ?to=Nama+Tamu agar sampul menyapa tamu secara personal, lalu kirim lewat WhatsApp." },
  { q: "Bisakah satu akun membuat banyak undangan?", a: "Bisa. JanjiSuci dirancang multi-tenant: satu akun dapat mengelola banyak undangan, cocok untuk wedding organizer dan vendor." },
  { q: "Apakah data tamu saya aman?", a: "Data tersimpan di Supabase dengan Row Level Security — setiap user hanya bisa mengakses undangannya sendiri. Nomor rekening hanya tampil di halaman undangan publik yang kamu terbitkan." },
  { q: "Bisakah memakai domain dan logo sendiri?", a: "Paket BUSINESS mendukung white label (logo & nama brand sendiri) dan custom domain, sehingga undangan terasa milik brand kamu sepenuhnya." },
];

export default function LandingPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#f3e2d8,transparent_65%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:pt-24">
          <div>
            <p className="eyebrow">Undangan Pernikahan Digital</p>
            <h1 className="mt-4 font-serif text-5xl font-bold leading-[1.05] sm:text-6xl">
              Hari bahagia kalian, <span className="font-script font-normal text-gold">seindah</span> undangannya.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-500">
              Buat website undangan pernikahan yang elegan dalam hitungan menit.
              Kelola RSVP, terima ucapan dan amplop digital, lalu pantau semuanya
              dari satu dashboard yang rapi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn-gold">Coba Gratis <ArrowRight size={16} /></Link>
              <Link href="/invite/rania-fajar?to=Bapak%20%26%20Ibu" className="btn-outline">Lihat Demo</Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-500">
              {["Tanpa kartu kredit", "Siap dalam 5 menit", "Link nama tamu personal"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Check size={15} className="text-emerald-600" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-6 rounded-[3rem] bg-blush/60 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border-8 border-white shadow-soft">
              <Image
                src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=900&auto=format&fit=crop"
                alt="Contoh undangan digital JanjiSuci" width={900} height={1200}
                className="h-[520px] w-full object-cover" priority />
              <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/60 via-transparent p-8 text-center text-white">
                <p className="text-[11px] uppercase tracking-[0.35em]">The Wedding Of</p>
                <p className="mt-2 font-script text-5xl">Rania &amp; Fajar</p>
                <p className="mt-2 text-sm tracking-widest">14 . 02 . 2027 — BANDUNG</p>
                <Link href="/invite/rania-fajar?to=Bapak%20%26%20Ibu"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink">
                  <MailOpen size={15} /> Buka Undangan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="fitur" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Fitur</p>
          <h2 className="mt-3 font-serif text-4xl font-bold">Semua yang undangan modern butuhkan</h2>
          <p className="mt-3 text-stone-500">Dari sampul romantis sampai analytics — satu platform, tanpa ribet.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="card p-6 transition hover:-translate-y-1 hover:shadow-soft">
              <span className="inline-flex rounded-2xl bg-blush/70 p-3 text-gold-dark"><f.icon size={22} /></span>
              <h3 className="mt-4 font-serif text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-500">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="cara-kerja" className="bg-white/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Cara Kerja</p>
            <h2 className="mt-3 font-serif text-4xl font-bold">Dari daftar sampai dibagikan, 5 menit</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.title} className="rounded-3xl border border-stone-200/70 bg-cream p-6 text-center">
                <span className="mx-auto inline-flex rounded-full bg-gold p-3 text-white"><s.icon size={20} /></span>
                <h3 className="mt-4 font-serif text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEMPLATE SHOWCASE */}
      <section id="tema" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Tema</p>
          <h2 className="mt-3 font-serif text-4xl font-bold">Empat tema, empat kepribadian</h2>
          <p className="mt-3 text-stone-500">Setiap tema mengubah gaya hero, tipografi, warna, dan detail layout undanganmu.</p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <ThemeSelector value="romantic-floral" />
        </div>
        <p className="mt-6 text-center">
          <Link href="/invite/nadia-rizky?to=Tamu+Undangan" className="font-semibold text-gold-dark hover:underline">
            Lihat contoh tema Luxury Gold →
          </Link>
        </p>
      </section>

      {/* RSVP & ANALYTICS SHOWCASE */}
      <section className="bg-ink py-20 text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="eyebrow">RSVP &amp; Analytics</p>
            <h2 className="mt-3 font-serif text-4xl font-bold">Tahu persis siapa yang datang</h2>
            <p className="mt-4 leading-relaxed text-cream/60">
              Setiap konfirmasi kehadiran, ucapan, dan amplop digital tercatat otomatis.
              Lihat tingkat kehadiran, konversi RSVP, dan tren kunjungan undanganmu —
              tanpa spreadsheet manual.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Rekap hadir / berhalangan / menunggu secara real-time",
                "Ekspor daftar tamu untuk panitia & katering",
                "Moderasi ucapan yang tidak pantas dalam satu klik",
                "Catatan konfirmasi hadiah yang rapi dan aman"].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check size={17} className="mt-0.5 shrink-0 text-gold-light" /> {t}
                </li>
              ))}
            </ul>
            <Link href="/dashboard/analytics" className="btn-gold mt-8">
              Intip Dashboard Demo <ArrowRight size={16} />
            </Link>
          </div>
          <div className="rounded-3xl bg-cream p-6 text-ink shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-serif text-lg font-bold">Kunjungan Undangan</p>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">+38% minggu ini</span>
            </div>
            <AnalyticsChart data={seedViewsSeries} />
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[["2.146", "Kunjungan"], ["148", "RSVP Masuk"], ["87%", "Tingkat Hadir"]].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-blush/40 py-3">
                  <p className="font-serif text-xl font-bold">{v}</p>
                  <p className="text-[11px] uppercase tracking-wide text-stone-500">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="harga" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Harga</p>
          <h2 className="mt-3 font-serif text-4xl font-bold">Mulai gratis, naik kelas kapan saja</h2>
        </div>
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => <PricingCard key={plan.id} plan={plan} />)}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Testimoni</p>
            <h2 className="mt-3 font-serif text-4xl font-bold">Dicintai pasangan &amp; vendor</h2>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card flex flex-col p-7">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => <Heart key={i} size={15} fill="currentColor" />)}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-stone-600">“{t.text}”</blockquote>
                <figcaption className="mt-5">
                  <p className="font-serif font-bold">{t.name}</p>
                  <p className="text-xs text-stone-400">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-3 font-serif text-4xl font-bold">Sering ditanyakan</h2>
        </div>
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card group p-5">
              <summary className="cursor-pointer list-none font-semibold marker:hidden">{f.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-stone-500">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-14 rounded-[2rem] bg-gradient-to-br from-gold to-gold-dark p-10 text-center text-white shadow-soft">
          <p className="font-script text-4xl">Siap memulai?</p>
          <h2 className="mt-2 font-serif text-3xl font-bold">Buat undangan pertamamu hari ini</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/80">
            Gratis untuk undangan pertama. Tanpa kartu kredit, tanpa ribet.
          </p>
          <Link href="/register"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-gold-dark">
            Coba Gratis Sekarang <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
