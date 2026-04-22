export default function ScienceTab({ principles }) {
  return (
    <>
      <div className="bebas" style={{ fontSize: 20, color: "#f0f0f8", marginBottom: 4 }}>THE SCIENCE</div>
      <p style={{ fontSize: 12, color: "#555", marginBottom: 20 }}>Based on Schoenfeld (2010), Goto et al. (2019), Krieger (2009) meta-analyses</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
        {principles.map(p => (
          <div key={p.title} className="card">
            <div style={{ fontSize: 22, marginBottom: 8 }}>{p.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#d0d0e0", marginBottom: 4 }}>{p.title}</div>
            <div style={{ fontSize: 12, color: "#555", lineHeight: 1.6 }}>{p.desc}</div>
          </div>
        ))}
      </div>
      <div className="glow" />
      <div className="card" style={{ borderLeft: "2px solid #f97316" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#f97316", marginBottom: 8 }}>⚡ DELOAD PROTOCOL (Every 6 Weeks)</div>
        <div style={{ fontSize: 12, color: "#666", lineHeight: 1.7 }}>Drop volume by 50% and intensity to RPE 5–6 for one full week. This is not optional — at 40, deloads prevent accumulated joint fatigue, restore CNS function, and are where supercompensation occurs. You will return stronger.</div>
      </div>
    </>
  );
}
