// import { Tooltip } from "antd";
// import "./constant.css";

// export const formatBytes = (
//   bytes: number,
//   decimals: number = 2,
//   unit: string = "B"
// ): string => {
//   if (!bytes || bytes === 0) return `0 ${unit}`;

//   const k = 1024;
//   const dm = decimals < 0 ? 0 : decimals;

//   const sizes = [unit, "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];

//   const i = Math.floor(Math.log(bytes) / Math.log(k));

//   const value = bytes / Math.pow(k, i);

//   return `${parseFloat(value.toFixed(dm))} ${sizes[i]}`;
// };

// type ReportStoreType = {
//   runId: string | null;
//   setRunId: (id: string | null) => void;
//   getRunId: () => string | null;
//   reset: () => void;
// };

// export const reportStore: ReportStoreType = {
//   runId: null,

//   setRunId(id) {
//     this.runId = id;
//   },

//   getRunId() {
//     return this.runId;
//   },

//   reset() {
//     this.runId = null;
//   }
// };

// export const yaxisMilliSeconds = "milliSeconds";

// export const gridcontainLabel = true;

// export const TABLE_ACTION_TYPE = {
//   VIEW: "VIEW",
//   CLONE:"CLONE",
//   DOWNLOAD: " DOWNLOAD",
//   DELETE: "DELETE",
//   EXEXUTE: "EXECUTE",
//   EDIT : "EDIT"
// };

// type ReportRow = {
//   label: string;
//   min: number;
//   max: number;
//   avg: number;
//   std: number;
// };
// import { ColumnsType } from "antd/es/table";

// export const REPORTS_TABLE_COLUMNS_TYPE_A: ColumnsType<ReportRow> = [
//   {
//     title: "Transaction",
//     dataIndex: "label",
//     key: "label",
//     width: 200,
//     ellipsis: true,
//     render: (label: string) => (
//       <Tooltip placement="topLeft" title={label}>
//         {label}
//       </Tooltip>
//     ),
//     className: "transaction-column",
//   },
//   {
//     title: "Min",
//     dataIndex: "min",
//     key: "min",
//     sorter: (a: ReportRow, b: ReportRow) => a.min - b.min,
//   },
//   {
//     title: "Max",
//     dataIndex: "max",
//     key: "max",
//     sorter: (a: ReportRow, b: ReportRow) => a.max - b.max,
//   },
//   {
//     title: "Avg",
//     dataIndex: "avg",
//     key: "avg",
//     sorter: (a: ReportRow, b: ReportRow) => a.avg - b.avg,
//   },
//   {
//     title: "Std",
//     dataIndex: "std",
//     key: "std",
//     sorter: (a: ReportRow, b: ReportRow) => a.std - b.std,
//   },
// ];

// export const REPORTS_TABLE_COLUMNS_TYPE_B = [
//   {
//     title: "Transaction",
//     dataIndex: "x",
//     key: "x",

//     ellipsis: true,
//     render: (x:any) => (
//       <Tooltip placement="topLeft" title={x}>
//         {x}
//       </Tooltip>
//     ),
//     className: "transaction-column",
//   },
//   {
//     title: "Average Response Time",
//     dataIndex: "y",
//     key: "y",
//     sorter: (a: any, b:any) => a.y - b.y,
//     ellipsis: true,


//   },
// ];

