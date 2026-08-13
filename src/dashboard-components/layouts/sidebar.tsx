// "use client";

// import { Menu } from "antd";
// import { useRouter, usePathname } from "next/navigation";
// import "./sidebar.css";
// import { getCurrentUser } from "@/lib/auth";
// import { ROLES } from "@/lib/role-config";

// export default function Sidebar({ collapsed }: { collapsed: boolean }) {
//   const router = useRouter();
//   const pathname = usePathname();
//   const currentUser = getCurrentUser();
//   const role = currentUser?.role;

//   const items =
//     role === ROLES.PROGRAM_MANAGER
//       ? [
//           {
//             key: "dashboard",
//             label: "Dashboard",
//             children: [
//               {
//                 key: "/dashboard/project",
//                 label: "Project",
//                 onClick: () => router.push("/dashboard/project"),
//               },
//               {
//                 key: "/dashboard/release",
//                 label: "Release",
//                 onClick: () => router.push("/dashboard/release"),
//               },
//               {
//                 key: "/dashboard/engineer",
//                 label: "Engineer",
//                 onClick: () => router.push("/dashboard/engineer"),
//               },
//             ],
//           },
//         ]
//       : role === "PROJECT_MANAGER"
//       ? [
//           {
//             key: "dashboard",
//             label: "Dashboard",
//             children: [
//               {
//                 key: "/dashboard/release",
//                 label: "Release",
//                 onClick: () => router.push("/dashboard/release"),
//               },
//               {
//                 key: "/dashboard/engineer",
//                 label: "Engineer",
//                 onClick: () => router.push("/dashboard/engineer"),
//               },
//             ],
//           },
//         ]
//       : [
//           {
//             key: "/dashboard/engineer",
//             label: "Engineer",
//             onClick: () => router.push("/dashboard/engineer"),
//           },
//         ];

//   return (
//     <div className="sidebar-container">
//       <div className="sidebar-inner">
//         <Menu
//           mode="inline"
//           selectedKeys={[pathname]}
//           items={items}
//           className="sidebar-menu"
//         />
//       </div>
//     </div>
//   );
// }

// "use client";

// import { Menu } from "antd";
// import { useRouter, usePathname } from "next/navigation";
// import { getCurrentUser } from "@/lib/auth";
// import { ROLES } from "@/lib/role-config";
// // import "./sidebar.css";

// export default function Sidebar({ collapsed }: { collapsed: boolean }) {
//   const router = useRouter();
//   const pathname = usePathname();
//   const currentUser = getCurrentUser();
//   const role = currentUser?.role;

//   const items =
//     role === ROLES.PROGRAM_MANAGER
//       ? [
//           {
//             key: "dashboard",
//             label: "Dashboard",
//             children: [
//               {
//                 key: "/dashboards/project-manager",
//                 label: "Project",
//                 onClick: () =>
//                   router.push("/dashboards/project-manager"),
//               },
//               {
//                 key: "/dashboards/release",
//                 label: "Release",
//                 onClick: () =>
//                   router.push("/dashboards/release"),
//               },
//               {
//                 key: "/dashboards/engineer",
//                 label: "Engineer",
//                 onClick: () =>
//                   router.push("/dashboards/engineer"),
//               },
//             ],
//           },
//         ]
//       : role === ROLES.PROJECT_MANAGER
//       ? [
//           {
//             key: "dashboard",
//             label: "Dashboard",
//             children: [
//               {
//                 key: "/dashboards/release",
//                 label: "Release",
//                 onClick: () =>
//                   router.push("/dashboards/release"),
//               },
//               {
//                 key: "/dashboards/engineer",
//                 label: "Engineer",
//                 onClick: () =>
//                   router.push("/dashboards/engineer"),
//               },
//             ],
//           },
//         ]
//       : [
//           {
//             key: "/dashboards/engineer",
//             label: "Engineer",
//             onClick: () =>
//               router.push("/dashboards/engineer"),
//           },
//         ];

//   return (
//     <div className="sidebar-container">
//       <div className="sidebar-inner">
//         <Menu
//           mode="inline"
//           selectedKeys={[pathname]}
//           items={items}
//           className="sidebar-menu"
//         />
//       </div>
//     </div>
//   );
// }

// "use client";

// import { Menu, MenuProps } from "antd"; // MenuProps import karein
// import { useRouter, usePathname } from "next/navigation";
// import { getCurrentUser } from "@/lib/auth";
// import { ROLES } from "@/lib/role-config";
// import { 
//   LayoutDashboard, 
//   Database, 
//   Layers, 
//   UserSquare2 
// } from "lucide-react";

// export default function Sidebar({ collapsed }: { collapsed: boolean }) {
//   const router = useRouter();
//   const pathname = usePathname();
//   const currentUser = getCurrentUser();
//   const role = currentUser?.role;

//   // 1. Items array ko explicitly type karein
//   const items: MenuProps['items'] = role === ROLES.PROGRAM_MANAGER
//       ? [
//           {
//             key: "dashboard-group",
//             label: !collapsed ? "MANAGEMENT" : "",
//             type: 'group', // Ab TypeScript ise literal "group" samjhega
//             children: [
//               {
//                 key: "/dashboards/project-manager",
//                 icon: <Database size={18} />,
//                 label: "Project",
//                 onClick: () => router.push("/dashboards/project-manager"),
//               },
//               {
//                 key: "/dashboards/release",
//                 icon: <Layers size={18} />,
//                 label: "Release",
//                 onClick: () => router.push("/dashboards/release"),
//               },
//               {
//                 key: "/dashboards/engineer",
//                 icon: <UserSquare2 size={18} />,
//                 label: "Engineer View",
//                 onClick: () => router.push("/dashboards/engineer"),
//               },
//             ],
//           },
//         ]
//       : role === ROLES.PROJECT_MANAGER
//       ? [
//           {
//             key: "pm-group",
//             label: !collapsed ? "PROJECT VIEW" : "",
//             type: 'group',
//             children: [
//               {
//                 key: "/dashboards/release",
//                 icon: <Layers size={18} />,
//                 label: "Release",
//                 onClick: () => router.push("/dashboards/release"),
//               },
//               {
//                 key: "/dashboards/engineer",
//                 icon: <UserSquare2 size={18} />,
//                 label: "Engineer View",
//                 onClick: () => router.push("/dashboards/engineer"),
//               },
//             ],
//           },
//         ]
//       : [
//           {
//             key: "/dashboards/engineer",
//             icon: <LayoutDashboard size={18} />,
//             label: "Dashboard",
//             onClick: () => router.push("/dashboards/engineer"),
//           },
//         ];

