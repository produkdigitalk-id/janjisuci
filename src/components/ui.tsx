import type { ReactNode } from "react";
import { Inbox, Loader2, Search, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({ label, value, hint, trend, icon }: {
  label: string; value: string; hint?: string; trend?: number; icon?: ReactNode;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">{label}</p>
        {icon && <span className="rounded-xl bg-blush/70 p-2 text-gold-dark">{icon}</span>}
      </div>
      <p className="mt-2 font-serif text-3xl font-bold">{value}</p>
      <div className="mt-1 flex items-center gap-2 text-xs text-stone-400">
        {typeof trend === "number" && (
          <span className={cn("inline-flex items-center gap-0.5 font-semibold",
            trend >= 0 ? "text-emerald-600" : "text-red-500")}>
            {trend >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {Math.abs(trend)}%
          </span>
        )}
        {hint && <span>{hint}</span>}
      </div>
    </div>
  );
}

export function SearchBar({ value, onChange, placeholder = "Cari…" }: {
  value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  return (
    <div className="relative w-full max-w-sm">
      <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="input !rounded-full !pl-10" />
    </div>
  );
}

export function DataTable({ columns, children, empty }: {
  columns: string[]; children: ReactNode; empty?: boolean;
}) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-stone-100 text-xs uppercase tracking-wide text-stone-400">
            {columns.map((c) => <th key={c} className="px-5 py-3.5 font-semibold">{c}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-50">{children}</tbody>
      </table>
      {empty && <EmptyState title="Belum ada data" description="Data akan muncul di sini setelah tamu berinteraksi." />}
    </div>
  );
}

export function LoadingState({ label = "Memuat…" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-stone-400">
      <Loader2 className="animate-spin" size={28} />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function EmptyState({ title, description, action }: {
  title: string; description?: string; action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
      <span className="rounded-full bg-blush/70 p-3 text-gold-dark"><Inbox size={22} /></span>
      <p className="font-serif text-lg font-bold">{title}</p>
      {description && <p className="max-w-sm text-sm text-stone-400">{description}</p>}
      {action}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    published: "bg-emerald-50 text-emerald-700",
    draft: "bg-amber-50 text-amber-700",
    archived: "bg-stone-100 text-stone-500",
    attending: "bg-emerald-50 text-emerald-700",
    not_attending: "bg-red-50 text-red-600",
    pending: "bg-amber-50 text-amber-700",
    premium: "bg-gold/15 text-gold-dark",
    business: "bg-ink text-cream",
    free: "bg-stone-100 text-stone-500",
  };
  const labels: Record<string, string> = {
    published: "Terbit", draft: "Draft", archived: "Arsip",
    attending: "Hadir", not_attending: "Berhalangan", pending: "Menunggu",
  };
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide",
      styles[status] ?? "bg-stone-100 text-stone-500")}>
      {labels[status] ?? status}
    </span>
  );
}

export function PageHeader({ title, description, action }: {
  title: string; description?: string; action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-3xl font-bold">{title}</h1>
        {description && <p className="mt-1 text-sm text-stone-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}
