// src/data/mockUsers.ts
import type { User } from "../types/user.types";

export const MOCK_USERS: User[] = [
  {
    id: "a1b2c3d4-0001-0000-0000-000000000001",
    name: "Alice Sharma",
    email: "alice.sharma@example.com",
    role: "Admin",
    status: "Active",
    dateAdded: "2024-01-15",
    avatarInitials: "AS",
  },
  {
    id: "a1b2c3d4-0002-0000-0000-000000000002",
    name: "Bob Chen",
    email: "bob.chen@example.com",
    role: "Developer",
    status: "Active",
    dateAdded: "2024-02-20",
    avatarInitials: "BC",
  },
  {
    id: "a1b2c3d4-0003-0000-0000-000000000003",
    name: "Carol Okonkwo",
    email: "carol.okonkwo@example.com",
    role: "Manager",
    status: "Pending",
    dateAdded: "2024-03-05",
    avatarInitials: "CO",
  },
  {
    id: "a1b2c3d4-0004-0000-0000-000000000004",
    name: "David Park",
    email: "david.park@example.com",
    role: "Editor",
    status: "Inactive",
    dateAdded: "2024-03-18",
    avatarInitials: "DP",
  },
  {
    id: "a1b2c3d4-0005-0000-0000-000000000005",
    name: "Eva Müller",
    email: "eva.muller@example.com",
    role: "Viewer",
    status: "Active",
    dateAdded: "2024-04-01",
    avatarInitials: "EM",
  },
  {
    id: "a1b2c3d4-0006-0000-0000-000000000006",
    name: "Frank Torres",
    email: "frank.torres@example.com",
    role: "Developer",
    status: "Pending",
    dateAdded: "2024-04-22",
    avatarInitials: "FT",
  },
  {
    id: "a1b2c3d4-0007-0000-0000-000000000007",
    name: "Grace Kim",
    email: "grace.kim@example.com",
    role: "Editor",
    status: "Active",
    dateAdded: "2024-05-10",
    avatarInitials: "GK",
  },
  {
    id: "a1b2c3d4-0008-0000-0000-000000000008",
    name: "Henry Osei",
    email: "henry.osei@example.com",
    role: "Viewer",
    status: "Inactive",
    dateAdded: "2024-06-03",
    avatarInitials: "HO",
  },
];

export const PAGE_SIZE = 5; // Change here + in PaginationState if needed

// SQL schema reference (for future backend wiring):
// CREATE TABLE roles (id SERIAL PRIMARY KEY, name VARCHAR(50) NOT NULL UNIQUE);
// CREATE TABLE user_statuses (id SERIAL PRIMARY KEY, name VARCHAR(20) NOT NULL UNIQUE);
// CREATE TABLE users (
//   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
//   name VARCHAR(120) NOT NULL,
//   email VARCHAR(255) NOT NULL UNIQUE,
//   role_id INT NOT NULL REFERENCES roles(id),
//   status_id INT NOT NULL REFERENCES user_statuses(id),
//   date_added DATE NOT NULL DEFAULT CURRENT_DATE,
//   created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
//   updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
// );
