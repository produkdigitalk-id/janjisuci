"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  CalendarHeart, Gift, Heart, MailOpen, MapPin, Music, Pause, Quote, Video,
} from "lucide-react";
import Countdown from "./Countdown";
import { GiftCard, GiftConfirmationForm, GuestMessageForm, RSVPForm } from "./forms";
import { getTheme } from "@/lib/themes";
import type { GuestMessage, Invitation } from "@/lib/types";
import { formatDateID, initials } from "@/lib/utils";

export default function InvitationView({
  invitation, guestName, messages,
}: {
  invitation: Invitation;
  guestName: string;
  messages: GuestMessage[];
}) {
  const theme = getTheme(invitation.theme);
  const accent = invitation.accentColor || theme.colors.accent;
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const brideShort = invitation.couple.brideName.split(" ")[0];
  const groomShort = invitation.couple.groomName.split(" ")[0];
  const mainDate = invitation.event.receptionDate || invitation.event.akadDate;

  function openInvitation() {
    setOpened(true);
    if (invitation.backgroundMusic && audioRef.current) {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => undefined);
    }
    requestAnimationFrame(() =>
      document.getElementById("isi-undangan")?.scrollIntoView({ behavior: "smooth" })
    );
  }

  function toggleMusic() {
    if (!audioRef.current) return;
    if (playing) audioRef.current.pause();
    else audioRef.current.play().catch(() => undefined);
    setPlaying(!playing);
  }

  const sectionTitle = (eyebrow: string, title: string) => (
    <div className="mb-8 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.35em]" style={{ color: accent }}>{eyebrow}</p>
      <h2 className={`mt-2 text-4xl font-bold ${theme.headingClass}`}>{title}</h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-2" style={{ color: accent }}>
        <span className="h-px w-10" style={{ background: accent }} />
        <Heart size={14} fill="currentColor" />
        <span className="h-px w-10" style={{ background: accent }} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: theme.colors.bg, color: theme.colors.text }}>
      {invitation.backgroundMusic && (
        <audio ref={audioRef} src={invitation.backgroundMusic} loop preload="none" />
      )}
      {invitation.backgroundMusic && opened && (
        <button onClick={toggleMusic} aria-label="Musik latar"
          className="fixed bottom-5 right-5 z-40 rounded-full p-3.5 text-white shadow-soft"
          style={{ background: accent }}>
          {playing ? <Pause size={18} /> : <Music size={18} />}
        </button>
      )}

      {/* OPENING COVER */}
      <header className={`relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16 text-center ${theme.heroClass}`}>
        {invitation.couple.coverImage && (
          <>
            <Image src={invitation.couple.coverImage} alt={`${brideShort} & ${groomShort}`}
              fill priority className="object-cover opacity-35" sizes="100vw" />
            <div className="absolute inset-0" style={{
              background: `linear-gradient(180deg, ${theme.colors.bg}99, ${theme.colors.bg} 88%)`,
            }} />
          </>
        )}
        <div className="relative max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.4em]" style={{ color: accent }}>
            The Wedding Of
          </p>
          <h1 className="mt-5 font-script text-6xl leading-tight sm:text-7xl" style={{ color: accent }}>
            {brideShort} &amp; {groomShort}
          </h1>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.3em]" style={{ color: theme.colors.muted }}>
            {mainDate ? formatDateID(mainDate) : ""}
          </p>
          <div className="mx-auto mt-10 max-w-sm rounded-3xl border p-6 backdrop-blur"
            style={{ borderColor: `${accent}44`, background: `${theme.colors.surface}cc` }}>
            <p className="text-sm" style={{ color: theme.colors.muted }}>Kepada Yth.</p>
            <p className="mt-1 font-serif text-2xl font-bold">{guestName || "Bapak/Ibu/Saudara/i"}</p>
            <p className="mt-1 text-xs" style={{ color: theme.colors.muted }}>di tempat</p>
            <button onClick={openInvitation}
              className="mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:opacity-90"
              style={{ background: accent }}>
              <MailOpen size={16} /> Buka Undangan
            </button>
          </div>
        </div>
      </header>

      <main id="isi-undangan" className={opened ? "" : "hidden"}>
        {/* OPENING QUOTE + COUPLE */}
        <section className="mx-auto max-w-2xl px-6 py-20 text-center">
          {invitation.openingQuote && (
            <>
              <Quote className="mx-auto" size={26} style={{ color: accent }} />
              <p className="mt-4 font-serif text-xl italic leading-relaxed">{invitation.openingQuote}</p>
            </>
          )}
          <p className="mt-12 text-sm leading-relaxed" style={{ color: theme.colors.muted }}>
            Assalamu&apos;alaikum Warahmatullahi Wabarakatuh.
            <br />
            Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan
            pernikahan putra-putri kami:
          </p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {[
              { name: invitation.couple.brideName, parents: invitation.couple.brideParents },
              { name: invitation.couple.groomName, parents: invitation.couple.groomParents },
            ].map((person) => (
              <div key={person.name}>
                <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 font-script text-3xl"
                  style={{ borderColor: accent, color: accent, background: theme.colors.surface }}>
                  {initials(person.name)}
                </span>
                <h3 className={`mt-4 text-2xl font-bold ${theme.headingClass}`}>{person.name}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: theme.colors.muted }}>
                  {person.parents}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-10 font-script text-4xl" style={{ color: accent }}>&amp;</p>
        </section>

        {/* COUNTDOWN */}
        {mainDate && (
          <section className="px-6 py-14 text-center" style={{ background: theme.colors.surface }}>
            {sectionTitle("Menghitung Hari", "Save The Date")}
            <Countdown target={`${mainDate}T08:00:00+07:00`} accent={accent} />
            {invitation.hashtag && (
              <p className="mt-6 text-sm font-semibold" style={{ color: accent }}>{invitation.hashtag}</p>
            )}
          </section>
        )}

        {/* LOVE STORY */}
        {invitation.couple.loveStory && (
          <section className="mx-auto max-w-2xl px-6 py-20 text-center">
            {sectionTitle("Kisah Kami", "Love Story")}
            <p className="font-serif text-lg leading-loose">{invitation.couple.loveStory}</p>
          </section>
        )}

        {/* EVENT DETAILS + MAPS */}
        <section className="px-6 py-20" style={{ background: theme.colors.surface }}>
          <div className="mx-auto max-w-3xl">
            {sectionTitle("Waktu & Tempat", "Detail Acara")}
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { title: "Akad Nikah", date: invitation.event.akadDate, time: invitation.event.akadTime, venue: invitation.event.akadVenue },
                { title: "Resepsi", date: invitation.event.receptionDate, time: invitation.event.receptionTime, venue: invitation.event.receptionVenue },
              ].map((event) => (
                <article key={event.title} className="rounded-3xl border p-7 text-center"
                  style={{ borderColor: `${accent}44` }}>
                  <CalendarHeart className="mx-auto" size={28} style={{ color: accent }} />
                  <h3 className={`mt-3 text-2xl font-bold ${theme.headingClass}`}>{event.title}</h3>
                  <p className="mt-3 font-semibold">{event.date ? formatDateID(event.date) : "-"}</p>
                  <p className="text-sm" style={{ color: theme.colors.muted }}>{event.time}</p>
                  <p className="mt-3 inline-flex items-start gap-1.5 text-sm" style={{ color: theme.colors.muted }}>
                    <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: accent }} /> {event.venue}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {invitation.event.mapsLink && (
                <a href={invitation.event.mapsLink} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                  style={{ background: accent }}>
                  <MapPin size={15} /> Buka Google Maps
                </a>
              )}
              {invitation.livestreamLink && (
                <a href={invitation.livestreamLink} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold"
                  style={{ borderColor: accent, color: accent }}>
                  <Video size={15} /> Tonton Livestream
                </a>
              )}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        {invitation.gallery.length > 0 && (
          <section className="mx-auto max-w-4xl px-6 py-20">
            {sectionTitle("Momen Kami", "Galeri")}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {invitation.gallery.map((url, i) => (
                <div key={`${url}-${i}`} className={`relative overflow-hidden rounded-3xl ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
                  <Image src={url} alt={`Galeri ${brideShort} & ${groomShort} ${i + 1}`}
                    width={800} height={800}
                    className={`w-full object-cover transition duration-500 hover:scale-105 ${i === 0 ? "h-full min-h-[280px]" : "h-44"}`}
                    sizes="(max-width: 640px) 50vw, 33vw" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* RSVP */}
        {invitation.rsvpEnabled && (
          <section className="px-6 py-20" style={{ background: theme.colors.surface }}>
            <div className="mx-auto max-w-lg">
              {sectionTitle("Konfirmasi Kehadiran", "RSVP")}
              <p className="-mt-3 mb-8 text-center text-sm" style={{ color: theme.colors.muted }}>
                Mohon konfirmasi sebelum{" "}
                {invitation.rsvpDeadline ? formatDateID(invitation.rsvpDeadline) : "hari acara"}.
              </p>
              <div className="rounded-3xl border p-6" style={{ borderColor: `${accent}33`, background: theme.colors.bg }}>
                <RSVPForm invitationId={invitation.id} maxGuests={invitation.rsvpMaxGuests} accent={accent} />
              </div>
            </div>
          </section>
        )}

        {/* GUEST MESSAGES */}
        <section className="mx-auto max-w-2xl px-6 py-20">
          {sectionTitle("Ucapan & Doa", "Buku Tamu")}
          <div className="rounded-3xl border p-6" style={{ borderColor: `${accent}33`, background: theme.colors.surface }}>
            <GuestMessageForm invitationId={invitation.id} accent={accent} />
          </div>
          <div className="mt-8 space-y-4">
            {messages.map((m) => (
              <article key={m.id} className="flex gap-3.5 rounded-3xl border p-5 text-left"
                style={{ borderColor: `${accent}26`, background: theme.colors.surface }}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-serif font-bold"
                  style={{ background: `${accent}1f`, color: accent }}>
                  {initials(m.name)}
                </span>
                <div>
                  <p className="font-bold">{m.name}</p>
                  <p className="mt-1 text-sm leading-relaxed" style={{ color: theme.colors.muted }}>{m.message}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* DIGITAL GIFT */}
        {invitation.gifts.length > 0 && (
          <section className="px-6 py-20" style={{ background: theme.colors.surface }}>
            <div className="mx-auto max-w-2xl">
              {sectionTitle("Tanda Kasih", "Amplop Digital")}
              <p className="-mt-3 mb-8 text-center text-sm leading-relaxed" style={{ color: theme.colors.muted }}>
                Doa restu Bapak/Ibu/Saudara/i adalah hadiah terindah. Namun bila berkenan
                memberikan tanda kasih, kami sediakan amplop digital berikut.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {invitation.gifts.map((gift) => (
                  <GiftCard key={gift.id} gift={gift} accent={accent} />
                ))}
              </div>
              <div className="mt-6 rounded-3xl border p-6" style={{ borderColor: `${accent}33`, background: theme.colors.bg }}>
                <GiftConfirmationForm invitationId={invitation.id} accent={accent} />
              </div>
            </div>
          </section>
        )}

        {/* CLOSING */}
        <footer className="mx-auto max-w-2xl px-6 py-20 text-center">
          <Gift className="mx-auto hidden" />
          <p className="text-sm leading-loose" style={{ color: theme.colors.muted }}>
            {invitation.closingMessage}
          </p>
          <p className="mt-8 text-sm" style={{ color: theme.colors.muted }}>Kami yang berbahagia,</p>
          <p className="mt-3 font-script text-5xl" style={{ color: accent }}>
            {brideShort} &amp; {groomShort}
          </p>
          <p className="mt-10 text-[11px] uppercase tracking-[0.3em]" style={{ color: theme.colors.muted }}>
            Dibuat dengan <Heart size={11} className="inline" fill="currentColor" /> JanjiSuci
          </p>
        </footer>
      </main>
    </div>
  );
}
