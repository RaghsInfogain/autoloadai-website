// 'use client'

// import { useEffect, useState } from 'react'
// import { usePathname } from 'next/navigation'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//   Search, Bell, Plus, ChevronDown, Settings, LogOut,
//   User, Moon, Sun, Play, FileCode2, Layers,
//   Activity, Menu, Server, Monitor,
// } from 'lucide-react'
// import { cn } from '@/lib/utils'
// // Aapke store se theme aur state nikal rahe hain
// import { useUIStore, useNotificationStore } from '@/store' 
// import { getCurrentUser } from '@/lib/auth'

// const applications = [
//   { value: 'ecommerce', label: 'E-Commerce Portal' },
//   { value: 'api', label: 'API Gateway' },
//   { value: 'mobile', label: 'Mobile Backend' },
// ]
// const environments = [
//   { value: 'production', label: 'Production' },
//   { value: 'staging', label: 'Staging' },
//   { value: 'dev', label: 'Development' },
// ]

// const quickActions = [
//   { name: 'New Test Run', icon: Play, href: '/execution/new', color: 'text-green-500' },
//   { name: 'Create Script', icon: FileCode2, href: '/scripts/new', color: 'text-blue-400' },
//   { name: 'New Scenario', icon: Layers, href: '/scenarios/new', color: 'text-purple-400' },
//   { name: 'Live Monitor', icon: Activity, href: '/monitoring', color: 'text-orange-400' },
// ]

// export function Header() {
//   const pathname = usePathname()
//   const isDashboard = pathname.includes('/dashboard') // Path check
//   const [userMenuOpen, setUserMenuOpen] = useState(false)
//   const [quickActionsOpen, setQuickActionsOpen] = useState(false)

//   const {
//     theme, setTheme, setMobileMenuOpen,
//     dashboardApplication, dashboardEnvironment,
//     dashboardType, dashboardSearch,
//     setDashboardApplication, setDashboardEnvironment,
//     setDashboardType, setDashboardSearch,
//   } = useUIStore()

//   const { unreadCount } = useNotificationStore()
// const [user, setUser] = useState({
//   name: "",
//   role: "",
// })

// useEffect(() => {
//   const currentUser = getCurrentUser()

//   setUser({
//     name: currentUser?.name || "",
//     role: currentUser?.role || "",
//   })
// }, [])
// //   const currentUser = getCurrentUser();
// //   console.log("Current User in Header:", currentUser);

// // const user = {
// //   name: currentUser?.name ,
// // //   email: currentUser?.email,
// //   role: currentUser?.role ,
// // };

//   return (
//     <header className="h-16 bg-[var(--db-bg-sidebar)] backdrop-blur-xl border-b border-[var(--db-border)] flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30 transition-all duration-300">

//       {/* LEFT: Filters & Search */}
//       <div className="flex items-center gap-3 flex-1 min-w-0">
//         <button
//           onClick={() => setMobileMenuOpen(true)}
//           className="lg:hidden p-2 rounded-lg hover:bg-[var(--db-menu-hover)] text-[var(--db-text-muted)]"
//         >
//           <Menu className="w-5 h-5" />
//         </button>

//         {isDashboard && (
//           <div className="flex items-center gap-3 overflow-hidden">
//             {/* Project Select */}
//             <select
//               value={dashboardApplication}
//               onChange={(e) => setDashboardApplication(e.target.value)}
//               className="porjectSelector h-9 px-3 rounded-lg bg-transparent border border-[var(--db-border)] text-[var(--db-text-main)] text-sm outline-none focus:border-[var(--db-accent)]"
//             >
//               {applications.map((opt) => (
//                 <option key={opt.value} value={opt.value} className="bg-[var(--db-bg-sidebar)]">{opt.label}</option>
//               ))}
//             </select>

//             {/* Env Select */}
//             <select
//               value={dashboardEnvironment}
//               onChange={(e) => setDashboardEnvironment(e.target.value)}
//               className="porjectSelector h-9 px-3 rounded-lg bg-transparent border border-[var(--db-border)] text-[var(--db-text-main)] text-sm outline-none focus:border-[var(--db-accent)]"
//             >
//               {environments.map((opt) => (
//                 <option key={opt.value} value={opt.value} className="bg-[var(--db-bg-sidebar)]">{opt.label}</option>
//               ))}
//             </select>

