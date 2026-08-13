// "use client";

// import { Layout } from "antd";
// import { useState, useEffect } from "react";
// import { useRouter, usePathname } from "next/navigation";
// import "./dashboard-layout.css";
// import { redirectByRole } from "@/lib/roleRedirect";
// import { getCurrentUser } from "@/lib/auth";
// import Sidebar from "@/dashboard-components/layouts/sidebar";
// import { ROLES } from "@/lib/role-config";

// const { Sider } = Layout;

// export default function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [collapsed, setCollapsed] = useState(true);
//   const [allowed, setAllowed] = useState(false);
//   const router = useRouter();
//   const pathname = usePathname();

//   useEffect(() => {
//     const currentUser = getCurrentUser();

//     if (!currentUser?.isLoggedIn) {
//       router.replace("/login");
//       return;
//     }

//     if (
//       pathname === "/dashboards/release" &&
//       currentUser.role !== ROLES.PROJECT_MANAGER &&
//       currentUser.role !== ROLES.PROGRAM_MANAGER
//     ) {
//       router.replace(redirectByRole(currentUser.role));
//       return;
//     }

//     if (
//       pathname === "/dashboards/project-manager" &&
//       currentUser.role !== ROLES.PROGRAM_MANAGER
//     ) {
//       router.replace(redirectByRole(currentUser.role));
//       return;
//     }

//     // ✅ Agar sab sahi hai
//     setAllowed(true);

//   }, [pathname]); // pathname rehne do

//   if (!allowed) return null;

//   return (
//     <div className="dashboard-wrapper">
//       <Layout>
//         <Sider
//           collapsible
//           collapsed={collapsed}
//           onCollapse={setCollapsed}
//           className={`dashboard-sider ${
//             collapsed ? "sider-collapsed" : "sider-expanded"
//           }`}
//         >
//           <Sidebar collapsed={collapsed} />
//         </Sider>
//       </Layout>

//       <div
//         className={`dashboard-content ${
//           collapsed ? "content-collapsed" : "content-expanded"
//         }`}
//       >
//       <main className="dashboard-main">{children}</main>
//       </div>
//     </div>
//   );
// }

// "use client";
// import { Layout } from "antd";
// import { useState, useEffect } from "react";
// import { useRouter, usePathname } from "next/navigation";
// import Sidebar from "@/dashboard-components/layouts/sidebar";
// import { getCurrentUser } from "@/lib/auth";
// import { ROLES } from "@/lib/role-config";
// import { redirectByRole } from "@/lib/roleRedirect";

// const { Sider, Content } = Layout;

// export default function DashboardLayout({ children }: { children: React.ReactNode }) {
//   const [collapsed, setCollapsed] = useState(false);
//   const [allowed, setAllowed] = useState(false);
//   const router = useRouter();
//   const pathname = usePathname();

//   useEffect(() => {
//     const currentUser = getCurrentUser(); //

//     if (!currentUser?.isLoggedIn) {
//       router.replace("/login");
//       return;
//     }

//     // Role-based protection logic
//     if (pathname.includes("/project-manager") && currentUser.role !== ROLES.PROGRAM_MANAGER) {
//       router.replace(redirectByRole(currentUser.role));
//       return;
//     }

//     setAllowed(true);
//   }, [pathname, router]);

//   if (!allowed) return null;

//   return (
//     <Layout style={{ minHeight: "100vh", background: "#0B0E14" }}>
//       <Sider 
//         collapsible 
//         collapsed={collapsed} 
//         onCollapse={setCollapsed}
//         theme="dark"
//         style={{ background: "#0B0E14", borderRight: "1px solid #1f2937" }}
//       >
//         <Sidebar collapsed={collapsed} />
//       </Sider>
//       <Layout style={{ background: "#0B0E14" }}>
//         <Content style={{ padding: "24px", color: "#E6E6E6" }}>
//           {children}
//         </Content>
//       </Layout>
//     </Layout>
//   );
// }

// "use client";
// import { Layout } from "antd";
// import { useState } from "react";
// import Sidebar from "@/dashboard-components/layouts/sidebar"; // Ensure path is correct

// const { Sider, Content } = Layout;

