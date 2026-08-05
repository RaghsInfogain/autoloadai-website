"use client";
import React, { useEffect, useState } from "react";
import {
  Button,
  Drawer,
  Input,
  Spin,
  Tooltip,
  message,
} from "antd";
import {
  EditFilled,
  PlusCircleOutlined,
} from "@ant-design/icons";
import axios from "axios";
import { getEmail, getProjectId } from "@/lib/auth";
import { END_POINTS } from "@/constants/EndPoints";

// import { END_POINTS } from "../../../utilities/EndPoint";
// import {
//   getEmail,
//   getProjectId,
// } from "../../../utilities/common-utility";

interface Release {
  releaseId: string;
  description: string;
}

interface CreateReleasesProps {
  row?: Release;
  onSuccess?: (res?: any) => void;
}

interface ErrorState {
  releaseId?: string;
  description?: string;
}

const CreateReleases: React.FC<CreateReleasesProps> = ({
  row,
  onSuccess,
}) => {
  const [open, setOpen] = useState<boolean>(false);

  const [releaseId, setReleaseId] = useState<string>("");

  const [description, setDescription] =
    useState<string>("");

  const [previousReleaseId, setPreviousReleaseId] =
    useState<string>("");

  const [createReleaseSpinner, setCreateReleaseSpinner] =
    useState<boolean>(false);

  const [errors, setErrors] =
    useState<ErrorState>({});

  const [inputErrors, setInputErrors] =
    useState<ErrorState>({});

  useEffect(() => {
    if (row) {
      setReleaseId(row.releaseId);
      setDescription(row.description);
      setPreviousReleaseId(row.releaseId);
    } else {
      setReleaseId("");
      setDescription("");
      setPreviousReleaseId("");
    }
  }, [row]);

  const setErrorMessage = (
    field: keyof ErrorState,
    msg: string
  ) => {
    setInputErrors((prev) => ({
      ...prev,
      [field]: msg,
    }));
  };

  const clearErrorMessage = (
    field: keyof ErrorState
  ) => {
    setInputErrors((prev) => {
      const temp = { ...prev };
      delete temp[field];
      return temp;
    });
  };

  const handleAlphaNumeric = (
    value: string,
    field: keyof ErrorState
  ) => {
    if (/[^a-zA-Z0-9_ ]/.test(value)) {
      setErrorMessage(
        field,
        `${field} can contain only letters, numbers, spaces and underscores.`
      );
      return null;
    }

    clearErrorMessage(field);

    return value.replace(/[^a-zA-Z0-9_ ]/g, "");
  };

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);

    setErrors({});
    setInputErrors({});

    if (!row) {
      setReleaseId("");
      setDescription("");
    }
  };

  const onReleaseChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = handleAlphaNumeric(
      e.target.value,
      "releaseId"
    );

    if (value !== null) {
      setReleaseId(value);
    }
  };

  const onDescriptionChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = handleAlphaNumeric(
      e.target.value,
      "description"
    );

    if (value !== null) {
      setDescription(value);
    }
  };

  const validate = () => {
    const temp: ErrorState = {};

    if (!releaseId.trim()) {
      temp.releaseId = "Please enter Release ID.";
    }

    if (!description.trim()) {
      temp.description = "Please enter Description.";
    }

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  const addNewRelease = async () => {
    if (!validate()) return;

    try {
      setCreateReleaseSpinner(true);

      const body = {
        releaseId,
        description,
        createdBy: getEmail(),
        updatedBy: getEmail(),
        projectId: getProjectId(),
      };

      const url = row?.releaseId
        ? `${END_POINTS.UPDATE_RELEASE_API}/${previousReleaseId}`
        : END_POINTS.SAVE_RELEASE_API;

      const res = await axios.post(url, body);

      message.success(
        row?.releaseId
          ? "Release Updated Successfully"
          : "Release Created Successfully"
      );

      onClose();

      onSuccess?.(res);
    } catch (err) {
      message.error("Unable to save Release.");
    } finally {
      setCreateReleaseSpinner(false);
    }
  };

  return (
    <>
      <Button
        type="primary"
        onClick={showDrawer}
        icon={
          row?.releaseId ? (
            <Tooltip title="Edit Release">
              <EditFilled />
            </Tooltip>
          ) : (
            <Tooltip title="Create Release">
              <PlusCircleOutlined />
            </Tooltip>
          )
        }
      />

      <Drawer
        open={open}
        width={420}
        zIndex={4000}
        className="create-release-drawer"
        placement="right"
        onClose={onClose}
        title={
          row?.releaseId
            ? "Edit Release"
            : "Create Release"
        }
      >
        <div className="release-drawer-content">
          <div className="drawer-form-field">
            <label>Release ID</label>

            <Input
              value={releaseId}
              onChange={onReleaseChange}
              placeholder="Enter Release ID"
            />

            {inputErrors.releaseId && (
              <span className="error-message">
                {inputErrors.releaseId}
              </span>
            )}

            {errors.releaseId && (
              <span className="error-message">
                {errors.releaseId}
              </span>
            )}
          </div>

          <div className="drawer-form-field">
            <label>Description</label>

            <Input
              value={description}
              onChange={onDescriptionChange}
              placeholder="Enter Description"
            />

            {inputErrors.description && (
              <span className="error-message">
                {inputErrors.description}
              </span>
            )}

            {errors.description && (
              <span className="error-message">
                {errors.description}
              </span>
            )}
          </div>
        </div>

        <Spin spinning={createReleaseSpinner}>
          <Button
            type="primary"
            className="create-release-btn"
            icon={<PlusCircleOutlined />}
            onClick={addNewRelease}
          >
            {row?.releaseId
              ? "Update Release"
              : "Save"}
          </Button>
        </Spin>
      </Drawer>
    </>
  );
};

export default CreateReleases;