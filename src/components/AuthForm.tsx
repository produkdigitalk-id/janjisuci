"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Heart, Info } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function AuthForm({ mode }: { mode: "login" | "register" | "forgot" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<{ loading: boolean; message: string; ok: boolean }>({
    loading: false, message: "", ok: false,
  });

  const titles = {
    login: { heading: "Selamat datang kembali", sub: "Masuk untuk mengelola undanganmu.", cta: "Masuk" },
    register: { heading: "Buat akun gratis", sub: "Undangan pertamamu siap dalam 5 menit.", cta: "Daftar Gratis" },
    forgot: { heading: "Lupa kata sandi?", sub: "Kami kirim tautan reset ke emailmu.", cta: "Kirim Tautan Reset" },
  }[mode];

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) {
      setState({ loading: false, ok: true, message: "Mode demo: Supabase belum dikonfigurasi, mengarahkan ke dashboard contoh…" });
      setTimeout(() => router.push("/dashboard"), 700);
      return;
    }
    setState({ loading: true, message: "", ok: false });
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push(searchParams.get("next") ?? "/dashboard");
        router.refresh();
      } else if (mode === "register") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            data: { full_name: name },
            emailRedirectTo: `${window.location.origin}/login`,
          },
        });
        if (error) throw error;
        setState({ loading: false, ok: true, message: "Akun dibuat! Cek emailmu untuk verifikasi, lalu masuk." });
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/login`,
        });
        if (error) throw error;
        setState({ loading: false, ok: true, message: "Tautan reset terkirim. Cek kotak masuk emailmu." });
      }
    } catch (err) {
      setState({
        loading: false, ok: false,
        message: err instanceof Error ? err.message : "Terjadi kesalahan, coba lagi.",
      });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-white">
            <Heart size={19} fill="currentColor" />
          </span>
          <span className="font-serif text-2xl font-bold">Janji<span className="text-gold">Suci</span></span>
        </Link>
        <div className="card p-8">
          <h1 className="text-center font-serif text-3xl font-bold">{titles.heading}</h1>
          <p className="mt-2 text-center text-sm text-stone-500">{titles.sub}</p>

          {!isSupabaseConfigured && (
            <p className="mt-5 flex gap-2 rounded-2xl bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-800">
              <Info size={16} className="mt-0.5 shrink-0" />
              Mode demo aktif — Supabase belum dikonfigurasi. Isi form apa saja untuk
              menjelajahi dashboard contoh, atau lengkapi <code>.env.local</code> untuk auth sungguhan.
            </p>
          )}

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            {mode === "register" && (
              <div>
                <label className="label">Nama Lengkap</label>
                <input className="input" required value={name} placeholder="Nama kamu"
                  onChange={(e) => setName(e.target.value)} />
              </div>
            )}
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" required value={email} placeholder="nama@email.com"
                onChange={(e) => setEmail(e.target.value)} />
            </div>
            {mode !== "forgot" && (
              <div>
                <div className="flex items-center justify-between">
                  <label className="label">Kata Sandi</label>
                  {mode === "login" && (
                    <Link href="/forgot-password" className="mb-1.5 text-xs font-semibold text-gold-dark hover:underline">
                      Lupa kata sandi?
                    </Link>
                  )}
                </div>
                <input className="input" type="password" required minLength={6} value={password}
                  placeholder="Minimal 6 karakter" onChange={(e) => setPassword(e.target.value)} />
              </div>
            )}
            <button disabled={state.loading} className="btn-gold w-full">
              {state.loading ? "Memproses…" : titles.cta}
            </button>
            {state.message && (
              <p className={`text-center text-sm ${state.ok ? "text-emerald-600" : "text-red-500"}`}>
                {state.message}
              </p>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-stone-500">
            {mode === "login" ? (
              <>Belum punya akun? <Link href="/register" className="font-semibold text-gold-dark hover:underline">Daftar gratis</Link></>
            ) : (
              <>Sudah punya akun? <Link href="/login" className="font-semibold text-gold-dark hover:underline">Masuk</Link></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
