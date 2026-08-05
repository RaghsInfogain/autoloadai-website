import { ColumnsType } from 'antd/es/table';

// Interface for Script Row Data
export interface ScriptColumnType {
  id: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
  tableAction?: React.ReactNode;
  action?: React.ReactNode;
  [key: string]: any;
}

/* =============================================================
   UI FLOW SCRIPT TABLE COLUMNS
   ============================================================= */
export const PERF_BOT_SCRIPT_TABLE_COLUMNS: ColumnsType<ScriptColumnType> = [
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
    width: 120,
    render: (text: string) => (
      <span style={{ fontWeight: 600, color: "var(--db-text-muted, #94a3b8)" }}>
        #{text}
      </span>
    ),
  },
  {
    title: "Script Name",
    dataIndex: "name",
    key: "name",
    ellipsis: true,
  },
  {
    title: "Created At",
    dataIndex: "createdAt",
    key: "createdAt",
    width: 200,
  },
  {
    title: "Updated At",
    dataIndex: "updatedAt",
    key: "updatedAt",
    width: 200,
  },
  {
    title: "Action",
    dataIndex: "tableAction",
    key: "tableAction",
    width: 160,
    align: "center",
  },
];

/* =============================================================
   PAGE NAVIGATION SCRIPT TABLE COLUMNS
   ============================================================= */
export const PERF_BOT_PAGE_NAV_SCRIPT_TABLE_COLUMNS: ColumnsType<ScriptColumnType> = [
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
    width: 120,
    render: (text: string) => (
      <span style={{ fontWeight: 600, color: "var(--db-text-muted, #94a3b8)" }}>
        #{text}
      </span>
    ),
  },
  {
    title: "Test Name",
    dataIndex: "name",
    key: "name",
    ellipsis: true,
  },
  {
    title: "Created At",
    dataIndex: "createdAt",
    key: "createdAt",
    width: 200,
  },
  {
    title: "Updated At",
    dataIndex: "updatedAt",
    key: "updatedAt",
    width: 200,
  },
  {
    title: "Action",
    dataIndex: "action",
    key: "action",
    width: 200,
    align: "center",
  },
];