import { mockReports } from "../modules/data/mockData";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function Reports() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Reports & Analytics</h2>
      <div className="p-6 rounded-xl shadow bg-white dark:bg-gray-800">
        <h3 className="font-semibold mb-4">Monthly Cash Flow</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={mockReports}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="income" stroke="#10b981" />
            <Line type="monotone" dataKey="expenses" stroke="#ef4444" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
