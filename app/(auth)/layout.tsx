export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #1e40af 100%)" }}
      >
        {/* Background decoration */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 80%, #60a5fa 0%, transparent 50%), radial-gradient(circle at 80% 20%, #818cf8 0%, transparent 50%)",
          }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 22V12h6v10"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-white text-xl font-bold tracking-tight">
            Horizon
          </span>
        </div>

        {/* Center content */}
        <div className="relative z-10 space-y-8">
          {/* Decorative card mockup */}
          <div
            className="w-72 h-44 rounded-2xl p-6 flex flex-col justify-between"
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-200 text-xs font-medium uppercase tracking-wider">
                  Balance
                </p>
                <p className="text-white text-2xl font-bold mt-1">
                  $24,563.00
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-yellow-400 opacity-80" />
            </div>
            <div>
              <p className="text-blue-200 text-xs tracking-widest font-mono">
                •••• •••• •••• 4291
              </p>
              <div className="flex justify-between items-center mt-2">
                <p className="text-white text-sm font-medium">Alex Johnson</p>
                <p className="text-blue-200 text-xs">12/27</p>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex gap-6">
            {[
              { label: "Transactions", value: "1,240+" },
              { label: "Savings Rate", value: "18.4%" },
              { label: "Accounts", value: "3" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-white text-lg font-bold">{stat.value}</p>
                <p className="text-blue-300 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h2 className="text-white text-3xl font-bold leading-tight">
              Banking made
              <br />
              <span className="text-blue-300">simple & secure</span>
            </h2>
            <p className="text-blue-200 text-sm leading-relaxed max-w-xs">
              Manage all your accounts, track spending, and send money — all in
              one place.
            </p>
          </div>
        </div>

        {/* Bottom trust badges */}
        <div className="relative z-10 flex items-center gap-6">
          {[
            { icon: "🔒", text: "256-bit SSL" },
            { icon: "🏦", text: "FDIC Insured" },
            { icon: "⚡", text: "Instant transfers" },
          ].map((badge) => (
            <div key={badge.text} className="flex items-center gap-2">
              <span className="text-sm">{badge.icon}</span>
              <span className="text-blue-300 text-xs">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 bg-slate-50">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-slate-900 text-lg font-bold">Horizon</span>
        </div>

        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
