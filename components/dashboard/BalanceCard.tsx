export default function BalanceCard() {
  return (
    <div
      className="relative rounded-2xl p-6 overflow-hidden h-full min-h-48"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #1e40af 100%)",
      }}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, #60a5fa 0%, transparent 50%), radial-gradient(circle at 20% 80%, #818cf8 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between gap-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-blue-300 text-xs font-medium uppercase tracking-wider">
              Total Balance
            </p>
            <p className="text-white text-4xl font-bold mt-1 tracking-tight">
              $24,563.00
            </p>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="flex items-center gap-1 text-emerald-400 text-xs font-medium">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="18 15 12 9 6 15" />
                </svg>
                +2.4%
              </span>
              <span className="text-blue-300 text-xs">vs last month</span>
            </div>
          </div>

          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.1)" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
            </svg>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Income", value: "$8,240", color: "#34d399", icon: "↑" },
            { label: "Expenses", value: "$3,180", color: "#f87171", icon: "↓" },
            { label: "Savings", value: "$5,060", color: "#60a5fa", icon: "◆" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-3"
              style={{ background: "rgba(255,255,255,0.07)" }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-xs" style={{ color: stat.color }}>
                  {stat.icon}
                </span>
                <span className="text-blue-300 text-xs">{stat.label}</span>
              </div>
              <p className="text-white text-sm font-bold">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
