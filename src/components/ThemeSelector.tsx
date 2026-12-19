"use client";

import { Check, Crown } from "lucide-react";
import { THEMES } from "@/lib/themes";
import type { ThemeId } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function ThemeSelector({ value, onChange }: {
  value: ThemeId; onChange?: (theme: ThemeId) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {THEMES.map((theme) => {
        const active = value === theme.id;
        return (
          <button key={theme.id} type="button" onClick={() => onChange?.(theme.id)}
            className={cn("overflow-hidden rounded-2xl border-2 text-left transition",
              active ? "border-gold shadow-card" : "border-stone-200 hover:border-gold/50")}>
            <div className="relative flex h-24 flex-col items-center justify-center gap-1"
              style={{ background: theme.colors.bg, color: theme.colors.text }}>
              <span className="font-script text-2xl" style={{ color: theme.colors.accent }}>Rania &amp; Fajar</span>
              <span className="text-[10px] uppercase tracking-[0.3em]" style={{ color: theme.colors.muted }}>
                14 . 02 . 2027
              </span>
              {theme.premium && (
                <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-white">
                  <Crown size={11} /> PREMIUM
                </span>
              )}
              {active && (
                <span className="absolute left-2 top-2 rounded-full bg-gold p-1 text-white"><Check size={12} /></span>
              )}
            </div>
            <div className="bg-white p-3">
              <p className="text-sm font-bold">{theme.name}</p>
              <p className="text-xs text-stone-400">{theme.description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
