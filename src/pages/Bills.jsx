import { mockBills } from "../modules/data/mockData";

export default function Bills() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Upcoming Bills</h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-700">
            <th className="p-3">Name</th>
            <th className="p-3">Amount</th>
            <th className="p-3">Due Date</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {mockBills.map((bill, i) => (
            <tr
              key={i}
              className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <td className="p-3">{bill.name}</td>
              <td className="p-3">${bill.amount}</td>
              <td className="p-3">{bill.due}</td>
              <td className="p-3">
                <span
                  className={`px-3 py-1 rounded-lg text-xs ${
                    bill.paid
                      ? "bg-green-200 text-green-800"
                      : "bg-red-200 text-red-800"
                  }`}
                >
                  {bill.paid ? "Paid" : "Pending"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
