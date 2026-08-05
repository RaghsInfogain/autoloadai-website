"use client";
import React from 'react';
import { Select, Button } from 'antd';
import { ThunderboltOutlined, DownloadOutlined } from '@ant-design/icons';
import "./project-dashboard-header.css";

const { Option } = Select;

export default function ProjectDashboardHeader() {
  return (
    <div className="dashboard-top-bar">
      <div className="project-instance-tag">
        <span className="label">PRIMARY PROJECT INSTANCE</span>
        <span className="title">Checkout-Service-Alpha</span>
      </div>

      <div className="header-controls">
        <div className="control-group">
          <label>TIME WINDOW</label>
          <Select defaultValue="30d" className="cyber-select">
            <Option value="30d">Last 30 Days</Option>
            <Option value="7d">Last 7 Days</Option>
            <Option value="24h">Last 24 Hours</Option>
          </Select>
        </div>

        <div className="control-group">
          <label>ENVIRONMENT</label>
          <Select defaultValue="prod" className="cyber-select">
            <Option value="prod">PRODUCTION (v2.3)</Option>
            <Option value="staging">STAGING (v2.4-rc)</Option>
          </Select>
        </div>

        <Button className="cyber-btn-secondary" icon={<DownloadOutlined />}>Export</Button>
        <Button className="cyber-btn-primary" icon={<ThunderboltOutlined />}>Run Deep Analytics</Button>
      </div>
    </div>
  );
}