// ─── Theme 5: Kaaba Minimal ────────────────────────────────────────────────
// Pure black · Kaaba silhouette with golden shimmer · edge calligraphy

// Corner calligraphy ornament (simplified SVG rub el hizb / arabesque)
function CornerOrnament({ rotate }: { rotate: string }) {
  return (
    <svg width="90" height="90" viewBox="0 0 90 90"
         style={{ transform: `rotate(${rotate})` }}>
      <path d="M0,0 Q30,0 30,30" fill="none" stroke="#8a6a00" strokeWidth="0.7" />
      <path d="M0,0 Q0,30 30,30" fill="none" stroke="#8a6a00" strokeWidth="0.7" />
      <path d="M5,0 Q25,5 30,25" fill="none" stroke="#8a6a00" strokeWidth="0.4" />
      <path d="M0,5 Q5,25 25,30" fill="none" stroke="#8a6a00" strokeWidth="0.4" />
      <circle cx="30" cy="30" r="3.5" fill="none" stroke="#8a6a00" strokeWidth="0.6" />
      <circle cx="30" cy="30" r="1.2" fill="#8a6a00" opacity="0.5" />
      {/* Arabic-style star */}
      <polygon
        points="8,8 10,14 16,14 11,18 13,24 8,20 3,24 5,18 0,14 6,14"
        fill="#8a6a00" opacity="0.35"
      />
    </svg>
  );
}

export function KaabaMinimal() {
  return (
    <>
      {/* ── Pure black background ─── */}
      <div style={{ position: "absolute", inset: 0, background: "#000000" }} />

      {/* ── Very subtle dark-grey vignette center ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(20,15,5,0.85) 0%, rgba(0,0,0,0.98) 70%)",
      }} />

      {/* ── Corner calligraphy ornaments ─── */}
      {[
        { style: { top: 0, left: 0 },      rotate: "0deg" },
        { style: { top: 0, right: 0 },     rotate: "90deg" },
        { style: { bottom: 0, left: 0 },   rotate: "270deg" },
        { style: { bottom: 0, right: 0 },  rotate: "180deg" },
      ].map((p, i) => (
        <div key={i} style={{
          position: "absolute", ...p.style,
          animation: "calligraphy-breathe 7s ease-in-out infinite",
          animationDelay: `${i * 1.75}s`,
        }}>
          <CornerOrnament rotate={p.rotate} />
        </div>
      ))}

      {/* ── Kaaba silhouette — centred ─── */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}>
        {/* Kaaba body */}
        <div style={{ position: "relative" }}>
          {/* Main cube — dark charcoal with very subtle border */}
          <div style={{
            width: "clamp(120px, 22vw, 240px)",
            height: "clamp(130px, 24vw, 260px)",
            background: "linear-gradient(160deg, #1a1a1a 0%, #111111 50%, #0a0a0a 100%)",
            border: "1px solid rgba(138,106,0,0.25)",
            borderRadius: "2px",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Golden Hizam (belt) band */}
            <div style={{
              position: "absolute",
              top: "30%",
              left: 0, right: 0,
              height: "clamp(8px, 1.5vw, 16px)",
              background: "linear-gradient(90deg, transparent 0%, rgba(138,106,0,0.12) 5%, rgba(201,168,76,0.55) 20%, rgba(240,208,128,0.80) 50%, rgba(201,168,76,0.55) 80%, rgba(138,106,0,0.12) 95%, transparent 100%)",
            }} />

            {/* Shimmer sweep on the hizam */}
            <div style={{
              position: "absolute",
              top: "30%",
              left: 0, right: 0,
              height: "clamp(8px, 1.5vw, 16px)",
              background: "linear-gradient(90deg, transparent 0%, rgba(255,220,100,0.8) 50%, transparent 100%)",
              backgroundSize: "200% 100%",
              animation: "kaaba-shimmer-sweep 4s ease-in-out infinite",
            }} />

            {/* Door of the Kaaba (Al-Bab) */}
            <div style={{
              position: "absolute",
              bottom: "12%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "clamp(18px, 3.5vw, 38px)",
              height: "clamp(30px, 5.5vw, 58px)",
              border: "1px solid rgba(201,168,76,0.55)",
              borderRadius: "clamp(9px, 1.8vw, 19px) clamp(9px, 1.8vw, 19px) 0 0",
              background: "rgba(201,168,76,0.08)",
            }} />

            {/* Kiswah texture — subtle diagonal lines */}
            <div style={{
              position: "absolute", inset: 0,
              backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.015) 8px, rgba(255,255,255,0.015) 9px)",
            }} />

            {/* Glint effect */}
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(135deg, rgba(255,220,80,0.08) 0%, transparent 40%, rgba(255,220,80,0.04) 100%)",
              animation: "kaaba-glint 8s ease-in-out infinite",
            }} />
          </div>

          {/* Ground shadow */}
          <div style={{
            position: "absolute",
            bottom: "-12px", left: "10%", right: "10%",
            height: "12px",
            background: "radial-gradient(ellipse at 50% 100%, rgba(138,106,0,0.18) 0%, transparent 70%)",
            borderRadius: "50%",
          }} />
        </div>

        {/* Ground platform */}
        <div style={{
          width: "clamp(160px, 30vw, 320px)",
          height: "clamp(4px, 0.8vw, 8px)",
          background: "linear-gradient(90deg, transparent 0%, rgba(138,106,0,0.3) 30%, rgba(138,106,0,0.3) 70%, transparent 100%)",
          marginTop: "2px",
          borderRadius: "1px",
        }} />
      </div>

      {/* ── Subtle top glow ─── */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "25%",
        background: "linear-gradient(to bottom, rgba(30,20,0,0.4) 0%, transparent 100%)",
      }} />
    </>
  );
}