//             {/* Client/Server Toggle */}
//             <div className="flex rounded-lg border border-[var(--db-border)] overflow-hidden bg-[var(--db-bg-body)]">
//               <button
//                 onClick={() => setDashboardType('server')}
//                 className={cn(
//                   'flex items-center gap-2 px-3 py-1.5 text-xs font-medium transition-all',
//                   dashboardType === 'server' ? 'bg-[var(--db-accent)] text-white' : 'text-[var(--db-text-muted)] hover:text-[var(--db-text-main)]'
//                 )}
//               >
//                 <Server size={14} /> <span>Server</span>
//               </button>
//               <button
//                 onClick={() => setDashboardType('client')}
//                 className={cn(
//                   'flex items-center gap-2 px-3 py-1.5 text-xs font-medium transition-all',
//                   dashboardType === 'client' ? 'bg-[var(--db-accent)] text-white' : 'text-[var(--db-text-muted)] hover:text-[var(--db-text-main)]'
//                 )}
//               >
//                 <Monitor size={14} /> <span>Client</span>
//               </button>
//             </div>

//             {/* Global Search with Neon Focus */}
//             <div className="relative max-w-[280px] hidden md:block">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--db-text-muted)]" />
//               <input
//                 type="text"
//                 placeholder="Search metrics..."
//                 value={dashboardSearch}
//                 onChange={(e) => setDashboardSearch(e.target.value)}
//                 className="custom-search-input pl-10 pr-4 py-1.5 w-full text-sm outline-none"
//               />
//             </div>
//           </div>
//         )}
//       </div>

//       {/* RIGHT: User & Theme */}
//       <div className="flex items-center gap-3">
//         {/* Quick Actions Dropdown (Aapka Framer Logic) */}
//         <div className="relative hidden sm:block">
//           <button
//             onClick={() => setQuickActionsOpen(!quickActionsOpen)}
//             className="flex items-center gap-2 px-4 py-2 bg-[var(--db-accent)] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-all"
//           >
//             <Plus size={16} /> Quick Actions <ChevronDown size={14} className={cn(quickActionsOpen && 'rotate-180')} />
//           </button>
//           <AnimatePresence>
//             {quickActionsOpen && (
//               <motion.div
//                 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
//                 className="absolute right-0 mt-2 w-52 bg-[var(--db-bg-card)] border border-[var(--db-border)] rounded-xl shadow-2xl p-2 z-50"
//               >
//                 {quickActions.map((action) => (
//                   <a key={action.name} href={action.href} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-[var(--db-menu-hover)] text-[var(--db-text-main)] text-sm transition-colors">
//                     <action.icon className={cn('w-4 h-4', action.color)} /> {action.name}
//                   </a>
//                 ))}
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>

//         {/* Theme Toggle Button */}
//         <button
//           onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
//           className="p-2.5 rounded-lg border border-[var(--db-border)] text-[var(--db-text-muted)] hover:text-[var(--db-accent)] hover:border-[var(--db-accent)] transition-all bg-[var(--db-bg-body)]"
//         >
//           {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
//         </button>

//         {/* User Profile */}
//         <div className="flex items-center gap-3 pl-3 border-l border-[var(--db-border)]">
//           <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[var(--db-accent)] to-purple-500 flex items-center justify-center text-white font-bold text-xs">
//             RK
//           </div>
//           <div className="hidden lg:block text-left">
//             <p className="text-sm font-semibold text-[var(--db-text-main)] leading-none">{user.name}</p>
//             <p className="text-[10px] text-[var(--db-text-muted)] mt-1 uppercase tracking-wider">{user.role}</p>
//           </div>
//         </div>
//       </div>
//     </header>
//   )
// }


// stable code for reference
// 'use client'

// import { useEffect, useState } from 'react'
// import { usePathname } from 'next/navigation'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//     Search, Plus, ChevronDown, Moon, Sun,
//     Play, FileCode2, Layers, Activity,
//     Menu, Server, Monitor
// } from 'lucide-react'

// import { cn } from '@/lib/utils'
// import { useUIStore, useNotificationStore } from '@/store'
// import { getCurrentUser } from '@/lib/auth'

// import './dashboard-header.css'
// import { Button, Dropdown, Input, MenuProps, Tooltip } from 'antd'
// import ProjectSelector from '../Project-Selector/project-selector'
// import { useRouter } from 'next/navigation';
// import { ROUTES } from '@/lib/routes'
// import { LogoutOutlined, SunOutlined, MoonOutlined } from "@ant-design/icons";

