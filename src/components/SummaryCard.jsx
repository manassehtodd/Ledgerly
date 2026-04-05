import { useMemo } from "react";
import { useApp } from "../context/AppContext";

const fmt = (n) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);

function getSummaryByMonth(transactions, year, month) {
  const filtered = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getFullYear() === year && d.getMonth() + 1 === month;
  });
  const income = filtered
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = filtered
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0;
  return { income, expense, balance, savingsRate };
}

function pctChange(current, previous) {
  if (previous === 0) return null;
  return ((current - previous) / previous) * 100;
}

function Card({ label, value, change, changeLabel, accentLeft = false }) {
  const isPositive = change === null ? null : change >= 0;

  return (
    <div
      className={`bg-white dark:bg-zinc-900 rounded-xl p-4 border border-zinc-100 dark:border-zinc-800 ${
        accentLeft ? "border-l-[3px] border-l-teal-500" : ""
      }`}
    >
      <p className="text-[11px] uppercase tracking-wide text-zinc-400 dark:text-zinc-500 mb-1">
        {label}
      </p>
      <p className="text-[20px] font-semibold text-zinc-900 dark:text-white leading-tight">
        {value}
      </p>
      {change !== null && (
        <p
          className={`text-[11px] mt-1.5 font-medium ${
            isPositive
              ? "text-teal-600 dark:text-teal-400"
              : "text-red-500 dark:text-red-400"
          }`}
        >
          {isPositive ? "↑" : "↓"} {Math.abs(change).toFixed(1)}% {changeLabel}
        </p>
      )}
    </div>
  );
}

export default function SummaryCards() {
  const { transactions } = useApp();

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1;
  const prevMonth = currentMonth === 1 ? 12 : currentMonth - 1;
  const prevYear = currentMonth === 1 ? currentYear - 1 : currentYear;

  const current = useMemo(
    () => getSummaryByMonth(transactions, currentYear, currentMonth),
    [transactions, currentYear, currentMonth]
  );

  const previous = useMemo(
    () => getSummaryByMonth(transactions, prevYear, prevMonth),
    [transactions, prevYear, prevMonth]
  );

  const cards = [
    {
      label: "Total Income",
      value: fmt(current.income),
      change: pctChange(current.income, previous.income),
      changeLabel: "vs last month",
      accentLeft: true,
    },
    {
      label: "Total Expenses",
      value: fmt(current.expense),
      // Flip sign: spending less = positive
      change:
        pctChange(current.expense, previous.expense) !== null
          ? -pctChange(current.expense, previous.expense)
          : null,
      changeLabel: "vs last month",
    },
    {
      label: "Net Balance",
      value: fmt(current.balance),
      change: pctChange(current.balance, Math.abs(previous.balance)),
      changeLabel: "vs last month",
    },
    {
      label: "Savings Rate",
      value: `${current.savingsRate.toFixed(1)}%`,
      change:
        previous.savingsRate > 0
          ? current.savingsRate - previous.savingsRate
          : null,
      changeLabel: "vs last month",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((card) => (
        <Card key={card.label} {...card} />
      ))}
    </div>
  );
}