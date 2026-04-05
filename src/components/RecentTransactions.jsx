import { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/transactions";

const fmt = (n) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);

const CATEGORY_ICONS = {
  Food: "🍽️",
  Transport: "🚗",
  Rent: "🏠",
  Utilities: "💡",
  Entertainment: "🎬",
  Health: "💊",
  Shopping: "🛍️",
  Education: "📚",
  Salary: "💼",
  Freelance: "💻",
};

export default function RecentTransactions() {
  const { transactions } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filtered = useMemo(() => {
    const sorted = [...transactions].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

    const byCat =
      selectedCategory === "all"
        ? sorted
        : sorted.filter((t) => t.category === selectedCategory);

    return byCat.slice(0, 5);
  }, [transactions, selectedCategory]);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-100 dark:border-zinc-800 p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[13px] font-semibold text-zinc-900 dark:text-white">Recent Transactions</p>
          <p className="text-[11px] text-zinc-400 mt-0.5">Last 5 entries</p>
        </div>

        {/* Category filter */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="text-[11px] text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Transaction list */}
      <div className="flex flex-col gap-1">
        {filtered.length === 0 ? (
          <p className="text-[12px] text-zinc-400 text-center py-8">No transactions found.</p>
        ) : (
          filtered.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between py-2.5 border-b border-zinc-50 dark:border-zinc-800 last:border-0"
            >
              {/* Left: icon + info */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-[14px]">
                  {CATEGORY_ICONS[t.category] ?? "💳"}
                </div>
                <div>
                  <p className="text-[12px] font-medium text-zinc-800 dark:text-zinc-200 leading-tight">
                    {t.description}
                  </p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">
                    {t.category} ·{" "}
                    {new Date(t.date).toLocaleDateString("en-NG", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* Right: amount */}
              <p
                className={`text-[13px] font-semibold ${
                  t.type === "income"
                    ? "text-teal-600 dark:text-teal-400"
                    : "text-red-500 dark:text-red-400"
                }`}
              >
                {t.type === "income" ? "+" : "-"}
                {fmt(t.amount)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}