export default function Header() {
  return (
    <div style={{ background: "linear-gradient(180deg,#0f0f1a,#0a0a0f)", borderBottom: "1px solid #1a1a25", padding: "env(safe-area-inset-top,16px) 20px 24px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -50, right: -50, width: 250, height: 250, background: "radial-gradient(circle,#f9731610 0%,transparent 70%)", pointerEvents: "none" }} />
      <div className="bebas" style={{ fontSize: 10, color: "#f97316", letterSpacing: "0.18em", marginBottom: 6 }}>SCIENCE-BASED · OPTIMIZED FOR 40+</div>
      <h1 className="bebas" style={{ fontSize: "clamp(36px,9vw,60px)", lineHeight: 0.95, color: "#f0f0f8" }}>
        MASS PROTOCOL<br /><span style={{ color: "#f97316" }}>2025 EDITION</span>
      </h1>
      <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
        {["5-Day Split", "RPE 7–9", "16–20 Sets/Muscle", "Deload Every 6 Wks"].map(t => (
          <span key={t} style={{ fontSize: 10, fontWeight: 500, padding: "3px 8px", borderRadius: 4, background: "#1a1a25", color: "#666", border: "1px solid #222" }}>{t}</span>
        ))}
      </div>
    </div>
  );
}
