"use client";

import React, { FC } from "react";
import { Table, Tag, Button, Tooltip } from "antd";
import { ExpandOutlined, CompressOutlined, CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";

interface UiLiveTableCardProps {
  dataSource?: any[];
  navExpanded: boolean;
  setNavExpanded: (val: boolean) => void;
  ueExpanded: boolean;
  setUeExpanded: (val: boolean) => void;
  statusExpanded: boolean;
  setStatusExpanded: (val: boolean) => void;
  expandedRowKeys: any[];
  setExpandedRowKeys: (keys: any[]) => void;
}

export const UiLiveTableCard: FC<UiLiveTableCardProps> = ({
  dataSource = [],
  navExpanded,
  setNavExpanded,
  ueExpanded,
  setUeExpanded,
  statusExpanded,
  setStatusExpanded,
  expandedRowKeys,
  setExpandedRowKeys,
}) => {
  // Table Columns Definition
  const columns = [
    {
      title: "Transaction / Page Name",
      dataIndex: "transactionName",
      key: "transactionName",
      render: (text: string, record: any) => (
        <div style={{ fontWeight: 600, color: "#0f172a" }}>
          {text || record?.pageUrl || "Unnamed Transaction"}
        </div>
      ),
    },
    {
      title: (
        <div className="table-header-action">
          <span>Navigation Metrics</span>
          <Button
            type="text"
            size="small"
            icon={navExpanded ? <CompressOutlined /> : <ExpandOutlined />}
            onClick={() => setNavExpanded(!navExpanded)}
          />
        </div>
      ),
      key: "navMetrics",
      render: (record: any) => (
        <div className="table-metric-pill">
          <span>Response: <b>{record?.responseTime || "120ms"}</b></span>
          {navExpanded && <span> | DOM: <b>{record?.domTime || "45ms"}</b></span>}
        </div>
      ),
    },
    {
      title: (
        <div className="table-header-action">
          <span>User Experience</span>
          <Button
            type="text"
            size="small"
            icon={ueExpanded ? <CompressOutlined /> : <ExpandOutlined />}
            onClick={() => setUeExpanded(!ueExpanded)}
          />
        </div>
      ),
      key: "ueMetrics",
      render: (record: any) => (
        <div className="table-metric-pill">
          <span>LCP: <b>{record?.lcp || "1.8s"}</b></span>
          {ueExpanded && <span> | FCP: <b>{record?.fcp || "0.8s"}</b> | CLS: <b>{record?.cls || "0.01"}</b></span>}
        </div>
      ),
    },
    {
      title: (
        <div className="table-header-action">
          <span>Status</span>
          <Button
            type="text"
            size="small"
            icon={statusExpanded ? <CompressOutlined /> : <ExpandOutlined />}
            onClick={() => setStatusExpanded(!statusExpanded)}
          />
        </div>
      ),
      dataIndex: "status",
      key: "status",
      render: (statusVal: string, record: any) => {
        const isPass = statusVal?.toLowerCase() === "pass" || statusVal?.toLowerCase() === "success" || !statusVal;
        return (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Tag color={isPass ? "success" : "error"} icon={isPass ? <CheckCircleOutlined /> : <CloseCircleOutlined />}>
              {isPass ? "PASSED" : "FAILED"}
            </Tag>
            {statusExpanded && <span style={{ fontSize: "11px", color: "#64748b" }}>Err Code: {record?.errCode || "0"}</span>}
          </div>
        );
      },
    },
  ];

  return (
    <div className="custom-table-container">
      <div className="table-card-header">
        <h3>Page Navigation & Transaction Details</h3>
        <span className="sub-tag">{dataSource.length} Transactions Captured</span>
      </div>
      <Table
        columns={columns}
        dataSource={dataSource.map((item, idx) => ({ ...item, key: item.id || idx }))}
        pagination={{ pageSize: 5, showSizeChanger: false }}
        expandable={{
          expandedRowKeys,
          onExpandedRowsChange: (keys: any) => setExpandedRowKeys(keys),
          expandedRowRender: (record) => (
            <div className="expanded-row-box">
              <p><b>Target URL:</b> {record?.pageUrl || "https://example.com/checkout"}</p>
              <p><b>Network Breakdown:</b> DNS: {record?.dns || "12ms"} | TCP: {record?.tcp || "24ms"} | SSL: {record?.ssl || "18ms"} | TTFB: {record?.ttfb || "85ms"}</p>
            </div>
          ),
        }}
      />
    </div>
  );
};