import { mockAccounts } from "../modules/data/mockData";

export default function Accounts() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Accounts</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockAccounts.map((acc, i) => (
          <div
            key={i}
            className="p-6 rounded-xl shadow bg-white dark:bg-gray-800"
          >
            <h3 className="font-semibold text-lg">{acc.bank}</h3>
            <p className="text-sm text-gray-500">{acc.type}</p>
            <p className="text-xl mt-2 font-bold">{acc.balance}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
