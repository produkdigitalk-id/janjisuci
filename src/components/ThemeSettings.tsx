"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import ThemeSelector from "./ThemeSelector";
import type { Invitation, ThemeId } from "@/lib/types";

export default function ThemeSettings({ invitations }: { invitations: Invitation[] }) {
  const [selected, setSelected] = useState<ThemeId>(invitations[0]?.theme ?? "classic-elegant");
  const [accent, setAccent] = useState(invitations[0]?.accentColor ?? "#b08d57");
  const [message, setMessage] = useState("");

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <section className="card p-6 xl:col-span-2">
        <h2 className="font-serif text-xl font-bold">Pilih Tema Undangan</h2>
        <p className="mt-1 text-sm text-stone-400">
          Tema mengubah gaya hero, tipografi, warna, dan detail layout. Tema premium
          tersedia di paket PREMIUM dan BUSINESS.
        </p>
        <div className="mt-5">
          <ThemeSelector value={selected} onChange={setSelected} />
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div>
            <label className="label">Accent Color</label>
            <div className="flex items-center gap-3">
              <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)}
                className="h-11 w-16 cursor-pointer rounded-xl border border-stone-200 bg-white p-1" />
              <code className="text-sm text-stone-500">{accent}</code>
            </div>
          </div>
          <button className="btn-gold ml-auto"
            onClick={() => setMessage("Tema tersimpan. Buka builder undangan untuk menerapkan ke undangan tertentu.")}>
            <Check size={16} /> Simpan Tema
          </button>
        </div>
        {message && <p className="mt-3 text-sm text-emerald-600">{message}</p>}
      </section>
      <section className="card h-fit p-6">
        <h2 className="font-serif text-xl font-bold">Tema per Undangan</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {invitations.map((inv) => (
            <li key={inv.id} className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{inv.title}</p>
                <p className="text-xs capitalize text-stone-400">{inv.theme.replaceAll("-", " ")}</p>
              </div>
              <Link href={`/dashboard/invitations/${inv.id}/edit`}
                className="shrink-0 font-semibold text-gold-dark hover:underline">Ubah</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
