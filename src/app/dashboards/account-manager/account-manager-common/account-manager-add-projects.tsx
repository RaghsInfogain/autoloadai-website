import React, { useEffect, useState } from "react";
import { EditFilled, PlusCircleOutlined } from "@ant-design/icons";
import {
  Button,
  Drawer,
  Input,
  Spin,
  Switch,
  Tooltip,
  DatePicker,
  message,
} from "antd";
import axios from "axios";
import dayjs from "dayjs";
import { END_POINTS } from "@/constants/EndPoints";
import { getAccountId } from "@/lib/auth";
// import { END_POINTS } from "../../../utilities/EndPoint";
// import { getAccountId } from "../../../utilities/common-utility";

const { TextArea } = Input;

export interface ProjectRecord {
  id?: string | number;
  name?: string;
  startTime?: string;
  endTime?: string;
  description?: string;
  status?: boolean;
  [key: string]: any;
}

interface Props {
  row?: ProjectRecord;
  onSuccess: (res: any) => void;
}

const AccountManagerAddProjects: React.FC<Props> = ({ row, onSuccess }) => {
  const [open, setOpen] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [status, setStatus] = useState<boolean>(true);
  const [createProjectSpinner, setCreateProjectSpinner] = useState<boolean>(false);

  useEffect(() => {
    if (row?.id) {
      setName(row.name || "");
      setStartTime(row.startTime || "");
      setEndTime(row.endTime || "");
      setDescription(row.description || "");
      setStatus(row.status ?? true);
    }
  }, [row]);

  const showDrawer = () => setOpen(true);
  const onClose = () => setOpen(false);

  const addNewProject = () => {
    setCreateProjectSpinner(true);
    const accountId = getAccountId();
    const url = END_POINTS.PROJECT_SAVE_API;

    let body: ProjectRecord = {
      name,
      startTime,
      endTime,
      description,
      status,
      account: { id: accountId },
    };

    if (row?.id) {
      body = {
        ...row,
        name,
        startTime,
        endTime,
        description,
        status,
        account: { id: accountId },
      };
    }

    axios
      .post(url, body)
      .then(handleSuccess)
      .catch(handleFailure);
  };

  const handleSuccess = (res: any) => {
    setCreateProjectSpinner(false);
    onClose();
    onSuccess(res);
  };

  const handleFailure = () => {
    setCreateProjectSpinner(false);
    message.error({ content: "Not Able To Add Project" });
  };

  return (
    <>
      <Tooltip title={row?.id ? "Edit Project" : "Add Project"}>
        <Button
          icon={row?.id ? <EditFilled /> : <PlusCircleOutlined />}
          type={row?.id ? "default" : "primary"}
          onClick={showDrawer}
          className="drawer-trigger-btn"
        />
      </Tooltip>

      <Drawer
        zIndex={4000}
        title={row?.id ? "Edit Project 🚀" : "Add Project 🚀"}
        placement="right"
        onClose={onClose}
        open={open}
        className="create-project-drawer"
        width={420}
      >
        <div className="project-drawer-content">
          <div className="switch-status-card">
            <span className="status-label">Project Status</span>
            <div className="switch-wrapper">
              <span className={`status-tag ${!status ? "active-inactive" : ""}`}>Inactive</span>
              <Switch checked={status} onChange={(val) => setStatus(val)} />
              <span className={`status-tag ${status ? "active-live" : ""}`}>Active</span>
            </div>
          </div>

          <div className="drawer-form-field">
            <label>Project Name</label>
            <Input
              value={name}
              placeholder="e.g. Migration Core API"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="drawer-form-field">
            <label>Start Date</label>
            <DatePicker
              className="w-full"
              value={startTime ? dayjs(startTime) : null}
              onChange={(_, dateString) => setStartTime(Array.isArray(dateString) ? dateString[0] : dateString)}
            />
          </div>

          <div className="drawer-form-field">
            <label>End Date</label>
            <DatePicker
              className="w-full"
              value={endTime ? dayjs(endTime) : null}
              onChange={(_, dateString) => setEndTime(Array.isArray(dateString) ? dateString[0] : dateString)}
            />
          </div>

          <div className="drawer-form-field">
            <label>Description</label>
            <TextArea
              rows={4}
              value={description}
              placeholder="Provide key operational goals..."
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="drawer-footer">
          <Spin spinning={createProjectSpinner}>
            <Button
              className="create-project-btn"
              onClick={addNewProject}
              type="primary"
              icon={<PlusCircleOutlined />}
              block
            >
              <span>{row?.id ? "Save Changes" : "Create Project"}</span>
            </Button>
          </Spin>
        </div>
      </Drawer>
    </>
  );
};

export default AccountManagerAddProjects;