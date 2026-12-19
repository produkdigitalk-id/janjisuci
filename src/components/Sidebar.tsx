"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3, CreditCard, Gift, Heart, LayoutDashboard, LogOut, Mail,
  MessageSquareHeart, Palette, PlusCircle, Settings, ShieldCheck,
  Sparkles, TicketCheck, Users, LayoutTemplate,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { DEMO_USER } from "@/lib/seed";
import { cn, initials } from "@/lib/utils";

const userMenu = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/invitations", label: "Invitations", icon: Mail },
  { href: "/dashboard/invitations/new", label: "Create Invitation", icon: PlusCircle },
  { href: "/dashboard/rsvp", label: "RSVP Management", icon: TicketCheck },
  { href: "/dashboard/messages", label: "Guest Messages", icon: MessageSquareHeart },
  { href: "/dashboard/gifts", label: "Digital Gift Settings", icon: Gift },
  { href: "/dashboard/themes", label: "Theme Settings", icon: Palette },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/subscription", label: "Subscription", icon: CreditCard },
  { href: "/dashboard/white-label", label: "White Label", icon: Sparkles },
  { href: "/dashboard/settings", label: "Account Settings", icon: Settings },
];

const adminMenu = [
  { href: "/admin", label: "Admin Overview", icon: ShieldCheck },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/invitations", label: "All Invitations", icon: LayoutTemplate },
  { href: "/admin/subscriptions", label: "Subscriptions", icon: CreditCard },
];

export default function Sidebar({ variant = "user" }: { variant?: "user" | "admin" }) {
  const pathname = usePathname();
  const router = useRouter();
  const menu = variant === "admin" ? adminMenu : userMenu;

  async function handleLogout() {
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-stone-200/70 bg-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-2 px-5 py-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-white">
          <Heart size={18} fill="currentColor" />
        </span>
        <div>
          <p className="font-serif text-lg font-bold leading-none">Janji<span className="text-gold">Suci</span></p>
          <p className="text-[11px] uppercase tracking-widest text-stone-400">
            {variant === "admin" ? "Admin Panel" : "Dashboard"}
          </p>
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible">
        {menu.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && item.href !== "/admin" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                active ? "bg-ink text-cream" : "text-stone-600 hover:bg-blush/50 hover:text-ink"
              )}>
              <Icon size={17} /> {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="hidden border-t border-stone-100 p-4 lg:block">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush font-serif font-bold text-gold-dark">
            {initials(DEMO_USER.name)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{DEMO_USER.name}</p>
            <p className="truncate text-xs text-stone-400">{DEMO_USER.email}</p>
          </div>
          <span className="ml-auto rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-bold uppercase text-gold-dark">
            {DEMO_USER.plan}
          </span>
        </div>
        <button onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-stone-500 transition hover:bg-red-50 hover:text-red-600">
          <LogOut size={16} /> Keluar
        </button>
      </div>
    </aside>
  );
}