//   return (
//     <div className="flex flex-col h-full bg-[#0B0E14]">
//       <div className="p-6 flex items-center gap-3">
//         <div className="min-w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
//           A
//         </div>
//         {!collapsed && (
//           <span className="text-white font-bold text-lg tracking-tight whitespace-nowrap">
//             Autoload.AI
//           </span>
//         )}
//       </div>

//       <div className="flex-1 overflow-y-auto px-2">
//         <Menu
//           mode="inline"
//           theme="dark"
//           selectedKeys={[pathname]}
//           items={items} // Ab yahan error nahi aayega
//           inlineCollapsed={collapsed}
//           style={{ background: "transparent", border: "none" }}
//           className="custom-dashboard-menu"
//         />
//       </div>
//     </div>
//   );
// }

// "use client";

// import React from "react";
// import { Menu, MenuProps } from "antd";
// import { useRouter, usePathname } from "next/navigation";
// import { 
//   LayoutDashboard, FileText, Code2, Settings, 
//   BarChart3, Activity, Terminal, ShieldCheck, 
//   Zap, Download, Upload, Cpu, Calendar, Bot
// } from "lucide-react";

// export default function Sidebar({ collapsed }: { collapsed: boolean }) {
//   const router = useRouter();
//   const pathname = usePathname();

//   const items: MenuProps['items'] = [
//     {
//       key: "dashboard-group",
//       label: !collapsed ? "DASHBOARDS" : "",
//       type: 'group',
//       children: [
//         { key: "/dashboards/project", icon: <LayoutDashboard size={18} />, label: "Project" },
//         { key: "/dashboards/release", icon: <Calendar size={18} />, label: "Release" },
//         { key: "/dashboards/performance-bot", icon: <Bot size={18} />, label: "Performance Bot Dashboard" },
//         { key: "/dashboards/engineer", icon: <Zap size={18} />, label: "Engineer" },
//         { key: "/dashboards/licence", icon: <ShieldCheck size={18} />, label: "Licence Module" },
//       ],
//     },
//     {
//       key: "testing-group",
//       label: !collapsed ? "TESTING & SCRIPTS" : "",
//       type: 'group',
//       children: [
//         { key: "/dashboards/live-test", icon: <Activity size={18} />, label: "Live-Test" },
//         { key: "/dashboards/scripts", icon: <Code2 size={18} />, label: "Scripts" },
//         { key: "/dashboards/scenarios", icon: <Terminal size={18} />, label: "Scenarios" },
//         { key: "/dashboards/results", icon: <BarChart3 size={18} />, label: "All Results" },
//       ],
//     },
//     {
//       key: "reports-group",
//       label: !collapsed ? "ANALYTICS & REPORTS" : "",
//       type: 'group',
//       children: [
//         {
//           key: "reports-sub",
//           icon: <FileText size={18} />,
//           label: "Reports",
//           children: [
//             { key: "/reports/summary", label: "Summary" },
//             { key: "/reports/responsiveness", label: "Responsiveness" },
//             { key: "/reports/throughput", label: "Throughput" },
//             { key: "/reports/error", label: "Error" },
//             { key: "/reports/ux", label: "User Experience" },
//             { key: "/reports/upload", icon: <Upload size={14} />, label: "Upload Result" },
//             { key: "/reports/download", icon: <Download size={14} />, label: "Download Report" },
//             { key: "/reports/ai-summary", icon: <Bot size={14} />, label: "AI Summary" },
//           ],
//         },
//       ],
//     },
//     {
//       key: "utility-group",
//       label: !collapsed ? "UTILITIES" : "",
//       type: 'group',
//       children: [
//         {
//           key: "utility-sub",
//           icon: <Settings size={18} />,
//           label: "Utility",
//           children: [
//             { key: "/utility/recorder", icon: <Download size={14} />, label: "Download Recorder" },
//             { key: "/utility/generator", icon: <Cpu size={14} />, label: "Load Generator" },
//             { key: "/utility/release-mgmt", label: "Release Management" },
//             { key: "/utility/scheduler", label: "Execution Scheduler" },
//           ],
//         },
//       ],
//     },
//     {
//       key: "bot-group",
//       label: !collapsed ? "PERFORMANCE BOT" : "",
//       type: 'group',
//       children: [
//         {
//           key: "bot-sub",
//           icon: <Bot size={18} />,
//           label: "Performance Bot",
//           children: [
//             { key: "/bot/live", label: "Live Dashboard" },
//             { key: "/bot/reports", label: "Report Dashboard" },
//             { key: "/bot/scenarios", label: "Performance Scenario" },
//             { key: "/bot/scripts", label: "Scripts" },
//           ],
//         },
//       ],
//     },
//   ];

//   return (
//     <div className="flex flex-col h-full bg-custom-sidebar overflow-hidden">
//       <div className="p-6 flex items-center gap-3 border-b border-custom">
//         <div className="min-w-[32px] h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">A</div>
//         {!collapsed && <span className="text-custom-main font-bold text-xl tracking-tight">Autoload.AI</span>}
//       </div>

//       <div className="flex-1 overflow-y-auto custom-scrollbar pt-4">
//         <Menu
//           mode="inline"
//           theme="dark"
//           selectedKeys={[pathname]}
//           items={items}
//           inlineCollapsed={collapsed}
//           className="bg-transparent border-none custom-db-menu"
//           onClick={({ key }) => router.push(key)}
//         />
//       </div>
//     </div>
//   );
// }

// "use client";