// export const SUMMARY_TABLE_COLUMN : ColumnsType<any> = [
//   {
//     title: "Transaction / Request",
//     dataIndex: "transactionName",
//     key: "transactionName",
//     align: "left",
//     render: (request: any) => (
//       <Tooltip placement="topLeft" title={request}>
//         {request}
//       </Tooltip>
//     ),
//     className: "transaction-column",
//   },
//   {
//     title: "Min(s)",
//     dataIndex: "min",
//     key: "min",
//     align: 'center', 
//     sorter: (a: any, b: any) => a.min - b.min,
//     render: (val: any) => getMilliSecondsToSeconds(val), // Format for display
//   },
//   {
//     title: "Avg(s)",
//     dataIndex: "avg",
//     key: "avg",
//     align: 'center', 
//     sorter: (a: any, b: any) => a.avg - b.avg,
//     render: (val: any) => getMilliSecondsToSeconds(val),
//   },
//   {
//     title: "Max(s)",
//     dataIndex: "max",
//     key: "max",
//     align: 'center', 
//     sorter: (a: any, b: any) => a.max - b.max,
//     render: (val: any) => getMilliSecondsToSeconds(val),
//   },
//   {
//     title: "70%",
//     dataIndex: "seventyPercentile",
//     key: "seventyPercentile",
//     align: 'center', 
//     sorter: (a: any, b: any) => a.seventyPercentile - b.seventyPercentile,
//     render: (val: any) => getMilliSecondsToSeconds(val),
//   },
//   {
//     title: "80%",
//     dataIndex: "eightyPercentile",
//     key: "eightyPercentile",
//     align: 'center', 
//     // Note: I fixed a small typo here for you! Your original code sorted by seventyPercentile instead of eighty.
//     sorter: (a: any, b: any) => a.eightyPercentile - b.eightyPercentile, 
//     render: (val: any) => getMilliSecondsToSeconds(val),
//   },
//   {
//     title: "90%",
//     dataIndex: "ninetyPercentile",
//     key: "ninetyPercentile",
//     align: 'center', 
//     sorter: (a: any, b: any) => a.ninetyPercentile - b.ninetyPercentile,
//     render: (val: any) => getMilliSecondsToSeconds(val),
//   },
//   {
//     title: "Std.Dev(s)",
//     dataIndex: "std",
//     key: "std", // Removed the extra space you had in "std "
//     align: 'center', 
//     sorter: (a: any, b: any) => a.std - b.std,
//     render: (val: any) => getMilliSecondsToSeconds(val),
//   },
//   {
//     title: "Pass(#)",
//     dataIndex: "pass",
//     key: "pass",
//     align: 'center', 
//     sorter: (a: any, b: any) => a.pass - b.pass,
//   },
//   {
//     title: "Fail(#)",
//     dataIndex: "fail",
//     key: "fail",
//     align: 'center', 
//     sorter: (a: any, b: any) => a.fail - b.fail,
//   },
// ];

// export const RELEASE_ID_TABE_COLUMN = [
//     {
//         title: "Release Id",
//         dataIndex: "releaseId",
//         key:"releaseId"
//     },
//     {
//         title:"Updated At",
//         dataIndex:"updatedAt",
//         key:"updatedAt",
//         ellipsis: {
//             showTitle: false,
//         },
//         render: (updatedAt:any) => (
//             <Tooltip overlayInnerStyle={{ width: '300px' , textAlign:"center"}} placement="bottomLeft" title={updatedAt}>
//                 {updatedAt}
//             </Tooltip>
//         )
//     },
//     {
//         title:"Created At",
//         dataIndex:"createdAt",
//         key:"createdAt",
//         ellipsis: {
//             showTitle: false,
//         },
//         render: (createdAt:any) => (
//             <Tooltip overlayInnerStyle={{ width: '300px' , textAlign:"center"}} placement="topLeft" title={createdAt}>
//                 {createdAt}
//             </Tooltip>
//         )
//     },
//     // {
//     //     title: "Active ",
//     //     dataIndex: "active",
//     //     key: "active",
//     //     render: (active) => <span style={{ color: active ? "green" : "red" }}>{active ? <CheckCircleFilled /> : <CloseCircleFilled />}</span>,
    
//     //   },
//     {
//         title:"Action",
//         dataIndex:"action",
//         key:"action"
//     }
// ]

// // ======== Types & Interfaces for updateTransactionData ========
// export interface TransactionRowInput {
//   transaction?: boolean | string;
//   transactionName: string;
//   parent?: string;
//   avg: number;
//   seventyPercentile: number;
//   eightyPercentile: number;
//   ninetyPercentile: number;
//   std: number;
//   min: number;
//   max: number;
//   hits?: number;
// }

// export interface TransactionRowOutput extends TransactionRowInput {
//   lgCount: number;
//   key: number;
// }

