import React, { CSSProperties } from 'react';
import './account-manager-common-table-card-container.css';
import { Card, Table } from "antd";
import type { TableColumnsType, TableProps } from "antd";

// 1. Props interface update kiya - expandable support ke sath
interface AccountManagerCommonTableCardProps {
  title?: string;
  bgimg?: string;
  dataSource?: Record<string, any>[];
  columns: TableColumnsType<any>;
  accountManagerTableSpinner?: boolean;
  expandable?: TableProps<any>['expandable']; // 👈 Expandable prop type added
}

const AccountManagerCommonTableCardContent: React.FC<AccountManagerCommonTableCardProps> = (props) => {
  const customContainerStyle: CSSProperties & { [key: `--${string}`]: string | number } = {
    "--col-count": props.columns?.length || 0,
  };

  return (
    <Card className="account-manager-common-table-card" bordered={false}>
      <div className="account-manager-common-table-card-header">
        <div className="account-manager-table-title">
          <p>{props?.title}</p>
          {props?.bgimg && <img alt="eng-dahboard-card-bg" src={props.bgimg} />}
        </div>
      </div>

      <div 
        className="account-manager-common-table-container"
        style={customContainerStyle}
      >
        <Table
          dataSource={props?.dataSource || []}
          columns={props?.columns || []}
          pagination={false}
          scroll={{ y: "calc(100vh - 502px)" }}
          loading={props?.accountManagerTableSpinner || false}
          expandable={props?.expandable} // 👈 Table me forward kar diya
        />
      </div>
    </Card>
  );
};

export default AccountManagerCommonTableCardContent;