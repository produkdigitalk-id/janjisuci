import Link from "next/link";
import { Eye, Mail, MessageSquareHeart, PlusCircle, TicketCheck, Users } from "lucide-react";
import AnalyticsChart from "@/components/AnalyticsChart";
import InvitationCard from "@/components/InvitationCard";
import { PageHeader, StatCard } from "@/components/ui";
import { getGiftConfirmations, getGuestMessages, getMyInvitations, getRsvps } from "@/lib/queries";
import { DEMO_USER, seedViewsSeries } from "@/lib/seed";
import { formatNumber } from "@/lib/utils";

export default async function OverviewPage() {
  const [invitations, rsvps, messages, gifts] = await Promise.all([
    getMyInvitations(), getRsvps(), getGuestMessages(undefined, true), getGiftConfirmations(),
  ]);
  const views = invitations.reduce((sum, i) => sum + i.views, 0);
  const attending = rsvps.filter((r) => r.status === "attending").length;
  const attendanceRate = rsvps.length ? Math.round((attending / rsvps.length) * 100) : 0;

  return (
    <>
      <PageHeader
        title={`Halo, ${DEMO_USER.name.split(" ")[0]} 👋`}
        description="Ringkasan undangan, RSVP, dan ucapan tamu kamu hari ini."
        action={
          <Link href="/dashboard/invitations/new" className="btn-gold">
            <PlusCircle size={16} /> Buat Undangan
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total Invitations" value={String(invitations.length)} hint="undangan dibuat"
          icon={<Mail size={18} />} />
        <StatCard label="Total RSVP" value={String(rsvps.length)} hint="konfirmasi masuk" trend={18}
          icon={<TicketCheck size={18} />} />
        <StatCard label="Guest Messages" value={String(messages.filter((m) => !m.hidden).length)}
          hint="ucapan tampil" trend={12} icon={<MessageSquareHeart size={18} />} />
        <StatCard label="Invitation Views" value={formatNumber(views)} hint="total kunjungan" trend={38}
          icon={<Eye size={18} />} />
        <StatCard label="Attendance Rate" value={`${attendanceRate}%`}
          hint={`${attending} dari ${rsvps.length} RSVP hadir`} icon={<Users size={18} />} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <section className="card p-6 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold">Kunjungan 14 Hari Terakhir</h2>
            <Link href="/dashboard/analytics" className="text-sm font-semibold text-gold-dark hover:underline">
              Lihat Analytics →
            </Link>
          </div>
          <AnalyticsChart data={seedViewsSeries} />
        </section>
        <section className="card p-6">
          <h2 className="font-serif text-xl font-bold">Aktivitas Terakhir</h2>
          <ul className="mt-4 space-y-4 text-sm">
            {messages.slice(0, 3).map((m) => (
              <li key={m.id} className="border-l-2 border-gold/50 pl-3">
                <p className="font-semibold">{m.name}</p>
                <p className="line-clamp-2 text-stone-500">{m.message}</p>
              </li>
            ))}
            {gifts.slice(0, 2).map((g) => (
              <li key={g.id} className="border-l-2 border-sage/60 pl-3">
                <p className="font-semibold">{g.name}</p>
                <p className="text-stone-500">
                  Mengirim amplop digital Rp{formatNumber(g.amount)} via {g.method}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <h2 className="mb-4 mt-10 font-serif text-2xl font-bold">Undangan Kamu</h2>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {invitations.map((inv) => <InvitationCard key={inv.id} invitation={inv} />)}
      </div>
    </>
  );
}
