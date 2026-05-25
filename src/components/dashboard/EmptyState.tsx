// src/components/dashboard/EmptyState.tsx
import React from "react";
import type { EmptyStateProps } from "../../types/user.types";

const EmptyState: React.FC<EmptyStateProps> = ({ searchTerm, statusFilter }) => (
  <tr>
    <td colSpan={6} className="py-16 text-center text-gray-500">
      <div className="flex flex-col items-center gap-2">
        <span className="text-4xl" aria-hidden="true">🔍</span>
        <p className="text-sm font-medium text-gray-700">No users found</p>
        {searchTerm && (
          <p className="text-xs text-gray-400">
            No results for <strong>"{searchTerm}"</strong>
            {statusFilter !== "All" && ` with status "${statusFilter}"`}
          </p>
        )}
        {!searchTerm && statusFilter !== "All" && (
          <p className="text-xs text-gray-400">
            No users with status <strong>"{statusFilter}"</strong>
          </p>
        )}
      </div>
    </td>
  </tr>
);

export default EmptyState;
