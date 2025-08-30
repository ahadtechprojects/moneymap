// src/App.jsx
import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Accounts from "./pages/Accounts";
import Budgets from "./pages/Budgets";
import Bills from "./pages/Bills";
import Investments from "./pages/Investments";
import Reports from "./pages/Reports";
import Credit from "./pages/Credit";
import Settings from "./pages/Settings";
import Landing from "./pages/Landing";

// Layout wrapper for all dashboard pages
function AppLayout({ children, sidebarOpen, setSidebarOpen }) {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Sidebar (collapsible on mobile) */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar with menu button */}
        <Navbar setSidebarOpen={setSidebarOpen} />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}

function AppRoutes() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // All /dashboard/* routes should use the layout
  const isDashboardRoute = location.pathname.startsWith("/dashboard");

  return (
    <>
      {isDashboardRoute ? (
        <AppLayout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/accounts" element={<Accounts />} />
            <Route path="/dashboard/budgets" element={<Budgets />} />
            <Route path="/dashboard/bills" element={<Bills />} />
            <Route path="/dashboard/investments" element={<Investments />} />
            <Route path="/dashboard/reports" element={<Reports />} />
            <Route path="/dashboard/credit" element={<Credit />} />
            <Route path="/dashboard/settings" element={<Settings />} />
          </Routes>
        </AppLayout>
      ) : (
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
