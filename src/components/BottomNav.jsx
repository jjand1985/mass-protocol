const TABS = [
  { id: "training",  icon: "🏋️", label: "Training" },
  { id: "science",   icon: "🔬", label: "Science" },
  { id: "nutrition", icon: "🥩", label: "Nutrition" },
  { id: "schedule",  icon: "📅", label: "Schedule" },
  { id: "journal",   icon: "📓", label: "Journal" },
];

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0f0f18", borderTop: "1px solid #1a1a25", display: "flex", paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
      {TABS.map(t => (
        <button
          key={t.id}
          className={`tab-btn ${activeTab === t.id ? "active" : ""}`}
          onClick={() => onTabChange(t.id)}
        >
          <div style={{ fontSize: 18, marginBottom: 2 }}>{t.icon}</div>
          {t.label}
        </button>
      ))}
    </div>
  );
}