// export const updateTransactionData = (
//   transactionSummaryData: TransactionRowInput[]
// ): TransactionRowOutput[] => {
//     // Step 1: Group the duplicates from multiple LGs
//     const groupedData = transactionSummaryData.reduce((acc, row) => {
//       // Create a unique key to group by. 
//       // If it's a parent transaction, use its name. If it's a child request, combine parent + name.
//       const uniqueKey = row.transaction ? row.transactionName : `${row.parent}_${row.transactionName}`;

//       if (!acc[uniqueKey]) {
//         // First time seeing this transaction/request, add it to our accumulator
//         acc[uniqueKey] = { ...row, lgCount: 1 };
//       } else {
//         // We found a duplicate from another LG, let's aggregate the data
//         let existing = acc[uniqueKey];
//         existing.lgCount += 1; // Keep track of how many LGs we merged

//         // Recalculate averages and percentiles (Approximation for UI)
//         existing.avg = ((existing.avg * (existing.lgCount - 1)) + row.avg) / existing.lgCount;
//         existing.seventyPercentile = ((existing.seventyPercentile * (existing.lgCount - 1)) + row.seventyPercentile) / existing.lgCount;
//         existing.eightyPercentile = ((existing.eightyPercentile * (existing.lgCount - 1)) + row.eightyPercentile) / existing.lgCount;
//         existing.ninetyPercentile = ((existing.ninetyPercentile * (existing.lgCount - 1)) + row.ninetyPercentile) / existing.lgCount;
//         existing.std = ((existing.std * (existing.lgCount - 1)) + row.std) / existing.lgCount;

//         // Find the absolute min and max across all LGs
//         existing.min = Math.min(existing.min, row.min);
//         existing.max = Math.max(existing.max, row.max);

//         // NOTE: If your data includes total hits/counts, you should sum them like this:
//         // existing.hits = (existing.hits || 0) + (row.hits || 0);
//       }
//       return acc;
//     }, {} as Record<string, TransactionRowInput & { lgCount: number }>);

//     // Step 2: Format the grouped data with your original decimal logic
//     return Object.values(groupedData).map((row, idx) => ({
//       ...row,
//       key: idx,
//     })) as TransactionRowOutput[];
//   };

//   export const getMilliSecondsToSeconds = (milliSeconds:any) => {
//   // Force the value to become a number (works for both Numbers and Strings like "1500")
//   const num = Number(milliSeconds); 
  
//   // Check if it's a valid number before dividing
//   if (!isNaN(num)) {
//     // return parseFloat((num / 1000).toFixed(2));
//     return parseFloat((num).toFixed(2));
//   }
  
//   // If it's completely invalid (like null or text), return as-is
//   return milliSeconds; 
// };



// export const liveReportRunId = { runId: null };

// export const TABLE_NAME = {
//   RECENTSCRIPT: "Recent Script",
//   RECENTSCENARIO: "Recent Scenario",
//   LIVETEST: "Live Test",
//   RECENTRESULT: "Recent Result",
// };

// export const SCRIPT_CREATION_TYPE = {
//   RECORDED: "RECORDED",
//   UPLOADED: "UPLOADED",
//   JSON_COLLECTION: "JSON_COLLECTION",
//   JSON_TRAFFIC: "JSON_TRAFFIC"
// }  

import React from "react";
import { Tooltip } from "antd";
import { ColumnsType } from "antd/es/table";
import "./constant.css";

// ==========================================
// 1. Helper Functions
// ==========================================

