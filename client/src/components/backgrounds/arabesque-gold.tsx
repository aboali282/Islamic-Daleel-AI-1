// ─── Theme 1: Arabesque Gold ───────────────────────────────────────────────
// Deep navy + slowly rotating golden geometric girih patterns

const ACCENTS = [
  { cx: 9,  cy: 16, r: 2.2, delay: "0s",   dur: "4s" },
  { cx: 91, cy: 13, r: 1.8, delay: "1.2s", dur: "5s" },
  { cx: 7,  cy: 83, r: 2,   delay: "2.1s", dur: "3.8s" },
  { cx: 93, cy: 80, r: 2.3, delay: "0.7s", dur: "4.5s" },
  { cx: 50, cy: 5,  r: 1.6, delay: "3s",   dur: "5.5s" },
  { cx: 50, cy: 95, r: 1.6, delay: "1.8s", dur: "4.2s" },
  { cx: 4,  cy: 50, r: 1.5, delay: "2.5s", dur: "3.5s" },
  { cx: 96, cy: 50, r: 1.5, delay: "0.3s", dur: "4.8s" },
  { cx: 22, cy: 30, r: 1.2, delay: "1.5s", dur: "6s" },
  { cx: 78, cy: 70, r: 1.2, delay: "2.8s", dur: "5.2s" },
];

// SVG girih tile path (96×96 unit — 8-pointed star lattice)
function GirihTile() {
  return (
    <pattern
      id="ag-girih"
      x="0" y="0"
      width="96" height="96"
      patternUnits="userSpaceOnUse"
    >
      <polygon
        points="48,4 55,34 78,18 64,40 92,40 68,52 80,76 54,62 48,92 42,62 16,76 28,52 4,40 32,40 18,18 41,34"
        fill="none" stroke="#c9a84c" strokeWidth="0.75"
      />
      <polygon
        points="48,24 60,29 66,40 62,52 52,58 44,58 34,52 30,40 36,29"
        fill="none" stroke="#c9a84c" strokeWidth="0.38"
      />
      <polygon points="0,0 10,20 20,10"   fill="none" stroke="#c9a84c" strokeWidth="0.42" />
      <polygon points="96,0 86,20 76,10"  fill="none" stroke="#c9a84c" strokeWidth="0.42" />
      <polygon points="0,96 10,76 20,86"  fill="none" stroke="#c9a84c" strokeWidth="0.42" />
      <polygon points="96,96 86,76 76,86" fill="none" stroke="#c9a84c" strokeWidth="0.42" />
      <line x1="48" y1="4"  x2="48" y2="0"  stroke="#c9a84c" strokeWidth="0.35" />
      <line x1="48" y1="92" x2="48" y2="96" stroke="#c9a84c" strokeWidth="0.35" />
      <line x1="4"  y1="40" x2="0"  y2="40" stroke="#c9a84c" strokeWidth="0.35" />
      <line x1="92" y1="40" x2="96" y2="40" stroke="#c9a84c" strokeWidth="0.35" />
    </pattern>
  );
}

export function ArabesqueGold() {
  return (
    <>
      {/* ── Base gradient ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(160deg, #0a1628 0%, #0d1e36 45%, #091422 100%)",
      }} />

      {/* ── Warm center glow ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 70% 60% at 50% 44%, rgba(201,168,76,0.10) 0%, transparent 70%)",
      }} />

      {/* ── Rotating pattern layer 1 (slow) ─── */}
      <div style={{
        position: "absolute",
        width: "165%", height: "165%",
        top: "50%", left: "50%",
        animation: "arabesque-rotate 130s linear infinite",
        willChange: "transform",
      }}>
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}
             className="arabesque-pulse-layer">
          <defs><GirihTile /></defs>
          <rect width="100%" height="100%" fill="url(#ag-girih)" />
        </svg>
      </div>

      {/* ── Counter-rotating pattern layer 2 (depth) ─── */}
      <div style={{
        position: "absolute",
        width: "170%", height: "170%",
        top: "50%", left: "50%",
        animation: "arabesque-rotate-rev 200s linear infinite",
        willChange: "transform",
        opacity: 0.6,
      }}>
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <pattern id="ag-girih2" x="0" y="0" width="48" height="48"
                     patternUnits="userSpaceOnUse">
              <polygon
                points="24,2 27.5,17 39,9 32,20 46,20 34,26 40,38 27,31 24,46 21,31 8,38 14,26 2,20 16,20 9,9 20.5,17"
                fill="none" stroke="#f0d080" strokeWidth="0.4"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ag-girih2)" />
        </svg>
      </div>

      {/* ── Corner ornament SVG ─── */}
      {[
        { top: 0, left: 0, rotate: "0deg" },
        { top: 0, right: 0, rotate: "90deg" },
        { bottom: 0, left: 0, rotate: "270deg" },
        { bottom: 0, right: 0, rotate: "180deg" },
      ].map((pos, i) => (
        <svg key={i} width="120" height="120" viewBox="0 0 120 120"
             style={{ position: "absolute", opacity: 0.18, transform: `rotate(${pos.rotate})`, ...pos }}>
          <path d="M0,0 Q40,0 40,40 Q40,0 80,0" fill="none" stroke="#c9a84c" strokeWidth="0.8" />
          <path d="M0,0 Q0,40 40,40 Q0,40 0,80" fill="none" stroke="#c9a84c" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="6" fill="none" stroke="#c9a84c" strokeWidth="0.7" />
          <circle cx="40" cy="0" r="3" fill="#c9a84c" opacity="0.5" />
          <circle cx="0" cy="40" r="3" fill="#c9a84c" opacity="0.5" />
          <polygon points="0,0 8,4 4,8 0,12 -4,8 -8,4" fill="#c9a84c" opacity="0.35" />
        </svg>
      ))}

      {/* ── Golden accent dots ─── */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {ACCENTS.map((a, i) => (
          <circle key={i} cx={`${a.cx}%`} cy={`${a.cy}%`} r={a.r}
            fill="#f0d080"
            style={{ animation: `arabesque-accent-twinkle ${a.dur} ${a.delay} ease-in-out infinite` }}
          />
        ))}
      </svg>

      {/* ── Central radial shimmer ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(circle 30% at 50% 50%, rgba(240,208,128,0.04) 0%, transparent 100%)",
        animation: "arabesque-center-pulse 8s ease-in-out infinite",
      }} />
    </>
  );
}
