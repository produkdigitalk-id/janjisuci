"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Archive, Copy, Eye, Link2, Pencil } from "lucide-react";
import { archiveInvitation, duplicateInvitation } from "@/lib/actions";
import { getTheme } from "@/lib/themes";
import type { Invitation } from "@/lib/types";
import { formatDateID, formatNumber } from "@/lib/utils";
import { StatusBadge } from "./ui";

export default function InvitationCard({ invitation }: { invitation: Invitation }) {
  const [message, setMessage] = useState("");
  const theme = getTheme(invitation.theme);

  async function run(action: () => Promise<{ ok: boolean; message: string }>) {
    const result = await action();
    setMessage(result.message);
  }

  return (
    <article className="card overflow-hidden">
      <div className="relative h-40">
        {invitation.couple.coverImage ? (
          <Image src={invitation.couple.coverImage} alt={invitation.title} fill
            className="object-cover" sizes="(max-width: 768px) 100vw, 400px" />
        ) : (
          <div className="h-full w-full" style={{ background: theme.colors.bg }} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
          <div>
            <p className="font-serif text-lg font-bold leading-tight">{invitation.title}</p>
            <p className="text-xs opacity-80">/invite/{invitation.slug}</p>
          </div>
          <StatusBadge status={invitation.status} />
        </div>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between text-xs text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full border" style={{ background: theme.colors.accent }} />
            {theme.name}
          </span>
          <span>{formatDateID(invitation.event.receptionDate)}</span>
          <span className="inline-flex items-center gap-1"><Eye size={13} /> {formatNumber(invitation.views)}</span>
        </div>
        <div className="grid grid-cols-4 gap-2 text-xs font-semibold">
          <Link href={`/dashboard/invitations/${invitation.id}/edit`}
            className="flex items-center justify-center gap-1 rounded-lg bg-ink px-2 py-2 text-cream hover:bg-stone-800">
            <Pencil size={13} /> Edit
          </Link>
          <Link href={`/invite/${invitation.slug}`} target="_blank"
            className="flex items-center justify-center gap-1 rounded-lg border border-stone-200 px-2 py-2 hover:border-gold">
            <Eye size={13} /> Preview
          </Link>
          <button onClick={() => run(() => duplicateInvitation(invitation.id))}
            className="flex items-center justify-center gap-1 rounded-lg border border-stone-200 px-2 py-2 hover:border-gold">
            <Copy size={13} /> Duplikat
          </button>
          <button onClick={() => run(() => archiveInvitation(invitation.id))}
            className="flex items-center justify-center gap-1 rounded-lg border border-stone-200 px-2 py-2 hover:border-red-300 hover:text-red-600">
            <Archive size={13} /> Arsip
          </button>
        </div>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(`${window.location.origin}/invite/${invitation.slug}?to=Nama+Tamu`);
            setMessage("Link undangan tersalin.");
          }}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-blush/50 px-2 py-2 text-xs font-semibold text-gold-dark hover:bg-blush">
          <Link2 size={13} /> Salin Link untuk Tamu
        </button>
        {message && <p className="text-center text-xs text-emerald-600">{message}</p>}
      </div>
    </article>
  );
}
