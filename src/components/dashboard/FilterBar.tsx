// src/components/dashboard/FilterBar.tsx
import React from "react";
import type { FilterBarProps, UserStatus } from "../../types/user.types";

const STATUS_OPTIONS: Array<UserStatus | "All"> = [
  "All",
  "Active",
  "Pending",
  "Inactive",
];

const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onSearchChange,
  onStatusChange,
  onExport,
  onMenuToggle,
}) => (
  <header
    className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-gray-200
               bg-white px-4 shadow-sm sm:px-6"
    role="banner"
  >
    {/* Left: hamburger (mobile) + page title */}
    <div className="flex items-center gap-3">
      <button
        onClick={onMenuToggle}
        aria-label="Open navigation menu"
        className="rounded-md p-2 text-gray-500 hover:bg-gray-100 md:hidden
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <h1 className="text-lg font-semibold text-gray-900">User Management</h1>
    </div>

    {/* Right: controls */}
    <div className="flex items-center gap-2 sm:gap-3">
      {/* Search */}
      <div className="relative">
        <label htmlFor="user-search" className="sr-only">
          Search users
        </label>
        <span
          className="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-gray-400"
          aria-hidden="true"
        >
          🔍
        </span>
        <input
          id="user-search"
          type="search"
          value={filters.search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search name or email…"
          className="h-9 rounded-md border border-gray-300 bg-white pl-8 pr-3 text-sm
                     placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1
                     focus:ring-blue-500 w-36 sm:w-52"
          aria-label="Search users by name or email"
        />
      </div>

      {/* Status dropdown */}
      <label htmlFor="status-filter" className="sr-only">
        Filter by status
      </label>
      <select
        id="status-filter"
        value={filters.status}
        onChange={(e) => onStatusChange(e.target.value as UserStatus | "All")}
        className="h-9 rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-700
                   focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        aria-label="Filter by status"
      >
        {STATUS_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>

      {/* Export button */}
      <button
        onClick={onExport}
        aria-label="Export users to CSV"
        className="h-9 rounded-md bg-blue-600 px-3 text-sm font-medium text-white
                   hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500
                   focus:ring-offset-1 sm:px-4"
      >
        <span className="hidden sm:inline">Export</span>
        <span className="sm:hidden" aria-hidden="true">↓</span>
      </button>
    </div>
  </header>
);

export default FilterBar;
