// // "use client";
// // import React, { useState } from 'react';
// // import { Breadcrumb, Button, Badge } from 'antd';
// // import {
// //   DesktopOutlined,
// //   SwapOutlined,
// //   PlusOutlined,
// // } from '@ant-design/icons';

// // import './main-dashboard.css';
// // import ProjectDashboard from '../project-dashboard/project-dashboard';
// // import ReleaseDashboardContents from '../release-dashboard/release-dashboard-contents/release-dashboard-contents';

// // type TabKey = 'account' | 'program' | 'project' | 'release';

// // export const MainDashboard: React.FC = () => {
// //   const [activeTab, setActiveTab] = useState<TabKey>('project');
// //   const [liveTestsCount] = useState<number>(3);

// //   // Dynamic Breadcrumb Label Logic based on active Tab
// //   const getBreadcrumbItems = () => {
// //     switch (activeTab) {
// //       case 'account':
// //         return [{ title: 'Accounts' }, { title: 'Enterprise Banking' }];
// //       case 'program':
// //         return [{ title: 'Account' }, { title: 'Mobile Banking' }];
// //       case 'project':
// //         return [
// //           { title: 'Account' },
// //           { title: 'Mobile Banking' },
// //           { title: 'Payments API' },
// //         ];
// //       case 'release':
// //         return [
// //           { title: 'Account' },
// //           { title: 'Mobile Banking' },
// //           { title: 'Payments API' },
// //           { title: 'Release 4.2.0-RC1' },
// //         ];
// //       default:
// //         return [{ title: 'Dashboard' }];
// //     }
// //   };

// //   return (
// //     <div className="dashboard-page-container">
// //       {/* 🟢 TOP HEADER / TAB STRIP */}
// //       <div className="dashboard-top-nav">
// //         <div className="header-left-tabs">
// //           {/* 4 Navigation Tabs */}
// //           <div className="dashboard-nav-tabs">
// //             <button
// //               className={`tab-item ${activeTab === 'account' ? 'active' : ''}`}
// //               onClick={() => setActiveTab('account')}
// //             >
// //               Account
// //             </button>
// //             <button
// //               className={`tab-item ${activeTab === 'program' ? 'active' : ''}`}
// //               onClick={() => setActiveTab('program')}
// //             >
// //               Program
// //             </button>
// //             <button
// //               className={`tab-item ${activeTab === 'project' ? 'active' : ''}`}
// //               onClick={() => setActiveTab('project')}
// //             >
// //               Project
// //             </button>
// //             <button
// //               className={`tab-item ${activeTab === 'release' ? 'active' : ''}`}
// //               onClick={() => setActiveTab('release')}
// //             >
// //               Release
// //             </button>
// //           </div>
// //         </div>

// //         {/* TOP RIGHT ACTIONS (Live Monitor, Compare, New Test) */}
// //         <div className="header-right-actions">
// //           <div className="live-monitor-pill">
// //             <Badge status="processing" color="#f87171" />
// //             <span>{liveTestsCount} tests live</span>
// //             <DesktopOutlined className="live-icon" />
// //           </div>

// //           <Button icon={<SwapOutlined />} className="btn-header-action">
// //             Compare
// //           </Button>

// //           <Button type="primary" icon={<PlusOutlined />} className="btn-new-test">
// //             New Test
// //           </Button>
// //         </div>
// //       </div>

// //       {/* 🔵 BREADCRUMB STRIP */}
// //       <div className="dashboard-breadcrumb-bar">
// //         <Breadcrumb items={getBreadcrumbItems()} />
// //       </div>

