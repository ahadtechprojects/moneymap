// src/components/ChartCard.jsx
import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart as RePieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const COLORS = ["#3b82f6", "#10b981", "#f97316", "#ef4444", "#8b5cf6"];

const DEFAULT_LINE = [
  { name: "Week 1", income: 1200, expense: 900 },
  { name: "Week 2", income: 1600, expense: 1100 },
  { name: "Week 3", income: 1400, expense: 1050 },
  { name: "Week 4", income: 1800, expense: 1250 },
];

const DEFAULT_PIE = [
  { name: "Groceries", value: 600 },
  { name: "Rent", value: 1200 },
  { name: "Transport", value: 250 },
  { name: "Entertainment", value: 150 },
];

const DEFAULT_BAR = [
  { name: "Jan", value: 2000 },
  { name: "Feb", value: 2400 },
  { name: "Mar", value: 2200 },
  { name: "Apr", value: 2600 },
];

export default function ChartCard({ title, type = "line", data = {} }) {
  const lineData = data.line || DEFAULT_LINE;
  const pieData = data.pie || DEFAULT_PIE;
  const barData = data.bar || DEFAULT_BAR;

  const PieCells = useMemo(
    () => pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />),
    [pieData]
  );

  return (
    <div className="p-4 sm:p-5 rounded-xl shadow-sm bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
      <div className="mb-2 sm:mb-3 flex items-center justify-between">
        <h3 className="text-base sm:text-lg font-medium">{title}</h3>
        <div className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400">
          Live (mock)
        </div>
      </div>

      <div className="h-56 sm:h-64 lg:h-72">
        {type === "line" && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData} margin={{ top: 6, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="income" name="Income" stroke={COLORS[0]} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="expense" name="Expense" stroke={COLORS[3]} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        )}

        {type === "pie" && (
          <ResponsiveContainer width="100%" height="100%">
            <RePieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="70%" label />
              {PieCells}
              <Tooltip />
            </RePieChart>
          </ResponsiveContainer>
        )}

        {type === "bar" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" name="Value" fill={COLORS[0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