// export default function DashboardLayout({ children }: { children: React.ReactNode }) {
//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <Layout style={{ minHeight: "100vh", background: "#0B0E14" }}>
//       {/* Sidebar Section */}
//       <Sider 
//         collapsible 
//         collapsed={collapsed} 
//         onCollapse={(value) => setCollapsed(value)}
//         width={260}
//         style={{
//           overflow: "auto",
//           height: "100vh",
//           position: "fixed",
//           left: 0,
//           top: 0,
//           bottom: 0,
//           background: "#0B0E14",
//           borderRight: "1px solid #1f2937"
//         }}
//       >
//         <Sidebar collapsed={collapsed} />
//       </Sider>

//       {/* Main Content Section */}
//       <Layout style={{ 
//         marginLeft: collapsed ? 80 : 260, 
//         transition: "all 0.2s",
//         background: "#0B0E14" 
//       }}>
//         <Content style={{ 
//           margin: "24px 16px", 
//           padding: 24, 
//           minHeight: 280,
//           color: "#fff" 
//         }}>
//           {children}
//         </Content>
//       </Layout>
//     </Layout>
//   );
// }

// "use client";
// import { Layout } from "antd";
// import { useState } from "react";
// // import Sidebar from "@/dashboard-components/layouts/sidebar";
// import ThemeToggle from "./ThemeToggle";
// import "./dashboard-layout.css";
// import Sidebar from "@/dashboard-components/layouts/sidebar";

// const { Sider, Content } = Layout;

// export default function DashboardLayout({ children }: { children: React.ReactNode }) {
//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <Layout style={{ minHeight: "100vh" }} className="bg-custom-main">
//       <Sider 
//         collapsible 
//         collapsed={collapsed} 
//         onCollapse={(value) => setCollapsed(value)}
//         width={260}
//         className="border-r border-custom bg-custom-sidebar"
//         style={{ position: 'fixed', height: '100vh', left: 0, top: 0, bottom: 0 }}
//       >
//         <div className="flex flex-col h-full justify-between">
//           <Sidebar collapsed={collapsed} />

//           {/* Theme Toggle Button at the bottom of Sidebar */}
//           {!collapsed && (
//             <div className="p-4 border-t border-custom">
//               <ThemeToggle />
//             </div>
//           )}
//         </div>
//       </Sider>

//       <Layout style={{ marginLeft: collapsed ? 80 : 260, transition: "all 0.2s" }} className="bg-custom-main">
//         <Content className="p-6">
//           {children}
//         </Content>
//       </Layout>
//     </Layout>
//   );
// }

// "use client";
// import { Layout } from "antd";
// import { useState, useEffect } from "react";
// import Sidebar from "@/dashboard-components/layouts/sidebar";
// import "./dashboard-layout.css"; // Isme wahi variables hone chahiye jo maine pehle diye the
// import { Header } from "@/dashboard-components/header/dashboard-header";

// const { Sider, Content } = Layout;

// export default function DashboardLayout({ children }: { children: React.ReactNode }) {
//   const [collapsed, setCollapsed] = useState(false);
//   // Theme state yahan manage hogi 
//   const [isDarkMode, setIsDarkMode] = useState(true);

//   const toggleTheme = () => {
//     setIsDarkMode(!isDarkMode);
//   };

//   return (
//     // dashboard-wrapper class hi CSS variables ko toggle karegi
//   //   <div className={`dashboard-wrapper ${isDarkMode ? "dark" : "light"}`}>
//   //     <Layout style={{ minHeight: "100vh", width: "100%" }} className="bg-custom-main">
//   //       <Sider 
//   //         collapsible 
//   //         collapsed={collapsed} 
//   //         onCollapse={(value) => setCollapsed(value)}
//   //         width={260}
//   //         theme={isDarkMode ? "dark" : "light"}
//   //         className="border-r border-custom bg-custom-sidebar"
//   //         style={{ position: 'fixed', height: '100vh', left: 0, top: 0, bottom: 0, zIndex: 1000 }}
//   //       >
//   //         {/* Sidebar ko props pass kar rahe hain taaki icon switch ho sake */}
//   //         <Sidebar 
//   //           collapsed={collapsed} 
//   //           isDarkMode={isDarkMode} 
//   //           toggleTheme={toggleTheme} 
//   //         />
//   //       </Sider>

//   //       <Layout 
//   //          style={{ 
//   //   marginLeft: collapsed ? 80 : 260,
//   //   width: `calc(100% - ${collapsed ? 80 : 260}px)`,
//   //   transition: "all 0.2s",
//   //   background: "var(--db-bg-body)"
//   // }}
//   //       >
//   //         <Header/> {/* Header component */}
//   //         <Content className="p-6">
//   //           {children}
//   //         </Content>
//   //       </Layout>
//   //     </Layout>
//   //   </div>
//   <div className={`dashboard-wrapper ${isDarkMode ? "dark" : "light"}`}>
//   <Layout style={{ minHeight: "100vh", width: "100%" }}>

