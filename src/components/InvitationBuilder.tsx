"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import {
  ArrowDown, ArrowUp, Eye, ImagePlus, Loader2, Save, Trash2,
} from "lucide-react";
import { saveInvitation } from "@/lib/actions";
import { createClient } from "@/lib/supabase/client";
import type { Invitation } from "@/lib/types";
import { slugify } from "@/lib/utils";
import ThemeSelector from "./ThemeSelector";

export function BuilderSection({ title, description, children }: {
  title: string; description?: string; children: ReactNode;
}) {
  return (
    <section className="card p-6">
      <h2 className="font-serif text-xl font-bold">{title}</h2>
      {description && <p className="mt-1 text-sm text-stone-400">{description}</p>}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}


export default function InvitationBuilder({ initial }: { initial: Invitation }) {
  const [inv, setInv] = useState<Invitation>(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const previewSlug = useMemo(
    () => inv.slug || slugify(`${inv.couple.brideName.split(" ")[0]} ${inv.couple.groomName.split(" ")[0]}`) || "undangan-kami",
    [inv.slug, inv.couple.brideName, inv.couple.groomName]
  );

  const patch = (partial: Partial<Invitation>) => setInv((prev) => ({ ...prev, ...partial }));
  const patchCouple = (partial: Partial<Invitation["couple"]>) =>
    setInv((prev) => ({ ...prev, couple: { ...prev.couple, ...partial } }));
  const patchEvent = (partial: Partial<Invitation["event"]>) =>
    setInv((prev) => ({ ...prev, event: { ...prev.event, ...partial } }));

  async function uploadImages(files: FileList | null) {
    if (!files?.length) return;
    const supabase = createClient();
    if (!supabase) {
      // Demo mode: tampilkan pratinjau lokal tanpa upload.
      const urls = Array.from(files).map((f) => URL.createObjectURL(f));
      patch({ gallery: [...inv.gallery, ...urls] });
      setMessage({ ok: true, text: "Foto ditambahkan (pratinjau lokal, mode demo)." });
      return;
    }
    setUploading(true);
    const urls: string[] = [];
    for (const file of Array.from(files)) {
      const path = `${inv.slug || "undangan"}/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from("gallery").upload(path, file);
      if (!error) {
        urls.push(supabase.storage.from("gallery").getPublicUrl(path).data.publicUrl);
      }
    }
    patch({ gallery: [...inv.gallery, ...urls] });
    setUploading(false);
    setMessage({ ok: urls.length > 0, text: urls.length ? "Foto terunggah ke Supabase Storage." : "Upload gagal, coba lagi." });
  }

  function moveGallery(index: number, direction: -1 | 1) {
    const next = [...inv.gallery];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    patch({ gallery: next });
  }

  async function onSave() {
    if (!inv.title.trim() || !inv.couple.brideName.trim() || !inv.couple.groomName.trim()) {
      setMessage({ ok: false, text: "Judul undangan serta nama kedua mempelai wajib diisi." });
      return;
    }
    setSaving(true);
    const result = await saveInvitation({ ...inv, slug: previewSlug });
    setSaving(false);
    setMessage({ ok: result.ok, text: result.message });
  }

  return (
    <div className="space-y-5">
      <BuilderSection title="Basic Info" description="Judul internal, alamat link, dan status terbit undangan.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Invitation Title">
            <input className="input" value={inv.title} placeholder="Pernikahan Rania & Fajar"
              onChange={(e) => patch({ title: e.target.value })} />
          </Field>
          <Field label="Slug (alamat link)">
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-sm text-stone-400">/invite/</span>
              <input className="input" value={inv.slug} placeholder={previewSlug}
                onChange={(e) => patch({ slug: slugify(e.target.value) })} />
            </div>
          </Field>
        </div>
        <Field label="Status">
          <div className="flex gap-2">
            {(["draft", "published", "archived"] as const).map((s) => (
              <button key={s} type="button" onClick={() => patch({ status: s })}
                className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
                  inv.status === s ? "bg-ink text-cream" : "border border-stone-200 hover:border-gold"}`}>
                {s === "published" ? "Terbit" : s === "draft" ? "Draft" : "Arsip"}
              </button>
            ))}
          </div>
        </Field>
      </BuilderSection>

      <BuilderSection title="Couple Info" description="Nama mempelai, orang tua, dan kisah cinta kalian.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Bride Name (Mempelai Wanita)">
            <input className="input" value={inv.couple.brideName} placeholder="Rania Prameswari, S.E."
              onChange={(e) => patchCouple({ brideName: e.target.value })} />
          </Field>
          <Field label="Groom Name (Mempelai Pria)">
            <input className="input" value={inv.couple.groomName} placeholder="Fajar Ramadhan, S.T."
              onChange={(e) => patchCouple({ groomName: e.target.value })} />
          </Field>
          <Field label="Bride Parents">
            <input className="input" value={inv.couple.brideParents}
              placeholder="Putri dari Bapak … & Ibu …"
              onChange={(e) => patchCouple({ brideParents: e.target.value })} />
          </Field>
          <Field label="Groom Parents">
            <input className="input" value={inv.couple.groomParents}
              placeholder="Putra dari Bapak … & Ibu …"
              onChange={(e) => patchCouple({ groomParents: e.target.value })} />
          </Field>
        </div>
        <Field label="Cover Image URL">
          <input className="input" value={inv.couple.coverImage} placeholder="https://… (atau unggah lewat galeri)"
            onChange={(e) => patchCouple({ coverImage: e.target.value })} />
        </Field>
        <Field label="Love Story">
          <textarea className="input" rows={4} value={inv.couple.loveStory}
            placeholder="Ceritakan perjalanan cinta kalian…"
            onChange={(e) => patchCouple({ loveStory: e.target.value })} />
        </Field>
      </BuilderSection>

      <BuilderSection title="Event Details" description="Akad, resepsi, dan tautan peta lokasi.">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Akad Date">
            <input type="date" className="input" value={inv.event.akadDate}
              onChange={(e) => patchEvent({ akadDate: e.target.value })} />
          </Field>
          <Field label="Akad Time">
            <input className="input" value={inv.event.akadTime} placeholder="08.00 – 10.00 WIB"
              onChange={(e) => patchEvent({ akadTime: e.target.value })} />
          </Field>
          <Field label="Akad Venue">
            <input className="input" value={inv.event.akadVenue} placeholder="Masjid / gedung akad"
              onChange={(e) => patchEvent({ akadVenue: e.target.value })} />
          </Field>
          <Field label="Reception Date">
            <input type="date" className="input" value={inv.event.receptionDate}
              onChange={(e) => patchEvent({ receptionDate: e.target.value })} />
          </Field>
          <Field label="Reception Time">
            <input className="input" value={inv.event.receptionTime} placeholder="11.00 – 14.00 WIB"
              onChange={(e) => patchEvent({ receptionTime: e.target.value })} />
          </Field>
          <Field label="Reception Venue">
            <input className="input" value={inv.event.receptionVenue} placeholder="Gedung resepsi"
              onChange={(e) => patchEvent({ receptionVenue: e.target.value })} />
          </Field>
        </div>
        <Field label="Maps Link (Google Maps)">
          <input className="input" value={inv.event.mapsLink} placeholder="https://maps.google.com/?q=…"
            onChange={(e) => patchEvent({ mapsLink: e.target.value })} />
        </Field>
      </BuilderSection>

      <BuilderSection title="Additional Content" description="Kutipan pembuka, penutup, hashtag, livestream, dan musik latar.">
        <Field label="Opening Quote">
          <textarea className="input" rows={3} value={inv.openingQuote}
            placeholder="Ayat atau kutipan pembuka undangan…"
            onChange={(e) => patch({ openingQuote: e.target.value })} />
        </Field>
        <Field label="Closing Message">
          <textarea className="input" rows={3} value={inv.closingMessage}
            placeholder="Ucapan terima kasih dan penutup…"
            onChange={(e) => patch({ closingMessage: e.target.value })} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Wedding Hashtag">
            <input className="input" value={inv.hashtag} placeholder="#RaniaFajarMenikah"
              onChange={(e) => patch({ hashtag: e.target.value })} />
          </Field>
          <Field label="Livestream Link">
            <input className="input" value={inv.livestreamLink} placeholder="https://youtube.com/…"
              onChange={(e) => patch({ livestreamLink: e.target.value })} />
          </Field>
          <Field label="Background Music URL">
            <input className="input" value={inv.backgroundMusic} placeholder="https://…/musik.mp3"
              onChange={(e) => patch({ backgroundMusic: e.target.value })} />
          </Field>
        </div>
      </BuilderSection>

      <BuilderSection title="Gallery" description="Unggah foto ke Supabase Storage, lalu atur urutannya dengan tombol panah.">
        <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-stone-200 px-6 py-8 text-center transition hover:border-gold">
          {uploading ? <Loader2 className="animate-spin text-gold" /> : <ImagePlus className="text-gold" size={26} />}
          <span className="text-sm font-semibold">{uploading ? "Mengunggah…" : "Klik untuk unggah foto galeri"}</span>
          <span className="text-xs text-stone-400">JPG / PNG, tersimpan di bucket “gallery”</span>
          <input type="file" accept="image/*" multiple className="hidden"
            onChange={(e) => uploadImages(e.target.files)} />
        </label>
        {inv.gallery.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {inv.gallery.map((url, i) => (
              <div key={`${url}-${i}`} className="group relative overflow-hidden rounded-2xl">
                <Image src={url} alt={`Galeri ${i + 1}`} width={400} height={300}
                  className="h-32 w-full object-cover" unoptimized={url.startsWith("blob:")} />
                <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1.5 bg-black/45 p-1.5 opacity-0 transition group-hover:opacity-100">
                  <button type="button" onClick={() => moveGallery(i, -1)} aria-label="Geser ke kiri"
                    className="rounded-md bg-white/90 p-1.5 text-ink"><ArrowUp size={13} className="-rotate-90" /></button>
                  <button type="button" onClick={() => moveGallery(i, 1)} aria-label="Geser ke kanan"
                    className="rounded-md bg-white/90 p-1.5 text-ink"><ArrowDown size={13} className="-rotate-90" /></button>
                  <button type="button" aria-label="Hapus foto"
                    onClick={() => patch({ gallery: inv.gallery.filter((_, j) => j !== i) })}
                    className="rounded-md bg-white/90 p-1.5 text-red-600"><Trash2 size={13} /></button>
                </div>
                <span className="absolute left-2 top-2 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-bold text-white">
                  {i + 1}
                </span>
              </div>
            ))}
          </div>
        )}
      </BuilderSection>

      <BuilderSection title="RSVP Settings" description="Atur konfirmasi kehadiran tamu.">
        <label className="flex items-center justify-between rounded-2xl bg-blush/40 px-4 py-3">
          <span className="text-sm font-semibold">Aktifkan RSVP</span>
          <input type="checkbox" checked={inv.rsvpEnabled}
            onChange={(e) => patch({ rsvpEnabled: e.target.checked })}
            className="h-5 w-5 accent-[#b08d57]" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Max Guests per RSVP">
            <input type="number" min={1} max={10} className="input" value={inv.rsvpMaxGuests}
              onChange={(e) => patch({ rsvpMaxGuests: Number(e.target.value) })} />
          </Field>
          <Field label="RSVP Deadline">
            <input type="date" className="input" value={inv.rsvpDeadline}
              onChange={(e) => patch({ rsvpDeadline: e.target.value })} />
          </Field>
        </div>
      </BuilderSection>

      <BuilderSection title="Theme Settings" description="Pilih tema dan warna aksen undangan.">
        <ThemeSelector value={inv.theme} onChange={(theme) => patch({ theme })} />
        <Field label="Accent Color">
          <div className="flex items-center gap-3">
            <input type="color" value={inv.accentColor}
              onChange={(e) => patch({ accentColor: e.target.value })}
              className="h-11 w-16 cursor-pointer rounded-xl border border-stone-200 bg-white p-1" />
            <code className="text-sm text-stone-500">{inv.accentColor}</code>
          </div>
        </Field>
      </BuilderSection>

      <BuilderSection title="Publish Settings" description="Pratinjau dan terbitkan undanganmu.">
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-blush/40 px-4 py-3 text-sm">
          <span className="text-stone-500">Preview link:</span>
          <code className="font-semibold">/invite/{previewSlug}?to=Nama+Tamu</code>
          <Link href={`/invite/${previewSlug}?to=Tamu+Undangan`} target="_blank"
            className="ml-auto inline-flex items-center gap-1.5 font-semibold text-gold-dark hover:underline">
            <Eye size={15} /> Buka Preview
          </Link>
        </div>
        <label className="flex items-center justify-between rounded-2xl border border-stone-200 px-4 py-3">
          <span className="text-sm font-semibold">
            Terbitkan undangan
            <span className="block text-xs font-normal text-stone-400">
              Saat aktif, siapa pun dengan link dapat membuka undangan ini.
            </span>
          </span>
          <input type="checkbox" checked={inv.status === "published"}
            onChange={(e) => patch({ status: e.target.checked ? "published" : "draft" })}
            className="h-5 w-5 accent-[#b08d57]" />
        </label>
      </BuilderSection>

      <div className="sticky bottom-4 flex flex-wrap items-center gap-3 rounded-3xl border border-stone-200 bg-white/95 p-4 shadow-soft backdrop-blur">
        <button onClick={onSave} disabled={saving} className="btn-gold">
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? "Menyimpan…" : "Simpan Undangan"}
        </button>
        <Link href={`/invite/${previewSlug}?to=Tamu+Undangan`} target="_blank" className="btn-outline">
          <Eye size={16} /> Preview
        </Link>
        {message && (
          <p className={`text-sm font-medium ${message.ok ? "text-emerald-600" : "text-red-500"}`}>
            {message.text}
          </p>
        )}
      </div>
    </div>
  );
}
