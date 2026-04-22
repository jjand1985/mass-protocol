export default function ScheduleTab({ schedule }) {
  return (
    <>
      <div className="bebas" style={{ fontSize: 20, color: "#f0f0f8", marginBottom: 16 }}>WEEKLY SCHEDULE</div>
      <div style={{ background: "#0f0f18", border: "1px solid #1a1a25", borderRadius: 14, overflow: "hidden" }}>
        {schedule.map((row, i) => (
          <div key={row.d} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 18px", borderBottom: i < schedule.length - 1 ? "1px solid #1a1a25" : "none" }}>
            <div className="bebas" style={{ width: 88, fontSize: 12, color: "#555", flexShrink: 0 }}>{row.d}</div>
            <div style={{ width: 3, height: 30, borderRadius: 2, background: row.color, flexShrink: 0 }} />
            <div style={{ fontSize: 12, color: row.color === "#2a2a3a" ? "#555" : "#bbb", lineHeight: 1.4 }}>{row.plan}</div>
          </div>
        ))}
      </div>
      <div className="glow" />
      <div className="card">
        <div style={{ fontSize: 13, fontWeight: 600, color: "#f0f0f8", marginBottom: 10 }}>📊 PROGRESSIVE OVERLOAD TRACKER</div>
        <p style={{ fontSize: 12, color: "#666", lineHeight: 1.6 }}>
          Log each session. When you hit the <strong style={{ color: "#f97316" }}>top of the rep range</strong> on all sets with good form, add 2.5–5 lbs next session. This double-progression model is the #1 driver of long-term muscle gain.
        </p>
      </div>
    </>
  );
}
