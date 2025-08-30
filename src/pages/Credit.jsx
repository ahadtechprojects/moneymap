import { mockCredit } from "../modules/data/mockData";

export default function Credit() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Credit Score & Loans</h2>
      <div className="p-6 rounded-xl shadow bg-white dark:bg-gray-800">
        <h3 className="font-semibold mb-2">Credit Score</h3>
        <p className="text-4xl font-bold text-green-500">{mockCredit.score}</p>
        <p className="text-sm text-gray-500">{mockCredit.rating}</p>
      </div>
      <div className="p-6 rounded-xl shadow bg-white dark:bg-gray-800">
        <h3 className="font-semibold mb-4">Loans</h3>
        <ul className="space-y-2">
          {mockCredit.loans.map((loan, i) => (
            <li key={i} className="flex justify-between">
              <span>{loan.type}</span>
              <span>${loan.balance}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
