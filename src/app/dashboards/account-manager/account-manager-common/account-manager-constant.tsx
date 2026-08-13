import React from "react";
import { Tooltip, Tag } from "antd";
import { ColumnsType } from "antd/es/table";

export interface ProgramRecord {
  id?: string | number;
  name: string;
  status: boolean;
  description: string;
  action?: React.ReactNode;
  projects?: any[];
}

export interface UserRecord {
  firstName: string;
  lastName: string;
  mobileNumber: string;
  email: string;
  role: string;
  action?: React.ReactNode;
}

export const PROGRAMS_TABLE_COLUMN: ColumnsType<ProgramRecord> = [
  {
    title: <Tooltip placement="topLeft" title="Name">Name</Tooltip>,
    dataIndex: "name",
    key: "name",
    render: (name: string) => <span className="font-medium text-white">{name}</span>,
  },
  {
    title: <Tooltip placement="topLeft" title="Status">Status</Tooltip>,
    dataIndex: "status",
    key: "status",
    render: (status: boolean) => (
      <Tag color={status ? "green" : "red"} className="rounded-full px-3">
        {status ? "Active" : "Inactive"}
      </Tag>
    ),
  },
  {
    title: <Tooltip placement="topLeft" title="Description">Description</Tooltip>,
    dataIndex: "description",
    key: "description",
    render: (description: string) => (
      <Tooltip placement="topLeft" title={description}>
        <span className="text-gray-400 truncate max-w-[150px] inline-block">{description}</span>
      </Tooltip>
    ),
  },
  {
    title: "Action",
    dataIndex: "action",
    key: "action",
  },
];

export const USERS_TABLE_COLUMN: ColumnsType<UserRecord> = [
  {
    title: "User Profile",
    key: "user",
    render: (_, record: UserRecord) => (
      <div>
        <div className="text-white font-medium">{`${record.firstName} ${record.lastName}`}</div>
        <div className="text-xs text-gray-500">{record.email}</div>
      </div>
    ),
  },
  {
    title: "Role",
    dataIndex: "role",
    key: "role",
    render: (role: string) => (
      <Tag color="purple" className="rounded-md">
        {role}
      </Tag>
    ),
  },
  {
    title: "Number",
    dataIndex: "mobileNumber",
    key: "mobileNumber",
    render: (mobileNumber: string) => <span className="text-gray-400">{mobileNumber}</span>,
  },
  {
    title: "Action",
    dataIndex: "action",
    key: "action",
  },
];