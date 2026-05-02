const ACCOUNTS = [
  {
    type: "Checking",
    number: "•••• 4291",
    balance: "$12,430.50",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)",
    chip: "#fbbf24",
  },
  {
    type: "Savings",
    number: "•••• 8834",
    balance: "$8,920.00",
    gradient: "linear-gradient(135deg, #064e3b 0%, #065f46 100%)",
    chip: "#6ee7b7",
  },
  {
    type: "Investment",
    number: "•••• 2156",
    balance: "$3,212.50",
    gradient: "linear-gradient(135deg, #3b0764 0%, #5b21b6 100%)",
    chip: "#c4b5fd",
  },
];

export default function AccountCards() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-900">My Accounts</h2>
        <button className="text-xs text-blue-700 font-medium hover:text-blue-800 transition-colors">
          + Add account
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {ACCOUNTS.map((account) => (
          <div
            key={account.type}
            className="relative rounded-2xl p-5 overflow-hidden cursor-pointer group"
            style={{ background: account.gradient }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
              style={{ background: "white" }}
            />
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-wider">
                    {account.type}
                  </p>
                  <p className="text-white text-xl font-bold mt-1">
                    {account.balance}
                  </p>
                </div>
                {/* Chip */}
                <div
                  className="w-8 h-6 rounded"
                  style={{ background: account.chip, opacity: 0.8 }}
                />
              </div>
              <div className="flex justify-between items-center">
                <p className="text-white/60 text-xs font-mono tracking-widest">
                  {account.number}
                </p>
                <svg width="28" height="18" viewBox="0 0 38 24" fill="none">
                  <circle cx="15" cy="12" r="12" fill="white" fillOpacity="0.3" />
                  <circle cx="23" cy="12" r="12" fill="white" fillOpacity="0.3" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