export const formatBytes = (
  bytes: number,
  decimals: number = 2,
  unit: string = "B"
): string => {
  if (!bytes || bytes === 0) return `0 ${unit}`;

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = [unit, "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = bytes / Math.pow(k, i);

  return `${parseFloat(value.toFixed(dm))} ${sizes[i]}`;
};

export const getMilliSecondsToSeconds = (milliSeconds: any): number | any => {
  const num = Number(milliSeconds);
  if (!isNaN(num)) {
    return parseFloat(num.toFixed(2));
  }
  return milliSeconds;
};

export const containsValue = (source: any, target: string | number): boolean => {
  if (source === null || source === undefined) return false;
  return String(source).toLowerCase().includes(String(target).toLowerCase());
};

// ==========================================
// 2. State & Store Configurations
// ==========================================

type ReportStoreType = {
  runId: string | null;
  setRunId: (id: string | null) => void;
  getRunId: () => string | null;
  reset: () => void;
};

export const reportStore: ReportStoreType = {
  runId: null,
  setRunId(id) {
    this.runId = id;
  },
  getRunId() {
    return this.runId;
  },
  reset() {
    this.runId = null;
  }
};

export const liveReportRunId: { runId: string | null } = { runId: null };
export const scriptViewid: { id: string | number | null } = { id: null };

export const yaxisMilliSeconds = "milliSeconds";
export const gridcontainLabel = true;

// ==========================================
// 3. Constants & Enums
// ==========================================

export const routes = {
  scriptEdit: "/script-edit",
  scriptView: "/script-view",
  liveMonitoringDashboard: "/live-monitoring-dashboard",
  summaryAnalysis: "/summary-analysis",
};

export const TABLE_ACTION_TYPE = {
  VIEW: "VIEW",
  CLONE: "CLONE",
  DOWNLOAD: "DOWNLOAD",
  DELETE: "DELETE",
  EXECUTE: "EXECUTE",
  EDIT: "EDIT",
};

export const TABLE_NAME = {
  RECENTSCRIPT: "Recent Script",
  RECENTSCENARIO: "Recent Scenario",
  LIVETEST: "Live Test",
  RECENTRESULT: "Recent Result",
};

export const SCRIPT_CREATION_TYPE = {
  RECORDED: "RECORDED",
  UPLOADED: "UPLOADED",
  JSON_COLLECTION: "JSON_COLLECTION",
  JSON_TRAFFIC: "JSON_TRAFFIC"
};

// ==========================================
// 4. Table Interfaces & Column Definitions
// ==========================================

export interface ReportRow {
  label: string;
  min: number;
  max: number;
  avg: number;
  std: number;
}

export const REPORTS_TABLE_COLUMNS_TYPE_A: ColumnsType<ReportRow> = [
  {
    title: "Transaction",
    dataIndex: "label",
    key: "label",
    width: 200,
    ellipsis: true,
    render: (label: string) => (
      <Tooltip placement="topLeft" title={label}>
        {label}
      </Tooltip>
    ),
    className: "transaction-column",
  },
  {
    title: "Min",
    dataIndex: "min",
    key: "min",
    sorter: (a: ReportRow, b: ReportRow) => a.min - b.min,
  },
  {
    title: "Max",
    dataIndex: "max",
    key: "max",
    sorter: (a: ReportRow, b: ReportRow) => a.max - b.max,
  },
  {
    title: "Avg",
    dataIndex: "avg",
    key: "avg",
    sorter: (a: ReportRow, b: ReportRow) => a.avg - b.avg,
  },
  {
    title: "Std",
    dataIndex: "std",
    key: "std",
    sorter: (a: ReportRow, b: ReportRow) => a.std - b.std,
  },
];

export const REPORTS_TABLE_COLUMNS_TYPE_B: ColumnsType<any> = [
  {
    title: "Transaction",
    dataIndex: "x",
    key: "x",
    ellipsis: true,
    render: (x: any) => (
      <Tooltip placement="topLeft" title={x}>
        {x}
      </Tooltip>
    ),
    className: "transaction-column",
  },
  {
    title: "Average Response Time",
    dataIndex: "y",
    key: "y",
    sorter: (a: any, b: any) => a.y - b.y,
    ellipsis: true,
  },
];

export const SUMMARY_TABLE_COLUMN: ColumnsType<any> = [
  {
    title: "Transaction / Request",
    dataIndex: "transactionName",
    key: "transactionName",
    align: "left",
    render: (request: any) => (
      <Tooltip placement="topLeft" title={request}>
        {request}
      </Tooltip>
    ),
    className: "transaction-column",
  },
  {
    title: "Min(s)",
    dataIndex: "min",
    key: "min",
    align: 'center', 
    sorter: (a: any, b: any) => a.min - b.min,
    render: (val: any) => getMilliSecondsToSeconds(val),
  },
  {
    title: "Avg(s)",
    dataIndex: "avg",
    key: "avg",
    align: 'center', 
    sorter: (a: any, b: any) => a.avg - b.avg,
    render: (val: any) => getMilliSecondsToSeconds(val),
  },
  {
    title: "Max(s)",
    dataIndex: "max",
    key: "max",
    align: 'center', 
    sorter: (a: any, b: any) => a.max - b.max,
    render: (val: any) => getMilliSecondsToSeconds(val),
  },
  {
    title: "70%",
    dataIndex: "seventyPercentile",
    key: "seventyPercentile",
    align: 'center', 
    sorter: (a: any, b: any) => a.seventyPercentile - b.seventyPercentile,
    render: (val: any) => getMilliSecondsToSeconds(val),
  },
  {
    title: "80%",
    dataIndex: "eightyPercentile",
    key: "eightyPercentile",
    align: 'center', 
    sorter: (a: any, b: any) => a.eightyPercentile - b.eightyPercentile, 
    render: (val: any) => getMilliSecondsToSeconds(val),
  },
  {
    title: "90%",
    dataIndex: "ninetyPercentile",
    key: "ninetyPercentile",
    align: 'center', 
    sorter: (a: any, b: any) => a.ninetyPercentile - b.ninetyPercentile,
    render: (val: any) => getMilliSecondsToSeconds(val),
  },
  {
    title: "Std.Dev(s)",
    dataIndex: "std",
    key: "std",
    align: 'center', 
    sorter: (a: any, b: any) => a.std - b.std,
    render: (val: any) => getMilliSecondsToSeconds(val),
  },
  {
    title: "Pass(#)",
    dataIndex: "pass",
    key: "pass",
    align: 'center', 
    sorter: (a: any, b: any) => a.pass - b.pass,
  },
  {
    title: "Fail(#)",
    dataIndex: "fail",
    key: "fail",
    align: 'center', 
    sorter: (a: any, b: any) => a.fail - b.fail,
  },
];

export const RELEASE_ID_TABE_COLUMN: ColumnsType<any> = [
  {
    title: "Release Id",
    dataIndex: "releaseId",
    key: "releaseId"
  },
  {
    title: "Updated At",
    dataIndex: "updatedAt",
    key: "updatedAt",
    ellipsis: {
      showTitle: false,
    },
    render: (updatedAt: any) => (
      <Tooltip overlayInnerStyle={{ width: '300px', textAlign: "center" }} placement="bottomLeft" title={updatedAt}>
        {updatedAt}
      </Tooltip>
    )
  },
  {
    title: "Created At",
    dataIndex: "createdAt",
    key: "createdAt",
    ellipsis: {
      showTitle: false,
    },
    render: (createdAt: any) => (
      <Tooltip overlayInnerStyle={{ width: '300px', textAlign: "center" }} placement="topLeft" title={createdAt}>
        {createdAt}
      </Tooltip>
    )
  },
  {
    title: "Action",
    dataIndex: "action",
    key: "action"
  }
];

export const RECENT_SCRIPT_TABLE_COLUMNS: ColumnsType<any> = [
  {
    title: "Script ID",
    dataIndex: "id",
    key: "id",
    sorter: (a: any, b: any) => a.id - b.id,
  },
  {
    title: "Script Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "File Name",
    dataIndex: "testFileName",
    key: "testFileName",
  },
  {
    title: "Last Executed",
    dataIndex: "lastExecutedAt",
    key: "lastExecutedAt",
  },
  {
    title: "Created Date",
    dataIndex: "createdAt",
    key: "createdAt",
  },
  {
    title: "Action",
    dataIndex: "action",
    key: "action",
  }
];

// ==========================================
// 5. Data Processing Utilities
// ==========================================

export interface TransactionRowInput {
  transaction?: boolean | string;
  transactionName: string;
  parent?: string;
  avg: number;
  seventyPercentile: number;
  eightyPercentile: number;
  ninetyPercentile: number;
  std: number;
  min: number;
  max: number;
  hits?: number;
}

export interface TransactionRowOutput extends TransactionRowInput {
  lgCount: number;
  key: number;
}

export const updateTransactionData = (
  transactionSummaryData: TransactionRowInput[]
): TransactionRowOutput[] => {
  const groupedData = transactionSummaryData.reduce((acc, row) => {
    const uniqueKey = row.transaction ? row.transactionName : `${row.parent}_${row.transactionName}`;

    if (!acc[uniqueKey]) {
      acc[uniqueKey] = { ...row, lgCount: 1 };
    } else {
      let existing = acc[uniqueKey];
      existing.lgCount += 1;

      existing.avg = ((existing.avg * (existing.lgCount - 1)) + row.avg) / existing.lgCount;
      existing.seventyPercentile = ((existing.seventyPercentile * (existing.lgCount - 1)) + row.seventyPercentile) / existing.lgCount;
      existing.eightyPercentile = ((existing.eightyPercentile * (existing.lgCount - 1)) + row.eightyPercentile) / existing.lgCount;
      existing.ninetyPercentile = ((existing.ninetyPercentile * (existing.lgCount - 1)) + row.ninetyPercentile) / existing.lgCount;
      existing.std = ((existing.std * (existing.lgCount - 1)) + row.std) / existing.lgCount;

      existing.min = Math.min(existing.min, row.min);
      existing.max = Math.max(existing.max, row.max);
    }
    return acc;
  }, {} as Record<string, TransactionRowInput & { lgCount: number }>);

  return Object.values(groupedData).map((row, idx) => ({
    ...row,
    key: idx,
  })) as TransactionRowOutput[];
};


// ✅ Interface for Table Row Data
export interface TransactionRowData {
  key?: React.Key;
  request: string;
  performance: number;
  accessibility: number;
  seo: number;
  fcp: number;
  lcp: number;
  tbt: number;
  si: number;
  cls: number;
  tti: number;
  health?: 'HEALTHY' | 'DEGRADED' | string;
}

// ✅ Strictly Typed Table Columns Definition
export const PROGRAM_DASHBOARD_TABLE_COLUMNS_TYPE_A: ColumnsType<TransactionRowData> = [
  {
    title: "Transaction",
    dataIndex: "request",
    key: "request",
    ellipsis: true,
    render: (request: string) => (
      <Tooltip placement="topLeft" title={request}>
        <span>{request}</span>
      </Tooltip>
    ),
    className: "program-transaction-column",
  },
  {
    title: "Performance",
    dataIndex: "performance",
    key: "performance",
    ellipsis: true,
    sorter: (a, b) => a.performance - b.performance,
  },
  {
    title: "Accessibility",
    dataIndex: "accessibility",
    key: "accessibility",
    ellipsis: true,
    sorter: (a, b) => a.accessibility - b.accessibility,
  },
  {
    title: "SEO",
    dataIndex: "seo",
    key: "seo",
    ellipsis: true,
    sorter: (a, b) => a.seo - b.seo,
  },
  {
    title: "FCP(s)",
    dataIndex: "fcp",
    key: "fcp",
    ellipsis: true,
    sorter: (a, b) => a.fcp - b.fcp,
    render: (val: number) => getMilliSecondsToSeconds(val),
  },
  {
    title: "LCP(s)",
    dataIndex: "lcp",
    key: "lcp",
    ellipsis: true,
    sorter: (a, b) => a.lcp - b.lcp,
    render: (val: number) => getMilliSecondsToSeconds(val),
  },
  {
    title: "TBT(s)",
    dataIndex: "tbt",
    key: "tbt",
    ellipsis: true,
    sorter: (a, b) => a.tbt - b.tbt,
    render: (val: number) => getMilliSecondsToSeconds(val),
  },
  {
    title: "SI(s)",
    dataIndex: "si",
    key: "si",
    ellipsis: true,
    sorter: (a, b) => a.si - b.si,
    render: (val: number) => getMilliSecondsToSeconds(val),
  },
  {
    title: "CLS(s)",
    dataIndex: "cls",
    key: "cls",
    ellipsis: true,
    sorter: (a, b) => a.cls - b.cls,
    render: (val: number) => getMilliSecondsToSeconds(val),
  },
  {
    title: "TTI(s)",
    dataIndex: "tti",
    key: "tti",
    ellipsis: true,
    sorter: (a, b) => a.tti - b.tti,
    render: (val: number) => getMilliSecondsToSeconds(val),
  },
];