// //       {/* 🟣 DYNAMIC DASHBOARD CONTENT AREA */}
// //       <div className="dashboard-content-body">
// //         {activeTab === 'project' && <ProjectDashboard />}
// //         {activeTab === 'account' && (
// //           <div className="placeholder-card">
// //             Account Dashboard Content Here
// //           </div>
// //         )}
// //         {activeTab === 'program' && (
// //           <div className="placeholder-card">
// //             Program Dashboard Content Here
// //           </div>
// //         )}
// //         {activeTab === 'release' && <ReleaseDashboardContents />
// //         // (
// //           // <div className="placeholder-card">
// //           //   Release Dashboard Content Here
// //           // </div>
// //         // )
// //         }
// //       </div>
// //     </div>
// //   );
// // };

// // export default MainDashboard;

// "use client";
// import React, { useState, useEffect } from 'react';
// import { Breadcrumb, Button, Badge, message } from 'antd';
// import {
//   DesktopOutlined,
//   SwapOutlined,
//   PlusOutlined,
// } from '@ant-design/icons';

// import './main-dashboard.css';
// import ProjectDashboard from '../project-dashboard/project-dashboard';
// import ReleaseDashboardContents from '../release-dashboard/release-dashboard-contents/release-dashboard-contents';
// import { ROLES } from "@/lib/role-config";
// import AccountManagerContent from '../account-manager/account-manager-content/account-manager-content';

// type TabKey = 'account' | 'program' | 'project' | 'release';

// const getCurrentUser = () => {
//   if (typeof window === "undefined") return {};
//   const user = localStorage.getItem('currentUser');
//   return user ? JSON.parse(user) : {};
// };

// export const MainDashboard: React.FC = () => {
//   const [role, setRole] = useState<string>('');
//   const [activeTab, setActiveTab] = useState<TabKey>('release');
//   const [liveTestsCount] = useState<number>(3);

//   useEffect(() => {
//     const userRole = getCurrentUser()?.role;
//     if (userRole) {
//       setRole(userRole);
      
//       // Admin defaults to Account/Program, baaki sab Release par land honge
//       if (userRole === ROLES.ACCOUNT_ADMIN) {
//         setActiveTab('account');
//       } else {
//         setActiveTab('release');
//       }
//     }
//   }, []);

//   // Unauthorized tab click handler
//   const handleRestrictedTabClick = (tabName: string) => {
//     message.warning(`You are not authorized to access ${tabName} view.`);
//   };

//   // Dynamic Breadcrumb Label Logic based on active Tab
//   const getBreadcrumbItems = () => {
//     switch (activeTab) {
//       case 'account':
//         return [{ title: 'Accounts' }, { title: 'Enterprise Banking' }];
//       case 'program':
//         return [{ title: 'Account' }, { title: 'Mobile Banking' }];
//       case 'project':
//         return [
//           { title: 'Account' },
//           { title: 'Mobile Banking' },
//           { title: 'Payments API' },
//         ];
//       case 'release':
//         return [
//           { title: 'Account' },
//           { title: 'Mobile Banking' },
//           { title: 'Payments API' },
//           { title: 'Release 4.2.0-RC1' },
//         ];
//       default:
//         return [{ title: 'Dashboard' }];
//     }
//   };

//   // Navigation Tabs Render Engine
//   const renderNavTabs = () => {
//     // 1. ADMIN - Saare tabs fully enabled
//     if (role === ROLES.ADMIN) {
//       return (
//         <>
//           <button
//             className={`tab-item ${activeTab === 'account' ? 'active' : ''}`}
//             onClick={() => setActiveTab('account')}
//           >
//             Account
//           </button>
//           <button
//             className={`tab-item ${activeTab === 'program' ? 'active' : ''}`}
//             onClick={() => setActiveTab('program')}
//           >
//             Program
//           </button>
//           <button
//             className={`tab-item ${activeTab === 'project' ? 'active' : ''}`}
//             onClick={() => setActiveTab('project')}
//           >
//             Project
//           </button>
//           <button
//             className={`tab-item ${activeTab === 'release' ? 'active' : ''}`}
//             onClick={() => setActiveTab('release')}
//           >
//             Release
//           </button>
//         </>
//       );
//     }