// import React from "react";
// import { Menu, Tooltip, Button } from "antd";
// import { useRouter, usePathname } from "next/navigation";
// import { LogoutOutlined } from "@ant-design/icons";
// import { 
//   LayoutDashboard, Activity, FileText, Code2, 
//   Terminal, BarChart3, Settings, Bot, 
//   Zap, List, Calendar, ShieldCheck, 
//   FileJson, PlayCircle, Download, Upload, 
//   Cpu, Clock, BarChart, HardDrive, AlertCircle
// } from "lucide-react"; 

// // Aapki actual files se imports
// import { getCurrentUser, logout as authLogout } from "@/lib/auth";
// import { ROLES, Role } from "@/lib/role-config";
// import { ROUTES } from "@/lib/routes";

// const SideBar = ({ collapsed }: { collapsed: boolean }) => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const currentUser = getCurrentUser();
//   const role = currentUser?.role;

//   const handleLogout = () => {
//     authLogout();
//     router.push(ROUTES.LOGIN);
//   };

//   // --- Helper to match your old style but with new logic ---
//   const getItem = (label: any, key: string, url?: string, icon?: any, children?: any) => {
//     return {
//       key,
//       icon,
//       children,
//       label,
//       onClick: () => url ? router.push(url) : null,
//     };
//   };

//   // --- Role Based Dashboard Section ---
//   const accessUser = () => {
//     if (!role) return [];

//     const dashboardItems = [];

//     // Sabke liye common items pehle add karte hain (Engineer Level)
//     const engineerItems = [
//       getItem("Engineer", "engineer-db", ROUTES.ENGINEER_DASHBOARD, <Zap size={16} />),
//       getItem("Performance Bot Dashboard", "bot-db", "/dashboards/performance-bot", <Bot size={16} />),
//     ];

//     if (role === ROLES.PROGRAM_MANAGER) {
//       dashboardItems.push(
//         getItem("Project", "project-db", ROUTES.PROJECT_DASHBOARD, <BarChart size={16} />),
//         getItem("Release", "release-db", ROUTES.RELEASE_DASHBOARD, <Calendar size={16} />),
//         ...engineerItems,
//         getItem("Licence Module", "licence", "/dashboards/licence", <ShieldCheck size={16} />)
//       );
//     } else if (role === ROLES.PROJECT_MANAGER) {
//       dashboardItems.push(
//         getItem("Release", "release-db", ROUTES.RELEASE_DASHBOARD, <Calendar size={16} />),
//         ...engineerItems
//       );
//     } else {
//       // Default Engineer
//       dashboardItems.push(...engineerItems);
//     }

//     return [getItem("Dashboard", "dashboard-parent", undefined, <LayoutDashboard size={18} />, dashboardItems)];
//   };

//   const items = [
//     ...accessUser(),
//     getItem("Live-Test", "live-test", "/dashboards/live-test", <Activity size={18} />),

//     getItem("Reports", "reports", undefined, <FileText size={18} />, [
//       getItem("Summary", "summary", "/reports/summary", <List size={14} />),
//       getItem("Responsiveness", "responsiveness", "/reports/responsiveness", <Activity size={14} />),
//       getItem("Throughput", "throughput", "/reports/throughput", <BarChart3 size={14} />),
//       getItem("Error", "error", "/reports/error", <AlertCircle size={14} />),
//       getItem("User Experience", "ux", "/reports/ux", <Clock size={14} />),
//       getItem("Upload Result", "upload", "/reports/upload", <Upload size={14} />),
//       getItem("Download Report", "download", "/reports/download", <Download size={14} />),
//     ]),

//     getItem("Scripts", "script", "/dashboards/scripts", <Code2 size={18} />),
//     getItem("Scenarios", "scenario", "/dashboards/scenarios", <Terminal size={18} />),
//     getItem("All Results", "results", "/dashboards/results", <FileJson size={18} />),

//     getItem("Utility", "utility", undefined, <Settings size={18} />, [
//       getItem("Download Recorder", "rec", "/utility/recorder", <Download size={14} />),
//       getItem("Load Generator", "gen", "/utility/generator", <Cpu size={14} />),
//       getItem("Release Management", "rel-mg", "/utility/release-mgmt", <HardDrive size={14} />),
//       getItem("Execution Scheduler", "sched", "/utility/scheduler", <Calendar size={14} />),
//     ]),

//     getItem("Performance Bot", "bot-parent", undefined, <Bot size={18} />, [
//       getItem("Live Dashboard", "bot-live", "/bot/live", <Activity size={14} />),
//       getItem("Report Dashboard", "bot-rep", "/bot/reports", <FileText size={14} />),
//       getItem("Performance Scenario", "bot-scen", "/bot/scenarios", <Terminal size={14} />),
//       getItem("Scripts", "bot-script", "/bot/scripts", <Code2 size={14} />),
//     ]),
//   ];

//   return (
//     <div className="h-full flex flex-col bg-[#050B15] border-r border-gray-800">
//       <div className="p-6">
//         {/* Yahan aapka logo aayega */}
//         <div className="text-blue-500 font-bold text-xl">
//           {collapsed ? "A" : "Autoload.AI"}
//         </div>
//       </div>

//       <div className="flex-1 overflow-y-auto">
//         <Menu
//           mode="inline"
//           theme="dark"
//           selectedKeys={[pathname]}
//           items={items}
//           inlineCollapsed={collapsed}
//           className="bg-transparent border-none custom-sidebar-menu"
//         />
//       </div>

//       <div className="p-4 border-t border-gray-800 flex justify-center">
//         <Tooltip title="Logout">
//           <Button 
//             onClick={handleLogout} 
//             type="link" 
//             className="text-gray-400 hover:text-red-500"
//             icon={<LogoutOutlined style={{ fontSize: 20 }} />} 
//           />
//         </Tooltip>
//       </div>
//     </div>
//   );
// };

// export default SideBar;

// "use client";

// import React, { useState, useEffect } from "react";
// import { Menu, Tooltip, Button } from "antd";
// import { useRouter, usePathname } from "next/navigation";
// import { LogoutOutlined } from "@ant-design/icons";
// import { 
//   LayoutDashboard, Activity, FileText, Code2, 
//   Terminal, BarChart3, Settings, Bot, Zap, 
//   List, Calendar, ShieldCheck, FileJson, 
//   Download, Upload, Cpu, Clock, BarChart, 
//   HardDrive, AlertCircle, Key
// } from "lucide-react"; 

