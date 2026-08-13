'use client';

import React, { useState } from "react";
import axios from "axios";
import {
  Modal,
  Button,
  Input,
  Select,
  Switch,
  Upload,
  Spin,
  Tooltip,
  message,
  notification,
} from "antd";
import {
  PlusCircleOutlined,
  UploadOutlined,
  ApiOutlined,
  GlobalOutlined,
  FileTextOutlined,
  CloseOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";
import type { UploadChangeParam, UploadFile } from "antd/es/upload";

import "./create-script.css";
import { END_POINTS } from "@/constants/EndPoints";
import { getProjectId } from "@/lib/auth";

export interface CreateScriptModalProps {
  onSuccess?: (response: any) => void;
  triggerButton?: React.ReactNode;
}

export interface ValidationErrors {
  planName?: string;
  testType?: string;
  uploadPostmanCollection?: string;
  uploadBaseRecording?: string;
  uploadAnotherRecording?: string;
}

const CreateScript: React.FC<CreateScriptModalProps> = ({
  onSuccess,
  triggerButton,
}) => {
  // State Types
  const [isApiType, setIsApiType] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const [planName, setPlanName] = useState<string>("");
  const [testType, setTestType] = useState<number | undefined>(undefined);

  const [uploadPostmanCollection, setUploadPostmanCollection] = useState<File | null>(null);
  const [uploadBaseRecording, setUploadBaseRecording] = useState<File | null>(null);
  const [uploadAnotherRecording, setUploadAnotherRecording] = useState<File[]>([]);

  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [inputError, setInputError] = useState<string>("");

  // Handlers
  const openModal = () => setIsModalOpen(true);
  
  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setPlanName("");
    setTestType(undefined);
    setUploadPostmanCollection(null);
    setUploadBaseRecording(null);
    setUploadAnotherRecording([]);
    setErrors({});
    setInputError("");
  };

  const handlePlanNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/[^a-zA-Z0-9_]/.test(value)) {
      setInputError("Only alphanumeric characters & underscores are allowed.");
    } else {
      setInputError("");
    }
    const sanitized = value.replace(/[^a-zA-Z0-9_]/g, "");
    setPlanName(sanitized);
  };

  const validate = (): boolean => {
    const tempErrors: ValidationErrors = {};

    if (!planName) tempErrors.planName = "Please Enter Plan Name.";
    if (!testType) tempErrors.testType = "Please Select Test Type.";

    if (isApiType) {
      if (!uploadPostmanCollection)
        tempErrors.uploadPostmanCollection = "Please Upload Postman Collection.";
    } else {
      if (!uploadBaseRecording)
        tempErrors.uploadBaseRecording = "Please Upload Base Recording File.";
      if (uploadAnotherRecording.length === 0)
        tempErrors.uploadAnotherRecording = "Please Upload Supporting Recording File.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Upload Handlers
  const handlePostmanCollectionChange = (info: UploadChangeParam<UploadFile>) => {
    if (info.fileList.length > 0) {
      setUploadPostmanCollection(info.file.originFileObj as File);
    } else {
      setUploadPostmanCollection(null);
    }
  };

  const handleBaseRecordingChange = (info: UploadChangeParam<UploadFile>) => {
    if (info.fileList.length > 0) {
      setUploadBaseRecording(info.file.originFileObj as File);
    } else {
      setUploadBaseRecording(null);
    }
  };

  const handleAnotherRecordingChange = (info: UploadChangeParam<UploadFile>) => {
    const files: File[] = info.fileList
      .map((item) => item.originFileObj as File)
      .filter(Boolean);
    setUploadAnotherRecording(files);
  };

  // Submission Logic
  const handleCreateScript = () => {
    if (!validate()) return;

    setLoading(true);
    const projectId = getProjectId();

    if (isApiType) {
      const url = END_POINTS.Create_SCRIPT_API;
      const formData = new FormData();
      if (uploadPostmanCollection) {
        formData.append("file", uploadPostmanCollection);
      }

      const params = {
        scenarioName: `TS_${planName}`,
        projectId: projectId,
        testTypeId: testType,
      };

      axios
        .post(url, formData, { params })
        .then(handleSuccessFull)
        .catch(handleFailureFull);
    } else {
      const url = END_POINTS.Create_SCRIPT_ADD_API;
      const body = {
        name: `TS_${planName}`,
        projectId: projectId,
        testTypeId: testType,
      };

      axios
        .post(url, body)
        .then(handleInitialScriptSuccess)
        .catch(handleFailure);
    }
  };

  const handleInitialScriptSuccess = (res: any) => {
    const url = END_POINTS.Create_SCRIPT_UPLOAD_SCRIPT_API;
    const formData = new FormData();
    if (uploadBaseRecording) {
      formData.append("baseFile", uploadBaseRecording);
    }
    formData.append("testId", res.data.id);
    formData.append("isNewRec", "true");

    uploadAnotherRecording.forEach((file) => {
      formData.append("supportingFiles", file);
    });

    axios
      .post(url, formData)
      .then(handleSuccessFull)
      .catch(handleFailureFull);
  };

  const handleSuccessFull = (res: any) => {
    setLoading(false);
    setIsModalOpen(false);
    notification.success({
      message: "Script Created Successfully",
      description: `Test Plan TS_${planName} has been initialized.`,
    });
    if (onSuccess) onSuccess(res);
    resetForm();
  };

  const handleFailureFull = () => {
    setLoading(false);
    notification.error({
      message: "Upload Failed",
      description: "Could not upload the recordings or collection file.",
    });
  };

  const handleFailure = () => {
    setLoading(false);
    message.error({ content: "Not Able To Create Script" });
  };

  return (
    <>
      {/* Trigger Button */}
      {triggerButton ? (
        <span onClick={openModal}>{triggerButton}</span>
      ) : (
        <Tooltip title="Create Script">
          <Button
            type="primary"
            icon={<PlusCircleOutlined />}
            onClick={openModal}
            className="btn-create-script-trigger"
          >
            Create Script
          </Button>
        </Tooltip>
      )}

      {/* Futuristic Modal UI */}
      <Modal
        open={isModalOpen}
        onCancel={closeModal}
        footer={null}
        closeIcon={<CloseOutlined className="modal-close-icon" />}
        centered
        width={500}
        className="create-script-modal-themed"
      >
        <Spin spinning={loading} tip="Building & Compiling Script...">
          <div className="modal-header">
            <div className="header-icon-badge">
              <FileTextOutlined />
            </div>
            <div>
              <h2>Create Test Script</h2>
              <p>Configure and import your target Web or API scenarios.</p>
            </div>
          </div>

          <div className="modal-body">
            {/* Switcher Toggle Section */}
            <div className="script-type-toggle-card">
              <div className={`toggle-option ${!isApiType ? "active" : ""}`}>
                <GlobalOutlined />
                <span>Web Protocol</span>
              </div>
              <Switch
                checked={isApiType}
                onChange={(checked) => setIsApiType(checked)}
                className="custom-type-switch"
              />
              <div className={`toggle-option ${isApiType ? "active" : ""}`}>
                <ApiOutlined />
                <span>API Collection</span>
              </div>
            </div>

            {/* Form Fields */}
            <div className="form-group">
              <label className="input-label">Plan Name *</label>
              <Input
                addonBefore={<span className="prefix-tag">TS_</span>}
                value={planName}
                onChange={handlePlanNameChange}
                placeholder="Enter plan name (e.g. Checkout_Flow)"
                className="themed-input"
              />
              {inputError && <span className="error-text">{inputError}</span>}
              {errors.planName && <span className="error-text">{errors.planName}</span>}
            </div>

            <div className="form-group">
              <label className="input-label">Test Type *</label>
              <Select
                value={testType}
                onChange={(val) => setTestType(val)}
                placeholder="Select execution strategy"
                className="themed-select"
                options={[
                  { value: 1, label: "LOAD TEST" },
                  { value: 2, label: "STRESS TEST" },
                  { value: 3, label: "VOLUME TEST" },
                  { value: 4, label: "ENDURANCE TEST" },
                ]}
              />
              {errors.testType && <span className="error-text">{errors.testType}</span>}
            </div>

            {/* Dynamic File Uploaders */}
            {isApiType ? (
              <div className="form-group">
                <label className="input-label">Postman Collection (.json) *</label>
                <Upload
                  beforeUpload={() => false}
                  maxCount={1}
                  onChange={handlePostmanCollectionChange}
                  accept=".json"
                  className="themed-upload-dropzone"
                >
                  <Button icon={<UploadOutlined />}>
                    {uploadPostmanCollection ? "Change Collection File" : "Select Collection File"}
                  </Button>
                </Upload>
                {uploadPostmanCollection && (
                  <div className="selected-file-badge">
                    <CheckCircleFilled /> {uploadPostmanCollection.name}
                  </div>
                )}
                {errors.uploadPostmanCollection && (
                  <span className="error-text">{errors.uploadPostmanCollection}</span>
                )}
              </div>
            ) : (
              <div className="upload-grid-row">
                <div className="form-group flex-1">
                  <label className="input-label">Base Recording *</label>
                  <Upload
                    beforeUpload={() => false}
                    maxCount={1}
                    onChange={handleBaseRecordingChange}
                    className="themed-upload-dropzone"
                  >
                    <Button icon={<UploadOutlined />}>Upload Base File</Button>
                  </Upload>
                  {uploadBaseRecording && (
                    <div className="selected-file-badge">
                      <CheckCircleFilled /> {uploadBaseRecording.name}
                    </div>
                  )}
                  {errors.uploadBaseRecording && (
                    <span className="error-text">{errors.uploadBaseRecording}</span>
                  )}
                </div>

                <div className="form-group flex-1">
                  <label className="input-label">Supporting Recordings *</label>
                  <Upload
                    beforeUpload={() => false}
                    multiple
                    onChange={handleAnotherRecordingChange}
                    className="themed-upload-dropzone"
                  >
                    <Button icon={<UploadOutlined />}>Upload Attachments</Button>
                  </Upload>
                  {uploadAnotherRecording.length > 0 && (
                    <div className="selected-file-badge">
                      <CheckCircleFilled /> {uploadAnotherRecording.length} files attached
                    </div>
                  )}
                  {errors.uploadAnotherRecording && (
                    <span className="error-text">{errors.uploadAnotherRecording}</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="modal-footer-actions">
            <Button className="btn-cancel" onClick={closeModal}>
              Cancel
            </Button>
            <Button
              type="primary"
              className="btn-submit"
              icon={<PlusCircleOutlined />}
              onClick={handleCreateScript}
            >
              Generate Script
            </Button>
          </div>
        </Spin>
      </Modal>
    </>
  );
};

export default CreateScript;