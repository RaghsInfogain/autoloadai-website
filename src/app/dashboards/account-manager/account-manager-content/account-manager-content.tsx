"use client";

import React, { useEffect, useState } from "react";
import { Button, Popconfirm, Spin, Table, Tag, message } from "antd";
import axios from "axios";
import {
  DeleteOutlined,
  FilterOutlined,
  DownloadOutlined,
  PlusOutlined,
  MinusOutlined,
  ProjectOutlined
} from "@ant-design/icons";

import AccountManagerCommonTableCardContent from "../account-manager-common/account-manager-common-table-card-container";
import AccountManagerAddPrograms from "../account-manager-common/account-manager-add-programs";
import AccountManagerAddUsers from "../account-manager-common/account-manager-add-users";
import AccountManagerAddProjects from "../account-manager-common/account-manager-add-projects";

import "./account-manager-content.css";
import { END_POINTS } from "@/constants/EndPoints";
import { ProgramRecord, PROGRAMS_TABLE_COLUMN, UserRecord, USERS_TABLE_COLUMN } from "../account-manager-common/account-manager-constant";
import { InfrastructureGraph } from "../account-manager-common/InfrastructureGraph";
import { getAccountId } from "@/lib/auth";

export const ACCOUNT_MANAGER_TABLE_NAME = {
  ACCOUNTMANAGERPROGRAMS: "Account Manager Programs",
  ACCOUNTMANAGERUSERS: "Account Manager Users",
  ACCOUNTMANAGERPROJECT: "Account Manager Project",
};