//     <Sider 
//       collapsible
//     collapsed={collapsed}
//     onCollapse={setCollapsed}
//     width={260}
//       theme={isDarkMode ? "dark" : "light"}
//       style={{ 
//         position:'fixed',
//         height:'100vh',
//         left:0,
//         top:0
//       }}
//     >
//       <Sidebar 
//         collapsed={collapsed} 
//         isDarkMode={isDarkMode} 
//         toggleTheme={toggleTheme} 
//       />
//     </Sider>

//     <Layout 
//       style={{ 
//         marginLeft: collapsed ? 80 : 260,
//         width:`calc(100% - ${collapsed ? 80 : 260}px)`,
//         transition:"all 0.2s",
//         background:"var(--db-bg-body)"
//       }}
//     >
//       <Header isDarkMode={isDarkMode} 
//         toggleTheme={toggleTheme} />
//       <Content className="p-4">
//         {children}
//       </Content>
//     </Layout>

//   </Layout>
// </div>
//   );
// }

// "use client";

// import { Layout, Drawer } from "antd";
// import { useState, useEffect } from "react";
// import Sidebar from "@/dashboard-components/layouts/sidebar";
// import "./dashboard-layout.css";
// import { Header } from "@/dashboard-components/header/dashboard-header";
// import { useUIStore } from "@/store";
// // interface UIState {
// //   mobileMenuOpen: boolean;
// //   setMobileMenuOpen: (value: boolean) => void;

// //   // existing states...
// // }
// const { Sider, Content } = Layout;

// export default function DashboardLayout({ children }: { children: React.ReactNode }) {
//   const [collapsed, setCollapsed] = useState(false);
//   const [isDarkMode, setIsDarkMode] = useState(true);
//   const { mobileMenuOpen, setMobileMenuOpen } = useUIStore();
//   const toggleTheme = () => setIsDarkMode(!isDarkMode);

//   useEffect(() => {
//     const handleResize = () => {
//       setMobileMenuOpen(window.innerWidth < 768);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   return (
//     <div className={`dashboard-wrapper ${isDarkMode ? "dark" : "light"}`}>
//       <Layout style={{ minHeight: "100vh" }}>

//         {/* ✅ Desktop Sidebar */}
//         {!mobileMenuOpen && (
//           <Sider
//             collapsible
//             collapsed={collapsed}
//             onCollapse={setCollapsed}
//             width={260}
//             theme={isDarkMode ? "dark" : "light"}
//             style={{
//               position: "fixed",
//               height: "100vh",
//               left: 0,
//               top: 0,
//             }}
//           >
//             <Sidebar
//               collapsed={collapsed}
//               isDarkMode={isDarkMode}
//               toggleTheme={toggleTheme}
//             />
//           </Sider>
//         )}

//         {/* ✅ Mobile Drawer */}
//         {mobileMenuOpen && (
//           <Drawer
//             placement="left"
//             open={mobileMenuOpen}
//   onClose={() => setMobileMenuOpen(false)}
//             width={260}
//             styles={{
//               body: {
//                 padding: 0,
//                 background: "var(--db-bg-sidebar)",
//               },
//             }}
//           >
//             <Sidebar
//               collapsed={false}
//               isDarkMode={isDarkMode}
//               toggleTheme={toggleTheme}
//             />
//           </Drawer>
//         )}

//         {/* ✅ Main Layout */}
//         <Layout
//           style={{
//             marginLeft: isMobile ? 0 : collapsed ? 80 : 260,
//             transition: "all 0.2s",
//             background: "var(--db-bg-body)",
//           }}
//         >
//           {/* ✅ Header (NO WRAPPER BREAK) */}
//           <Header
//             isDarkMode={isDarkMode}
//             toggleTheme={toggleTheme}
//             // isMobile={isMobile}
//             // onMenuClick={() => setMobileOpen(true)}
//           />

//           <Content className="p-4">{children}</Content>
//         </Layout>
//       </Layout>
//     </div>
//   );
// }

// "use client";

// import { Layout, Drawer } from "antd";
// import { useState, useEffect } from "react";
// import Sidebar from "@/dashboard-components/layouts/sidebar";
// import "./dashboard-layout.css";
// import "..//(homepage)/globals.css";
// import { Header } from "@/dashboard-components/header/dashboard-header";
// import { useUIStore } from "@/store";

