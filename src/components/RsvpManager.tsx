"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Clock, Download, XCircle } from "lucide-react";
import { DataTable, SearchBar, StatCard, StatusBadge } from "./ui";
import type { Rsvp } from "@/lib/types";
import { formatDateID } from "@/lib/utils";

export default function RsvpManager({ rsvps }: { rsvps: Rsvp[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const attending = rsvps.filter((r) => r.status === "attending");
  const declined = rsvps.filter((r) => r.status === "not_attending");
  const pending = rsvps.filter((r) => r.status === "pending");
  const totalGuests = attending.reduce((sum, r) => sum + r.guestCount, 0);

  const filtered = useMemo(
    () =>
      rsvps.filter(
        (r) =>
          (filter === "all" || r.status === filter) &&
          (r.name.toLowerCase().includes(query.toLowerCase()) || r.whatsapp.includes(query))
      ),
    [rsvps, query, filter]
  );

  function exportCsv() {
    const rows = [
      ["Nama", "WhatsApp", "Jumlah Tamu", "Status", "Pesan"],
      ...filtered.map((r) => [r.name, r.whatsapp, String(r.guestCount), r.status, r.message]),
    ];
    const csv = rows.map((row) => row.map((c) => `"${c.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "rsvp-janjisuci.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total RSVP" value={String(rsvps.length)} hint="semua konfirmasi" />
        <StatCard label="Attending" value={String(attending.length)}
          hint={`${totalGuests} tamu akan hadir`} icon={<CheckCircle2 size={18} />} />
        <StatCard label="Declined" value={String(declined.length)} hint="berhalangan hadir"
          icon={<XCircle size={18} />} />
        <StatCard label="Pending" value={String(pending.length)} hint="belum memastikan"
          icon={<Clock size={18} />} />
      </div>

      <div className="mb-4 mt-8 flex flex-wrap items-center gap-3">
        <SearchBar value={query} onChange={setQuery} placeholder="Cari nama atau nomor WhatsApp…" />
        <div className="flex gap-2">
          {[
            ["all", "Semua"], ["attending", "Hadir"],
            ["not_attending", "Berhalangan"], ["pending", "Menunggu"],
          ].map(([value, label]) => (
            <button key={value} onClick={() => setFilter(value)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === value ? "bg-ink text-cream" : "border border-stone-200 bg-white hover:border-gold"}`}>
              {label}
            </button>
          ))}
        </div>
        <button onClick={exportCsv} className="btn-outline ml-auto !px-4 !py-2">
          <Download size={15} /> Ekspor CSV
        </button>
      </div>

      <DataTable columns={["Nama Tamu", "WhatsApp", "Jumlah", "Status", "Pesan", "Tanggal"]} empty={filtered.length === 0}>
        {filtered.map((r) => (
          <tr key={r.id} className="hover:bg-cream/60">
            <td className="px-5 py-3.5 font-semibold">{r.name}</td>
            <td className="px-5 py-3.5 text-stone-500">{r.whatsapp}</td>
            <td className="px-5 py-3.5">{r.guestCount} orang</td>
            <td className="px-5 py-3.5"><StatusBadge status={r.status} /></td>
            <td className="max-w-[220px] truncate px-5 py-3.5 text-stone-500">{r.message || "—"}</td>
            <td className="px-5 py-3.5 text-stone-500">{formatDateID(r.createdAt.slice(0, 10))}</td>
          </tr>
        ))}
      </DataTable>
    </>
  );
}
