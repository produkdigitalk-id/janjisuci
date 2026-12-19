"use client";

import { useEffect, useState } from "react";

function diff(target: string) {
  const ms = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor(ms / 3600000) % 24,
    minutes: Math.floor(ms / 60000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  };
}

export default function Countdown({ target, accent }: { target: string; accent: string }) {
  const [time, setTime] = useState(() => diff(target));
  useEffect(() => {
    const id = setInterval(() => setTime(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const units = [
    { value: time.days, label: "Hari" },
    { value: time.hours, label: "Jam" },
    { value: time.minutes, label: "Menit" },
    { value: time.seconds, label: "Detik" },
  ];
  return (
    <div className="flex justify-center gap-2.5 sm:gap-3">
      {units.map((u) => (
        <div key={u.label} className="w-[68px] rounded-2xl border px-2 py-3 text-center backdrop-blur"
          style={{ borderColor: `${accent}55`, background: `${accent}14` }}>
          <p className="font-serif text-2xl font-bold tabular-nums" style={{ color: accent }}>
            {String(u.value).padStart(2, "0")}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">{u.label}</p>
        </div>
      ))}
    </div>
  );
}
