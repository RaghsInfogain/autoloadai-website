import React, { useState } from 'react';
import { Breadcrumb, Button, Badge } from 'antd';
import {
  DesktopOutlined,
  SwapOutlined,
  PlusOutlined,
} from '@ant-design/icons';

// Level-specific content components
// import ProjectDashboardContent from './ProjectDashboardContent';
// import AccountDashboardContent from './AccountDashboardContent';
// import ProgramDashboardContent from './ProgramDashboardContent';
// import ReleaseDashboardContent from './ReleaseDashboardContent';

import './main-dashboard.css';
import ProjectDashboard from '../project-dashboard/project-dashboard';

type TabKey = 'account' | 'program' | 'project' | 'release';

export const MainDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('project');
  const [liveTestsCount] = useState<number>(3);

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

  return (
    <div className="dashboard-page-container">
      {/* 🟢 TOP HEADER / TAB STRIP */}
      <div className="dashboard-top-nav">
        <div className="header-left-tabs">
          {/* 4 Navigation Tabs */}
          <div className="dashboard-nav-tabs">
            <button
              className={`tab-item ${activeTab === 'account' ? 'active' : ''}`}
              onClick={() => setActiveTab('account')}
            >
              Account
            </button>
            <button
              className={`tab-item ${activeTab === 'program' ? 'active' : ''}`}
              onClick={() => setActiveTab('program')}
            >
              Program
            </button>
            <button
              className={`tab-item ${activeTab === 'project' ? 'active' : ''}`}
              onClick={() => setActiveTab('project')}
            >
              Project
            </button>
            <button
              className={`tab-item ${activeTab === 'release' ? 'active' : ''}`}
              onClick={() => setActiveTab('release')}
            >
              Release
            </button>
          </div>
        </div>

        {/* TOP RIGHT ACTIONS (Live Monitor, Compare, New Test) */}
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
        {activeTab === 'account' && (
          <div className="placeholder-card">
            Account Dashboard Content Here
          </div>
        )}
        {activeTab === 'program' && (
          <div className="placeholder-card">
            Program Dashboard Content Here
          </div>
        )}
        {activeTab === 'release' && (
          <div className="placeholder-card">
            Release Dashboard Content Here
          </div>
        )}
      </div>
    </div>
  );
};

export default MainDashboard;