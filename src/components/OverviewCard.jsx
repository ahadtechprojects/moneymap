// src/components/OverviewCard.jsx
import React from "react";

/**
 * Props:
 *  - title (string)
 *  - value (string | number)
 *  - sub (string) optional small helper text
 *  - icon (ReactComponent) optional icon component to render at the right
 */
export default function OverviewCard({ title, value, sub, icon: Icon }) {
  return (
    <div className="p-4 sm:p-5 rounded-xl shadow-sm bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{title}</div>
          <div className="text-xl sm:text-2xl font-semibold mt-1">{value}</div>
          {sub && (
            <div className="text-[11px] sm:text-xs mt-1 text-gray-500 dark:text-gray-400">
              {sub}
            </div>
          )}
        </div>

        {Icon ? (
          <div className="ml-3 sm:ml-4 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 grid place-items-center">
            <Icon size={18} className="sm:w-5 sm:h-5" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
