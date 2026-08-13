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

const { TextArea } = Input;

export interface ProgramRecord {
  id?: string | number;
  name?: string;
  startTime?: string;
  endTime?: string;
  description?: string;
  status?: boolean;
  [key: string]: any;
}

interface Props {
  row?: ProgramRecord;
  onSuccess: (res: any) => void;
}

const AccountManagerAddPrograms: React.FC<Props> = ({ row, onSuccess }) => {
  const [open, setOpen] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [status, setStatus] = useState<boolean>(true);
  const [createProgramSpinner, setCreateProgramSpinner] = useState<boolean>(false);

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

  const addNewProgram = () => {
    setCreateProgramSpinner(true);
    const accountId = getAccountId();
    const url = END_POINTS.ACCOUNT_MANAGER_PROGRAMS_SAVE_API;

    let body: ProgramRecord = {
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
    setCreateProgramSpinner(false);
    onClose();
    onSuccess(res);
  };

  const handleFailure = () => {
    setCreateProgramSpinner(false);
    message.error({ content: "Not Able To Add Program" });
  };

  return (
    <>
      <Tooltip title={row?.id ? "Edit Program" : "Add Program"}>
        <Button
          icon={row?.id ? <EditFilled /> : <PlusCircleOutlined />}
          type={row?.id ? "default" : "primary"}
          onClick={showDrawer}
          className="drawer-trigger-btn"
        />
      </Tooltip>

      <Drawer
        zIndex={4000}
        title={row?.id ? "Edit Program 🌐" : "Add Program 🌐"}
        placement="right"
        onClose={onClose}
        open={open}
        className="create-program-drawer"
        width={420}
      >
        <div className="program-drawer-content">
          <div className="switch-status-card">
            <span className="status-label">Program Lifecycle</span>
            <div className="switch-wrapper">
              <span className={`status-tag ${!status ? "active-inactive" : ""}`}>Inactive</span>
              <Switch checked={status} onChange={(val) => setStatus(val)} />
              <span className={`status-tag ${status ? "active-live" : ""}`}>Active</span>
            </div>
          </div>

          <div className="drawer-form-field">
            <label>Program Name</label>
            <Input
              value={name}
              placeholder="e.g. Global Modernization"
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
              placeholder="Write executive overview..."
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="drawer-footer">
          <Spin spinning={createProgramSpinner}>
            <Button
              className="create-program-btn"
              onClick={addNewProgram}
              type="primary"
              icon={<PlusCircleOutlined />}
              block
            >
              <span>{row?.id ? "Save Changes" : "Create Program"}</span>
            </Button>
          </Spin>
        </div>
      </Drawer>
    </>
  );
};

export default AccountManagerAddPrograms;