// const applications = [
//     { value: 'ecommerce', label: 'E-Commerce Portal' },
//     { value: 'api', label: 'API Gateway' },
//     { value: 'mobile', label: 'Mobile Backend' },
// ]

// const environments = [
//     { value: 'production', label: 'Production' },
//     { value: 'staging', label: 'Staging' },
//     { value: 'dev', label: 'Development' },
// ]

// const quickActions = [
//     { name: 'New Test Run', icon: Play, iconColor: '#22c55e', href: '/execution/new' },
//     { name: 'Create Script', icon: FileCode2, iconColor: '#3b82f6', href: '/scripts/new' },
//     { name: 'New Scenario', icon: Layers, iconColor: '#8b5cf6', href: '/scenarios/new' },
//     { name: 'Live Monitor', icon: Activity, iconColor: '#10b981', href: '/monitoring' },
// ]

// export function Header({
//     isDarkMode,
//     toggleTheme
// }: {
//     isDarkMode: boolean,
//     toggleTheme: () => void
// }) {

//     const pathname = usePathname()
//     const isDashboard = pathname.includes('/dashboard')

//     const [quickActionsOpen, setQuickActionsOpen] = useState(false)
//     const [quickActionsOpenUser, setQuickActionsOpenUser] = useState(false)
//     const router = useRouter();

//     const quickActionItems = quickActions.map((action) => {
//         const Icon = action.icon;
//         return {
//             key: action.name,
//             label: (
//                 <a
//                     onClick={() => router.push(action.href)}
//                     className="quick-item-link"
//                 // style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--db-text-main)' }}
//                 >
//                     <Icon size={16} color={action.iconColor || 'var(--db-accent)'} />
//                     <span style={{ fontSize: '14px' }}>{action.name}</span>
//                 </a>
//             ),
//         };
//     });
//     //   const handleProjectUpdate = (id: number) => {
//     //     // 1. Storage update
//     //     localStorage.setItem("projectId", id.toString());

//     //     // 2. Refresh logic - Next.js tarike se
//     //     // window.location.reload() sabse best hai taaki saari child APIs trigger ho jayein
//     //     window.location.reload(); 
//     //   };
//     const handleProjectUpdate = (id: number) => {
//         localStorage.setItem("projectId", id.toString());
//         window.dispatchEvent(new Event("projectChanged"));
//     };

//     const {
//         theme, setTheme, setMobileMenuOpen,
//         dashboardApplication, dashboardEnvironment,
//         dashboardType, dashboardSearch,
//         setDashboardApplication, setDashboardEnvironment,
//         setDashboardType, setDashboardSearch,
//     } = useUIStore()

//     const { unreadCount } = useNotificationStore()

//     const [user, setUser] = useState<any>({})

//     const name = user?.name || "User"
//     const role = user?.role || ""
//     const email = user?.email || ""
//     console.log("User in Header:", user);

//     const profileItems: MenuProps["items"] = [
//         {
//             key: "account",
//             label: "My Account"
//         },
//         {
//             key: "email",
//             label: email,
//             disabled: true
//         },
//         {
//             key: "settings",
//             label: "Settings"
//         },
//         {
//             type: "divider"
//         },
//         {
//             key: "logout",
//             label: (
//                 <span style={{ color: "#ff4d4f" }}>
//                     <LogoutOutlined style={{ marginRight: 6, color: "#ff4d4f" }} />
//                     Logout
//                 </span>
//             ),
//             //    danger: true
//         }
//     ]
//     const handleProfileClick = ({ key }: any) => {

//         if (key === "logout") {
//             localStorage.removeItem("user");
//             localStorage.removeItem("token");

//             router.push(ROUTES.LOGIN);
//         }

//     };

//     useEffect(() => {

//         const storedUser = localStorage.getItem("currentUser");
//         console.log("Stored User in localStorage:", storedUser); // Debug log

//         if (storedUser) {
//             setUser(JSON.parse(storedUser))
//         }

//     }, [])


//     return (

//         <header className="header">

//             <div className="header-left">

//                 <button
//                     onClick={() => setMobileMenuOpen(true)}
//                     className="mobile-menu-btn"
//                 >
//                     <Menu size={20} />
//                 </button>

//                 {isDashboard && (

//                     <div className="dashboard-controls">

//                         {/* <select
//                             value={dashboardApplication}
//                             onChange={(e) => setDashboardApplication(e.target.value)}
//                             className="project-selector"
//                         >
//                             {applications.map((opt) => (
//                                 <option key={opt.value} value={opt.value}>{opt.label}</option>
//                             ))}
//                         </select> */}
//                         <ProjectSelector onProjectChange={handleProjectUpdate} />

