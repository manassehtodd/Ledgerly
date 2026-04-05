import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = [
  "#0d9488", // teal
  "#f87171", // red
  "#818cf8", // indigo
  "#fb923c", // orange
  "#34d399", // green
  "#f472b6", // pink
  "#facc15", // yellow
  "#60a5fa", // blue
  "#a78bfa", // purple
  "#94a3b8", // slate
];

function getCategoryBreakdown(transactions) {
  const map = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      if (!map[t.category]) map[t.category] = 0;
      map[t.category] += t.amount;
    });

  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0].payload;
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg px-3 py-2 text-[12px] shadow-sm">
      <p className="font-medium text-zinc-700 dark:text-zinc-300">{name}</p>
      <p className="text-zinc-500 dark:text-zinc-400">
        {new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(value)}
      </p>
    </div>
  );
};

const renderCustomLabel = ({ percent }) =>
  percent > 0.06 ? `${(percent * 100).toFixed(0)}%` : "";

export default function CategoryBreakdownChart() {
  const { transactions } = useApp();
  const data = useMemo(() => getCategoryBreakdown(transactions), [transactions]);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-100 dark:border-zinc-800 p-5">
      <div className="mb-4">
        <p className="text-[13px] font-semibold text-zinc-900 dark:text-white">Spending by Category</p>
        <p className="text-[11px] text-zinc-400 mt-0.5">Expenses breakdown — all time</p>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            label={renderCustomLabel}
            labelLine={false}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={7}
            wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}