// // Aapke purane logic ke hisaab se helper functions
// const getCurrentUser = () => {
//   if (typeof window === "undefined") return {};
//   const user = localStorage.getItem('currentUser'); // Exact same key as your old project
//   return user ? JSON.parse(user) : {};
// };

// const getRole = () => getCurrentUser()?.role;

// // Naye project ke constants
// import { ROLES } from "@/lib/role-config";
// import { ROUTES } from "@/lib/routes";

// const SideBar = ({ collapsed }: { collapsed: boolean }) => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const [role, setRole] = useState<string>("");

//   useEffect(() => {
//     // Client side par role set kar rahe hain
//     const currentRole = getRole();
//     if (currentRole) setRole(currentRole);
//   }, []);

//   const handleLogout = () => {
//     localStorage.clear();
//     router.push(ROUTES.LOGIN);
//   };

//   const getItem = (label: any, key: string, url?: string, icon?: any, children?: any) => ({
//     key,
//     icon,
//     children,
//     label,
//     onClick: () => url ? router.push(url) : null,
//   });

//   // --- Role Based Dashboard logic (Matching your Switch Case) ---
//   const getDashboardItems = () => {
//     const subItems = [];

//     // Base common items
//     const common = [
//       getItem("Performance Bot Dashboard", "bot-db", "/dashboards/performance-bot", <Bot size={16} />),
//       getItem("Engineer", "engineer-db", ROUTES.ENGINEER_DASHBOARD, <Zap size={16} />),
//     ];

//     // Aapke switch case ke hisaab se condition
//     if (role === ROLES.PROGRAM_MANAGER) {
//       subItems.push(
//         getItem("Project", "project-db", ROUTES.PROJECT_DASHBOARD, <BarChart size={16} />),
//         getItem("Release", "release-db", ROUTES.RELEASE_DASHBOARD, <Calendar size={16} />),
//         ...common,
//         getItem("Licence Module", "licence", "/dashboards/licence", <Key size={16} />)
//       );
//     } else if (role === ROLES.PROJECT_MANAGER) {
//       subItems.push(
//         getItem("Release", "release-db", ROUTES.RELEASE_DASHBOARD, <Calendar size={16} />),
//         ...common
//       );
//     } else {
//       // DEFAULT: Engineer logic
//       subItems.push(...common);
//     }
//     return subItems;
//   };

//   const items = [
//     getItem("Dashboard", "dashboard-parent", undefined, <LayoutDashboard size={18} />, getDashboardItems()),
//     getItem("Live-Test", "live-test", "/dashboards/live-test", <Activity size={18} />),
//     getItem("Reports", "reports-parent", undefined, <FileText size={18} />, [
//       getItem("Summary", "summary", "/reports/summary", <List size={14} />),
//       getItem("Responsiveness", "responsiveness", "/reports/responsiveness", <Activity size={14} />),
//       getItem("Throughput", "throughput", "/reports/throughput", <BarChart3 size={14} />),
//       getItem("Error", "error", "/reports/error", <AlertCircle size={14} />),
//       getItem("User Experience", "ux", "/reports/ux", <Clock size={14} />),
//       getItem("Upload Result", "upload", "/reports/upload", <Upload size={14} />),
//       getItem("Download Report", "download", "/reports/download", <Download size={14} />),
//     ]),
//     getItem("Scripts", "script", "/dashboards/scripts", <Code2 size={18} />),
//     getItem("Scenarios", "scenario", "/dashboards/scenarios", <Terminal size={18} />),
//     getItem("All Results", "results", "/dashboards/results", <FileJson size={18} />),
//     getItem("Utility", "utility-parent", undefined, <Settings size={18} />, [
//       getItem("Download Recorder", "rec", "/utility/recorder", <Download size={14} />),
//       getItem("Load Generator", "gen", "/utility/generator", <Cpu size={14} />),
//       getItem("Release Management", "rel-mg", "/utility/release-mgmt", <HardDrive size={14} />),
//       getItem("Execution Scheduler", "sched", "/utility/scheduler", <Calendar size={14} />),
//     ]),
//     getItem("Performance Bot", "bot-parent", undefined, <Bot size={18} />, [
//       getItem("Live Dashboard", "bot-live", "/bot/live", <Activity size={14} />),
//       getItem("Report Dashboard", "bot-rep", "/bot/reports", <FileText size={14} />),
//       getItem("Performance Scenario", "bot-scen", "/bot/scenarios", <BarChart3 size={14} />),
//       getItem("Scripts", "bot-script", "/bot/scripts", <Code2 size={14} />),
//     ]),
//   ];

//   return (
//     <div className="h-full flex flex-col bg-[#050B15] border-r border-gray-800">
//       <div className="p-6 border-b border-gray-800 flex items-center gap-3">
//         <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
//         {!collapsed && <span className="text-white font-bold text-lg">Autoload.AI</span>}
//       </div>

//       <div className="flex-1 overflow-y-auto pt-4 pb-12">
//         <Menu
//           key={role} // Key change hote hi menu update hoga
//           mode="inline"
//           theme="dark"
//           selectedKeys={[pathname]}
//           defaultOpenKeys={['dashboard-parent']}
//           items={items}
//           inlineCollapsed={collapsed}
//           className="bg-transparent border-none"
//         />
//       </div>

//       <div className="p-4 border-t border-gray-800 flex justify-center">
//         <Tooltip title="Logout">
//           <Button onClick={handleLogout} type="link" className="text-gray-400 hover:text-red-500" icon={<LogoutOutlined style={{ fontSize: 24 }} />} />
//         </Tooltip>
//       </div>
//     </div>
//   );
// };

// export default SideBar;



// "use client";

// import React, { useState, useEffect } from "react";
// import { Menu, Tooltip, Button } from "antd";
// import { useRouter, usePathname } from "next/navigation";
// import { LogoutOutlined, SunOutlined, MoonOutlined } from "@ant-design/icons"; // Added Icons
// import {
//   LayoutDashboard, Activity, FileText, Code2,
//   Terminal, BarChart3, Settings, Bot, Zap,
//   List, Calendar, ShieldCheck, FileJson,
//   Download, Upload, Cpu, Clock, BarChart,
//   HardDrive, AlertCircle, Key
// } from "lucide-react";
// import "./sidebar.css";

