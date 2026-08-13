// // lib/auth.ts

// import { Role } from "./role-config";

// export interface User {
//   isLoggedIn: boolean;
//   role: Role;
//   name?: string;
//   email?: string;
//   allocatedProjects?: string[]; // ✅ Add allocatedProjects to User interface
//   accountId?: any; // ✅ Add accountId to User interface
// }

// const USER_KEY = "app_user"
// const currentUsers = "currentUser";
// /* ---------------- GET CURRENT USER ---------------- */

// export const getCurrentUser = (): User | null => {
//   if (typeof window === "undefined") return null;

//   const user = localStorage.getItem(USER_KEY);
//   const currentUser = localStorage.getItem(currentUsers);

//   console.log("Current User in getProjectId:", currentUser); // Debug log
//   console.log("Retrieved user from localStorage:", user); // Debug log
//   return user ? JSON.parse(user) : null, currentUser ? JSON.parse(currentUser) : null;
// };

// /* ---------------- LOGIN ---------------- */

// export const login = (role: Role, name?: string) => {
//   const user: User = {
//     isLoggedIn: true,
//     role,
//     name,
//   };

//   localStorage.setItem(USER_KEY, JSON.stringify(user));
// };
// // export const getProjectId = () => {
// //    return localStorage.getItem("projectId")
// //   // const currentUser = getCurrentUser() as any;
// //   // console.log("Current User in getProjectId:", currentUser); // Debug log
// //   // return currentUser?.currentUser?.projectId;
// // };
// export const getProjectId = () => {
//   if (typeof window !== "undefined") {
//     return localStorage.getItem("projectId");
//   }
//   return null;
// };
// export const getEmail = () => {
//     return getCurrentUser()?.email
// }
// /* ---------------- LOGOUT ---------------- */
// export const getAllocatedProjects = () => {
//   const currentUser = getCurrentUser() as any;
//     return currentUser.allocatedProjects;
// }
// export const logout = () => {
//   if (typeof window === "undefined") return;
//   localStorage.removeItem(USER_KEY);
// };
// export const getAccountId = () => {
//     return getCurrentUser()?.accountId
// }

// lib/auth.ts

import { Role } from "./role-config";

export interface User {
  isLoggedIn: boolean;
  role: Role;
  name?: string;
  email?: string;
  allocatedProjects?: any[];
  accountId?: any;
  projectId?: any;
}

const USER_KEY = "app_user";
const CURRENT_USER_KEY = "currentUser";

/* ---------------- GET CURRENT USER ---------------- */
export const getCurrentUser = (): User | null => {
  if (typeof window === "undefined") return null;

  try {
    const currentUser = localStorage.getItem(CURRENT_USER_KEY);
    if (currentUser) {
      return JSON.parse(currentUser);
    }

    const user = localStorage.getItem(USER_KEY);
    if (user) {
      return JSON.parse(user);
    }
  } catch (error) {
    console.error("Error parsing user from localStorage:", error);
  }

  return null;
};

/* ---------------- GET PROJECT ID ---------------- */
export const getProjectId = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("projectId");
};

/* ---------------- SET PROJECT ID (GLOBAL SYNC) ---------------- */
// 🎯 Ye function Dropdown selection par call hoga aur local storage sync karega
export const setProjectId = (projectId: number | string) => {
  if (typeof window === "undefined") return;

  const idStr = String(projectId);

  // 1. Direct 'projectId' key me save karo (jaha se getProjectId read karta hai)
  localStorage.setItem("projectId", idStr);

  // 2. 'currentUser' JSON object ke andar bhi 'projectId' property daal do
  const currentUserRaw = localStorage.getItem(CURRENT_USER_KEY);
  if (currentUserRaw) {
    try {
      const parsedUser = JSON.parse(currentUserRaw);
      parsedUser.projectId = idStr;
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(parsedUser));
    } catch (err) {
      console.error("Failed to sync projectId inside currentUser:", err);
    }
  }
};

/* ---------------- GET ACCOUNT ID ---------------- */
export const getAccountId = () => {
  return getCurrentUser()?.accountId;
};

/* ---------------- GET ALLOCATED PROJECTS ---------------- */
export const getAllocatedProjects = () => {
  const currentUser = getCurrentUser() as any;
  return currentUser?.allocatedProjects || [];
};

/* ---------------- GET EMAIL ---------------- */
export const getEmail = () => {
  return getCurrentUser()?.email;
};

/* ---------------- LOGIN & LOGOUT ---------------- */
export const login = (role: Role, name?: string) => {
  const user: User = { isLoggedIn: true, role, name };
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const logout = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(CURRENT_USER_KEY);
  localStorage.removeItem("projectId");
};