"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Gift, Send } from "lucide-react";
import { confirmGift, submitGuestMessage, submitRsvp } from "@/lib/actions";
import type { GiftAccount } from "@/lib/types";

function useSubmit() {
  const [state, setState] = useState<{ loading: boolean; message: string; ok: boolean }>({
    loading: false, message: "", ok: false,
  });
  async function run(fn: () => Promise<{ ok: boolean; message: string }>) {
    setState({ loading: true, message: "", ok: false });
    const result = await fn();
    setState({ loading: false, message: result.message, ok: result.ok });
    return result.ok;
  }
  return { state, run };
}

export function RSVPForm({ invitationId, maxGuests, accent }: {
  invitationId: string; maxGuests: number; accent: string;
}) {
  const { state, run } = useSubmit();
  const [form, setForm] = useState({ name: "", whatsapp: "", guestCount: 1, status: "attending", message: "" });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const ok = await run(() => submitRsvp({ invitationId, ...form }));
    if (ok) setForm({ name: "", whatsapp: "", guestCount: 1, status: "attending", message: "" });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 text-left">
      <div>
        <label className="label">Nama Lengkap</label>
        <input className="input" required value={form.name} placeholder="Nama kamu"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </div>
      <div>
        <label className="label">Nomor WhatsApp</label>
        <input className="input" required inputMode="tel" value={form.whatsapp} placeholder="08xxxxxxxxxx"
          onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Konfirmasi</label>
          <select className="input" value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="attending">Hadir</option>
            <option value="not_attending">Berhalangan</option>
          </select>
        </div>
        <div>
          <label className="label">Jumlah Tamu</label>
          <select className="input" value={form.guestCount}
            onChange={(e) => setForm({ ...form, guestCount: Number(e.target.value) })}>
            {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} orang</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="label">Pesan (opsional)</label>
        <textarea className="input" rows={2} value={form.message} placeholder="Tulis pesan untuk mempelai…"
          onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <button disabled={state.loading}
        className="flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white transition disabled:opacity-60"
        style={{ background: accent }}>
        <Send size={15} /> {state.loading ? "Mengirim…" : "Kirim Konfirmasi"}
      </button>
      {state.message && (
        <p className={`text-center text-sm ${state.ok ? "text-emerald-600" : "text-red-500"}`}>{state.message}</p>
      )}
    </form>
  );
}

export function GuestMessageForm({ invitationId, accent }: { invitationId: string; accent: string }) {
  const { state, run } = useSubmit();
  const [form, setForm] = useState({ name: "", message: "" });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const ok = await run(() => submitGuestMessage({ invitationId, ...form }));
    if (ok) setForm({ name: "", message: "" });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 text-left">
      <div>
        <label className="label">Nama</label>
        <input className="input" required value={form.name} placeholder="Nama kamu"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </div>
      <div>
        <label className="label">Ucapan &amp; Doa</label>
        <textarea className="input" rows={3} required value={form.message}
          placeholder="Barakallahu lakuma…"
          onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <button disabled={state.loading}
        className="flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white transition disabled:opacity-60"
        style={{ background: accent }}>
        <Send size={15} /> {state.loading ? "Mengirim…" : "Kirim Ucapan"}
      </button>
      {state.message && (
        <p className={`text-center text-sm ${state.ok ? "text-emerald-600" : "text-red-500"}`}>{state.message}</p>
      )}
    </form>
  );
}

export function GiftCard({ gift, accent }: { gift: GiftAccount; accent: string }) {
  const [copied, setCopied] = useState(false);
  const number = gift.accountNumber ?? gift.walletNumber ?? "";
  const label = gift.bankName ?? gift.walletName ?? "Amplop Digital";

  return (
    <div className="rounded-3xl border p-6 text-left shadow-card"
      style={{ borderColor: `${accent}44`, background: `linear-gradient(135deg, ${accent}14, transparent)` }}>
      <div className="flex items-center justify-between">
        <p className="font-serif text-xl font-bold">{label}</p>
        <Gift size={20} style={{ color: accent }} />
      </div>
      <p className="mt-4 font-mono text-lg tracking-wider">{number}</p>
      <p className="text-sm opacity-70">a.n. {gift.accountHolder}</p>
      <button
        onClick={() => {
          navigator.clipboard?.writeText(number);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
        className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white"
        style={{ background: accent }}>
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? "Tersalin!" : "Salin Nomor"}
      </button>
    </div>
  );
}

export function GiftConfirmationForm({ invitationId, accent }: { invitationId: string; accent: string }) {
  const { state, run } = useSubmit();
  const [form, setForm] = useState({ name: "", amount: "", method: "BCA", note: "" });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const ok = await run(() => confirmGift({
      invitationId, name: form.name, amount: Number(form.amount),
      method: form.method, note: form.note,
    }));
    if (ok) setForm({ name: "", amount: "", method: "BCA", note: "" });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 text-left">
      <p className="text-center font-serif text-lg font-bold">Konfirmasi Pengiriman Hadiah</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Nama Pengirim</label>
          <input className="input" required value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="label">Nominal (Rp)</label>
          <input className="input" required inputMode="numeric" value={form.amount} placeholder="500000"
            onChange={(e) => setForm({ ...form, amount: e.target.value.replace(/\D/g, "") })} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Metode</label>
          <select className="input" value={form.method}
            onChange={(e) => setForm({ ...form, method: e.target.value })}>
            {["BCA", "Mandiri", "BRI", "BNI", "DANA", "OVO", "GoPay", "Lainnya"].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Catatan</label>
          <input className="input" value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })} />
        </div>
      </div>
      <button disabled={state.loading}
        className="w-full rounded-full py-3 text-sm font-semibold text-white transition disabled:opacity-60"
        style={{ background: accent }}>
        {state.loading ? "Mengirim…" : "Kirim Konfirmasi"}
      </button>
      {state.message && (
        <p className={`text-center text-sm ${state.ok ? "text-emerald-600" : "text-red-500"}`}>{state.message}</p>
      )}
    </form>
  );
}
