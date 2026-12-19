"use client";

import { useState } from "react";
import { Check, Globe, ImagePlus } from "lucide-react";

export default function WhiteLabelSettings() {
  const [form, setForm] = useState({
    brandName: "WO Bahagia Selalu",
    primaryColor: "#8c6d3f",
    customDomain: "undangan.wobahagia.id",
    logoUrl: "",
    hideWatermark: true,
  });
  const [message, setMessage] = useState("");

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section className="card h-fit p-6">
        <h2 className="font-serif text-xl font-bold">Brand Kamu Sendiri</h2>
        <p className="mt-1 text-sm text-stone-400">
          Fitur paket BUSINESS: undangan klien tampil dengan logo dan nama brand kamu,
          tanpa watermark JanjiSuci.
        </p>
        <div className="mt-5 space-y-4">
          <div>
            <label className="label">Brand Name</label>
            <input className="input" value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })} />
          </div>
          <div>
            <label className="label">Logo (Supabase Storage bucket “white-label”)</label>
            <label className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-stone-200 px-4 py-4 text-sm transition hover:border-gold">
              <ImagePlus size={18} className="text-gold" />
              {form.logoUrl ? "Logo terpilih — klik untuk ganti" : "Klik untuk unggah logo brand"}
              <input type="file" accept="image/*" className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setForm({ ...form, logoUrl: URL.createObjectURL(file) });
                }} />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Primary Color</label>
              <div className="flex items-center gap-3">
                <input type="color" value={form.primaryColor}
                  onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                  className="h-11 w-16 cursor-pointer rounded-xl border border-stone-200 bg-white p-1" />
                <code className="text-sm text-stone-500">{form.primaryColor}</code>
              </div>
            </div>
            <div>
              <label className="label">Custom Domain</label>
              <div className="relative">
                <Globe size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                <input className="input !pl-10" value={form.customDomain}
                  onChange={(e) => setForm({ ...form, customDomain: e.target.value })} />
              </div>
            </div>
          </div>
          <label className="flex items-center justify-between rounded-2xl bg-blush/40 px-4 py-3">
            <span className="text-sm font-semibold">Sembunyikan watermark JanjiSuci</span>
            <input type="checkbox" checked={form.hideWatermark}
              onChange={(e) => setForm({ ...form, hideWatermark: e.target.checked })}
              className="h-5 w-5 accent-[#b08d57]" />
          </label>
          <button className="btn-gold w-full"
            onClick={() => setMessage("Pengaturan white label tersimpan ke tabel white_label_settings.")}>
            <Check size={16} /> Simpan White Label
          </button>
          {message && <p className="text-center text-sm text-emerald-600">{message}</p>}
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-serif text-xl font-bold">Pratinjau Footer Undangan</h2>
        <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-card">
          <div className="bg-[radial-gradient(ellipse_at_top,#f3e2d8,transparent_70%)] px-6 py-12 text-center">
            <p className="font-script text-4xl" style={{ color: form.primaryColor }}>Rania &amp; Fajar</p>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-stone-400">14 . 02 . 2027</p>
          </div>
          <div className="border-t border-stone-100 px-6 py-5 text-center">
            {form.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={form.logoUrl} alt="Logo brand" className="mx-auto h-10 object-contain" />
            ) : (
              <p className="font-serif text-lg font-bold" style={{ color: form.primaryColor }}>
                {form.brandName}
              </p>
            )}
            <p className="mt-1 text-xs text-stone-400">
              {form.customDomain}/invite/rania-fajar
              {!form.hideWatermark && " · Dibuat dengan JanjiSuci"}
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-stone-500">
          Untuk mengaktifkan custom domain, arahkan CNAME domain kamu ke deployment
          JanjiSuci, lalu verifikasi dari halaman ini. (Placeholder siap dihubungkan
          ke penyedia hosting seperti Vercel.)
        </p>
      </section>
    </div>
  );
}