//     // 2. PROGRAM MANAGER, PROJECT MANAGER, ENGINEER
//     // Project aur Release enabled rahenge. Account aur Program click karne par Unauthorized alert aayega.
//     return (
//       <>
//         <button
//           className="tab-item restricted"
//           onClick={() => handleRestrictedTabClick('Account')}
//         >
//           Account
//         </button>
//         <button
//           className="tab-item restricted"
//           onClick={() => handleRestrictedTabClick('Program')}
//         >
//           Program
//         </button>
//         <button
//           className={`tab-item ${activeTab === 'project' ? 'active' : ''}`}
//           onClick={() => setActiveTab('project')}
//         >
//           Project
//         </button>
//         <button
//           className={`tab-item ${activeTab === 'release' ? 'active' : ''}`}
//           onClick={() => setActiveTab('release')}
//         >
//           Release
//         </button>
//       </>
//     );
//   };

//   return (
//     <div className="dashboard-page-container">
//       {/* 🟢 TOP HEADER / TAB STRIP */}
//       <div className="dashboard-top-nav">
//         <div className="header-left-tabs">
//           <div className="dashboard-nav-tabs">
//             {renderNavTabs()}
//           </div>
//         </div>

//         {/* TOP RIGHT ACTIONS */}
//         <div className="header-right-actions">
//           <div className="live-monitor-pill">
//             <Badge status="processing" color="#f87171" />
//             <span>{liveTestsCount} tests live</span>
//             <DesktopOutlined className="live-icon" />
//           </div>

//           <Button icon={<SwapOutlined />} className="btn-header-action">
//             Compare
//           </Button>

//           <Button type="primary" icon={<PlusOutlined />} className="btn-new-test">
//             New Test
//           </Button>
//         </div>
//       </div>

//       {/* 🔵 BREADCRUMB STRIP */}
//       <div className="dashboard-breadcrumb-bar">
//         <Breadcrumb items={getBreadcrumbItems()} />
//       </div>

//       {/* 🟣 DYNAMIC DASHBOARD CONTENT AREA */}
//       <div className="dashboard-content-body">
//         {activeTab === 'project' && <ProjectDashboard />}
//         {activeTab === 'release' && <ReleaseDashboardContents />}
//         {activeTab === 'account' && <AccountManagerContent/>}
//         {activeTab === 'program' && (
//           <div className="placeholder-card">
//             Program Dashboard Content Here
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MainDashboard;


"use client";
import React, { useState, useEffect } from 'react';
import { Breadcrumb, Button, Badge, message } from 'antd';
import {
  DesktopOutlined,
  SwapOutlined,
  PlusOutlined,
} from '@ant-design/icons';

import './main-dashboard.css';
import ProjectDashboard from '../project-dashboard/project-dashboard';
import ReleaseDashboardContents from '../release-dashboard/release-dashboard-contents/release-dashboard-contents';
import { ROLES } from "@/lib/role-config";
import AccountManagerContent from '../account-manager/account-manager-content/account-manager-content';
import Programdashboard from '../program-manager/program-manager';

type TabKey = 'account' | 'program' | 'project' | 'release';

const getCurrentUser = () => {
  if (typeof window === "undefined") return {};
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : {};
};