// const { Sider, Content } = Layout;

// export default function DashboardLayout({ children }: { children: React.ReactNode }) {

//   const [collapsed, setCollapsed] = useState(false);
//   const [isDarkMode, setIsDarkMode] = useState(true);
//   const [isMobile, setIsMobile] = useState(false);
//   const [mounted, setMounted] = useState(false); // ✅ Hydration fix
//   const { isMobileMenuOpen, setMobileMenuOpen } = useUIStore();

//   const toggleTheme = () => setIsDarkMode(!isDarkMode);

//   // ✅ screen detect
//   useEffect(() => {
//     setMounted(true);
//     const handleResize = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     handleResize();
//     window.addEventListener("resize", handleResize);

//     return () => window.removeEventListener("resize", handleResize);
//   }, []);
//   // if (!mounted) return null; // ✅ Refresh pe layout jump hone se rokega
//   // ✅ desktop pe drawer close ho jaye
//   useEffect(() => {
//     if (!isMobile) {
//       setMobileMenuOpen(false);
//     }
//   }, [isMobile]);
//   useEffect(() => {
//     document.documentElement.setAttribute(
//       "data-theme",
//       isDarkMode ? "dark" : "light"
//     );
//   }, [isDarkMode]);

//   return (
//     <div className={`dashboard-wrapper ${isDarkMode ? "dark" : "light"}`}>
//       {mounted ? (<Layout style={{ minHeight: "100vh" }}>

//         {/* ✅ Desktop Sidebar */}
//         {!isMobile && (
//           <Sider
//             collapsible
//             collapsed={collapsed}
//             onCollapse={setCollapsed}
//             width={260}
//             theme={isDarkMode ? "dark" : "light"}
//             style={{
//               position: "fixed",
//               height: "100vh",
//               left: 0,
//               top: 0,
//             }}
//           >
//             <Sidebar
//               collapsed={collapsed}
//               isDarkMode={isDarkMode}
//               toggleTheme={toggleTheme}
//             />
//           </Sider>
//         )}

//         {/* ✅ Mobile Drawer */}
//         {isMobile && (
//           <Drawer
//             placement="left"
//             open={isMobileMenuOpen}
//             onClose={() => setMobileMenuOpen(false)}
//             width={240}
//             getContainer={false}          // 🔥 ye MUST hai
//             style={{ position: "absolute" }}

//             styles={{
//               body: {
//                 padding: 0,
//                 background: "var(--db-bg-sidebar)",
//               },
//             }}
//           >
//             <Sidebar
//               collapsed={false}
//               isDarkMode={isDarkMode}
//               toggleTheme={toggleTheme}
//             />
//           </Drawer>
//         )}

//         {/* ✅ Main Layout */}
//         {/* <Layout
//           style={{
//             marginLeft: isMobile ? 0 : collapsed ? 80 : 260,
//             // transition: "all 0.2s",
//             background: "var(--db-bg-body)",
//           }}
//         > */}
//         <Layout
//           /* Humne inline marginLeft hata diya aur classes add kar di */
//           className={`main-content-layout ${isMobile ? 'is-mobile' : collapsed ? 'is-collapsed' : 'is-expanded'}`}
//           style={{
//             background: "var(--db-bg-body)",
//             minHeight: "100vh"
//           }}
//         >
//           <Header
//             isDarkMode={isDarkMode}
//             toggleTheme={toggleTheme}
//           />

//           <Content className="p-4">
//             {children}
//           </Content>
//         </Layout>

//       </Layout>
//       ) : (
//         /* 💡 Jab tak mounted false hai, ye blank div dikhega, but hooks skip nahi honge */
//       <div className="layout-skeleton-screen">
//         {/* Sidebar placeholder */}
//         <div className="skeleton-sider" />
//         <div className="skeleton-main">
//           <div className="skeleton-header-top" />
//           <div className="skeleton-content-grid">
//             <div className="skeleton-card-large" />
//             <div className="skeleton-card-small" />
//             <div className="skeleton-card-small" />
//           </div>
//         </div>
//       </div>
//       )}
//     </div>
//   );
// }
"use client";

import { Layout, Drawer } from "antd";
import { useState, useEffect } from "react";
import Sidebar from "@/dashboard-components/layouts/sidebar";
import "./dashboard-layout.css";
import "..//(homepage)/globals.css";
import { Header } from "@/dashboard-components/header/dashboard-header";
import { useUIStore } from "@/store";

