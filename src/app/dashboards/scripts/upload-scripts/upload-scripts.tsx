
import React, { useState } from "react";
import "./upload-script.css";

import {
  Button,
  Drawer,
  Input,
  Select,
  Spin,
  Tooltip,
  Upload,
  message,
} from "antd";

import { UploadOutlined } from "@ant-design/icons";

import type {
  UploadChangeParam,
  UploadFile,
  UploadProps,
} from "antd/es/upload/interface";

import axios, { AxiosResponse } from "axios";
import { END_POINTS } from "@/constants/EndPoints";
import { getProjectId } from "@/lib/auth";

// import { END_POINTS } from "../../../utilities/EndPoint";
// import { getProjectId } from "../../../utilities/common-utility";

const { Option } = Select;

interface UploadScriptProps {
  onSuccess: (res: AxiosResponse<any>) => void;
}

interface ErrorState {
  planName?: string;
  testType?: string;
  uploadScriptFile?: string;
}

const UploadScript: React.FC<UploadScriptProps> = (props) => {
  const [planName, setPlanName] = useState<string>("");
  const [testType, setTestType] = useState<number | undefined>();
  const [uploadScriptFile, setUploadScriptFile] = useState<File | null>(null);
  const [uploadTestData, setUploadTestData] = useState<File[]>([]);
  const [errors, setErrors] = useState<ErrorState>({});
  const [open, setOpen] = useState<boolean>(false);
  const [uploadScriptSpinner, setUploadScriptSpinner] =
    useState<boolean>(false);

  const showDrawer = (): void => {
    setOpen(true);
  };

  const onClose = (): void => {
    setOpen(false);
  };

  const validate = (): boolean => {
    const tempErrors: ErrorState = {};

    if (!planName) tempErrors.planName = "Please Enter Plan Name.";

    if (!testType) tempErrors.testType = "Please Select Test Type.";

    if (!uploadScriptFile) {
      tempErrors.uploadScriptFile = "Please Upload Script File";
    }

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const onPlanNameChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setPlanName(e.target.value);
  };

  const onTestTypeChange = (value: number): void => {
    setTestType(value);
  };

  const onUploadScriptFile = (
    e: UploadChangeParam<UploadFile<any>>
  ): void => {
    setUploadScriptFile(e.file.originFileObj || null);
  };

  const onUploadTestData = (
    e: UploadChangeParam<UploadFile<any>>
  ): void => {
    const fileList = e.fileList;

    if (fileList.length > 0) {
      const files: File[] = [];

      fileList.forEach((row) => {
        if (row.originFileObj) {
          files.push(row.originFileObj);
        }
      });

      setUploadTestData(files);
    } else {
      setUploadTestData([]);
    }
  };

  const beforeUpload: UploadProps["beforeUpload"] = (file) => {
    const allowedExtensions = ["csv", "jmx"];

    const fileExtension = file.name
      .split(".")
      .pop()
      ?.toLowerCase();

    if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
      message.error("You can only upload CSV or JMX files!");
      return Upload.LIST_IGNORE;
    }

    return true;
  };

  const onUploadClick = (): void => {
    if (!validate()) return;

    if (planName) {
      setUploadScriptSpinner(true);

      const url = END_POINTS.UPLOAD_CLICK_API;

      const projectId = getProjectId();

      const body = {
        name: `TS_${planName}`,
        projectId: projectId,
        testTypeId: testType,
      };

      axios
        .post(url, body)
        .then(onSuccess)
        .catch(onFailure);
    }
  };

  const onSuccess = (res: AxiosResponse<any>): void => {
    const url = END_POINTS.UPLOAD_SCRIPT_CLICK_API;

    const formData = new FormData();

    if (uploadScriptFile) {
      formData.append("baseFile", uploadScriptFile);
    }

    formData.append("testId", res.data.id);
    formData.append("isNewRec", "false");

    if (!uploadTestData.length) {
      formData.append("supportingFiles", "[]");
    } else {
      uploadTestData.forEach((row) =>
        formData.append("supportingFiles", row)
      );
    }

    axios
      .post(url, formData)
      .then(onSuccessFull)
      .catch(onFailureFull);
  };

  const onSuccessFull = (res: AxiosResponse<any>): void => {
    setUploadScriptSpinner(false);
    setOpen(false);

    props.onSuccess(res);
  };

  const onFailureFull = (): void => {
    setUploadScriptSpinner(false);

    message.error({
      content: "Not Able To Upload Script",
    });
  };

  const onFailure = (): void => {
    setUploadScriptSpinner(false);

    message.error({
      content: "Not Able To Upload Script",
    });
  };

  return (
    <>
      <Tooltip title="Upload Script">
        <Button
          type="primary"
          className="upload-drawer-button"
          icon={<UploadOutlined />}
          onClick={showDrawer}
        />
      </Tooltip>

      <Drawer
        zIndex={4000}
        title="Upload Script"
        placement="right"
        onClose={onClose}
        open={open}
        className="upload-script-drawer"
      >
        <div className="drawer-input-field">
          <label>Plan Name</label>

          <Input
            addonBefore="TS_"
            onChange={onPlanNameChange}
            type="text"
            placeholder="Enter Name"
          />

          {errors.planName && (
            <span className="error-message">
              {errors.planName}
            </span>
          )}
        </div>

        <div className="drawer-input-field">
          <label>Test Type</label>

          <Select
            onChange={onTestTypeChange}
            className="upload-script-dropdown"
            placeholder="Select Type"
          >
            <Option value={1}>LOAD</Option>
            <Option value={2}>STRESS</Option>
            <Option value={3}>VOLUME</Option>
            <Option value={4}>ENDURANCE</Option>
          </Select>

          {errors.testType && (
            <span className="error-message">
              {errors.testType}
            </span>
          )}
        </div>

        <div className="drawer-input-field">
          <label>Upload Script File</label>

          <Upload
            beforeUpload={beforeUpload}
            multiple={false}
            accept=".jmx"
            onChange={onUploadScriptFile}
          >
            <Button icon={<UploadOutlined />}>
              Please Upload
            </Button>
          </Upload>

          {errors.uploadScriptFile && (
            <span className="error-message">
              {errors.uploadScriptFile}
            </span>
          )}
        </div>

        <div className="drawer-input-field">
          <label>Upload Test Data</label>

          <Upload
            beforeUpload={beforeUpload}
            accept=".csv,.jmx"
            multiple={false}
            onChange={onUploadTestData}
          >
            <Button icon={<UploadOutlined />}>
              Please Upload
            </Button>
          </Upload>
        </div>

        <div className="upload-script-btn">
          <Spin spinning={uploadScriptSpinner}>
            <Button
              onClick={onUploadClick}
              type="primary"
              icon={<UploadOutlined />}
            >
              Upload
            </Button>
          </Spin>
        </div>
      </Drawer>
    </>
  );
};

export default UploadScript;
