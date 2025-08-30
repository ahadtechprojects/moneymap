// src/components/TransactionTable.jsx
import React, { useEffect, useMemo, useState } from "react";

export default function TransactionTable({ transactions = [], pageSize = 10, searchable = true }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState({ key: "date", desc: true });

  useEffect(() => {
    setPage(1);
  }, [query, transactions.length]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = transactions;
    if (q) {
      result = transactions.filter((t) =>
        [t.merchant, t.category, t.account, t.date, t.note]
          .some((val) => (val || "").toLowerCase().includes(q))
      );
    }

    // sorting
    result = [...result].sort((a, b) => {
      const key = sortBy.key;
      if (key === "amount") {
        return sortBy.desc ? b.amount - a.amount : a.amount - b.amount;
      }
      const va = a[key] || "";
      const vb = b[key] || "";
      if (key === "date") {
        return sortBy.desc ? new Date(vb) - new Date(va) : new Date(va) - new Date(vb);
      }
      return sortBy.desc ? (vb > va ? 1 : -1) : va > vb ? 1 : -1;
    });

    return result;
  }, [transactions, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages, page]);

  const pageData = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleSort = (key) => {
    setSortBy((s) => (s.key === key ? { key, desc: !s.desc } : { key, desc: true }));
  };

  return (
    <div>
      {/* 🔍 Search bar */}
      {searchable && (
        <div className="mb-3 flex flex-col sm:flex-row sm:items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search merchant, category, account or date…"
            className="flex-1 px-3 py-2 rounded-lg border dark:bg-gray-700 text-sm"
          />
          <button
            onClick={() => {
              setQuery("");
              setPage(1);
            }}
            className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-sm"
          >
            Clear
          </button>
        </div>
      )}

      {/* 🖥 Desktop/tablet table */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-100 dark:border-gray-700">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
              <th className="p-3 cursor-pointer whitespace-nowrap" onClick={() => handleSort("date")}>Date</th>
              <th className="p-3 cursor-pointer whitespace-nowrap" onClick={() => handleSort("merchant")}>Merchant</th>
              <th className="p-3 cursor-pointer whitespace-nowrap" onClick={() => handleSort("category")}>Category</th>
              <th className="p-3 cursor-pointer whitespace-nowrap" onClick={() => handleSort("account")}>Account</th>
              <th className="p-3 text-right cursor-pointer whitespace-nowrap" onClick={() => handleSort("amount")}>Amount</th>
            </tr>
          </thead>

          <tbody>
            {pageData.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-500">
                  No transactions found
                </td>
              </tr>
            ) : (
              pageData.map((t) => (
                <tr key={t.id} className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900">
                  <td className="p-3 whitespace-nowrap">{t.date}</td>
                  <td className="p-3 whitespace-nowrap">{t.merchant}</td>
                  <td className="p-3 whitespace-nowrap">{t.category}</td>
                  <td className="p-3 whitespace-nowrap">{t.account}</td>
                  <td className={`p-3 text-right font-medium whitespace-nowrap ${t.amount < 0 ? "text-red-600" : "text-emerald-600"}`}>
                    {t.amount < 0 ? "-" : "+"}{Math.abs(t.amount).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 📱 Mobile cards */}
      <div className="md:hidden space-y-3">
        {pageData.length === 0 ? (
          <div className="p-4 text-center text-gray-500 rounded-lg border border-gray-200 dark:border-gray-700">
            No transactions found
          </div>
        ) : (
          pageData.map((t) => (
            <div
              key={t.id}
              className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm"
            >
              <div className="flex justify-between text-sm font-medium">
                <span>{t.date}</span>
                <span className={t.amount < 0 ? "text-red-600" : "text-emerald-600"}>
                  {t.amount < 0 ? "-" : "+"}{Math.abs(t.amount).toLocaleString()}
                </span>
              </div>
              <div className="mt-2 text-sm">{t.merchant}</div>
              <div className="mt-1 text-xs text-gray-500">{t.category} · {t.account}</div>
              {t.note && <div className="mt-2 text-xs italic text-gray-400">{t.note}</div>}
            </div>
          ))
        )}
      </div>

      {/* 📄 Pagination */}
      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-gray-500">
        <div>
          Showing {(page - 1) * pageSize + 1} – {Math.min(page * pageSize, filtered.length)} of {filtered.length}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1 rounded bg-gray-100 dark:bg-gray-700 disabled:opacity-50"
            disabled={page <= 1}
          >
            Prev
          </button>
          <div>
            Page {page} / {totalPages}
          </div>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-3 py-1 rounded bg-gray-100 dark:bg-gray-700 disabled:opacity-50"
            disabled={page >= totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
