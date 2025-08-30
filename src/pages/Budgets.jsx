import { mockBudgets } from "../modules/data/mockData";
import { Progress } from "@radix-ui/react-progress";

export default function Budgets() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Budgets & Goals</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockBudgets.map((budget, i) => (
          <div
            key={i}
            className="p-6 rounded-xl shadow bg-white dark:bg-gray-800"
          >
            <h3 className="font-semibold">{budget.category}</h3>
            <p className="text-sm text-gray-500">
              ${budget.spent} of ${budget.limit}
            </p>
            <div className="mt-3 bg-gray-200 dark:bg-gray-700 h-3 rounded-lg overflow-hidden">
              <div
                className="h-3 bg-green-500"
                style={{ width: `${(budget.spent / budget.limit) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