// // Aapke purane logic ke hisaab se helper functions
// const getCurrentUser = () => {
//   if (typeof window === "undefined") return {};
//   const user = localStorage.getItem('currentUser');
//   return user ? JSON.parse(user) : {};
// };
// // const getCurrentUser = () => {
// //   return {
// //     role: ROLES.ENGINEER, // ya PROJECT_MANAGER
// //     token: "dummy-token",
// //     name: "Test User"
// //   };
// // };

// const getRole = () => getCurrentUser()?.role;

// // Naye project ke constants
// import { ROLES } from "@/lib/role-config";
// import { ROUTES } from "@/lib/routes";

// // Props mein isDarkMode aur toggleTheme add kiya
// const SideBar = ({
//   collapsed,
//   isDarkMode,
//   toggleTheme
// }: {
//   collapsed: boolean,
//   isDarkMode: boolean,
//   toggleTheme: () => void
// }) => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const [role, setRole] = useState<string>("");

//   useEffect(() => {
//     const currentRole = getRole();
//     if (currentRole) setRole(currentRole);
//   }, []);

//   const handleLogout = () => {
//     localStorage.clear();
//     router.push(ROUTES.LOGIN);
//   };

//   const getItem = (label: any, key: string, url?: string, icon?: any, children?: any) => ({
//     key: url ? url : key,
//     icon,
//     children,
//     label,
//     onClick: () => url ? router.push(url) : null,
//   });

//   const getDashboardItems = () => {
//     const subItems = [];
//     const common = [
//       getItem("Performance Bot Dashboard", "bot-db", "/dashboards/performance-bot", <Bot size={16} />),
//       getItem("Engineer", "engineer-db", ROUTES.ENGINEER_DASHBOARD, <Zap size={16} />),
//     ];

//     if (role === ROLES.PROGRAM_MANAGER) {
//       subItems.push(
//         getItem("Project", "project-db", ROUTES.PROJECT_DASHBOARD, <BarChart size={16} />),
//         getItem("Release", "release-db", ROUTES.RELEASE_DASHBOARD, <Calendar size={16} />),
//         ...common,
//         getItem("Licence Module", "licence", "/dashboards/licence", <Key size={16} />)
//       );
//     } else if (role === ROLES.PROJECT_MANAGER) {
//       subItems.push(
//         getItem("Release", "release-db", ROUTES.RELEASE_DASHBOARD, <Calendar size={16} />),
//         ...common
//       );
//     } else {
//       subItems.push(...common);
//     }
//     return subItems;
//   };

//   const items = [
//     getItem("Dashboard", "dashboard-parent", undefined, <LayoutDashboard size={18} />, getDashboardItems()),
//     getItem("Live-Test", "live-test", ROUTES.LIVE_DASHBOARD, <Activity size={18} />),
//     // getItem("Upload Result", "upload", ROUTES.UPLOAD_RESULTS, <Upload size={14} />),
//     // getItem("Summary", "summary", ROUTES.SUMMARY_DASHBOARD, <List size={14} />),
//     getItem("Results", "reports-parent", undefined, <FileText size={18} />, [
//     getItem("Upload Result", "upload", ROUTES.UPLOAD_RESULTS, <Upload size={14} />),
//      getItem("Reports Results", "reports-results", ROUTES.REPORTS_RESULTS, <Code2 size={18} />),
//     //   getItem("Responsiveness", "responsiveness", "/reports/responsiveness", <Activity size={14} />),
//     //   getItem("Throughput", "throughput", "/reports/throughput", <BarChart3 size={14} />),
//     //   getItem("Error", "error", "/reports/error", <AlertCircle size={14} />),
//     //   getItem("User Experience", "ux", "/reports/ux", <Clock size={14} />),
     
//     //   getItem("Download Report", "download", "/reports/download", <Download size={14} />),
//     ]),
//     // getItem("Reports Results", "reports-results", ROUTES.REPORTS_RESULTS, <Code2 size={18} />),
//     getItem("Scripts", "script", ROUTES.SCRIPTS, <Code2 size={18} />),
//     getItem("Scenarios", "scenario", ROUTES.SCENARIOS, <Terminal size={18} />),
//     getItem("All Results", "results", "/dashboards/results", <FileJson size={18} />),
//     getItem("Utility", "utility-parent", undefined, <Settings size={18} />, [
//       getItem("Download Recorder", "rec", "/utility/recorder", <Download size={14} />),
//       getItem("Load Generator", "gen", "/utility/generator", <Cpu size={14} />),
//       getItem("Release Management", "rel-mg", ROUTES.RELEASE_MANAGEMENT, <HardDrive size={14} />),
//       getItem("Execution Scheduler", "sched", "/utility/scheduler", <Calendar size={14} />),
//     ]),

//       getItem("Storm Crawler", "ui-storm", "/dashboards/client-side-dashboards/strom-crawler", <FileText size={14} />),
//       getItem("Live Dashboard", "bot-live", "/dashboards/client-side-dashboards/ui-live-dashboard/live-dashboard", <FileText size={14} />), 

//     getItem("Performance Bot", "bot-parent", undefined, <Bot size={18} />, [
//       getItem("Live Dashboard", "bot-live", "/bot/live", <Activity size={14} />),
//       getItem("Report Dashboard", "bot-rep", "/bot/reports", <FileText size={14} />),
//       getItem("Performance Scenario", "bot-scen", "/bot/scenarios", <BarChart3 size={14} />),
//       getItem("Scripts", "bot-script", "/bot/scripts", <Code2 size={14} />),
//     ]),
//   ];

//   return (
//     // Background and Border classes now react to isDarkMode
//     <div className={`h-full flex flex-col border-r transition-colors duration-300 ${isDarkMode ? "bg-[#050B15] border-gray-800" : "bg-white border-gray-200"}`}>
//       <div className={`p-4 border-b flex items-center gap-3 ${isDarkMode ? "border-gray-800" : "border-gray-200"}`}>
//         <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
//         {!collapsed && <span className={`font-bold text-lg ${isDarkMode ? "text-white" : "text-gray-800"}`}>Autoload.AI</span>}
//       </div>

