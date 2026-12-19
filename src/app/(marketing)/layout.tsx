import Link from "next/link";
import Navbar, { Logo } from "@/components/Navbar";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <footer className="bg-ink text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo dark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">
              Platform undangan pernikahan digital untuk pasangan, wedding organizer,
              dan vendor yang ingin undangan seindah hari bahagia itu sendiri.
            </p>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold">Produk</p>
            <ul className="space-y-2 text-sm text-cream/60">
              <li><Link href="/#fitur" className="hover:text-gold-light">Fitur</Link></li>
              <li><Link href="/#tema" className="hover:text-gold-light">Tema</Link></li>
              <li><Link href="/#harga" className="hover:text-gold-light">Harga</Link></li>
              <li><Link href="/invite/rania-fajar?to=Bapak%20%26%20Ibu" className="hover:text-gold-light">Lihat Demo</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold">Akun</p>
            <ul className="space-y-2 text-sm text-cream/60">
              <li><Link href="/login" className="hover:text-gold-light">Masuk</Link></li>
              <li><Link href="/register" className="hover:text-gold-light">Daftar Gratis</Link></li>
              <li><Link href="/dashboard" className="hover:text-gold-light">Dashboard</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-cream/40">
          © {new Date().getFullYear()} JanjiSuci. Dibuat dengan cinta di Indonesia.
        </div>
      </footer>
    </>
  );
}
