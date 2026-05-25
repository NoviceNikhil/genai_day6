// src/components/dashboard/StatusBadge.tsx
import React from "react";
import type { StatusBadgeProps, UserStatus } from "../../types/user.types";

const STATUS_STYLES: Record<UserStatus, string> = {
  Active:   "bg-green-100  text-green-800",
  Pending:  "bg-yellow-100 text-yellow-800",
  Inactive: "bg-red-100    text-red-800",
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    aria-label={`Status: ${status}`}
  >
    {status}
  </span>
);

export default StatusBadge;
