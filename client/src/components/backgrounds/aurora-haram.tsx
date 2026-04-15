// ─── Theme 3: Aurora Haram ──────────────────────────────────────────────────
// Flowing aurora gradient — teal · deep purple · midnight blue

export function AuroraHaram() {
  return (
    <>
      {/* ── Animated base gradient ─── */}
      <div
        className="aurora-base"
        style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(-55deg, #0d3b4f, #1a0933, #0a1628, #0f2d48, #061222, #1a0639, #0d3b4f)",
          backgroundSize: "500% 500%",
          animation: "aurora-flow 18s ease-in-out infinite",
          willChange: "background-position",
        }}
      />

      {/* ── Wave layer 1 — teal sweep ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 120% 50% at 30% 60%, rgba(13,59,79,0.60) 0%, transparent 65%)",
        animation: "aurora-layer1 11s ease-in-out infinite",
        willChange: "transform",
      }} />

      {/* ── Wave layer 2 — purple sweep ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 110% 45% at 70% 40%, rgba(60,8,100,0.45) 0%, transparent 60%)",
        animation: "aurora-layer2 14s ease-in-out infinite",
        willChange: "transform",
      }} />

      {/* ── Wave layer 3 — blue shimmer ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 90% 40% at 50% 20%, rgba(10,30,80,0.5) 0%, transparent 65%)",
        animation: "aurora-layer3 9s ease-in-out infinite",
        willChange: "transform",
      }} />

      {/* ── Subtle horizontal scan lines for texture ─── */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.012) 3px, rgba(255,255,255,0.012) 4px)",
        pointerEvents: "none",
      }} />

      {/* ── Top vignette ─── */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "30%",
        background: "linear-gradient(to bottom, rgba(5,4,20,0.55) 0%, transparent 100%)",
      }} />

      {/* ── Bottom vignette ─── */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "25%",
        background: "linear-gradient(to top, rgba(5,4,20,0.65) 0%, transparent 100%)",
      }} />

      {/* ── Subtle golden centre orb ─── */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 35% 25% at 50% 50%, rgba(80,40,120,0.18) 0%, transparent 100%)",
        animation: "aurora-layer1 20s ease-in-out infinite reverse",
      }} />
    </>
  );
}