//                         {/* <select
//                             value={dashboardEnvironment}
//                             onChange={(e) => setDashboardEnvironment(e.target.value)}
//                             className="project-selector"
//                         >
//                             {environments.map((opt) => (
//                                 <option key={opt.value} value={opt.value}>{opt.label}</option>
//                             ))}
//                         </select> */}

//                         <div className="toggle-container">

//                             <button
//                                 onClick={() => setDashboardType('server')}
//                                 className={cn("toggle-btn", dashboardType === 'server' && "active")}
//                             >
//                                 <Server size={14} /> Server
//                             </button>

//                             <button
//                                 onClick={() => setDashboardType('client')}
//                                 className={cn("toggle-btn", dashboardType === 'client' && "active")}
//                             >
//                                 <Monitor size={14} /> Client
//                             </button>

//                         </div>

//                         <div className="search-box">

//                             <Search className="search-icon" />

//                             <Input
//                                 type="text"
//                                 placeholder="Search metrics..."
//                                 value={dashboardSearch}
//                                 onChange={(e) => setDashboardSearch(e.target.value)}
//                                 className="search-input"
//                             />

//                         </div>

//                     </div>

//                 )}

//             </div>


//             <div className="header-right">

//                 <div className="quick-actions">

//                     {/* <button
//                         onClick={() => setQuickActionsOpen(!quickActionsOpen)}
//                         className="quick-btn"
//                     >

//                         <Plus size={16} />
//                         Quick Actions
//                         <ChevronDown size={14} />

//                     </button> */}
//                     <Dropdown
//                         menu={{ items: quickActionItems }}
//                         trigger={['click']}
//                         getPopupContainer={(trigger) => trigger.parentElement!}
//                         placement="bottomRight"
//                         // overlayClassName hata kar ye likho:
//                         classNames={{ root: 'custom-quick-dropdown' }}
//                         // overlayClassName='custom-quick-dropdown'
//                         onOpenChange={(open) => setQuickActionsOpen(open)}
//                     >
//                         <div className="quick-btn" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
//                             <Plus size={16} />
//                             Quick Actions
//                             <ChevronDown
//                                 size={14}
//                                 style={{
//                                     transform: quickActionsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
//                                     transition: '0.3s'
//                                 }}
//                             />
//                         </div>
//                     </Dropdown>
//                 </div>


//                 {/* <button
//                     onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
//                     className="theme-btn"
//                 >
//                     {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
//                 </button> */}
//                 <Tooltip title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
//                     <Button
//                         onClick={toggleTheme}
//                         type="text"
//                         icon={
//                             isDarkMode ? (
//                                 <SunOutlined style={{ color: "#fadb14", fontSize: "24px" }} />
//                             ) : (
//                                 <MoonOutlined style={{ color: "#4b5563", fontSize: "24px" }} />
//                             )
//                         }
//                         style={{
//                             // width: collapsed ? '100%' : '40%', 
//                             display: "flex",
//                             justifyContent: "center",
//                             alignItems: "center"
//                         }}
//                     />
//                 </Tooltip>


//                 {/* <div className="user-profile">

//                     <div className="avatar">
//                         {user.name?.slice(0, 2).toUpperCase()}
//                     </div> */}
//                 <Dropdown
//                     menu={{
//                         items: profileItems,
//                         onClick: handleProfileClick
//                     }}
//                     trigger={["click"]}
//                     placement="bottomRight"
//                     classNames={{ root: 'user-dropdown' }}
//                     getPopupContainer={(trigger) => trigger.parentElement!}
//                     onOpenChange={(open) => setQuickActionsOpenUser(open)}
//                 >

//                     <div className="user-profile">

//                         <div className="avatar">
//                             {name?.slice(0, 2).toUpperCase()}
//                         </div>

//                         <div className="user-text">
//                             <p className="user-name">{name}</p>
//                             <p className="user-role">{role}</p>
//                         </div>
//                         <ChevronDown
//                             size={18}
//                             style={{
//                                 transform: quickActionsOpenUser ? 'rotate(180deg)' : 'rotate(0deg)',
//                                 transition: '0.3s'
//                             }}
//                         />
//                     </div>

//                 </Dropdown>

//                 {/* </div> */}

//             </div>

//         </header>

//     )

