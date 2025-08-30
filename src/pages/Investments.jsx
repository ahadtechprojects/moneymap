import { mockInvestments } from "../modules/data/mockData";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function Investments() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Investments</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl shadow bg-white dark:bg-gray-800">
          <h3 className="font-semibold mb-4">Portfolio Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockInvestments}>
              <XAxis dataKey="asset" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="p-6 rounded-xl shadow bg-white dark:bg-gray-800">
          <h3 className="font-semibold mb-4">Holdings</h3>
          <ul className="space-y-2">
            {mockInvestments.map((inv, i) => (
              <li key={i} className="flex justify-between">
                <span>{inv.asset}</span>
                <span>${inv.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
