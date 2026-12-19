import { createClient } from "./supabase/server";
import { seedGiftConfirmations, seedInvitations, seedMessages, seedRsvps } from "./seed";
import type { Invitation } from "./types";

/**
 * Lapisan data. Bila Supabase terkonfigurasi, data diambil dari database
 * (RLS membatasi per user — multi-tenant). Bila belum, memakai seed demo
 * agar seluruh aplikasi tetap bisa dijelajahi.
 */

export async function getMyInvitations(): Promise<Invitation[]> {
  const supabase = await createClient();
  if (!supabase) return seedInvitations;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("invitations")
    .select("*, invitation_couples(*), invitation_events(*), invitation_gallery(*), gift_accounts(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });
  return (data ?? []).map(mapInvitationRow);
}

export async function getInvitationBySlug(slug: string): Promise<Invitation | null> {
  const supabase = await createClient();
  if (!supabase) return seedInvitations.find((i) => i.slug === slug) ?? null;
  const { data } = await supabase
    .from("invitations")
    .select("*, invitation_couples(*), invitation_events(*), invitation_gallery(*), gift_accounts(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .single();
  if (!data) return null;
  // Catat kunjungan (fire-and-forget, RLS mengizinkan increment views publik)
  await supabase.rpc("increment_invitation_views", { inv_slug: slug });
  return mapInvitationRow(data);
}

export async function getRsvps(invitationId?: string) {
  const supabase = await createClient();
  if (!supabase)
    return invitationId ? seedRsvps.filter((r) => r.invitationId === invitationId) : seedRsvps;
  let query = supabase.from("rsvps").select("*").order("created_at", { ascending: false });
  if (invitationId) query = query.eq("invitation_id", invitationId);
  const { data } = await query;
  return (data ?? []).map((r: any) => ({
    id: r.id, invitationId: r.invitation_id, name: r.name, whatsapp: r.whatsapp,
    guestCount: r.guest_count, status: r.status, message: r.message ?? "", createdAt: r.created_at,
  }));
}

export async function getGuestMessages(invitationId?: string, includeHidden = false) {
  const supabase = await createClient();
  if (!supabase) {
    const all = invitationId ? seedMessages.filter((m) => m.invitationId === invitationId) : seedMessages;
    return includeHidden ? all : all.filter((m) => !m.hidden);
  }
  let query = supabase.from("guest_messages").select("*").order("created_at", { ascending: false });
  if (invitationId) query = query.eq("invitation_id", invitationId);
  if (!includeHidden) query = query.eq("hidden", false);
  const { data } = await query;
  return (data ?? []).map((m: any) => ({
    id: m.id, invitationId: m.invitation_id, name: m.name, message: m.message,
    hidden: m.hidden, createdAt: m.created_at,
  }));
}

export async function getGiftConfirmations() {
  const supabase = await createClient();
  if (!supabase) return seedGiftConfirmations;
  const { data } = await supabase
    .from("gift_confirmations").select("*").order("created_at", { ascending: false });
  return (data ?? []).map((g: any) => ({
    id: g.id, invitationId: g.invitation_id, name: g.name, amount: g.amount,
    method: g.method, note: g.note ?? "", createdAt: g.created_at,
  }));
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function mapInvitationRow(row: any): Invitation {
  const couple = Array.isArray(row.invitation_couples) ? row.invitation_couples[0] : row.invitation_couples;
  const event = Array.isArray(row.invitation_events) ? row.invitation_events[0] : row.invitation_events;
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    slug: row.slug,
    theme: row.theme,
    accentColor: row.accent_color ?? "#b08d57",
    status: row.status,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    views: row.views ?? 0,
    couple: {
      brideName: couple?.bride_name ?? "",
      groomName: couple?.groom_name ?? "",
      brideParents: couple?.bride_parents ?? "",
      groomParents: couple?.groom_parents ?? "",
      loveStory: couple?.love_story ?? "",
      coverImage: couple?.cover_image_url ?? "",
    },
    event: {
      akadDate: event?.akad_date ?? "",
      akadTime: event?.akad_time ?? "",
      akadVenue: event?.akad_venue ?? "",
      receptionDate: event?.reception_date ?? "",
      receptionTime: event?.reception_time ?? "",
      receptionVenue: event?.reception_venue ?? "",
      mapsLink: event?.maps_link ?? "",
    },
    openingQuote: row.opening_quote ?? "",
    closingMessage: row.closing_message ?? "",
    hashtag: row.hashtag ?? "",
    livestreamLink: row.livestream_link ?? "",
    backgroundMusic: row.background_music_url ?? "",
    gallery: (row.invitation_gallery ?? [])
      .sort((a: any, b: any) => a.sort_order - b.sort_order)
      .map((g: any) => g.image_url),
    rsvpEnabled: row.rsvp_enabled ?? true,
    rsvpMaxGuests: row.rsvp_max_guests ?? 2,
    rsvpDeadline: row.rsvp_deadline ?? "",
    gifts: (row.gift_accounts ?? []).map((g: any) => ({
      id: g.id, bankName: g.bank_name, accountNumber: g.account_number,
      accountHolder: g.account_holder, walletName: g.wallet_name, walletNumber: g.wallet_number,
    })),
  };
}
