import type { PlanId } from "./types";

export interface Plan {
  id: PlanId;
  name: string;
  price: string;
  amount: number; // rupiah, untuk payment gateway
  period: string;
  tagline: string;
  features: string[];
  highlighted?: boolean;
  maxInvitations: number;
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "FREE",
    price: "Rp0",
    amount: 0,
    period: "selamanya",
    tagline: "Untuk mencoba dan undangan sederhana.",
    features: ["1 undangan aktif", "Tema dasar (Classic & Minimal)", "RSVP & ucapan tamu", "Watermark JanjiSuci"],
    maxInvitations: 1,
  },
  {
    id: "premium",
    name: "PREMIUM",
    price: "Rp79rb",
    amount: 79000,
    period: "sekali bayar / undangan",
    tagline: "Pilihan paling populer untuk hari bahagia.",
    features: ["Semua tema premium", "Amplop digital + konfirmasi hadiah", "Tanpa watermark", "Analytics lengkap", "Galeri foto & musik latar"],
    highlighted: true,
    maxInvitations: 3,
  },
  {
    id: "business",
    name: "BUSINESS",
    price: "Rp199rb",
    amount: 199000,
    period: "per bulan",
    tagline: "Untuk WO, vendor, dan reseller undangan.",
    features: ["Undangan tanpa batas", "White label (logo & brand sendiri)", "Custom domain", "Kelola banyak klien", "Prioritas dukungan"],
    maxInvitations: 999,
  },
];
