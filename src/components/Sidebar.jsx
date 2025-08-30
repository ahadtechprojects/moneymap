import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Wallet,
  Target,
  FileText,
  PieChart,
  BarChart,
  CreditCard,
  Settings,
  X,
} from "lucide-react";

const navItems = [
  { name: "Overview", path: "/dashboard", icon: Home },
  { name: "Accounts", path: "/dashboard/accounts", icon: Wallet },
  { name: "Budgets", path: "/dashboard/budgets", icon: Target },
  { name: "Bills", path: "/dashboard/bills", icon: FileText },
  { name: "Investments", path: "/dashboard/investments", icon: PieChart },
  { name: "Reports", path: "/dashboard/reports", icon: BarChart },
  { name: "Credit", path: "/dashboard/credit", icon: CreditCard },
  { name: "Settings", path: "/dashboard/settings", icon: Settings },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const { pathname } = useLocation();

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 shadow-lg z-50 transform transition-transform duration-300 md:translate-x-0 md:static md:flex md:flex-col
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <Link to={"/"}><span className="text-2xl font-bold">MONEYMAP</span></Link>
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
            onClick={() => setIsOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1">
          {navItems.map(({ name, path, icon: Icon }) => (
            <Link
              key={name}
              to={path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 ${
                pathname === path
                  ? "bg-gray-200 dark:bg-gray-700 font-semibold"
                  : ""
              }`}
            >
              <Icon size={18} />
              {name}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
