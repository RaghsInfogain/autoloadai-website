// import { Card, Table } from 'antd';
// import React from 'react';

// export interface TableScrollConfig {
//   x?: string | number | true;
//   y?: string | number;
//   scrollToFirstRowOnChange?: boolean;
// }

// export interface TablePaginationConfig {
//   current?: number;
//   pageSize?: number;
//   total?: number;
//   [key: string]: any;
// }

// export interface UiReportDashboardTableProps {
//   title?: string | React.ReactNode;
//   className?: string;
//   dataSource: any[];
//   columns: any[];
//   pagination?: TablePaginationConfig | false;
//   scroll?: TableScrollConfig;
//   height?: number | string;
//   expandable?: any; // 👈 1. ADDED THIS
//   rowKey?: string | ((record: any) => string); // 👈 2. ADDED THIS
// }

// const UiReportDashboardTable: React.FC<UiReportDashboardTableProps> = (props) => {
//   return (
//     <div>
//       <Card 
//         title={props.title}
//         className="script-view-table-card"
//       >
//         <Table
//           rowKey={props.rowKey || "id"} // 👈 PASSING ROWKEY
//           className={props.className}
//           dataSource={props.dataSource}
//           columns={props.columns}
//           pagination={props.pagination !== undefined ? props.pagination : false}
//           scroll={props.scroll}
//           expandable={props.expandable} // 👈 PASSING EXPANDABLE
//           onHeaderRow={() => {
//             return {
//               style: { height: props.height },
//             };
//           }}
//         />
//       </Card>
//     </div>
//   );
// };

// export default UiReportDashboardTable;

"use client";

import React from "react";
import { Card, Table } from "antd";
import "./UiReportDashboardTable.css";

export interface TableScrollConfig {
  x?: string | number | true;
  y?: string | number;
  scrollToFirstRowOnChange?: boolean;
}

export interface TablePaginationConfig {
  current?: number;
  pageSize?: number;
  total?: number;
  [key: string]: any;
}

export interface UiReportDashboardTableProps {
  title?: string | React.ReactNode;
  className?: string;
  dataSource: any[];
  columns: any[];
  pagination?: TablePaginationConfig | false;
  scroll?: TableScrollConfig;
  height?: number | string;
  expandable?: any;
  rowKey?: string | ((record: any) => string);
  loading?: boolean;
}

const UiReportDashboardTable: React.FC<UiReportDashboardTableProps> = (props) => {
  return (
    <div className="ui-report-table-wrapper">
      <Card
        title={props.title}
        bordered={false}
        className="ui-report-table-card"
      >
        <Table
          rowKey={props.rowKey || "id"}
          className={`ui-report-custom-table ${props.className || ""}`}
          dataSource={props.dataSource}
          columns={props.columns}
          loading={props.loading}
          pagination={
            props.pagination !== undefined
              ? {
                  showSizeChanger: true,
                  className: "ui-report-table-pagination",
                  ...props.pagination,
                }
              : false
          }
          scroll={props.scroll || { x: "max-content" }}
          expandable={props.expandable}
          onHeaderRow={() => {
            return {
              style: { height: props.height },
            };
          }}
        />
      </Card>
    </div>
  );
};

export default UiReportDashboardTable;