const { Sider, Content } = Layout;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // ✅ MODIFICATION 1: Set collapsed to `true` by default so sidebar stays at 80px initially
  const [collapsed, setCollapsed] = useState(true);
  
  // Temporary hover state for expansion
  const [isHovered, setIsHovered] = useState(false); 
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isMobileMenuOpen, setMobileMenuOpen } = useUIStore();

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setMobileMenuOpen(false);
    }
  }, [isMobile]);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode]);

  // ✅ MODIFICATION 2: Explicit condition for hover expansion.
  // Hover expansion triggers ONLY if the sidebar is in collapsed state (`collapsed === true`).
  // If user manually expands it (`collapsed === false`), hover state is ignored.
  const isEffectiveCollapsed = collapsed ? !isHovered : false;

  return (
    <div className={`dashboard-wrapper ${isDarkMode ? "dark" : "light"}`}>
      {mounted ? (
        <Layout style={{ minHeight: "100vh" }}>

          {/* ✅ Desktop Sidebar Overlay Container */}
          {!isMobile && (
            <div
              className="sidebar-hover-container"
              // ✅ MODIFICATION 3: Added event listeners to handle hover-expand and hover-collapse
              onMouseEnter={() => {
                if (collapsed) setIsHovered(true);
              }}
              onMouseLeave={() => {
                if (collapsed) setIsHovered(false);
              }}
              style={{
                position: "fixed",
                left: 0,
                top: 0,
                height: "100vh",
                zIndex: 1000,
                // ✅ MODIFICATION 4: Container expands to 260px on hover without pushing main content
                width: isEffectiveCollapsed ? 80 : 240,
                // ✅ MODIFICATION 5: Smooth 300ms transition curve
                transition: "width 300ms cubic-bezier(0.2, 0, 0, 1)"
              }}
            >
              <Sider
                trigger={null}
                collapsible
                collapsed={isEffectiveCollapsed}
                width={240}
                collapsedWidth={80}
                theme={isDarkMode ? "dark" : "light"}
                style={{
                  height: "100%",
                  // ✅ MODIFICATION 6: Elevation shadow added when expanded over main content
                  boxShadow: isHovered && collapsed ? "4px 0 20px rgba(0,0,0,0.25)" : "none",
                  transition: "all 300ms cubic-bezier(0.2, 0, 0, 1)"
                }}
              >
                <Sidebar
                  collapsed={isEffectiveCollapsed}
                  isDarkMode={isDarkMode}
                  toggleTheme={toggleTheme}
                />
              </Sider>
            </div>
          )}

          {/* ✅ Mobile Drawer (Unchanged) */}
          {isMobile && (
            <Drawer
              placement="left"
              open={isMobileMenuOpen}
              onClose={() => setMobileMenuOpen(false)}
              width={240}
              getContainer={false}
              style={{ position: "absolute" }}
              styles={{
                body: {
                  padding: 0,
                  background: "var(--db-bg-sidebar)",
                },
              }}
            >
              <Sidebar
                collapsed={false}
                isDarkMode={isDarkMode}
                toggleTheme={toggleTheme}
              />
            </Drawer>
          )}

          {/* ✅ Main Content Area */}
          <Layout
            className={`main-content-layout ${isMobile ? 'is-mobile' : collapsed ? 'is-collapsed' : 'is-expanded'}`}
            style={{
              // ✅ MODIFICATION 7: Fixed `marginLeft` tied directly to permanent `collapsed` state.
              // When sidebar is collapsed (80px) and expanded via hover, marginLeft remains strictly at 80px so main content NEVER shifts/pushes.
              marginLeft: isMobile ? 0 : (collapsed ? 80 : 240),
              transition: "margin-left 300ms cubic-bezier(0.2, 0, 0, 1)",
              background: "var(--db-bg-body)",
              minHeight: "100vh"
            }}
          >
            <Header
              isDarkMode={isDarkMode}
              toggleTheme={toggleTheme}
            />

            <Content className="p-4">
              {children}
            </Content>
          </Layout>

        </Layout>
      ) : (
        <div className="layout-skeleton-screen">
          <div className="skeleton-sider" />
          <div className="skeleton-main">
            <div className="skeleton-header-top" />
            <div className="skeleton-content-grid">
              <div className="skeleton-card-large" />
              <div className="skeleton-card-small" />
              <div className="skeleton-card-small" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}