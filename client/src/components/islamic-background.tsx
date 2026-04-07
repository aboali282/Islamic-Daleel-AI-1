import { useTheme } from "@/components/theme-provider";

// ─── Deterministic star field (golden-angle distribution) ─────────────────────
const STARS = Array.from({ length: 90 }, (_, i) => {
  const φ = 137.50776405003785;
  return {
    id: i,
    cx: `${((i * φ) % 100).toFixed(3)}%`,
    cy: `${((i * 53.17) % 82).toFixed(3)}%`,
    r: [1.6, 0.6, 1.1, 0.4, 0.9, 1.3, 0.5, 0.8][i % 8],
    delay: `${((i * 0.618) % 6).toFixed(2)}s`,
    dur: `${(2.5 + (i % 5) * 0.6).toFixed(1)}s`,
    opacity: [0.95, 0.55, 0.80, 0.40, 0.70][i % 5],
  };
});

// ─── Tiny accent dots (denser cluster near center) ───────────────────────────
const DUST = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  cx: `${(30 + (i * 41.3) % 40).toFixed(2)}%`,
  cy: `${(10 + (i * 37.1) % 55).toFixed(2)}%`,
  r: 0.35,
  delay: `${((i * 1.1) % 4).toFixed(1)}s`,
}));

export function IslamicBackground() {
  const { theme } = useTheme();
  if (theme !== "dark") return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {/* ── 1. Base deep-navy gradient ───────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #08101f 0%, #0a1628 40%, #0c1d38 70%, #071322 100%)",
        }}
      />

      {/* ── 2. Central radial teal glow ─────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 55% at 50% 35%, rgba(13,59,79,0.55) 0%, rgba(10,22,40,0.1) 65%, transparent 100%)",
        }}
      />

      {/* ── 3. Subtle top-left corner glow ──────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 40% 30% at 0% 0%, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />

      {/* ── 4. Bottom golden haze (mosque glow prep) ────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "50%",
          background:
            "linear-gradient(to top, rgba(10,14,22,0.95) 0%, rgba(201,168,76,0.04) 50%, transparent 100%)",
        }}
      />

      {/* ── 5. Islamic geometric SVG pattern overlay ─────────────────────── */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        className="islamic-geo-layer"
      >
        <defs>
          {/* 8-pointed star / girih tile — 96×96 unit */}
          <pattern
            id="girihtile"
            x="0"
            y="0"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            {/* 8-pointed star */}
            <polygon
              points="48,4 55,34 78,18 64,40 92,40 68,52 80,76 54,62 48,92 42,62 16,76 28,52 4,40 32,40 18,18 41,34"
              fill="none"
              stroke="#c9a84c"
              strokeWidth="0.7"
            />
            {/* Inner octagon */}
            <polygon
              points="48,22 61,27 68,38 65,51 54,58 42,58 31,51 28,38 35,27"
              fill="none"
              stroke="#c9a84c"
              strokeWidth="0.4"
            />
            {/* Corner quarter-stars (tile seams) */}
            <polygon
              points="0,0 8,18 18,8"
              fill="none"
              stroke="#c9a84c"
              strokeWidth="0.45"
            />
            <polygon
              points="96,0 88,18 78,8"
              fill="none"
              stroke="#c9a84c"
              strokeWidth="0.45"
            />
            <polygon
              points="0,96 8,78 18,88"
              fill="none"
              stroke="#c9a84c"
              strokeWidth="0.45"
            />
            <polygon
              points="96,96 88,78 78,88"
              fill="none"
              stroke="#c9a84c"
              strokeWidth="0.45"
            />
            {/* Lattice lines */}
            <line x1="48" y1="4" x2="48" y2="0" stroke="#c9a84c" strokeWidth="0.35" />
            <line x1="48" y1="92" x2="48" y2="96" stroke="#c9a84c" strokeWidth="0.35" />
            <line x1="4" y1="40" x2="0" y2="40" stroke="#c9a84c" strokeWidth="0.35" />
            <line x1="92" y1="40" x2="96" y2="40" stroke="#c9a84c" strokeWidth="0.35" />
            {/* Diagonal connectors */}
            <line x1="18" y1="18" x2="0" y2="0" stroke="#c9a84c" strokeWidth="0.3" />
            <line x1="78" y1="18" x2="96" y2="0" stroke="#c9a84c" strokeWidth="0.3" />
            <line x1="18" y1="78" x2="0" y2="96" stroke="#c9a84c" strokeWidth="0.3" />
            <line x1="78" y1="78" x2="96" y2="96" stroke="#c9a84c" strokeWidth="0.3" />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#girihtile)"
          className="islamic-geo-animate"
        />
      </svg>

      {/* ── 6. Star field ────────────────────────────────────────────────── */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {STARS.map((s) => (
          <circle
            key={s.id}
            cx={s.cx}
            cy={s.cy}
            r={s.r}
            fill="#f0d080"
            opacity={s.opacity}
            style={{
              animation: `isb-twinkle ${s.dur} ${s.delay} ease-in-out infinite`,
            }}
          />
        ))}
        {DUST.map((d) => (
          <circle
            key={`d${d.id}`}
            cx={d.cx}
            cy={d.cy}
            r={d.r}
            fill="#c9a84c"
            opacity="0.5"
            style={{
              animation: `isb-twinkle 4s ${d.delay} ease-in-out infinite`,
            }}
          />
        ))}
      </svg>

      {/* ── 7. Crescent moon + 4-pointed star — top center ──────────────── */}
      <div
        style={{
          position: "absolute",
          top: "5%",
          left: "50%",
          transform: "translateX(-50%)",
          filter: "drop-shadow(0 0 12px rgba(201,168,76,0.65)) drop-shadow(0 0 24px rgba(201,168,76,0.3))",
          animation: "isb-glow-pulse 4s ease-in-out infinite",
        }}
      >
        <svg
          width="70"
          height="70"
          viewBox="0 0 70 70"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Crescent */}
          <circle cx="32" cy="36" r="22" fill="#c9a84c" />
          <circle cx="43" cy="30" r="18.5" fill="#0a1628" />
          {/* Glow ring on crescent */}
          <circle cx="32" cy="36" r="22" fill="none" stroke="#f0d080" strokeWidth="0.7" opacity="0.6" />

          {/* 4-pointed star (kite polygons) */}
          <polygon points="58,20 61,26 67,20 61,14" fill="#c9a84c" />
          <polygon points="58,20 64,23 58,29 52,23" fill="#f0d080" opacity="0.8" />
          <circle cx="58" cy="20" r="1.5" fill="#f0d080" />
        </svg>
      </div>

      {/* ── 8. Mosque silhouette — bottom ───────────────────────────────── */}
      <svg
        viewBox="0 0 1440 310"
        preserveAspectRatio="xMidYMax meet"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          width: "100%",
          height: "42vh",
          maxHeight: "310px",
        }}
      >
        <defs>
          <radialGradient id="mglow" cx="50%" cy="0%" r="80%">
            <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
          </radialGradient>
          <filter id="mblur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <clipPath id="mclip">
            <rect x="0" y="0" width="1440" height="310" />
          </clipPath>
        </defs>

        {/* Diffuse golden glow behind mosque */}
        <ellipse
          cx="720" cy="240" rx="680" ry="180"
          fill="url(#mglow)"
          filter="url(#mblur)"
        />

        {/* ─ Far-left minaret ─ */}
        <rect x="42"  y="110" width="28" height="200" rx="2" fill="#060c18" />
        <polygon points="42,110 56,60 70,110"                 fill="#060c18" />
        <rect x="36"  y="165" width="40" height="8"  rx="1"  fill="#060c18" />
        <line x1="56" y1="60" x2="56" y2="44" stroke="#060c18" strokeWidth="4" />
        <ellipse cx="56" cy="41" rx="5" ry="3"               fill="#c9a84c" opacity="0.55" />

        {/* ─ Left main minaret ─ */}
        <rect x="250"  y="72"  width="38" height="238" rx="2" fill="#060c18" />
        <polygon points="250,72 269,14 288,72"                 fill="#060c18" />
        <rect x="243"  y="130" width="54" height="9"  rx="1"  fill="#060c18" />
        <rect x="243"  y="185" width="54" height="9"  rx="1"  fill="#060c18" />
        <line x1="269" y1="14" x2="269" y2="-4" stroke="#060c18" strokeWidth="5" />
        <ellipse cx="269" cy="-7" rx="7" ry="4"               fill="#c9a84c" opacity="0.65" />

        {/* ─ Left secondary dome ─ */}
        <rect x="370"  y="200" width="148" height="110" rx="2" fill="#060c18" />
        <path d="M370,200 Q444,138 518,200" fill="#060c18" />
        {/* arch window */}
        <path d="M420,310 L420,250 Q444,225 468,250 L468,310" fill="#08101f" />

        {/* ─ Central large dome ─ */}
        <rect x="520"  y="182" width="400" height="128" rx="3" fill="#060c18" />
        <path d="M520,182 Q720,18 920,182"                      fill="#060c18" />
        {/* Dome golden outline glow */}
        <path d="M520,182 Q720,18 920,182"
              fill="none" stroke="#c9a84c" strokeWidth="1.2" opacity="0.22"
              className="isb-dome-glow" />
        {/* Inner decorative arch */}
        <path d="M600,182 Q720,55 840,182"
              fill="none" stroke="#c9a84c" strokeWidth="0.8" opacity="0.12" />
        {/* Dome finial */}
        <line x1="720" y1="18" x2="720" y2="-8" stroke="#060c18" strokeWidth="5" />
        <ellipse cx="720" cy="-11" rx="7" ry="4"               fill="#c9a84c" opacity="0.65" />
        <circle  cx="720" cy="18"  r="4"                        fill="#c9a84c" opacity="0.35" />
        {/* Main entrance arch */}
        <path d="M657,310 L657,240 Q720,198 783,240 L783,310"  fill="#08101f" />
        {/* Side arches */}
        <path d="M555,310 L555,258 Q580,232 605,258 L605,310"  fill="#08101f" />
        <path d="M835,310 L835,258 Q860,232 885,258 L885,310"  fill="#08101f" />

        {/* ─ Right secondary dome ─ */}
        <rect x="922"  y="200" width="148" height="110" rx="2" fill="#060c18" />
        <path d="M922,200 Q996,138 1070,200" fill="#060c18" />
        <path d="M972,310 L972,250 Q996,225 1020,250 L1020,310" fill="#08101f" />

        {/* ─ Right main minaret ─ */}
        <rect x="1152" y="72"  width="38" height="238" rx="2" fill="#060c18" />
        <polygon points="1152,72 1171,14 1190,72"              fill="#060c18" />
        <rect x="1145" y="130" width="54" height="9"  rx="1"  fill="#060c18" />
        <rect x="1145" y="185" width="54" height="9"  rx="1"  fill="#060c18" />
        <line x1="1171" y1="14" x2="1171" y2="-4" stroke="#060c18" strokeWidth="5" />
        <ellipse cx="1171" cy="-7" rx="7" ry="4"              fill="#c9a84c" opacity="0.65" />

        {/* ─ Far-right minaret ─ */}
        <rect x="1370" y="110" width="28" height="200" rx="2" fill="#060c18" />
        <polygon points="1370,110 1384,60 1398,110"            fill="#060c18" />
        <rect x="1364" y="165" width="40" height="8"  rx="1"  fill="#060c18" />
        <line x1="1384" y1="60" x2="1384" y2="44" stroke="#060c18" strokeWidth="4" />
        <ellipse cx="1384" cy="41" rx="5" ry="3"              fill="#c9a84c" opacity="0.55" />

        {/* ─ Connecting base platform ─ */}
        <rect x="0" y="300" width="1440" height="10" fill="#060c18" />
        <rect x="120" y="295" width="1200" height="8" rx="1" fill="#060c18" />

        {/* ─ Golden decorative roofline band ─ */}
        <line x1="240"  y1="295" x2="1200" y2="295"
              stroke="#c9a84c" strokeWidth="1" opacity="0.28" />
        {/* Small ornamental dots on band */}
        {[310,420,530,640,720,800,910,1020,1130].map((x) => (
          <circle key={x} cx={x} cy="295" r="2" fill="#c9a84c" opacity="0.35" />
        ))}
      </svg>

      {/* ── 9. Bottom vignette fade ──────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "12vh",
          background: "linear-gradient(to top, #060c18 0%, transparent 100%)",
        }}
      />
    </div>
  );
}
