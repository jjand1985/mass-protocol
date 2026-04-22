export default function DaySelector({ days, activeDay, onSelectDay }) {
  return (
    <>
      <div className="bebas" style={{ fontSize: 20, color: "#f0f0f8", marginBottom: 14 }}>SELECT TRAINING DAY</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
        {days.map((d, i) => (
          <button
            key={i}
            className={`day-btn ${activeDay === i ? "active" : ""}`}
            style={activeDay === i ? { background: d.color, color: "#0a0a0f", borderColor: d.color } : {}}
            onClick={() => onSelectDay(i)}
          >
            {d.day} · {d.label}
          </button>
        ))}
      </div>
    </>
  );
}
