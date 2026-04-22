const MEAL_TIMING = [
  ["Wake Up",      "30g protein immediately (eggs, Greek yogurt, shake)"],
  ["Pre-Workout",  "30–60g carbs + 30g protein, 1–2 hrs before"],
  ["Post-Workout", "40–50g protein within 2 hours of training"],
  ["Before Bed",   "30–40g casein protein (cottage cheese, casein shake)"],
];

export default function NutritionTab({ nutrition }) {
  return (
    <>
      <div className="bebas" style={{ fontSize: 20, color: "#f0f0f8", marginBottom: 4 }}>NUTRITION FRAMEWORK</div>
      <p style={{ fontSize: 12, color: "#555", marginBottom: 20 }}>Body recomposition requires precision. Protein is non-negotiable at every meal.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
        {nutrition.map(n => (
          <div key={n.label} className="card">
            <div style={{ fontSize: 10, color: "#555", fontWeight: 500, letterSpacing: "0.1em", marginBottom: 6 }}>{n.label.toUpperCase()}</div>
            <div className="bebas" style={{ fontSize: 20, color: n.color }}>{n.value}</div>
            <div style={{ fontSize: 11, color: "#666", marginTop: 4 }}>{n.detail}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ borderLeft: "2px solid #10b981" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#10b981", marginBottom: 10 }}>🥩 MEAL TIMING STRATEGY</div>
        {MEAL_TIMING.map(([t, d]) => (
          <div key={t} style={{ display: "flex", gap: 12, paddingBottom: 10, marginBottom: 10, borderBottom: "1px solid #1a1a25" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#10b981", minWidth: 90 }}>{t}</div>
            <div style={{ fontSize: 12, color: "#666", lineHeight: 1.5 }}>{d}</div>
          </div>
        ))}
      </div>
    </>
  );
}
