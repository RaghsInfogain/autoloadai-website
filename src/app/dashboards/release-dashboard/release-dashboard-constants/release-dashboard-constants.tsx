import React from "react";
import { Tooltip } from "antd";
import type { TableColumnsType } from "antd";
import "./release-dashboard-constants.css";

export const RELEASE_DASHBOARD_TABLE_COLUMNS = (
    navigateToSummary: (runId: string) => void
): TableColumnsType<any> => [
    {
        title: "Run ID",
        dataIndex: "runId",
        key: "runId",
        render: (text: string, record: any) => (
            <a onClick={() => navigateToSummary(record.runId)}>{text}</a>
        ),
    },
    {
        title: "Total VU",
        dataIndex: "activeUser",
        key: "activeUser",
        width: "10%"  
    },
    {
        title: "Test Duration",
        dataIndex: "testDuration",
        key: "testDuration",
        width: "14%"
    },
    {
        title: "TPS Rate",
        dataIndex: "tpsRate",
        key: "tpsRate",
        width: "10%"
    },
    {
        title: "Hits Rate",
        dataIndex: "avgHits",
        key: "avgHits",
        width: "10%"
    },
    {
        title: <Tooltip title="Total Transactions">Total</Tooltip>,
        dataIndex: "totalTransaction",
        key: "totalTransaction",
        width: "10%"
    },
    {
        className: "tranaction-pass",
        title: <Tooltip title="Transactions Passed">Passed</Tooltip>,
        dataIndex: "pass",
        key: "pass",
        width: "10%"
    },
    {
        className: "tranaction-pass",
        title: <Tooltip title="Transactions Failed">Failed</Tooltip>,
        dataIndex: "fail",
        key: "fail",
        width: "10%"
    },
    {
        title: "Total Errors",
        dataIndex: "error",
        key: "error",
        width: "10%"
    }
];