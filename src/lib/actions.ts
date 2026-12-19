"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "./supabase/server";
import type { Invitation } from "./types";

export type ActionResult = { ok: boolean; message: string };

const demoOk = (message: string): ActionResult => ({ ok: true, message: `${message} (mode demo)` });

export async function submitRsvp(input: {
  invitationId: string; name: string; whatsapp: string;
  guestCount: number; status: string; message: string;
}): Promise<ActionResult> {
  if (!input.name.trim() || !input.whatsapp.trim())
    return { ok: false, message: "Nama dan nomor WhatsApp wajib diisi." };
  const supabase = await createClient();
  if (!supabase) return demoOk("Terima kasih, RSVP kamu tercatat.");
  const { error } = await supabase.from("rsvps").insert({
    invitation_id: input.invitationId,
    name: input.name, whatsapp: input.whatsapp,
    guest_count: input.guestCount, status: input.status, message: input.message,
  });
  return error
    ? { ok: false, message: "Gagal menyimpan RSVP, coba lagi ya." }
    : { ok: true, message: "Terima kasih, RSVP kamu tercatat." };
}

export async function submitGuestMessage(input: {
  invitationId: string; name: string; message: string;
}): Promise<ActionResult> {
  if (!input.name.trim() || !input.message.trim())
    return { ok: false, message: "Nama dan ucapan wajib diisi." };
  const supabase = await createClient();
  if (!supabase) return demoOk("Ucapanmu terkirim. Terima kasih!");
  const { error } = await supabase.from("guest_messages").insert({
    invitation_id: input.invitationId, name: input.name, message: input.message,
  });
  return error
    ? { ok: false, message: "Gagal mengirim ucapan, coba lagi ya." }
    : { ok: true, message: "Ucapanmu terkirim. Terima kasih!" };
}

export async function confirmGift(input: {
  invitationId: string; name: string; amount: number; method: string; note: string;
}): Promise<ActionResult> {
  if (!input.name.trim() || input.amount <= 0)
    return { ok: false, message: "Nama dan nominal wajib diisi dengan benar." };
  const supabase = await createClient();
  if (!supabase) return demoOk("Konfirmasi hadiah diterima. Terima kasih!");
  const { error } = await supabase.from("gift_confirmations").insert({
    invitation_id: input.invitationId, name: input.name,
    amount: input.amount, method: input.method, note: input.note,
  });
  return error
    ? { ok: false, message: "Gagal menyimpan konfirmasi, coba lagi ya." }
    : { ok: true, message: "Konfirmasi hadiah diterima. Terima kasih!" };
}

/** Simpan undangan dari builder (create / update) beserta couple, event, gallery. */
export async function saveInvitation(inv: Invitation): Promise<ActionResult> {
  const supabase = await createClient();
  if (!supabase) return demoOk("Undangan tersimpan.");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "Sesi berakhir, silakan login lagi." };

  const isNew = inv.id.startsWith("new-");
  const payload = {
    user_id: user.id,
    title: inv.title, slug: inv.slug, theme: inv.theme,
    accent_color: inv.accentColor, status: inv.status,
    published_at: inv.status === "published" ? new Date().toISOString() : null,
    opening_quote: inv.openingQuote, closing_message: inv.closingMessage,
    hashtag: inv.hashtag, livestream_link: inv.livestreamLink,
    background_music_url: inv.backgroundMusic,
    rsvp_enabled: inv.rsvpEnabled, rsvp_max_guests: inv.rsvpMaxGuests,
    rsvp_deadline: inv.rsvpDeadline || null,
  };

  const { data, error } = isNew
    ? await supabase.from("invitations").insert(payload).select("id").single()
    : await supabase.from("invitations").update(payload).eq("id", inv.id).select("id").single();
  if (error || !data)
    return { ok: false, message: error?.message ?? "Gagal menyimpan undangan." };

  const invitationId = data.id as string;
  await supabase.from("invitation_couples").upsert({
    invitation_id: invitationId,
    bride_name: inv.couple.brideName, groom_name: inv.couple.groomName,
    bride_parents: inv.couple.brideParents, groom_parents: inv.couple.groomParents,
    love_story: inv.couple.loveStory, cover_image_url: inv.couple.coverImage,
  });
  await supabase.from("invitation_events").upsert({
    invitation_id: invitationId,
    akad_date: inv.event.akadDate || null, akad_time: inv.event.akadTime,
    akad_venue: inv.event.akadVenue,
    reception_date: inv.event.receptionDate || null,
    reception_time: inv.event.receptionTime,
    reception_venue: inv.event.receptionVenue, maps_link: inv.event.mapsLink,
  });
  await supabase.from("invitation_gallery").delete().eq("invitation_id", invitationId);
  if (inv.gallery.length) {
    await supabase.from("invitation_gallery").insert(
      inv.gallery.map((url, i) => ({ invitation_id: invitationId, image_url: url, sort_order: i }))
    );
  }
  revalidatePath("/dashboard/invitations");
  revalidatePath(`/invite/${inv.slug}`);
  return { ok: true, message: "Undangan tersimpan." };
}

export async function duplicateInvitation(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  if (!supabase) return demoOk("Undangan berhasil diduplikat.");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "Sesi berakhir, silakan login lagi." };
  const { data: original } = await supabase
    .from("invitations").select("*").eq("id", id).eq("user_id", user.id).single();
  if (!original) return { ok: false, message: "Undangan tidak ditemukan." };
  const { id: _id, created_at: _c, published_at: _p, views: _v, ...rest } = original;
  const { error } = await supabase.from("invitations").insert({
    ...rest,
    title: `${original.title} (Salinan)`,
    slug: `${original.slug}-salinan-${Date.now().toString(36)}`,
    status: "draft", published_at: null, views: 0,
  });
  revalidatePath("/dashboard/invitations");
  return error ? { ok: false, message: error.message } : { ok: true, message: "Undangan berhasil diduplikat." };
}

export async function archiveInvitation(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  if (!supabase) return demoOk("Undangan diarsipkan.");
  const { error } = await supabase.from("invitations").update({ status: "archived" }).eq("id", id);
  revalidatePath("/dashboard/invitations");
  return error ? { ok: false, message: error.message } : { ok: true, message: "Undangan diarsipkan." };
}

export async function toggleGuestMessage(id: string, hidden: boolean): Promise<ActionResult> {
  const supabase = await createClient();
  if (!supabase) return demoOk(hidden ? "Ucapan disembunyikan." : "Ucapan ditampilkan lagi.");
  const { error } = await supabase.from("guest_messages").update({ hidden }).eq("id", id);
  revalidatePath("/dashboard/messages");
  return error ? { ok: false, message: error.message } : { ok: true, message: "Berhasil diperbarui." };
}