export const MainDashboard: React.FC = () => {
  const [role, setRole] = useState<string>('');
  const [activeTab, setActiveTab] = useState<TabKey>('release');
  const [liveTestsCount] = useState<number>(3);

  useEffect(() => {
    const userRole = getCurrentUser()?.role;
    if (userRole) {
      setRole(userRole);
      
      // Admin / Account Admin defaults to 'account' tab, baaki sab 'release' par land honge
      if (userRole === ROLES.ADMIN || userRole === ROLES.ACCOUNT_ADMIN) {
        setActiveTab('account');
      } else {
        setActiveTab('release');
      }
    }
  }, []);

  // Unauthorized tab click handler
  const handleRestrictedTabClick = (tabName: string) => {
    message.warning(`You are not authorized to access ${tabName} view.`);
  };

  // Dynamic Breadcrumb Label Logic based on active Tab
  const getBreadcrumbItems = () => {
    switch (activeTab) {
      case 'account':
        return [{ title: 'Accounts' }, { title: 'Enterprise Banking' }];
      case 'program':
        return [{ title: 'Account' }, { title: 'Mobile Banking' }];
      case 'project':
        return [
          { title: 'Account' },
          { title: 'Mobile Banking' },
          { title: 'Payments API' },
        ];
      case 'release':
        return [
          { title: 'Account' },
          { title: 'Mobile Banking' },
          { title: 'Payments API' },
          { title: 'Release 4.2.0-RC1' },
        ];
      default:
        return [{ title: 'Dashboard' }];
    }
  };

  // Dynamic Access Check
  const isAdminOrAccountAdmin = role === ROLES.ADMIN || role === ROLES.ACCOUNT_ADMIN;

  // Navigation Tabs Render Engine
  const renderNavTabs = () => {
    return (
      <>
        {/* ACCOUNT TAB */}
        <button
          className={`tab-item ${activeTab === 'account' ? 'active' : ''} ${!isAdminOrAccountAdmin ? 'restricted' : ''}`}
          onClick={() => {
            if (isAdminOrAccountAdmin) {
              setActiveTab('account');
            } else {
              handleRestrictedTabClick('Account');
            }
          }}
        >
          Account
        </button>

        {/* PROGRAM TAB */}
        <button
          className={`tab-item ${activeTab === 'program' ? 'active' : ''} ${!isAdminOrAccountAdmin ? 'restricted' : ''}`}
          onClick={() => {
            if (isAdminOrAccountAdmin) {
              setActiveTab('program');
            } else {
              handleRestrictedTabClick('Program');
            }
          }}
        >
          Program
        </button>

        {/* PROJECT TAB - Sabhi ke liye Enabled */}
        <button
          className={`tab-item ${activeTab === 'project' ? 'active' : ''}`}
          onClick={() => setActiveTab('project')}
        >
          Project
        </button>

        {/* RELEASE TAB - Sabhi ke liye Enabled */}
        <button
          className={`tab-item ${activeTab === 'release' ? 'active' : ''}`}
          onClick={() => setActiveTab('release')}
        >
          Release
        </button>
      </>
    );
  };

  return (
    <div className="dashboard-page-container">
      {/* 🟢 TOP HEADER / TAB STRIP */}
      <div className="dashboard-top-nav">
        <div className="header-left-tabs">
          <div className="dashboard-nav-tabs">
            {renderNavTabs()}
          </div>
        </div>

        {/* TOP RIGHT ACTIONS */}
        <div className="header-right-actions">
          <div className="live-monitor-pill">
            <Badge status="processing" color="#f87171" />
            <span>{liveTestsCount} tests live</span>
            <DesktopOutlined className="live-icon" />
          </div>

          <Button icon={<SwapOutlined />} className="btn-header-action">
            Compare
          </Button>

          <Button type="primary" icon={<PlusOutlined />} className="btn-new-test">
            New Test
          </Button>
        </div>
      </div>

      {/* 🔵 BREADCRUMB STRIP */}
      <div className="dashboard-breadcrumb-bar">
        <Breadcrumb items={getBreadcrumbItems()} />
      </div>

      {/* 🟣 DYNAMIC DASHBOARD CONTENT AREA */}
      <div className="dashboard-content-body">
        {activeTab === 'project' && <ProjectDashboard />}
        {activeTab === 'release' && <ReleaseDashboardContents />}
        {activeTab === 'account' && <AccountManagerContent />}
        {activeTab === 'program' && <Programdashboard/>}
      </div>
    </div>
  );
};

export default MainDashboard;