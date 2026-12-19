"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { DEMO_USER } from "@/lib/seed";
import { createClient } from "@/lib/supabase/client";

export default function AccountSettings() {
  const [form, setForm] = useState({
    name: DEMO_USER.name, email: DEMO_USER.email, phone: "081234567890",
    newPassword: "",
  });
  const [message, setMessage] = useState("");

  async function saveProfile() {
    const supabase = createClient();
    if (supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("profiles")
          .update({ full_name: form.name, phone: form.phone }).eq("id", user.id);
      }
    }
    setMessage("Profil tersimpan.");
  }

  async function changePassword() {
    if (form.newPassword.length < 6) {
      setMessage("Kata sandi baru minimal 6 karakter.");
      return;
    }
    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase.auth.updateUser({ password: form.newPassword });
      if (error) { setMessage(error.message); return; }
    }
    setForm({ ...form, newPassword: "" });
    setMessage("Kata sandi berhasil diperbarui.");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section className="card h-fit p-6">
        <h2 className="font-serif text-xl font-bold">Profil Akun</h2>
        <div className="mt-5 space-y-4">
          <div>
            <label className="label">Nama Lengkap</label>
            <input className="input" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" value={form.email} disabled />
            <p className="mt-1 text-xs text-stone-400">Email login dikelola Supabase Auth.</p>
          </div>
          <div>
            <label className="label">Nomor WhatsApp</label>
            <input className="input" inputMode="tel" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <button onClick={saveProfile} className="btn-gold w-full">
            <Check size={16} /> Simpan Profil
          </button>
        </div>
      </section>
      <section className="card h-fit p-6">
        <h2 className="font-serif text-xl font-bold">Keamanan</h2>
        <div className="mt-5 space-y-4">
          <div>
            <label className="label">Kata Sandi Baru</label>
            <input className="input" type="password" value={form.newPassword}
              placeholder="Minimal 6 karakter"
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })} />
          </div>
          <button onClick={changePassword} className="btn-outline w-full">Ubah Kata Sandi</button>
          <div className="rounded-2xl bg-blush/40 p-4 text-sm text-stone-600">
            <p className="font-semibold">Paket saat ini: {DEMO_USER.plan.toUpperCase()}</p>
            <p className="mt-1 text-xs text-stone-400">
              Kelola paket dan riwayat pembayaran di menu Subscription.
            </p>
          </div>
        </div>
      </section>
      {message && <p className="text-sm font-medium text-emerald-600 xl:col-span-2">{message}</p>}
    </div>
  );
}