// }

// 'use client'

// import { useEffect, useState } from 'react'
// import { usePathname, useRouter } from 'next/navigation'
// import {
//   Search, Plus, ChevronDown,
//   Play, FileCode2, Layers, Activity,
//   Menu, Server, Monitor
// } from 'lucide-react'

// import { cn } from '@/lib/utils'
// import { useUIStore, useNotificationStore } from '@/store'

// import './dashboard-header.css'
// import { Button, Dropdown, Input, MenuProps, Select, Tooltip } from 'antd'
// import ProjectSelector from '../Project-Selector/project-selector'
// import { ROUTES } from '@/lib/routes'
// import { LogoutOutlined, SunOutlined, MoonOutlined } from "@ant-design/icons"
// import { END_POINTS } from '@/constants/EndPoints'
// import axios from 'axios'
// import { useReleaseStore } from '@/store/releaseStore'

// interface User {
//   name?: string
//   role?: string
//   email?: string
// }

// interface HeaderProps {
//   isDarkMode: boolean
//   toggleTheme: () => void
// }
// interface Release {
//   releaseId: string;
//   deleted?: boolean;
// }

// const quickActions = [
//   { name: 'New Test Run', icon: Play, iconColor: '#22c55e', href: '/execution/new' },
//   { name: 'Create Script', icon: FileCode2, iconColor: '#3b82f6', href: '/scripts/new' },
//   { name: 'New Scenario', icon: Layers, iconColor: '#8b5cf6', href: '/scenarios/new' },
//   { name: 'Live Monitor', icon: Activity, iconColor: '#10b981', href: '/monitoring' },
// ]

// export function Header({ isDarkMode, toggleTheme }: HeaderProps) {
//   const pathname = usePathname()
//   const isDashboard = pathname.includes('/dashboard')
//   const router = useRouter()

//   const [quickActionsOpen, setQuickActionsOpen] = useState(false)
//   const [userDropdownOpen, setUserDropdownOpen] = useState(false)

//   const [user, setUser] = useState<User>({})
//   const [releaseData, setReleaseData] =
//     useState<Release[]>([]);
//   const [selectedRelease, setSelectedRelease] =
//     useState<string>();
//   const setReleaseId = useReleaseStore(
//     (state) => state.setReleaseId
//   );

//   const {
//     setMobileMenuOpen,
//     dashboardType,
//     dashboardSearch,
//     setDashboardType,
//     setDashboardSearch,
//   } = useUIStore()

//   const { unreadCount } = useNotificationStore()

//   // ✅ Load user safely
//   useEffect(() => {
//     try {
//       const storedUser = localStorage.getItem("currentUser")
//       if (storedUser) {
//         setUser(JSON.parse(storedUser))
//       }
//     } catch {
//       setUser({})
//     }
//   }, [])
//   useEffect(() => {
//   const projectId = localStorage.getItem("projectId");

//   if (projectId) {
//     loadReleases(Number(projectId));
//   }
// }, []);
// const loadReleases = async (projectId: number) => {
//   const url = `${END_POINTS.GET_ALL_RELEASE_API}/${projectId}`;

//   const res = await axios.get(url);

//   const releases = res.data.data.filter(
//     (item: any) => !item.deleted
//   );

//   setReleaseData(releases);

//   if (releases.length > 0) {
//     setSelectedRelease(releases[0].releaseId);

//     useReleaseStore
//       .getState()
//       .setReleaseId(releases[0].releaseId);
//   }
// };

//   // ✅ Project change trigger
//   const handleProjectUpdate = async (id: number) => {
//     localStorage.setItem("projectId", id.toString())
//     // release item
//     await loadReleases(id);
//     // const url = `${END_POINTS.GET_ALL_RELEASE_API}/${id}`;

//     // const res = await axios.get(url);

//     // const releases = res.data.data.filter(
//     //   (item: any) => !item.deleted
//     // );

//     // setReleaseData(releases);

//     // if (releases.length > 0) {
//     //   setSelectedRelease(releases[0].releaseId);
//     //   setReleaseId(releases[0].releaseId);
//     // }
//     window.dispatchEvent(new Event("projectChanged"))
//   }

//   // ✅ Quick actions dropdown items
//   const quickActionItems: MenuProps["items"] = quickActions.map((action) => {
//     const Icon = action.icon
//     return {
//       key: action.name,
//       label: (
//         <div
//           onClick={() => router.push(action.href)}
//           className="quick-item-link"
//         >
//           <Icon size={16} color={action.iconColor} />
//           <span>{action.name}</span>
//         </div>
//       ),
//     }
//   })

