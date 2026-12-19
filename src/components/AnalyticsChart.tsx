/** Grafik batang sederhana (SVG) — tanpa dependensi chart eksternal. */
export default function AnalyticsChart({ data }: {
  data: Array<{ label: string; views: number; rsvps: number }>;
}) {
  const max = Math.max(...data.map((d) => d.views), 1);
  const width = 720, height = 240, pad = 28;
  const step = (width - pad * 2) / data.length;
  const barW = Math.min(26, step * 0.55);

  return (
    <div>
      <div className="mb-3 flex gap-5 text-xs font-semibold text-stone-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-gold" /> Kunjungan
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-sage" /> RSVP masuk
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label="Grafik kunjungan undangan">
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line key={f} x1={pad} x2={width - pad}
            y1={height - 30 - f * (height - 60)} y2={height - 30 - f * (height - 60)}
            stroke="#e7ddd0" strokeDasharray="4 4" />
        ))}
        {data.map((d, i) => {
          const x = pad + i * step + (step - barW) / 2;
          const hViews = (d.views / max) * (height - 60);
          const hRsvp = (d.rsvps / max) * (height - 60);
          return (
            <g key={d.label}>
              <rect x={x} y={height - 30 - hViews} width={barW} height={hViews} rx={4} fill="#b08d57" opacity={0.9}>
                <title>{`${d.label}: ${d.views} kunjungan`}</title>
              </rect>
              <rect x={x + barW * 0.25} y={height - 30 - hRsvp} width={barW * 0.5} height={hRsvp} rx={3} fill="#7d8c74">
                <title>{`${d.label}: ${d.rsvps} RSVP`}</title>
              </rect>
              <text x={x + barW / 2} y={height - 12} textAnchor="middle" fontSize={10} fill="#a89a86">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
