"use client";

import { useState } from "react";
import { Landmark, Plus, Trash2, Wallet } from "lucide-react";
import { GiftCard } from "./forms";
import { EmptyState } from "./ui";
import type { GiftAccount } from "@/lib/types";

export default function GiftSettings({ initial }: { initial: GiftAccount[] }) {
  const [gifts, setGifts] = useState<GiftAccount[]>(initial);
  const [form, setForm] = useState({
    type: "bank", bankName: "", accountNumber: "",
    walletName: "", walletNumber: "", accountHolder: "",
  });
  const [message, setMessage] = useState("");

  function addGift() {
    const number = form.type === "bank" ? form.accountNumber : form.walletNumber;
    const name = form.type === "bank" ? form.bankName : form.walletName;
    if (!name.trim() || !number.trim() || !form.accountHolder.trim()) {
      setMessage("Lengkapi nama bank/e-wallet, nomor, dan nama pemilik.");
      return;
    }
    setGifts((prev) => [
      ...prev,
      form.type === "bank"
        ? { id: `gift-${Date.now()}`, bankName: form.bankName, accountNumber: form.accountNumber, accountHolder: form.accountHolder }
        : { id: `gift-${Date.now()}`, walletName: form.walletName, walletNumber: form.walletNumber, accountHolder: form.accountHolder },
    ]);
    setForm({ type: "bank", bankName: "", accountNumber: "", walletName: "", walletNumber: "", accountHolder: "" });
    setMessage("Amplop digital ditambahkan. Di production tersimpan ke tabel gift_accounts.");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section className="card h-fit p-6">
        <h2 className="font-serif text-xl font-bold">Tambah Amplop Digital</h2>
        <p className="mt-1 text-sm text-stone-400">
          Rekening bank atau e-wallet yang tampil di halaman undangan dengan tombol salin.
        </p>
        <div className="mt-5 space-y-4">
          <div className="flex gap-2">
            <button onClick={() => setForm({ ...form, type: "bank" })}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                form.type === "bank" ? "bg-ink text-cream" : "border border-stone-200"}`}>
              <Landmark size={15} /> Rekening Bank
            </button>
            <button onClick={() => setForm({ ...form, type: "wallet" })}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                form.type === "wallet" ? "bg-ink text-cream" : "border border-stone-200"}`}>
              <Wallet size={15} /> E-Wallet
            </button>
          </div>
          {form.type === "bank" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Bank Name</label>
                <input className="input" value={form.bankName} placeholder="BCA / Mandiri / BRI"
                  onChange={(e) => setForm({ ...form, bankName: e.target.value })} />
              </div>
              <div>
                <label className="label">Account Number</label>
                <input className="input" inputMode="numeric" value={form.accountNumber} placeholder="1234567890"
                  onChange={(e) => setForm({ ...form, accountNumber: e.target.value })} />
              </div>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Wallet Name</label>
                <input className="input" value={form.walletName} placeholder="DANA / OVO / GoPay"
                  onChange={(e) => setForm({ ...form, walletName: e.target.value })} />
              </div>
              <div>
                <label className="label">Wallet Number</label>
                <input className="input" inputMode="tel" value={form.walletNumber} placeholder="081234567890"
                  onChange={(e) => setForm({ ...form, walletNumber: e.target.value })} />
              </div>
            </div>
          )}
          <div>
            <label className="label">Account Holder (Nama Pemilik)</label>
            <input className="input" value={form.accountHolder} placeholder="Nama sesuai rekening"
              onChange={(e) => setForm({ ...form, accountHolder: e.target.value })} />
          </div>
          <button onClick={addGift} className="btn-gold w-full"><Plus size={16} /> Tambah Amplop</button>
          {message && <p className="text-center text-sm text-emerald-600">{message}</p>}
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-serif text-xl font-bold">Tampilan di Undangan</h2>
        {gifts.length === 0 ? (
          <div className="card"><EmptyState title="Belum ada amplop digital" /></div>
        ) : (
          <div className="space-y-4">
            {gifts.map((gift) => (
              <div key={gift.id} className="relative">
                <GiftCard gift={gift} accent="#b08d57" />
                <button aria-label="Hapus amplop"
                  onClick={() => setGifts((prev) => prev.filter((g) => g.id !== gift.id))}
                  className="absolute right-4 top-4 rounded-full bg-white p-2 text-red-500 shadow-card hover:bg-red-50">
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
