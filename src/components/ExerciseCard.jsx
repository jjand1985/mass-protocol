export default function ExerciseCard({ ex, index, color, isOpen, isCompleted, onToggle, onCheck }) {
  return (
    <div className={`ex-card${isCompleted ? " completed" : ""}`} onClick={() => onToggle(index)}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px" }}>
        {/* Checkmark button */}
        <button
          className={`check-btn${isCompleted ? " checked" : ""}`}
          style={isCompleted ? { background: color, borderColor: color } : { borderColor: "#333" }}
          onClick={e => { e.stopPropagation(); onCheck(index); }}
          aria-label={isCompleted ? "Mark incomplete" : "Mark complete"}
        >
          {isCompleted ? "✓" : ""}
        </button>

        <div className="bebas" style={{ width: 26, height: 26, borderRadius: "50%", background: `${color}20`, color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>
          {index + 1}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="ex-name" style={{ fontSize: 14, fontWeight: 600, color: isCompleted ? "#666" : "#d0d0e0" }}>{ex.name}</div>
          <div style={{ fontSize: 11, color: "#555", marginTop: 2 }}>{ex.sets} sets · {ex.reps} reps · RPE {ex.rpe} · {ex.rest} rest</div>
        </div>

        <div style={{ fontSize: 16, color: "#444", transition: "transform 0.2s", transform: isOpen ? "rotate(180deg)" : "none", flexShrink: 0 }}>↓</div>
      </div>

      {isOpen && (
        <div style={{ borderTop: "1px solid #1a1a25", padding: "14px 16px" }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {[["SETS", ex.sets], ["REPS", ex.reps], ["RPE", ex.rpe], ["REST", ex.rest]].map(([l, v]) => (
              <div key={l} className="pill">
                <div className="bebas" style={{ fontSize: 14, color }}>{v}</div>
                <div style={{ fontSize: 10, color: "#555", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: "#888", lineHeight: 1.6, background: "#141420", borderRadius: 8, padding: "10px 12px", borderLeft: `2px solid ${color}`, marginBottom: 12 }}>
            💡 {ex.note}
          </div>
          <a
            href={ex.link}
            target="_blank"
            rel="noopener noreferrer"
            className="demo-btn"
            onClick={e => e.stopPropagation()}
          >
            ▶ Watch Exercise Demo
          </a>
        </div>
      )}
    </div>
  );
}
