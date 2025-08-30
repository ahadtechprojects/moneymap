export const mockOverview = [
  { title: "Total Balance", value: "$12,450" },
  { title: "Income", value: "$4,200" },
  { title: "Expenses", value: "$3,200" },
  { title: "Savings", value: "$1,000" },
];

export const mockTransactions = [
  { id: 1, name: "Starbucks", category: "Food", amount: -12.5, date: "2025-08-01" },
  { id: 2, name: "Amazon", category: "Shopping", amount: -45.0, date: "2025-08-02" },
  { id: 3, name: "Salary", category: "Income", amount: 4200, date: "2025-08-03" },
];

export const mockAccounts = [
  { bank: "Chase", type: "Checking", balance: "$3,200" },
  { bank: "Wells Fargo", type: "Savings", balance: "$5,400" },
  { bank: "Robinhood", type: "Investment", balance: "$3,850" },
];

export const mockBudgets = [
  { category: "Food & Dining", spent: 250, limit: 400 },
  { category: "Shopping", spent: 300, limit: 500 },
  { category: "Transportation", spent: 150, limit: 300 },
];

export const mockBills = [
  { name: "Netflix", amount: 15, due: "2025-09-01", paid: true },
  { name: "Electricity", amount: 75, due: "2025-09-05", paid: false },
  { name: "Internet", amount: 50, due: "2025-09-10", paid: false },
];

export const mockInvestments = [
  { asset: "Stocks", value: 5000 },
  { asset: "Bonds", value: 2000 },
  { asset: "Crypto", value: 1200 },
  { asset: "Real Estate", value: 2500 },
];

export const mockReports = [
  { month: "Jan", income: 3000, expenses: 2200 },
  { month: "Feb", income: 3200, expenses: 2500 },
  { month: "Mar", income: 4000, expenses: 2800 },
  { month: "Apr", income: 3800, expenses: 2900 },
  { month: "May", income: 4200, expenses: 3100 },
];

export const mockCredit = {
  score: 720,
  rating: "Good",
  loans: [
    { type: "Car Loan", balance: 8500 },
    { type: "Student Loan", balance: 12000 },
  ],
};
