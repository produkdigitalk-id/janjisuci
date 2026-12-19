import Sidebar from "@/components/Sidebar";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <Sidebar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-10">
        {!isSupabaseConfigured && (
          <p className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800">
            <strong>Mode demo:</strong> Supabase belum dikonfigurasi, jadi dashboard menampilkan
            data contoh. Lengkapi <code>.env.local</code> lalu jalankan <code>supabase/schema.sql</code>
            untuk mengaktifkan database, auth, dan storage sungguhan.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
