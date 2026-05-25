// src/types/user.types.ts

export type UserStatus = "Active" | "Pending" | "Inactive";

export type UserRole =
  | "Admin"
  | "Editor"
  | "Viewer"
  | "Manager"
  | "Developer";

export interface User {
  id: string;           // UUID string — matches SQL uuid PK
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  dateAdded: string;    // ISO 8601 date string "YYYY-MM-DD"
  avatarInitials: string; // Derived: first letter of first + last name
}

// ── Filter state owned by UserManagementPage ──────────────────────────────────
export interface FilterState {
  search: string;
  status: UserStatus | "All";
}

// ── Pagination state owned by UserManagementPage ──────────────────────────────
export interface PaginationState {
  currentPage: number;
  pageSize: number;     // Fixed at 5 — change here if needed
}

// ── Nav link shape used by Sidebar ────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;         // Used for aria-current comparison, not actual routing
  icon: string;         // Emoji icon — swap for lucide-react if added later
}

// ── Props interfaces ──────────────────────────────────────────────────────────
export interface SidebarProps {
  isOpen: boolean;                      // Mobile drawer open state
  onClose: () => void;                  // Mobile: close drawer on nav click or overlay click
  activeLink: string;                   // href value of current active nav item
}

export interface FilterBarProps {
  filters: FilterState;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: UserStatus | "All") => void;
  onExport: () => void;
  onMenuToggle: () => void;             // Opens mobile sidebar drawer
}

export interface UserTableProps {
  users: User[];                        // Already filtered & paginated slice
  totalCount: number;                   // Pre-filter total, used for pagination label
  searchTerm: string;
  statusFilter: UserStatus | "All";
}

export interface StatusBadgeProps {
  status: UserStatus;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
}

export interface EmptyStateProps {
  searchTerm: string;
  statusFilter: UserStatus | "All";
}
