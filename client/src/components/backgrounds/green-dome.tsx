// ─── Theme 6: Green Dome ───────────────────────────────────────────────────
// Dark forest green · ripple rings expanding from dome · Prophet's Mosque

// Ripple ring configs (staggered)
const RIPPLES = [
  { delay: "0s",   dur: "8s" },
  { delay: "2s",   dur: "8s" },
  { delay: "4s",   dur: "8s" },
  { delay: "6s",   dur: "8s" },
];

export function GreenDome() {
  return (
    <>
      {/* ── Base forest-green gradient ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, #050f07 0%, #0a1f0d 40%, #0d2e12 75%, #071508 100%)",
      }} />

      {/* ── Central soft green glow ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 70% 55% at 50% 62%, rgba(46,125,50,0.28) 0%, rgba(15,60,20,0.12) 50%, transparent 75%)",
      }} />

      {/* ── Subtle leaf/organic edge texture ─── */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(ellipse 5% 8% at 0% 25%, rgba(46,125,50,0.12) 0%, transparent 100%), radial-gradient(ellipse 6% 10% at 100% 30%, rgba(46,125,50,0.10) 0%, transparent 100%), radial-gradient(ellipse 8% 6% at 15% 80%, rgba(46,125,50,0.08) 0%, transparent 100%), radial-gradient(ellipse 7% 5% at 85% 75%, rgba(46,125,50,0.08) 0%, transparent 100%)",
      }} />

      {/* ── Ripple rings (positioned at dome location) ─── */}
      <div style={{
        position: "absolute",
        bottom: "14vh",
        left: "50%",
        width: "clamp(120px, 20vw, 220px)",
        height: "clamp(40px, 7vw, 80px)",
        pointerEvents: "none",
      }}>
        {RIPPLES.map((r, i) => (
          <div key={i} style={{
            position: "absolute",
            bottom: 0,
            left: 0, right: 0,
            height: "100%",
            borderRadius: "50%",
            border: "1px solid rgba(165,214,167,0.65)",
            animation: `dome-ripple ${r.dur} ${r.delay} ease-out infinite`,
            willChange: "transform, opacity",
          }} />
        ))}
      </div>

      {/* ── Green dome / Prophet's Mosque silhouette ─── */}
      <svg viewBox="0 0 1440 280" preserveAspectRatio="xMidYMax meet"
           style={{
             position: "absolute", bottom: 0, left: 0, right: 0,
             width: "100%", height: "38vh", maxHeight: "280px",
           }}>
        <defs>
          <radialGradient id="gd-glow" cx="50%" cy="0%" r="70%">
            <stop offset="0%" stopColor="#2e7d32" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2e7d32" stopOpacity="0" />
          </radialGradient>
          <filter id="gd-blur">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* Dome glow */}
        <ellipse cx="720" cy="200" rx="600" ry="160" fill="url(#gd-glow)" filter="url(#gd-blur)" />

        {/* Left slim minaret */}
        <rect x="180" y="60"  width="24" height="220" rx="2" fill="#071508" />
        <polygon points="180,60 192,22 204,60"   fill="#071508" />
        <rect x="175" y="105" width="34" height="7" rx="1" fill="#071508" />
        <line x1="192" y1="22" x2="192" y2="8" stroke="#071508" strokeWidth="4" />
        <ellipse cx="192" cy="5" rx="5" ry="3" fill="#a5d6a7" opacity="0.55" />

        {/* Inner left minaret */}
        <rect x="390" y="80"  width="28" height="200" rx="2" fill="#071508" />
        <polygon points="390,80 404,42 418,80"  fill="#071508" />
        <rect x="385" y="125" width="38" height="7" rx="1" fill="#071508" />
        <line x1="404" y1="42" x2="404" y2="28" stroke="#071508" strokeWidth="3" />
        <ellipse cx="404" cy="25" rx="5" ry="3" fill="#a5d6a7" opacity="0.5" />

        {/* Left side structure */}
        <rect x="470" y="175" width="120" height="105" rx="2" fill="#071508" />
        <path d="M470,175 Q530,130 590,175" fill="#071508" />

        {/* ── Central Green Dome (Prophet's Mosque) ─── */}
        <rect x="560" y="170" width="320" height="110" rx="3" fill="#071508" />
        {/* The iconic green dome — onion/ogive shape */}
        <path d="M640,170 Q660,110 720,72 Q780,110 800,170" fill="#0d4a12" />
        {/* Dome glow outline */}
        <path d="M640,170 Q660,110 720,72 Q780,110 800,170"
              fill="none" stroke="#a5d6a7" strokeWidth="1.2" opacity="0.35"
              className="gd-dome-glow-anim" />
        {/* Inner dome structure */}
        <rect x="660" y="170" width="120" height="40" rx="1" fill="#0a3d10" />
        {/* Drum below dome */}
        <rect x="650" y="145" width="140" height="28" rx="2" fill="#0a3d10" />
        <rect x="650" y="145" width="140" height="28" rx="2"
              fill="none" stroke="#a5d6a7" strokeWidth="0.6" opacity="0.2" />
        {/* Finial */}
        <line x1="720" y1="72" x2="720" y2="52" stroke="#0d4a12" strokeWidth="4" />
        <ellipse cx="720" cy="49" rx="6" ry="3.5" fill="#a5d6a7" opacity="0.65" />

        {/* Arched windows on central building */}
        <path d="M610,280 L610,228 Q630,210 650,228 L650,280" fill="#06100a" />
        <path d="M790,280 L790,228 Q810,210 830,228 L830,280" fill="#06100a" />
        <path d="M670,280 L670,215 Q720,185 770,215 L770,280" fill="#06100a" />

        {/* Right side structure */}
        <rect x="850" y="175" width="120" height="105" rx="2" fill="#071508" />
        <path d="M850,175 Q910,130 970,175" fill="#071508" />

        {/* Inner right minaret */}
        <rect x="1022" y="80"  width="28" height="200" rx="2" fill="#071508" />
        <polygon points="1022,80 1036,42 1050,80" fill="#071508" />
        <rect x="1017" y="125" width="38" height="7" rx="1" fill="#071508" />
        <line x1="1036" y1="42" x2="1036" y2="28" stroke="#071508" strokeWidth="3" />
        <ellipse cx="1036" cy="25" rx="5" ry="3" fill="#a5d6a7" opacity="0.5" />

        {/* Right slim minaret */}
        <rect x="1236" y="60"  width="24" height="220" rx="2" fill="#071508" />
        <polygon points="1236,60 1248,22 1260,60"  fill="#071508" />
        <rect x="1231" y="105" width="34" height="7" rx="1" fill="#071508" />
        <line x1="1248" y1="22" x2="1248" y2="8" stroke="#071508" strokeWidth="4" />
        <ellipse cx="1248" cy="5" rx="5" ry="3" fill="#a5d6a7" opacity="0.55" />

        {/* Ground base */}
        <rect x="0"   y="275" width="1440" height="5" fill="#071508" />
        <rect x="100" y="272" width="1240" height="4" rx="1" fill="#071508" />
        <line x1="160" y1="272" x2="1280" y2="272" stroke="#a5d6a7" strokeWidth="0.8" opacity="0.22" />
        {[300,450,600,720,840,990,1140].map((x) => (
          <circle key={x} cx={x} cy="272" r="1.8" fill="#a5d6a7" opacity="0.30" />
        ))}
      </svg>

      {/* ── Bottom vignette ─── */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "10vh",
        background: "linear-gradient(to top, #050f07 0%, transparent 100%)",
      }} />
    </>
  );
}
