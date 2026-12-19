import Link from "next/link";
import { Check, Crown } from "lucide-react";
import type { Plan } from "@/lib/plans";
import { cn } from "@/lib/utils";

export default function PricingCard({ plan, current = false }: { plan: Plan; current?: boolean }) {
  return (
    <div className={cn("card relative flex flex-col p-7",
      plan.highlighted && "border-gold shadow-soft ring-1 ring-gold/40")}>
      {plan.highlighted && (
        <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-white">
          <Crown size={12} /> PALING POPULER
        </span>
      )}
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">{plan.name}</p>
      <p className="mt-3 font-serif text-4xl font-bold">{plan.price}</p>
      <p className="text-xs text-stone-400">{plan.period}</p>
      <p className="mt-3 text-sm text-stone-500">{plan.tagline}</p>
      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2">
            <Check size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {f}
          </li>
        ))}
      </ul>
      <Link href="/register"
        className={cn("mt-7 w-full", plan.highlighted ? "btn-gold" : "btn-outline",
          current && "pointer-events-none opacity-60")}>
        {current ? "Paket Kamu Saat Ini" : plan.id === "free" ? "Coba Gratis" : `Pilih ${plan.name}`}
      </Link>
    </div>
  );
}
