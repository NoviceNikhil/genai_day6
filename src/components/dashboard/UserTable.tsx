// src/components/dashboard/UserTable.tsx
import React, { useState } from "react";
import type { UserTableProps } from "../../types/user.types";
import EmptyState from "./EmptyState";
import StatusBadge from "./StatusBadge";

const UserTable: React.FC<UserTableProps> = ({ users, searchTerm, statusFilter }) => {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const toggleMenu = (id: string) => {
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table
        className="min-w-full divide-y divide-gray-200 bg-white"
        aria-label="Users table"
      >
        {/* ── Sticky header ─────────────────────────────────────────────── */}
        <thead className="bg-gray-50">
          <tr>
            {["ID", "User Info", "Role", "Status", "Date Added", "Actions"].map(
              (col) => (
                <th
                  key={col}
                  scope="col"
                  className="sticky top-0 z-10 bg-gray-50 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600"
                >
                  {col}
                </th>
              )
            )}
          </tr>
        </thead>

        {/* ── Body ──────────────────────────────────────────────────────── */}
        <tbody className="divide-y divide-gray-100">
          {users.length === 0 ? (
            <EmptyState searchTerm={searchTerm} statusFilter={statusFilter} />
          ) : (
            users.map((user, index) => (
              <tr
                key={user.id}
                className={`transition-colors hover:bg-blue-50 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                }`}
              >
                {/* ID */}
                <td className="px-4 py-3 text-xs text-gray-400 font-mono">
                  {user.id.split("-")[0]}…
                </td>

                {/* User Info */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white"
                      aria-hidden="true"
                    >
                      {user.avatarInitials}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                </td>

                {/* Role */}
                <td className="px-4 py-3 text-sm text-gray-700">{user.role}</td>

                {/* Status */}
                <td className="px-4 py-3">
                  <StatusBadge status={user.status} />
                </td>

                {/* Date Added */}
                <td className="px-4 py-3 text-sm text-gray-600">
                  {new Date(user.dateAdded).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>

                {/* Actions — three-dot menu */}
                <td className="relative px-4 py-3">
                  <button
                    onClick={() => toggleMenu(user.id)}
                    aria-label={`Actions for ${user.name}`}
                    aria-haspopup="true"
                    aria-expanded={openMenuId === user.id}
                    className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700
                               focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    ⋮
                  </button>
                  {openMenuId === user.id && (
                    <div
                      className="absolute right-6 top-8 z-20 w-36 rounded-md border border-gray-200 bg-white shadow-lg"
                      role="menu"
                    >
                      {["View", "Edit", "Delete"].map((action) => (
                        <button
                          key={action}
                          role="menuitem"
                          onClick={() => setOpenMenuId(null)}
                          className={`block w-full px-4 py-2 text-left text-sm hover:bg-gray-50
                            ${action === "Delete" ? "text-red-600" : "text-gray-700"}`}
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