//   const profileItems: MenuProps["items"] = [
//     { key: "account", label: "My Account" },
//     { key: "email", label: user.email || "", disabled: true },
//     { key: "settings", label: "Settings" },
//     { type: "divider" },
//     {
//       key: "logout",
//       label: (
//         <span style={{ color: "#ff4d4f" }}>
//           <LogoutOutlined style={{ marginRight: 6 }} />
//           Logout
//         </span>
//       ),
//     },
//   ]

//   const handleProfileClick: MenuProps["onClick"] = ({ key }) => {
//     if (key === "logout") {
//       localStorage.removeItem("currentUser")
//       localStorage.removeItem("token")
//       router.push(ROUTES.LOGIN)
//     }
//   }

//   const name = user.name || "User"
//   const role = user.role || ""

//   return (
//     <header className="header">
//       {/* LEFT */}
//       <div className="header-left">
//         <button
//           onClick={() => setMobileMenuOpen(true)}
//           className="mobile-menu-btn"
//         >
//           <Menu size={20} />
//         </button>

//         {isDashboard && (
//           <div className="dashboard-controls">

//             <ProjectSelector onProjectChange={handleProjectUpdate} />
//             <Select
//               className="release-selector"
//               placeholder="Select Release"
//               value={selectedRelease}
//               // onChange={(value) => {
//               //   setSelectedRelease(value);
//               //   setReleaseId(value);

//               //   window.dispatchEvent(
//               //     new Event("releaseChanged")
//               //   );
//               // }}
//               onChange={(value) => {
//                 setSelectedRelease(value);
//                 setReleaseId(value);
//               }}
//               style={{ width: 200 }}
//               options={releaseData.map((item) => ({
//                 label: item.releaseId,
//                 value: item.releaseId,
//               }))}
//             />

//             {/* Toggle */}
//             <div className="toggle-container">
//               <button
//                 onClick={() => setDashboardType('server')}
//                 className={cn("toggle-btn", dashboardType === 'server' && "active")}
//               >
//                 <Server size={14} /> Server
//               </button>

//               <button
//                 onClick={() => setDashboardType('client')}
//                 className={cn("toggle-btn", dashboardType === 'client' && "active")}
//               >
//                 <Monitor size={14} /> Client
//               </button>
//             </div>

//           </div>
//         )}
//       </div>
//       {/* // search box for the hole console search */}
// <div className="search-box">
//               <Search className="search-icon" />
//               <Input
//                 placeholder="Search metrics..."
//                 value={dashboardSearch}
//                 onChange={(e) => setDashboardSearch(e.target.value)}
//                 className="search-input"
//               />
//             </div>

//       {/* RIGHT */}
//       <div className="header-right">

//         {/* Quick Actions */}
//         <Dropdown
//           menu={{ items: quickActionItems }}
//           trigger={['click']}
//           placement="bottomRight"
//           onOpenChange={(open) => setQuickActionsOpen(open)}
//           classNames={{ root: 'custom-quick-dropdown' }}
//         >
//           <div className="quick-btn">
//             <Plus size={16} />
//             Quick Actions
//             <ChevronDown
//               size={14}
//               style={{
//                 transform: quickActionsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
//                 transition: '0.3s'
//               }}
//             />
//           </div>
//         </Dropdown>

//         {/* Theme Toggle */}
//         <Tooltip title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
//           <Button
//             onClick={toggleTheme}
//             type="text"
//             icon={
//               isDarkMode ? (
//                 <SunOutlined style={{ color: "#fadb14", fontSize: 22 }} />
//               ) : (
//                 <MoonOutlined style={{ fontSize: 22 }} />
//               )
//             }
//           />
//         </Tooltip>

//         {/* User Dropdown */}
//         <Dropdown
//           menu={{ items: profileItems, onClick: handleProfileClick }}
//           trigger={["click"]}
//           placement="bottomRight"
//           onOpenChange={(open) => setUserDropdownOpen(open)}
//           classNames={{ root: 'user-dropdown' }}
//         >
//           <div className="user-profile">
//             <div className="avatar">
//               {(name || "U").slice(0, 2).toUpperCase()}
//             </div>

//             <div className="user-text">
//               <p className="user-name">{name}</p>
//               <p className="user-role">{role}</p>
//             </div>

