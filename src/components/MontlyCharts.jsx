import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function getMonthlyTrend(transactions) {
  const months = {};

  transactions.forEach((t) => {
    const date = new Date(t.date);
    const key = date.toLocaleDateString("en-NG", { month: "short", year: "numeric" });

    if (!months[key]) {
      months[key] = { month: key, Income: 0, Expenses: 0, Balance: 0 };
    }

    if (t.type === "income") months[key].Income += t.amount;
    else months[key].Expenses += t.amount;
  });

  // Compute balance per month
  return Object.values(months)
    .sort((a, b) => new Date(a.month) - new Date(b.month))
    .map((m) => ({ ...m, Balance: m.Income - m.Expenses }));
}

const fmtCompact = (n) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
    notation: "compact",
  }).format(n);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg px-3 py-2 text-[12px] shadow-sm">
      <p className="font-medium text-zinc-700 dark:text-zinc-300 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: {new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function MonthlyTrendChart() {
  const { transactions } = useApp();
  const data = useMemo(() => getMonthlyTrend(transactions), [transactions]);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl border h-84 border-zinc-100 dark:border-zinc-800 p-5">
      <div className="mb-4">
        <p className="text-[13px] font-semibold text-zinc-900 dark:text-white">Monthly Trend</p>
        <p className="text-[11px] text-zinc-400 mt-0.5">Income, expenses & net balance</p>
      </div>
      <ResponsiveContainer width="100%" height={230}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#a1a1aa" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={fmtCompact}
            tick={{ fontSize: 11, fill: "#a1a1aa" }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={7}
            wrapperStyle={{ fontSize: "11px", paddingTop: "12px" }}
          />
          <Line
            type="monotone"
            dataKey="Income"
            stroke="#0d9488"
            strokeWidth={2}
            dot={{ r: 4, fill: "#0d9488" }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="Expenses"
            stroke="#f87171"
            strokeWidth={2}
            dot={{ r: 4, fill: "#f87171" }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="Balance"
            stroke="#818cf8"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ r: 4, fill: "#818cf8" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}