const ACTIONS = [
  {
    label: "Send Money",
    color: "#1e40af",
    bg: "#dbeafe",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
  },
  {
    label: "Add Money",
    color: "#065f46",
    bg: "#d1fae5",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
  },
  {
    label: "Pay Bills",
    color: "#92400e",
    bg: "#fef3c7",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    label: "Request",
    color: "#5b21b6",
    bg: "#ede9fe",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 014-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 01-4 4H3" />
      </svg>
    ),
  },
];

export default function QuickActions() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100">
      <h2 className="text-sm font-semibold text-slate-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-3">
        {ACTIONS.map((action) => (
          <button
            key={action.label}
            className="flex flex-col items-center gap-2.5 p-4 rounded-xl transition-all hover:scale-105 active:scale-95 cursor-pointer"
            style={{ background: action.bg }}
          >
            <div style={{ color: action.color }}>{action.icon}</div>
            <span
              className="text-xs font-semibold"
              style={{ color: action.color }}
            >
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