//       <div className="flex-1 overflow-y-auto pt-4 pb-12">
//         <Menu
//           key={role + (isDarkMode ? 'dark' : 'light')} // Added theme to key for instant refresh
//           mode="inline"
//           theme={isDarkMode ? "dark" : "light"} // Ant Design theme switch
//           selectedKeys={[pathname]}
//           // selectedKeys={[items.find(item => item.url === pathname)?.key || ""]}
//           defaultOpenKeys={['dashboard-parent']}
//           items={items}
//           inlineCollapsed={collapsed}
//           className="bg-transparent border-none"
//         />
//       </div>

//       {/* FOOTER SECTION: Theme Toggle and Logout */}
//      <div className={`p-4 border-t flex ${collapsed ? "flex-col" : "flex-row"} items-center justify-center gap-4 ${isDarkMode ? "border-gray-800" : "border-gray-200"}`}>
  
//   {/* Toggle Button */}
//   {/* <Tooltip title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
//     <Button
//       onClick={toggleTheme}
//       type="text"
//       icon={
//         isDarkMode ? (
//           <SunOutlined style={{ color: "#fadb14", fontSize: "24px" }} />
//         ) : (
//           <MoonOutlined style={{ color: "#4b5563", fontSize: "24px" }} />
//         )
//       }
//       style={{ 
//         width: collapsed ? '100%' : '40%', 
//         display: "flex", 
//         justifyContent: "center", 
//         alignItems: "center" 
//       }}
//     />
//   </Tooltip> */}

//   {/* Logout Button */}
//   {/* <Tooltip title="Logout">
//     <Button 
//       onClick={handleLogout} 
//       type="link" 
//       className="text-gray-400 hover:text-red-500" 
//       icon={<LogoutOutlined style={{ fontSize: 24 }} />} 
//       style={{ 
//         width: collapsed ? '100%' : '40%', 
//         display: "flex", 
//         justifyContent: collapsed ? "center" : "right",
//         alignItems: "center"
//       }} 
//     />
//   </Tooltip> */}
// </div>
//     </div>
//   );
// };

// export default SideBar;

// "use client";

// import React, { useState, useEffect } from "react";
// import { Menu } from "antd";
// import { useRouter, usePathname } from "next/navigation";
// import {
//   LayoutDashboard, Activity, FileText, Code2,
//   Terminal, BarChart3, Settings, Bot, Zap,
//   Calendar, FileJson, Download, Upload, Cpu,
//   HardDrive, Key, BarChart
// } from "lucide-react";
// import "./sidebar.css";

// const getCurrentUser = () => {
//   if (typeof window === "undefined") return {};
//   const user = localStorage.getItem('currentUser');
//   return user ? JSON.parse(user) : {};
// };

// const getRole = () => getCurrentUser()?.role;

// import { ROLES } from "@/lib/role-config";
// import { ROUTES } from "@/lib/routes";
// import { useUIStore } from "@/store";

// interface SideBarProps {
//   collapsed: boolean;
//   isDarkMode: boolean;
//   toggleTheme: () => void;
// }

// const SideBar: React.FC<SideBarProps> = ({
//   collapsed,
//   isDarkMode,
//   toggleTheme
// }) => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const [role, setRole] = useState<string>("");

//   useEffect(() => {
//     const currentRole = getRole();
//     if (currentRole) setRole(currentRole);
//   }, []);

//   const getItem = (label: any, key: string, url?: string, icon?: any, children?: any) => ({
//     key: url ? url : key,
//     icon,
//     children,
//     label,
//     onClick: () => url ? router.push(url) : null,
//   });

//   // const getDashboardItems = () => {
//   //   const subItems = [];
//   //   const common = [
//   //     getItem("Performance Bot Dashboard", "bot-db", "/dashboards/performance-bot", <Bot size={16} />),
//   //     getItem("Engineer", "engineer-db", ROUTES.ENGINEER_DASHBOARD, <Zap size={16} />),
//   //   ];

//   //   if (role === ROLES.PROGRAM_MANAGER) {
//   //     subItems.push(
//   //       getItem("Project", "project-db", ROUTES.PROJECT_DASHBOARD, <BarChart size={16} />),
//   //       getItem("Release", "release-db", ROUTES.RELEASE_DASHBOARD, <Calendar size={16} />),
//   //       ...common,
//   //       getItem("Licence Module", "licence", "/dashboards/licence", <Key size={16} />)
//   //     );
//   //   } else if (role === ROLES.PROJECT_MANAGER) {
//   //     subItems.push(
//   //       getItem("Release", "release-db", ROUTES.RELEASE_DASHBOARD, <Calendar size={16} />),
//   //       ...common
//   //     );
//   //   } else {
//   //     subItems.push(...common);
//   //   }
//   //   return subItems;
//   // };
// const { dashboardType } = useUIStore();
//   const items = [
//     getItem("Dashboard", "dashboard-parent", ROUTES.MAIN_DASHBOARD, <LayoutDashboard size={18} />, ),

//     // dashboardType === 'server' &&
//     getItem("Live-Test", "live-test", ROUTES.LIVE_DASHBOARD, <Activity size={18} />),
//     // : getItem("Live Dashboard", "bot-live", "/dashboards/client-side-dashboards/ui-live-dashboard/live-dashboard", <FileText size={14} />),

//     getItem("Results", "reports-parent", undefined, <FileText size={18} />, [
//       getItem("Upload Result", "upload", ROUTES.UPLOAD_RESULTS, <Upload size={14} />),
//       getItem("Reports Results", "reports-results", ROUTES.REPORTS_RESULTS, <Code2 size={18} />),
//     ]), 

//     // dashboardType === 'server'
//   getItem("Scripts", "script", ROUTES.SCRIPTS, <Code2 size={18} />),
//   getItem("Client Scripts", "client-script", "/dashboards/client-side-dashboards/client-side-scripts", <FileText size={14} />),

