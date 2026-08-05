"use client";
import React, { useEffect, useState } from "react";
import "./release-management.css";

import { Button, Card, Input, Popconfirm, Spin, Table, Tooltip, message } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import axios from "axios";
import { getProjectId } from "@/lib/auth";
import { END_POINTS } from "@/constants/EndPoints";
import { RELEASE_ID_TABE_COLUMN, TABLE_ACTION_TYPE } from "@/constants/constant";
import CreateReleases from "./release-creater";

interface ReleaseData {
  releaseId: string;
  deleted: boolean;
   description: string;
  [key: string]: any;
}

interface ReleaseActionProps {
  row: ReleaseData;
}

const ReleaseManagement: React.FC = () => {
  const [releaseData, setReleaseData] = useState<ReleaseData[]>([]);
  const [originalData, setOriginalData] = useState<ReleaseData[]>([]);
  const [deleteSpinner, setDeleteSpinner] = useState<boolean>(false);

  const isMobile = window.innerWidth <= 768;

  useEffect(() => {
    getReleaseData();
  }, []);

  const getReleaseData = async () => {
    try {
      const projectId = getProjectId();

      const url = `${END_POINTS.GET_ALL_RELEASE_API}/${projectId}`;

      const res = await axios.get(url);

      const filteredData = res.data.data.filter(
        (item: ReleaseData) => item.deleted === false
      );

      setReleaseData(filteredData);
      setOriginalData(filteredData);
    } catch (error) {
      message.error("Unable to fetch releases.");
    }
  };

  const onCreateReleaseSuccess = () => {
    message.success("Added / Updated Successfully");
    getReleaseData();
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value.toLowerCase();

    const filtered = originalData.filter((item) =>
      item.releaseId.toLowerCase().includes(value)
    );

    setReleaseData(filtered);
  };

  const resetData = () => {
    setReleaseData(originalData);
  };

  const deleteRelease = async (row: ReleaseData) => {
    try {
      setDeleteSpinner(true);

      await axios.delete(
        `${END_POINTS.RELEASE_DELETE_API}/${row.releaseId}`
      );

      message.success("Release Deleted Successfully");

      getReleaseData();
    } catch {
      message.error("Not Able To Delete Release");
    } finally {
      setDeleteSpinner(false);
    }
  };

  const tableActionHandler = (
    actionType: string,
    row: ReleaseData
  ) => {
    switch (actionType) {
      case TABLE_ACTION_TYPE.DELETE:
        deleteRelease(row);
        break;
      default:
        break;
    }
  };

  const DeleteConfirmation: React.FC<ReleaseActionProps> = ({ row }) => (
    <Popconfirm
      title="Delete Release Confirmation"
      description="Are you sure you want to delete this Release?"
      onConfirm={() =>
        tableActionHandler(TABLE_ACTION_TYPE.DELETE, row)
      }
    >
      <Tooltip title="Delete Release">
        <Spin spinning={deleteSpinner}>
          <Button danger type="primary" icon={<DeleteOutlined />} />
        </Spin>
      </Tooltip>
    </Popconfirm>
  );

  const ReleasesAction: React.FC<ReleaseActionProps> = ({ row }) => (
    <div className="action-button">
      <DeleteConfirmation row={row} />
      <CreateReleases
        row={row}
        onSuccess={onCreateReleaseSuccess}
      />
    </div>
  );

  return (
    <div className="release-id-contents">
      <div className="release-id-header">
        <div className="header-title">
          <span>Release Management</span>
        </div>

        <div className="release-header-right">
          <Input
            placeholder="Search Releases"
            onChange={handleInputChange}
            onPressEnter={resetData}
          />

          <CreateReleases onSuccess={onCreateReleaseSuccess} />
        </div>
      </div>

      <Card className="release-id-body">
        <div
          className="table-content"
          style={
            {
              "--col-count": RELEASE_ID_TABE_COLUMN.length,
            } as React.CSSProperties
          }
        >
          <Table
            rowKey="releaseId"
            columns={RELEASE_ID_TABE_COLUMN}
            dataSource={releaseData.map((row) => ({
              ...row,
              action: <ReleasesAction row={row} />,
            }))}
            scroll={{ y: "calc(100vh - 247px)" }}
            tableLayout="auto"
            pagination={
              isMobile
                ? false
                : {
                    defaultPageSize: 15,
                    position: ["bottomCenter"],
                  }
            }
          />
        </div>
      </Card>
    </div>
  );
};

export default ReleaseManagement;