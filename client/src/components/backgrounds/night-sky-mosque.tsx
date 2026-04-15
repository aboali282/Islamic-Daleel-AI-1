// ─── Theme 2: Night Sky & Mosque ───────────────────────────────────────────
// Deep dark sky · twinkling stars · crescent moon · mosque silhouette

const STARS = Array.from({ length: 95 }, (_, i) => {
  const φ = 137.50776405003785;
  return {
    id: i,
    cx: `${((i * φ) % 100).toFixed(3)}%`,
    cy: `${((i * 53.17) % 82).toFixed(3)}%`,
    r: [1.5, 0.6, 1.1, 0.4, 0.9, 1.3, 0.5, 0.8][i % 8],
    delay: `${((i * 0.618) % 6).toFixed(2)}s`,
    dur: `${(2.5 + (i % 5) * 0.55).toFixed(1)}s`,
    opacity: [0.95, 0.55, 0.82, 0.42, 0.72][i % 5],
  };
});

const DUST = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  cx: `${(28 + (i * 41.3) % 44).toFixed(2)}%`,
  cy: `${(8 + (i * 37.1) % 56).toFixed(2)}%`,
  delay: `${((i * 1.1) % 4).toFixed(1)}s`,
}));

export function NightSkyMosque() {
  return (
    <>
      {/* ── Base sky gradient ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #0c1d38 75%, #071322 100%)",
      }} />

      {/* ── Centre teal glow ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 55% at 50% 35%, rgba(13,59,79,0.55) 0%, transparent 70%)",
      }} />

      {/* ── Geometric pattern overlay ─── */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
           className="isb-geo-layer">
        <defs>
          <pattern id="ns-geo" x="0" y="0" width="96" height="96" patternUnits="userSpaceOnUse">
            <polygon
              points="48,4 55,34 78,18 64,40 92,40 68,52 80,76 54,62 48,92 42,62 16,76 28,52 4,40 32,40 18,18 41,34"
              fill="none" stroke="#c9a84c" strokeWidth="0.65"
            />
            <polygon
              points="48,22 61,27 68,38 65,51 54,58 42,58 31,51 28,38 35,27"
              fill="none" stroke="#c9a84c" strokeWidth="0.35"
            />
            <polygon points="0,0 10,20 20,10"   fill="none" stroke="#c9a84c" strokeWidth="0.40" />
            <polygon points="96,0 86,20 76,10"  fill="none" stroke="#c9a84c" strokeWidth="0.40" />
            <polygon points="0,96 10,76 20,86"  fill="none" stroke="#c9a84c" strokeWidth="0.40" />
            <polygon points="96,96 86,76 76,86" fill="none" stroke="#c9a84c" strokeWidth="0.40" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ns-geo)" className="isb-geo-animate" />
      </svg>

      {/* ── Stars ─── */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {STARS.map((s) => (
          <circle key={s.id} cx={s.cx} cy={s.cy} r={s.r} fill="#f0d080" opacity={s.opacity}
            style={{ animation: `isb-twinkle ${s.dur} ${s.delay} ease-in-out infinite` }}
          />
        ))}
        {DUST.map((d) => (
          <circle key={`d${d.id}`} cx={d.cx} cy={d.cy} r={0.35} fill="#c9a84c" opacity={0.5}
            style={{ animation: `isb-twinkle 4s ${d.delay} ease-in-out infinite` }}
          />
        ))}
      </svg>

      {/* ── Crescent moon + 4-pointed star ─── */}
      <div style={{
        position: "absolute", top: "6%", left: "50%",
        transform: "translateX(-50%)",
        filter: "drop-shadow(0 0 12px rgba(201,168,76,0.65)) drop-shadow(0 0 28px rgba(201,168,76,0.3))",
        animation: "isb-glow-pulse 4.5s ease-in-out infinite",
      }}>
        <svg width="72" height="72" viewBox="0 0 72 72">
          <circle cx="33" cy="37" r="23" fill="#c9a84c" />
          <circle cx="45" cy="31" r="19.5" fill="#050d1a" />
          <circle cx="33" cy="37" r="23" fill="none" stroke="#f0d080" strokeWidth="0.7" opacity="0.6" />
          <polygon points="60,21 63,27 70,21 63,15" fill="#c9a84c" />
          <polygon points="60,21 66,24 60,30 54,24" fill="#f0d080" opacity="0.8" />
          <circle cx="60" cy="21" r="1.6" fill="#f0d080" />
        </svg>
      </div>

      {/* ── Mosque silhouette ─── */}
      <svg viewBox="0 0 1440 310" preserveAspectRatio="xMidYMax meet"
           style={{
             position: "absolute", bottom: 0, left: 0, right: 0,
             width: "100%", height: "42vh", maxHeight: "310px",
           }}>
        <defs>
          <radialGradient id="ns-mglow" cx="50%" cy="0%" r="80%">
            <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
          </radialGradient>
          <filter id="ns-mblur">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <ellipse cx="720" cy="240" rx="700" ry="190" fill="url(#ns-mglow)" filter="url(#ns-mblur)" />

        {/* Far-left minaret */}
        <rect x="42"  y="112" width="28" height="198" rx="2" fill="#060c18" />
        <polygon points="42,112 56,62 70,112" fill="#060c18" />
        <rect x="36"  y="167" width="40" height="8"  rx="1" fill="#060c18" />
        <line x1="56" y1="62"  x2="56" y2="46" stroke="#060c18" strokeWidth="4" />
        <ellipse cx="56" cy="43" rx="5" ry="3" fill="#c9a84c" opacity="0.55" />

        {/* Left main minaret */}
        <rect x="250"  y="74"  width="38" height="236" rx="2" fill="#060c18" />
        <polygon points="250,74 269,16 288,74" fill="#060c18" />
        <rect x="243"  y="132" width="54" height="9"  rx="1" fill="#060c18" />
        <rect x="243"  y="187" width="54" height="9"  rx="1" fill="#060c18" />
        <line x1="269" y1="16"  x2="269" y2="-4" stroke="#060c18" strokeWidth="5" />
        <ellipse cx="269" cy="-7" rx="7" ry="4" fill="#c9a84c" opacity="0.65" />

        {/* Left secondary dome */}
        <rect x="370" y="200" width="148" height="110" rx="2" fill="#060c18" />
        <path d="M370,200 Q444,138 518,200" fill="#060c18" />
        <path d="M420,310 L420,252 Q444,227 468,252 L468,310" fill="#09101f" />

        {/* Central large dome */}
        <rect x="520" y="184" width="400" height="126" rx="3" fill="#060c18" />
        <path d="M520,184 Q720,20 920,184" fill="#060c18" />
        <path d="M520,184 Q720,20 920,184"
              fill="none" stroke="#c9a84c" strokeWidth="1.2" opacity="0.22"
              className="isb-dome-glow-anim" />
        <path d="M600,184 Q720,57 840,184"
              fill="none" stroke="#c9a84c" strokeWidth="0.8" opacity="0.12" />
        <line x1="720" y1="20"  x2="720" y2="-8" stroke="#060c18" strokeWidth="5" />
        <ellipse cx="720" cy="-11" rx="7" ry="4" fill="#c9a84c" opacity="0.65" />
        <circle  cx="720" cy="20" r="4"           fill="#c9a84c" opacity="0.35" />
        <path d="M657,310 L657,242 Q720,200 783,242 L783,310" fill="#09101f" />
        <path d="M555,310 L555,260 Q580,234 605,260 L605,310" fill="#09101f" />
        <path d="M835,310 L835,260 Q860,234 885,260 L885,310" fill="#09101f" />

        {/* Right secondary dome */}
        <rect x="922" y="200" width="148" height="110" rx="2" fill="#060c18" />
        <path d="M922,200 Q996,138 1070,200" fill="#060c18" />
        <path d="M972,310 L972,252 Q996,227 1020,252 L1020,310" fill="#09101f" />

        {/* Right main minaret */}
        <rect x="1152" y="74"  width="38" height="236" rx="2" fill="#060c18" />
        <polygon points="1152,74 1171,16 1190,74" fill="#060c18" />
        <rect x="1145" y="132" width="54" height="9"  rx="1" fill="#060c18" />
        <rect x="1145" y="187" width="54" height="9"  rx="1" fill="#060c18" />
        <line x1="1171" y1="16"  x2="1171" y2="-4" stroke="#060c18" strokeWidth="5" />
        <ellipse cx="1171" cy="-7" rx="7" ry="4" fill="#c9a84c" opacity="0.65" />

        {/* Far-right minaret */}
        <rect x="1370" y="112" width="28" height="198" rx="2" fill="#060c18" />
        <polygon points="1370,112 1384,62 1398,112" fill="#060c18" />
        <rect x="1364" y="167" width="40" height="8"  rx="1" fill="#060c18" />
        <line x1="1384" y1="62"  x2="1384" y2="46" stroke="#060c18" strokeWidth="4" />
        <ellipse cx="1384" cy="43" rx="5" ry="3" fill="#c9a84c" opacity="0.55" />

        {/* Base platform */}
        <rect x="0"   y="302" width="1440" height="8" fill="#060c18" />
        <rect x="120" y="296" width="1200" height="6" rx="1" fill="#060c18" />
        <line x1="240" y1="296" x2="1200" y2="296" stroke="#c9a84c" strokeWidth="0.9" opacity="0.28" />
        {[310,420,530,640,720,800,910,1020,1130].map((x) => (
          <circle key={x} cx={x} cy="296" r="2" fill="#c9a84c" opacity="0.35" />
        ))}
      </svg>

      {/* ── Bottom fade ─── */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "12vh",
        background: "linear-gradient(to top, #060c18 0%, transparent 100%)",
      }} />
    </>
  );
}