//     getItem("Scenarios", "scenario", ROUTES.SCENARIOS, <Terminal size={18} />),
//     // getItem("All Results", "results", "/dashboards/results", <FileJson size={18} />),
//     getItem("Utility", "utility-parent", undefined, <Settings size={18} />, [
//       // getItem("Download Recorder", "rec", "/utility/recorder", <Download size={14} />),
//       // getItem("Load Generator", "gen", "/utility/generator", <Cpu size={14} />),
//       getItem("Release Management", "rel-mg", ROUTES.RELEASE_MANAGEMENT, <HardDrive size={14} />),
//       // getItem("Execution Scheduler", "sched", "/utility/scheduler", <Calendar size={14} />),
//     ]),
//     getItem("Storm Crawler", "ui-storm", "/dashboards/client-side-dashboards/strom-crawler", <FileText size={14} />),
//     // getItem("Live Dashboard", "bot-live", "/dashboards/client-side-dashboards/ui-live-dashboard/live-dashboard", <FileText size={14} />), 
//     getItem("Scripts View", "script-view", "/dashboards/client-side-dashboards/client-scripts-create-view", <Code2 size={14} />),

//     // getItem("Performance Bot", "bot-parent", undefined, <Bot size={18} />, [
//     //   getItem("Live Dashboard", "bot-live", "/bot/live", <Activity size={14} />),
//     //   getItem("Report Dashboard", "bot-rep", "/bot/reports", <FileText size={14} />),
//     //   getItem("Performance Scenario", "bot-scen", "/bot/scenarios", <BarChart3 size={14} />),
//     //   getItem("Scripts View", "script-view", "/dashboards/client-side-dashboards/client-scripts-create-view", <Code2 size={14} />),
//     // ]),

//   ];

//   return (
//     <div className={`h-full flex flex-col ${
//       isDarkMode ? "bg-[#050B15] border-r border-gray-800" : "bg-white border-r border-gray-200"
//     }`}>
//       <div className={`p-4 border-b flex items-center gap-3 ${isDarkMode ? "border-gray-800" : "border-gray-200"}`}>
//         <div className="w-9 h-9 rounded-lg flex items-center justify-center ">
//          <img src="/side-logo-small.svg " alt="Logo" className="w-8 h-8" />
//         </div>
//         {!collapsed && (
//           <span className={`font-bold text-lg whitespace-nowrap ${isDarkMode ? "text-white" : "text-gray-800"}`}>
//             Autoload.AI
//           </span>
//         )}
//       </div>

//       <div className="flex-1 overflow-y-auto pt-4 pb-12">
//         <Menu
//           key={role + (isDarkMode ? 'dark' : 'light')}
//           mode="inline"
//           theme={isDarkMode ? "dark" : "light"}
//           selectedKeys={[pathname]}
//           defaultOpenKeys={['dashboard-parent']}
//           items={items}
//           inlineCollapsed={collapsed}
//           className="bg-transparent border-none"
//         />
//       </div>
//     </div>
//   );
// };

// export default SideBar;

// "use client";

// import React, { useState, useEffect } from "react";
// import { Menu } from "antd";
// import { useRouter, usePathname } from "next/navigation";
// import {
//   LayoutDashboard, Activity, FileText, Code2,
//   Terminal, Settings, Upload, HardDrive
// } from "lucide-react";
// import "./sidebar.css";

// const getCurrentUser = () => {
//   if (typeof window === "undefined") return {};
//   const user = localStorage.getItem('currentUser');
//   return user ? JSON.parse(user) : {};
// };

// const getRole = () => getCurrentUser()?.role;

// import { ROUTES } from "@/lib/routes";
// import { useUIStore } from "@/store";

// interface SideBarProps {
//   collapsed: boolean;
//   isDarkMode: boolean;
//   toggleTheme: () => void;
// }

// const SideBar: React.FC<SideBarProps> = ({
//   collapsed,
//   isDarkMode
// }) => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const [role, setRole] = useState<string>("");

//   useEffect(() => {
//     const currentRole = getRole();
//     if (currentRole) setRole(currentRole);
//   }, []);

//   const getItem = (label: any, key: string, url?: string, icon?: any, children?: any) => ({
//     key: url || key,
//     icon,
//     children,
//     label,
//     onClick: () => url ? router.push(url) : null,
//   });

//   const { dashboardType } = useUIStore();

//   const items = [
//     getItem("Dashboard", "dashboard-parent", ROUTES.MAIN_DASHBOARD, <LayoutDashboard size={18} />),
//     getItem("Live-Test", "live-test", ROUTES.LIVE_DASHBOARD, <Activity size={18} />),
//     getItem("Results", "reports-parent", undefined, <FileText size={18} />, [
//       getItem("Upload Result", "upload", ROUTES.UPLOAD_RESULTS, <Upload size={14} />),
//       getItem("Reports Results", "reports-results", ROUTES.REPORTS_RESULTS, <Code2 size={18} />),
//     ]), 
//     getItem("Scripts", "script", ROUTES.SCRIPTS, <Code2 size={18} />),
//     getItem("Client Scripts", "client-script", "/dashboards/client-side-dashboards/client-side-scripts", <FileText size={14} />),
//     getItem("Scenarios", "scenario", ROUTES.SCENARIOS, <Terminal size={18} />),
//     getItem("Utility", "utility-parent", undefined, <Settings size={18} />, [
//       getItem("Release Management", "rel-mg", ROUTES.RELEASE_MANAGEMENT, <HardDrive size={14} />),
//     ]),
//     getItem("Storm Crawler", "ui-storm", "/dashboards/client-side-dashboards/strom-crawler", <FileText size={14} />),
//     getItem("Scripts View", "script-view", "/dashboards/client-side-dashboards/client-scripts-create-view", <Code2 size={14} />),
//   ];

//   // Flexible Path Matching Algorithm: Current URL path check
//   const getSelectedKeys = () => {
//     if (!pathname) return [];
    
//     // Check if pathname matches any item URL directly or as a sub-path
//     const allUrls = [
//       ROUTES.MAIN_DASHBOARD,
//       ROUTES.LIVE_DASHBOARD,
//       ROUTES.UPLOAD_RESULTS,
//       ROUTES.REPORTS_RESULTS,
//       ROUTES.SCRIPTS,
//       "/dashboards/client-side-dashboards/client-side-scripts",
//       ROUTES.SCENARIOS,
//       ROUTES.RELEASE_MANAGEMENT,
//       "/dashboards/client-side-dashboards/strom-crawler",
//       "/dashboards/client-side-dashboards/client-scripts-create-view"
//     ];

