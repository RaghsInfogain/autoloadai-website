// lib/roleRedirect.ts

import { ROLES, Role } from "./role-config";
import { ROUTES } from "./routes";

export const redirectByRole = (role: Role) => {
  switch (role) {
    case ROLES.PROGRAM_MANAGER:
      return ROUTES.PROJECT_DASHBOARD;     // Project Dashboard

    case ROLES.PROJECT_MANAGER:
      return ROUTES.RELEASE_DASHBOARD;       // Release Dashboard

    case ROLES.ENGINEER:
      return ROUTES.ENGINEER_DASHBOARD;      // Engineer Dashboard

    default:
      return ROUTES.LOGIN;
  }
};