export default function AccountManagerContent() {
  const [programSpinner, setProgramSpinner] = useState<boolean>(false);
  const [programData, setProgramData] = useState<ProgramRecord[]>([]);
  const [programDeleteSpinner, setProgramDeleteSpinner] = useState<boolean>(false);

  const [userSpinner, setUserSpinner] = useState<boolean>(false);
  const [userData, setUserData] = useState<UserRecord[]>([]);
  const [userDeleteSpinner, setUserDeleteSpinner] = useState<boolean>(false);

  useEffect(() => {
    getProgramData();
    getUserData();
  }, []);

  const getProgramData = () => {
    setProgramSpinner(true);
    const accountId = getAccountId();
    axios
      .get(`${END_POINTS.ACCOUNT_MANAGER_PROGRAMS_GET_API}/${accountId}`)
      .then((res) => {
        setProgramSpinner(false);
        setProgramData(res.data.data || []);
      })
      .catch(() => {
        setProgramSpinner(false);
        message.error({ content: "Data Is Not Available For Programs" });
      });
  };

  const getUserData = () => {
    setUserSpinner(true);
    const accountId = getAccountId();
    axios
      .get(`${END_POINTS.ACCOUNT_MANAGER_USERS_GET_API}/${accountId}`)
      .then((res) => {
        setUserSpinner(false);
        setUserData(res.data.data || []);
      })
      .catch(() => {
        setUserSpinner(false);
        message.error({ content: "Data Is Not Available For Users" });
      });
  };

  const deleteProgram = (row: ProgramRecord) => {
    setProgramDeleteSpinner(true);
    const accountId = getAccountId();
    axios
      .delete(`${END_POINTS.ACCOUNT_MANAGER_PROGRAMS_DELETE_API}/${accountId}/${row.id}`)
      .then(() => {
        getProgramData();
        setProgramDeleteSpinner(false);
        message.success({ content: "Successfully Deleted Program" });
      })
      .catch(() => {
        setProgramDeleteSpinner(false);
        message.error({ content: "Not Able To Delete Program" });
      });
  };

  const deleteUser = (row: UserRecord) => {
    setUserDeleteSpinner(true);
    const accountId = getAccountId();
    axios
      .delete(`${END_POINTS.ACCOUNT_MANAGER_USERS_DELETE_API}/${accountId}/${row.email}`)
      .then(() => {
        getUserData();
        setUserDeleteSpinner(false);
        message.success({ content: "Successfully Deleted User" });
      })
      .catch(() => {
        setUserDeleteSpinner(false);
        message.error({ content: "Not Able To Delete User" });
      });
  };

  const DeleteConfirmation = ({ deleteSpinner, tableType, row }: any) => (
    <Popconfirm
      title={`Delete ${tableType}`}
      description="Are you sure?"
      onConfirm={() => {
        if (tableType === ACCOUNT_MANAGER_TABLE_NAME.ACCOUNTMANAGERPROGRAMS) deleteProgram(row);
        if (tableType === ACCOUNT_MANAGER_TABLE_NAME.ACCOUNTMANAGERUSERS) deleteUser(row);
      }}
    >
      <Spin spinning={deleteSpinner}>
        <Button type="text" danger icon={<DeleteOutlined />} size="small" />
      </Spin>
    </Popconfirm>
  );

  // 🔴 1. PROGRAM-WISE NESTED PROJECTS COLUMN DEFINITION
  const nestedProjectColumns = [
    {
      title: "Project Name",
      dataIndex: "name",
      key: "name",
      render: (text: string) => <span style={{ fontWeight: 500 }}>🚀 {text}</span>,
    },
    {
      title: "Start Date",
      dataIndex: "startTime",
      key: "startTime",
    },
    {
      title: "End Date",
      dataIndex: "endTime",
      key: "endTime",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: boolean) => (
        <Tag color={status ? "green" : "volcano"}>
          {status ? "Active" : "Inactive"}
        </Tag>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, row: any) => (
        <AccountManagerAddProjects row={row} onSuccess={getProgramData} />
      ),
    },
  ];

  // 🔴 2. EXPANDABLE NESTED ROW RENDERER (PLUS CLICK PAR PROJECT SUB-TABLE OPEN HOGA)
  const expandedRowRender = (programRecord: any) => {
    const projects = programRecord?.projects || programRecord?.projectList || [];
    return (
      <div className="nested-projects-container" style={{ padding: "12px 16px", background: "var(--db-bg-sidebar, #141414)", borderRadius: "8px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <span style={{ fontSize: "12px", color: "var(--db-text-muted, #8c8c8c)", fontWeight: 600 }}>
            ASSOCIATED PROJECTS ({projects.length})
          </span>
          <AccountManagerAddProjects onSuccess={getProgramData} />
        </div>
        <Table
          columns={nestedProjectColumns}
          dataSource={projects.map((p: any, i: number) => ({ ...p, key: p.id || i }))}
          pagination={false}
          size="small"
        />
      </div>
    );
  };

  // 🔴 3. CALCULATE TOTAL PROJECTS ACROSS ALL PROGRAMS FOR METRIC CARD
  const totalProjectsCount = programData.reduce((acc, curr: any) => {
    const pList = curr?.projects || curr?.projectList || [];
    return acc + pList.length;
  }, 0);

  return (
    <div className="account-manager-dashboard">
      {/* 🟢 TOP DASHBOARD HEADER */}
      <div className="dash-header-section">
        <div>
          <span className="status-pill-online">● System Online</span>
          <h1 className="dash-title">Executive Dashboard</h1>
          <p className="dash-subtitle">
            Redesigned administrative oversight. Monitor program lifecycle and team metrics.
          </p>
        </div>
        <div className="dash-header-actions">
          <Button icon={<FilterOutlined />} className="btn-secondary-dark">Filter Workspace</Button>
          <Button icon={<DownloadOutlined />} className="btn-secondary-dark">Export Audit</Button>
          <Button type="primary" icon={<PlusOutlined />} className="btn-primary-glow">Create Entity</Button>
        </div>
      </div>

      {/* 🔵 TOP METRICS CARDS (TOTAL PROJECTS INCLUDED) */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header"><span>GLOBAL PROGRAMS</span><div className="metric-icon-box orange">⚡</div></div>
          <div className="metric-value">{programData.length}</div>
          <div className="metric-subtext">Consolidated global entities</div>
        </div>

        {/* 🆕 ADDED TOTAL PROJECTS METRIC CARD */}
        <div className="metric-card">
          <div className="metric-header"><span>TOTAL PROJECTS</span><div className="metric-icon-box purple"><ProjectOutlined /></div></div>
          <div className="metric-value">{totalProjectsCount}</div>
          <div className="metric-subtext">Sub-projects under active programs</div>
        </div>

        <div className="metric-card">
          <div className="metric-header"><span>ACTIVE USERS</span><div className="metric-icon-box blue">👥</div></div>
          <div className="metric-value">{userData.length}</div>
          <div className="metric-subtext">Verified system operators</div>
        </div>

        <div className="metric-card">
          <div className="metric-header"><span>AVERAGE HEALTH</span><div className="metric-icon-box green">📈</div></div>
          <div className="metric-value">92%</div>
          <div className="metric-subtext green-text">↑ +12.8% vs previous quarter</div>
        </div>
      </div>

      {/* 📊 INFRASTRUCTURE GRAPH CHART */}
      <InfrastructureGraph />

      {/* 🟣 TABLES GRID */}
      <div className="tables-grid">
        <div className="table-card-wrapper">
          <div className="table-card-header">
            <h3>🌐 Program Oversight</h3>
            <AccountManagerAddPrograms onSuccess={getProgramData} />
          </div>
          <AccountManagerCommonTableCardContent
            dataSource={programData.map((row: any, idx) => ({
              ...row,
              key: row.id || idx,
              action: (
                <div className="table-action-cell">
                  <AccountManagerAddProjects row={row} onSuccess={getProgramData} />
                  <AccountManagerAddPrograms row={row} onSuccess={getProgramData} />
                  <DeleteConfirmation
                    deleteSpinner={programDeleteSpinner}
                    tableType={ACCOUNT_MANAGER_TABLE_NAME.ACCOUNTMANAGERPROGRAMS}
                    row={row}
                  />
                </div>
              ),
            }))}
            accountManagerTableSpinner={programSpinner}
            columns={PROGRAMS_TABLE_COLUMN}
            // 🆕 EXPANDABLE PLUS ICON PROP PASSED FOR PROJECTS SUB-TABLE
            expandable={{
              expandedRowRender,
              expandIcon: ({ expanded, onExpand, record }: any) =>
                expanded ? (
                  <Button
                    type="text"
                    size="small"
                    style={{ color: "var(--primary, #1890ff)", marginRight: 8 }}
                    onClick={(e) => onExpand(record, e)}
                    icon={<MinusOutlined />}
                  />
                ) : (
                  <Button
                    type="text"
                    size="small"
                    style={{ color: "var(--primary, #1890ff)", marginRight: 8 }}
                    onClick={(e) => onExpand(record, e)}
                    icon={<PlusOutlined />}
                  />
                ),
            }}
          />
        </div>

        <div className="table-card-wrapper">
          <div className="table-card-header">
            <h3>🛡️ Administrative Directory</h3>
            <AccountManagerAddUsers onSuccess={getUserData} />
          </div>
          <AccountManagerCommonTableCardContent
            dataSource={userData.map((row, idx) => ({
              ...row,
              key: row.email || idx,
              action: (
                <div className="table-action-cell">
                  <AccountManagerAddUsers row={row} onSuccess={getUserData} />
                  <DeleteConfirmation
                    deleteSpinner={userDeleteSpinner}
                    tableType={ACCOUNT_MANAGER_TABLE_NAME.ACCOUNTMANAGERUSERS}
                    row={row}
                  />
                </div>
              ),
            }))}
            accountManagerTableSpinner={userSpinner}
            columns={USERS_TABLE_COLUMN}
          />
        </div>
      </div>
    </div>
  );
}