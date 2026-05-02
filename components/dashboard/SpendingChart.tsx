"use client";

import { useState } from "react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const DATA = {
  income: [5200, 6100, 5800, 7200, 6800, 8240],
  expenses: [2800, 3100, 2600, 3400, 2900, 3180],
};

const MAX = Math.max(...DATA.income, ...DATA.expenses);

export default function SpendingChart() {
  const [active, setActive] = useState<"income" | "expenses">("income");

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Financial Overview
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Last 6 months</p>
        </div>
        <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
          {(["income", "expenses"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={[
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize",
                active === tab
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700",
              ].join(" ")}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="flex items-end gap-3 h-40">
        {MONTHS.map((month, i) => {
          const value = DATA[active][i];
          const height = (value / MAX) * 100;
          const isLast = i === MONTHS.length - 1;

          return (
            <div
              key={month}
              className="flex-1 flex flex-col items-center gap-2 group"
            >
              <div className="relative w-full flex items-end" style={{ height: "120px" }}>
                {/* Tooltip */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                  ${value.toLocaleString()}
                </div>
                <div
                  className="w-full rounded-t-lg transition-all duration-500"
                  style={{
                    height: `${height}%`,
                    background: isLast
                      ? active === "income"
                        ? "linear-gradient(180deg, #1e40af, #3b82f6)"
                        : "linear-gradient(180deg, #dc2626, #f87171)"
                      : active === "income"
                      ? "#dbeafe"
                      : "#fee2e2",
                  }}
                />
              </div>
              <span className="text-xs text-slate-400">{month}</span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-700" />
          <span className="text-xs text-slate-500">Income</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-xs text-slate-500">Expenses</span>
        </div>
        <div className="ml-auto text-xs text-slate-400">
          Total:{" "}
          <span className="font-semibold text-slate-700">
            ${DATA[active].reduce((a, b) => a + b, 0).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