//             <ChevronDown
//               size={18}
//               style={{
//                 transform: userDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
//                 transition: '0.3s'
//               }}
//             />
//           </div>
//         </Dropdown>

//       </div>
//     </header>
//   )
// }


'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation' // 👈 Next.js App Router Hook
import {
  Search, Plus, ChevronDown,
  Play, FileCode2, Layers, Activity,
  Menu, Server, Monitor
} from 'lucide-react'

import { cn } from '@/lib/utils'
import { useUIStore, useNotificationStore } from '@/store'

import './dashboard-header.css'
import { Button, Dropdown, Input, MenuProps, Select, Tooltip } from 'antd'
import ProjectSelector from '../Project-Selector/project-selector'
import { ROUTES } from '@/lib/routes'
import { LogoutOutlined, SunOutlined, MoonOutlined } from "@ant-design/icons"
import { END_POINTS } from '@/constants/EndPoints'
import axios from 'axios'
import { useReleaseStore } from '@/store/releaseStore'

interface User {
  name?: string
  role?: string
  email?: string
}

interface HeaderProps {
  isDarkMode: boolean
  toggleTheme: () => void
}
interface Release {
  releaseId: string;
  deleted?: boolean;
}

// 🎯 Step 1: Aap bas yahan apne exact URLs/Routes set kar do:
const quickActionsConfig = [
  { 
    name: 'Live Monitor', 
    icon: Activity, 
    iconColor: '#10b981', 
    serverRoute: '/dashboards/live-monitor-dashboard', // 👈 Aapka Server URL
    clientRoute: '/dashboards/live-monitor-dashboard'     // 👈 Aapka Client URL
  },
  { 
    name: 'New Test Run', 
    icon: Play, 
    iconColor: '#22c55e', 
    serverRoute: '/dashboards/summary-reports', // 👈 Aapka Server URL
    clientRoute: '/execution/client-new'  // 👈 Aapka Client URL
  },
  { 
    name: 'Create Script', 
    icon: FileCode2, 
    iconColor: '#3b82f6', 
    serverRoute: '/dashboards/scripts',
    clientRoute: '/dashboards/client-side-dashboards/client-scripts-create-view'
  },
  { 
    name: 'New Scenario', 
    icon: Layers, 
    iconColor: '#8b5cf6', 
    serverRoute: '/dashboards/scenarios', 
    clientRoute: '/scenarios/client-create' 
  },
]

