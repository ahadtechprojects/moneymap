// src/pages/Dashboard.jsx
import { mockOverview, mockTransactions } from "../modules/data/mockData";
import OverviewCard from "../components/OverviewCard";
import ChartCard from "../components/ChartCard";
import TransactionTable from "../components/TransactionTable";

export default function Dashboard() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6 space-y-6">
      {/* Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockOverview.map((item, i) => (
          <OverviewCard key={i} {...item} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Cash Flow" type="line" />
        <ChartCard title="Spending by Category" type="pie" />
      </div>

      {/* Transactions */}
      <div className="w-full overflow-x-auto">
        <TransactionTable transactions={mockTransactions} />
      </div>
    </div>
  );
}