//     const matched = allUrls.find(url => url && (pathname === url || pathname.startsWith(url)));
//     return matched ? [matched] : [pathname];
//   };

//   return (
//     <div className={`h-full flex flex-col ${
//       isDarkMode ? "bg-[#050B15] border-r border-gray-800" : "bg-white border-r border-gray-200"
//     }`}>
//       <div className={`p-4 border-b flex items-center gap-3 ${isDarkMode ? "border-gray-800" : "border-gray-200"}`}>
//         <div className="w-9 h-9 rounded-lg flex items-center justify-center">
//           <img src="/side-logo-small.svg" alt="Logo" className="w-8 h-8" />
//         </div>
//         {!collapsed && (
//           <span className={`font-bold text-lg whitespace-nowrap ${isDarkMode ? "text-white" : "text-gray-800"}`}>
//             Autoload.AI
//           </span>
//         )}
//       </div>

//       <div className="flex-1 overflow-y-auto pt-4 pb-12">
//         <Menu
//           key={role + (isDarkMode ? 'dark' : 'light')}
//           mode="inline"
//           theme={isDarkMode ? "dark" : "light"}
//           selectedKeys={getSelectedKeys()}
//           defaultOpenKeys={['reports-parent', 'utility-parent']}
//           items={items}
//           inlineCollapsed={collapsed}
//           className="custom-autoload-sidebar-menu"
//         />
//       </div>
//     </div>
//   );
// };

// export default SideBar;

"use client";

import React, { useState, useEffect } from "react";
import { Menu } from "antd";
import { useRouter, usePathname } from "next/navigation";
import {
  LayoutDashboard, Activity, FileText, Code2,
  Terminal, Settings, Upload, HardDrive
} from "lucide-react";
import "./sidebar.css";

const getCurrentUser = () => {
  if (typeof window === "undefined") return {};
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : {};
};

const getRole = () => getCurrentUser()?.role;

import { ROUTES } from "@/lib/routes";

interface SideBarProps {
  collapsed: boolean;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const SideBar: React.FC<SideBarProps> = ({ collapsed, isDarkMode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [role, setRole] = useState<string>("");
  // Controlled state for Submenu collapse/expand to avoid automatic opening
  const [openKeys, setOpenKeys] = useState<string[]>([]);

  useEffect(() => {
    const currentRole = getRole();
    if (currentRole) setRole(currentRole);
  }, []);

  const getItem = (label: any, key: string, url?: string, icon?: any, children?: any) => ({
    key: url || key,
    icon,
    children,
    label,
    onClick: () => url ? router.push(url) : null,
  });

  const items = [
    getItem("Dashboard", "dashboard-parent", ROUTES.MAIN_DASHBOARD, <LayoutDashboard size={18} />),
    getItem("Live-Test", "live-test", ROUTES.LIVE_DASHBOARD, <Activity size={18} />),
    getItem("Results", "reports-parent", undefined, <FileText size={18} />, [
      getItem("Upload Result", "upload", ROUTES.UPLOAD_RESULTS, <Upload size={14} />),
      getItem("Reports Results", "reports-results", ROUTES.REPORTS_RESULTS, <Code2 size={18} />),
    ]), 
    getItem("Scripts", "script", ROUTES.SCRIPTS, <Code2 size={18} />),
    getItem("Client Scripts", "client-script", "/dashboards/client-side-dashboards/client-side-scripts", <FileText size={14} />),
    getItem("Scenarios", "scenario", ROUTES.SCENARIOS, <Terminal size={18} />),
    getItem("Utility", "utility-parent", undefined, <Settings size={18} />, [
      getItem("Release Management", "rel-mg", ROUTES.RELEASE_MANAGEMENT, <HardDrive size={14} />),
    ]),
    getItem("Storm Crawler", "ui-storm", "/dashboards/client-side-dashboards/strom-crawler", <FileText size={14} />),
    getItem("Scripts View", "script-view", "/dashboards/client-side-dashboards/client-scripts-create-view", <Code2 size={14} />),
  ];

  const getSelectedKeys = () => {
    if (!pathname) return [];
    
    const allUrls = [
      ROUTES.MAIN_DASHBOARD,
      ROUTES.LIVE_DASHBOARD,
      ROUTES.UPLOAD_RESULTS,
      ROUTES.REPORTS_RESULTS,
      ROUTES.SCRIPTS,
      "/dashboards/client-side-dashboards/client-side-scripts",
      ROUTES.SCENARIOS,
      ROUTES.RELEASE_MANAGEMENT,
      "/dashboards/client-side-dashboards/strom-crawler",
      "/dashboards/client-side-dashboards/client-scripts-create-view"
    ];

    const matched = allUrls.find(url => url && (pathname === url || pathname.startsWith(url)));
    return matched ? [matched] : [pathname];
  };

  return (
    <div className={`h-full flex flex-col transition-colors duration-200 ${
      isDarkMode ? "bg-[#050B15] border-r border-gray-800" : "bg-white border-r border-slate-200"
    }`}>
      <div className={`p-3 border-b flex items-center gap-3 ${
        isDarkMode ? "border-gray-800" : "border-slate-200"
      }`}>
        <div className="w-9 h-9 rounded-lg flex items-center justify-center">
          <img  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/side-logo-small.svg`} alt="Logo" className="w-8 h-8" />
        </div>
        {!collapsed && (
          <span className={`font-bold text-lg whitespace-nowrap ${
            isDarkMode ? "text-white" : "text-slate-900"
          }`}>
            Autoload.AI
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto pt-4 pb-12">
        <Menu
          mode="inline"
          theme={isDarkMode ? "dark" : "light"}
          selectedKeys={getSelectedKeys()}
          openKeys={openKeys}
          onOpenChange={(keys) => setOpenKeys(keys as string[])}
          items={items}
          inlineCollapsed={collapsed}
          className="custom-autoload-sidebar-menu"
        />
      </div>
    </div>
  );
};

export default SideBar;