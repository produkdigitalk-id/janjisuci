"use client";

import { useMemo, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toggleGuestMessage } from "@/lib/actions";
import type { GuestMessage } from "@/lib/types";
import { formatDateID, initials } from "@/lib/utils";
import { EmptyState, SearchBar } from "./ui";

export default function MessageManager({ messages: initial }: { messages: GuestMessage[] }) {
  const [messages, setMessages] = useState(initial);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "visible" | "hidden">("all");

  const filtered = useMemo(
    () =>
      messages.filter(
        (m) =>
          (filter === "all" || (filter === "hidden") === m.hidden) &&
          (m.name.toLowerCase().includes(query.toLowerCase()) ||
            m.message.toLowerCase().includes(query.toLowerCase()))
      ),
    [messages, query, filter]
  );

  async function toggle(message: GuestMessage) {
    setMessages((prev) =>
      prev.map((m) => (m.id === message.id ? { ...m, hidden: !m.hidden } : m))
    );
    await toggleGuestMessage(message.id, !message.hidden);
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <SearchBar value={query} onChange={setQuery} placeholder="Cari nama atau isi ucapan…" />
        <div className="flex gap-2">
          {([["all", "Semua"], ["visible", "Tampil"], ["hidden", "Disembunyikan"]] as const).map(
            ([value, label]) => (
              <button key={value} onClick={() => setFilter(value)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  filter === value ? "bg-ink text-cream" : "border border-stone-200 bg-white hover:border-gold"}`}>
                {label}
              </button>
            )
          )}
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="card"><EmptyState title="Tidak ada ucapan" description="Ucapan tamu akan muncul di sini." /></div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((m) => (
            <article key={m.id} className={`card p-5 ${m.hidden ? "opacity-60" : ""}`}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush font-serif font-bold text-gold-dark">
                  {initials(m.name)}
                </span>
                <div>
                  <p className="text-sm font-bold">{m.name}</p>
                  <p className="text-xs text-stone-400">{formatDateID(m.createdAt.slice(0, 10))}</p>
                </div>
                <button onClick={() => toggle(m)}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-stone-200 px-3 py-1.5 text-xs font-semibold hover:border-gold">
                  {m.hidden ? <Eye size={13} /> : <EyeOff size={13} />}
                  {m.hidden ? "Tampilkan" : "Sembunyikan"}
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{m.message}</p>
              {m.hidden && (
                <p className="mt-2 text-xs font-semibold text-amber-600">
                  Disembunyikan — tidak tampil di halaman undangan.
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
