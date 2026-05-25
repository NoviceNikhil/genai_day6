// src/pages/UserManagementPage.tsx
import React, { useMemo, useState } from "react";
import { MOCK_USERS, PAGE_SIZE } from "../data/mockUsers";
import type {
  FilterState,
  PaginationState,
  UserStatus,
} from "../types/user.types";
import FilterBar from "../components/dashboard/FilterBar";
import Pagination from "../components/dashboard/Pagination";
import Sidebar from "../components/dashboard/Sidebar";
import UserTable from "../components/dashboard/UserTable";

const UserManagementPage: React.FC = () => {
  // ── State ──────────────────────────────────────────────────────────────────
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: "All",
  });

  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: 1,
    pageSize: PAGE_SIZE,
  });

  // ── Derived: filtered dataset ──────────────────────────────────────────────
  // useMemo prevents re-filtering on unrelated re-renders (e.g., sidebar toggle)
  const filteredUsers = useMemo(() => {
    const term = filters.search.toLowerCase().trim();
    return MOCK_USERS.filter((user) => {
      const matchesStatus =
        filters.status === "All" || user.status === filters.status;
      const matchesSearch =
        !term ||
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term);
      return matchesStatus && matchesSearch;
    });
  }, [filters]);

  // ── Derived: paginated slice ───────────────────────────────────────────────
  const totalPages = Math.ceil(filteredUsers.length / pagination.pageSize);

  const paginatedUsers = useMemo(() => {
    const start = (pagination.currentPage - 1) * pagination.pageSize;
    return filteredUsers.slice(start, start + pagination.pageSize);
  }, [filteredUsers, pagination]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleSearchChange = (value: string) => {
    setFilters((prev) => ({ ...prev, search: value }));
    // Reset to page 1 on new search — critical to avoid empty page state
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleStatusChange = (value: UserStatus | "All") => {
    setFilters((prev) => ({ ...prev, status: value }));
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleExport = () => {
    // Stub — replace with real CSV export logic
    const csv = [
      ["ID", "Name", "Email", "Role", "Status", "Date Added"].join(","),
      ...filteredUsers.map((u) =>
        [u.id, u.name, u.email, u.role, u.status, u.dateAdded].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "users.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrev = () =>
    setPagination((prev) => ({
      ...prev,
      currentPage: Math.max(1, prev.currentPage - 1),
    }));

  const handleNext = () =>
    setPagination((prev) => ({
      ...prev,
      currentPage: Math.min(totalPages, prev.currentPage + 1),
    }));

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Panel 1: Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeLink="/users"
      />

      {/* Right column: FilterBar + Table */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Panel 2: Filter Bar */}
        <FilterBar
          filters={filters}
          onSearchChange={handleSearchChange}
          onStatusChange={handleStatusChange}
          onExport={handleExport}
          onMenuToggle={() => setSidebarOpen(true)}
        />

        {/* Panel 3: Data Table */}
        <main
          className="flex-1 overflow-y-auto p-4 sm:p-6"
          id="main-content"
          aria-label="User management content"
        >
          <div className="mx-auto max-w-7xl">
            <UserTable
              users={paginatedUsers}
              totalCount={MOCK_USERS.length}
              searchTerm={filters.search}
              statusFilter={filters.status}
            />
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={totalPages}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserManagementPage;
