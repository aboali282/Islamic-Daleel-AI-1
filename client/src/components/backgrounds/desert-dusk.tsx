// ─── Theme 4: Desert Dusk ──────────────────────────────────────────────────
// Warm dark maroon + sand-dune silhouette + rising dust particles

const DUST = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: `${((i * 73.1 + 5) % 96).toFixed(2)}%`,
  startY: `${(55 + (i * 17.3) % 35).toFixed(2)}%`,
  size: [1.8, 1.2, 2.2, 0.9, 1.5, 2.0, 1.0, 1.6][i % 8],
  delay: `${((i * 0.7) % 9).toFixed(1)}s`,
  dur: `${(7 + (i % 6) * 1.2).toFixed(1)}s`,
}));

export function DesertDusk() {
  return (
    <>
      {/* ── Base warm gradient ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, #0d0500 0%, #1a0a00 30%, #2a1000 60%, #3d1c00 85%, #4a2200 100%)",
      }} />

      {/* ── Warm orange horizon glow ─── */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "60%",
        background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(196,124,43,0.25) 0%, rgba(120,60,10,0.12) 45%, transparent 70%)",
      }} />

      {/* ── Upper warm haze ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 60% 35% at 50% 30%, rgba(100,40,5,0.2) 0%, transparent 70%)",
      }} />

      {/* ── Rising dust particles ─── */}
      {DUST.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: p.x,
            top: p.startY,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: "50%",
            background: "rgba(196,124,43,0.65)",
            animation: `dust-rise ${p.dur} ${p.delay} ease-out infinite`,
            willChange: "transform, opacity",
          }}
        />
      ))}

      {/* ── Sand dune silhouette ─── */}
      <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax meet"
           style={{
             position: "absolute", bottom: 0, left: 0, right: 0,
             width: "100%", height: "38vh", maxHeight: "220px",
             animation: "dune-breathe 12s ease-in-out infinite",
           }}>
        <defs>
          <linearGradient id="dune-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2a1200" stopOpacity="1" />
            <stop offset="100%" stopColor="#1a0a00" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="dune-rim" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c47c2b" stopOpacity="0.30" />
            <stop offset="50%" stopColor="#c47c2b" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#c47c2b" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Back dune (lightest) */}
        <path
          d="M-50,220 Q120,80 340,140 Q580,200 720,100 Q900,20 1100,120 Q1280,200 1490,140 L1490,220 Z"
          fill="url(#dune-grad)" opacity="0.6"
        />
        {/* Mid dune */}
        <path
          d="M-50,220 Q80,110 250,160 Q450,210 600,130 Q760,60 960,140 Q1150,210 1300,165 Q1400,140 1490,170 L1490,220 Z"
          fill="url(#dune-grad)" opacity="0.8"
        />
        {/* Front dune (darkest) */}
        <path
          d="M-50,220 Q100,155 280,185 Q500,215 650,170 Q830,120 1000,175 Q1180,225 1350,190 Q1420,175 1490,195 L1490,220 Z"
          fill="#1a0a00"
        />
        {/* Golden rim light on front dune */}
        <path
          d="M-50,220 Q100,155 280,185 Q500,215 650,170 Q830,120 1000,175 Q1180,225 1350,190 Q1420,175 1490,195"
          fill="none" stroke="#c47c2b" strokeWidth="1.2" opacity="0.40"
        />
        {/* Sparkle dots on dune crest */}
        {[280, 400, 650, 750, 1000, 1100, 1350].map((x) => (
          <circle key={x} cx={x} cy={x < 500 ? 185 : x < 900 ? 170 : 190}
                  r="1.2" fill="#f0c060" opacity="0.5" />
        ))}
      </svg>

      {/* ── Bottom solid base ─── */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "6vh",
        background: "#1a0a00",
      }} />
    </>
  );
}
