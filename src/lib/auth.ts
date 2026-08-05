// lib/auth.ts

import { Role } from "./role-config";

export interface User {
  isLoggedIn: boolean;
  role: Role;
  name?: string;
  email?: string;
  allocatedProjects?: string[]; // ✅ Add allocatedProjects to User interface
}

const USER_KEY = "app_user"
const currentUsers = "currentUser";
/* ---------------- GET CURRENT USER ---------------- */

export const getCurrentUser = (): User | null => {
  if (typeof window === "undefined") return null;

  const user = localStorage.getItem(USER_KEY);
  const currentUser = localStorage.getItem(currentUsers);

  console.log("Current User in getProjectId:", currentUser); // Debug log
  console.log("Retrieved user from localStorage:", user); // Debug log
  return user ? JSON.parse(user) : null, currentUser ? JSON.parse(currentUser) : null;
};

/* ---------------- LOGIN ---------------- */

export const login = (role: Role, name?: string) => {
  const user: User = {
    isLoggedIn: true,
    role,
    name,
  };

  localStorage.setItem(USER_KEY, JSON.stringify(user));
};
// export const getProjectId = () => {
//    return localStorage.getItem("projectId")
//   // const currentUser = getCurrentUser() as any;
//   // console.log("Current User in getProjectId:", currentUser); // Debug log
//   // return currentUser?.currentUser?.projectId;
// };
export const getProjectId = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("projectId");
  }
  return null;
};
export const getEmail = () => {
    return getCurrentUser()?.email
}
/* ---------------- LOGOUT ---------------- */
export const getAllocatedProjects = () => {
  const currentUser = getCurrentUser() as any;
    return currentUser.allocatedProjects;
}
export const logout = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(USER_KEY);
};