export function Header({ isDarkMode, toggleTheme }: HeaderProps) {
  const pathname = usePathname()
  const isDashboard = pathname.includes('/dashboard')
  const router = useRouter() // 👈 Next.js App Router Initialize

  const [quickActionsOpen, setQuickActionsOpen] = useState(false)
  const [userDropdownOpen, setUserDropdownOpen] = useState(false)

  const [user, setUser] = useState<User>({})
  const [releaseData, setReleaseData] = useState<Release[]>([]);
  const [selectedRelease, setSelectedRelease] = useState<string>();
  const setReleaseId = useReleaseStore((state) => state.setReleaseId);

  const {
    setMobileMenuOpen,
    dashboardType, // 'server' or 'client'
    dashboardSearch,
    setDashboardType,
    setDashboardSearch,
  } = useUIStore()

  const { unreadCount } = useNotificationStore()

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("currentUser")
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
    } catch {
      setUser({})
    }
  }, [])

  useEffect(() => {
    const projectId = localStorage.getItem("projectId");
    if (projectId) {
      loadReleases(Number(projectId));
    }
  }, []);

  const loadReleases = async (projectId: number) => {
    const url = `${END_POINTS.GET_ALL_RELEASE_API}/${projectId}`;
    const res = await axios.get(url);
    const releases = res.data.data.filter((item: any) => !item.deleted);
    setReleaseData(releases);

    if (releases.length > 0) {
      setSelectedRelease(releases[0].releaseId);
      useReleaseStore.getState().setReleaseId(releases[0].releaseId);
    }
  };

  const handleProjectUpdate = async (id: number) => {
    localStorage.setItem("projectId", id.toString())
    await loadReleases(id);
    window.dispatchEvent(new Event("projectChanged"))
  }

  // 🎯 Step 2: router.push() Navigation Function
  const handleActionClick = (action: typeof quickActionsConfig[0]) => {
    // Current Dashboard Mode check karenge ('server' vs 'client')
    const targetUrl = dashboardType === 'server' ? action.serverRoute : action.clientRoute;

    // Direct router.push se navigate karenge
    if (targetUrl) {
      router.push(targetUrl);
    }
  }

  // 🎯 Dropdown menu options render function
  const quickActionItems: MenuProps["items"] = quickActionsConfig.map((action) => {
    const Icon = action.icon

    return {
      key: action.name,
      label: (
        <div
          onClick={() => handleActionClick(action)}
          className="quick-item-link"
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 4px', cursor: 'pointer' }}
        >
          <Icon size={16} color={action.iconColor} />
          <span>{action.name}</span>
          <span style={{ fontSize: '10px', color: '#8c8c8c', marginLeft: 'auto', textTransform: 'uppercase' }}>
            ({dashboardType})
          </span>
        </div>
      ),
    }
  })

  const profileItems: MenuProps["items"] = [
    { key: "account", label: "My Account" },
    { key: "email", label: user.email || "", disabled: true },
    { key: "settings", label: "Settings" },
    { type: "divider" },
    {
      key: "logout",
      label: (
        <span style={{ color: "#ff4d4f" }}>
          <LogoutOutlined style={{ marginRight: 6 }} />
          Logout
        </span>
      ),
    },
  ]

  const handleProfileClick: MenuProps["onClick"] = ({ key }) => {
    if (key === "logout") {
      localStorage.removeItem("currentUser")
      localStorage.removeItem("token")
      router.push(ROUTES.LOGIN)
    }
  }

  const name = user.name || "User"
  const role = user.role || ""

  return (
    <header className="header">
      {/* LEFT */}
      <div className="header-left">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="mobile-menu-btn"
        >
          <Menu size={20} />
        </button>

        {isDashboard && (
          <div className="dashboard-controls">
            <ProjectSelector onProjectChange={handleProjectUpdate} />
            <Select
              className="release-selector"
              placeholder="Select Release"
              value={selectedRelease}
              onChange={(value) => {
                setSelectedRelease(value);
                setReleaseId(value);
              }}
              style={{ width: 200 }}
              options={releaseData.map((item) => ({
                label: item.releaseId,
                value: item.releaseId,
              }))}
            />

            {/* Toggle */}
            <div className="toggle-container">
              <button
                onClick={() => setDashboardType('server')}
                className={cn("toggle-btn", dashboardType === 'server' && "active")}
              >
                <Server size={14} /> Server
              </button>

              <button
                onClick={() => setDashboardType('client')}
                className={cn("toggle-btn", dashboardType === 'client' && "active")}
              >
                <Monitor size={14} /> Client
              </button>
            </div>
          </div>
        )}
      </div>

      {/* SEARCH BOX */}
      <div className="search-box">
        <Search className="search-icon" />
        <Input
          placeholder="Search metrics..."
          value={dashboardSearch}
          onChange={(e) => setDashboardSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* RIGHT */}
      <div className="header-right">
        {/* Quick Actions Dropdown */}
        <Dropdown
          menu={{ items: quickActionItems }}
          trigger={['click']}
          placement="bottomRight"
          onOpenChange={(open) => setQuickActionsOpen(open)}
          classNames={{ root: 'custom-quick-dropdown' }}
        >
          <div className="quick-btn">
            <Plus size={16} />
            Quick Actions
            <ChevronDown
              size={14}
              style={{
                transform: quickActionsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: '0.3s'
              }}
            />
          </div>
        </Dropdown>

        {/* Theme Toggle */}
        <Tooltip title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
          <Button
            onClick={toggleTheme}
            type="text"
            icon={
              isDarkMode ? (
                <SunOutlined style={{ color: "#fadb14", fontSize: 22 }} />
              ) : (
                <MoonOutlined style={{ fontSize: 22 }} />
              )
            }
          />
        </Tooltip>

        {/* User Dropdown */}
        <Dropdown
          menu={{ items: profileItems, onClick: handleProfileClick }}
          trigger={["click"]}
          placement="bottomRight"
          onOpenChange={(open) => setUserDropdownOpen(open)}
          classNames={{ root: 'user-dropdown' }}
        >
          <div className="user-profile">
            <div className="avatar">
              {(name || "U").slice(0, 2).toUpperCase()}
            </div>

            <div className="user-text">
              <p className="user-name">{name}</p>
              <p className="user-role">{role}</p>
            </div>

            <ChevronDown
              size={18}
              style={{
                transform: userDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: '0.3s'
              }}
            />
          </div>
        </Dropdown>
      </div>
    </header>
  )
}