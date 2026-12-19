import Link from "next/link";
import { Heart } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <span className="rounded-full bg-blush p-4 text-gold-dark"><Heart size={30} fill="currentColor" /></span>
      <h1 className="mt-6 font-serif text-4xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-3 max-w-sm text-stone-500">
        Undangan atau halaman yang kamu cari mungkin sudah dipindahkan atau belum diterbitkan.
      </p>
      <Link href="/" className="btn-gold mt-7">Kembali ke Beranda</Link>
    </main>
  );
}
