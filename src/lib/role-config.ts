// lib/role-config.ts

export const ROLES = {
  ADMIN: "Admin",
  ACCOUNT_ADMIN: "AccountAdmin",
  PROGRAM_MANAGER: "ProgramManager",
  PROJECT_MANAGER: "ProjectManager",
  ENGINEER: "Engineer",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];