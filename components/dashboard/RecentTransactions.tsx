const TRANSACTIONS = [
  {
    id: 1,
    name: "Netflix",
    category: "Entertainment",
    date: "May 2",
    amount: -15.99,
    icon: "🎬",
    color: "#fee2e2",
  },
  {
    id: 2,
    name: "Salary Deposit",
    category: "Income",
    date: "May 1",
    amount: 4200.0,
    icon: "💼",
    color: "#d1fae5",
  },
  {
    id: 3,
    name: "Whole Foods",
    category: "Groceries",
    date: "Apr 30",
    amount: -87.43,
    icon: "🛒",
    color: "#fef3c7",
  },
  {
    id: 4,
    name: "Uber",
    category: "Transport",
    date: "Apr 29",
    amount: -12.5,
    icon: "🚗",
    color: "#ede9fe",
  },
  {
    id: 5,
    name: "Freelance Payment",
    category: "Income",
    date: "Apr 28",
    amount: 850.0,
    icon: "💻",
    color: "#d1fae5",
  },
  {
    id: 6,
    name: "Electric Bill",
    category: "Utilities",
    date: "Apr 27",
    amount: -94.0,
    icon: "⚡",
    color: "#fef3c7",
  },
];

export default function RecentTransactions() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Recent Transactions
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Last 7 days</p>
        </div>
        <button className="text-xs text-blue-700 font-medium hover:text-blue-800 transition-colors">
          View all
        </button>
      </div>

      <div className="space-y-3">
        {TRANSACTIONS.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {/* Icon */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
              style={{ background: tx.color }}
            >
              {tx.icon}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">
                {tx.name}
              </p>
              <p className="text-xs text-slate-400 truncate">
                {tx.category} · {tx.date}
              </p>
            </div>

            {/* Amount */}
            <span
              className={[
                "text-sm font-semibold shrink-0",
                tx.amount > 0 ? "text-emerald-600" : "text-slate-700",
              ].join(" ")}
            >
              {tx.amount > 0 ? "+" : ""}
              {tx.amount.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
