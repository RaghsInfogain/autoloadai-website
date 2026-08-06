import React, { useState, ChangeEvent } from "react";
import { PlayCircleOutlined } from "@ant-design/icons";
import { Button, Drawer, Input, Select, Spin, Switch, Tooltip, message } from "antd";
import "./perf-bot-execute.css";
import axios from "axios";
import type { AxiosResponse, AxiosError } from "axios";
import { getProjectId } from "@/lib/auth";
import { END_POINTS } from "@/constants/EndPoints";
import { uiBotLiveReportRunId } from "../../ui-live-dashboard/ui-live-dashboard-common/ui-report-dashboard-contstants/ui-report-dashboard-table-columns-constants";
import { useRouter } from "next/navigation";
// import { END_POINTS } from "../../../../utilities/EndPoint";
// import { getProjectId } from "../../../../utilities/common-utility";
// import { uiBotLiveReportRunId, routes } from "../../../../utilities/constants";
// import { useNavigate } from "react-router-dom";

// Types for Props & Data Structures
interface ScriptRowData {
  id: string | number;
  scriptType?: string;
  [key: string]: any;
}

interface PerfBotExecuteProps {
  row?: ScriptRowData;
}

interface FormErrors {
  testDuration?: string;
  thinkTime?: string;
  multiThreading?: string;
  browserType?: string;
  crawlerURL?: string;
}

interface ExecuteApiResponse {
  runId: string;
  [key: string]: any;
}

interface ExecuteApiParams {
  scriptId?: string | number;
  projectId: string | number | null;
  scriptType?: string;
  incognitoMode: boolean;
  takeScreenshot: boolean;
  testDurationSeconds?: string;
  thinkTime?: string;
  multiThreading?: string;
  browserType?: string;
}

const PerfBotExecute: React.FC<PerfBotExecuteProps> = (props) => {
  const [open, setOpen] = useState<boolean>(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [incognitoMode, setIncognitoModeFlag] = useState<boolean>(true);
  const [takeScreenshot, setTakeScreenshotFlag] = useState<boolean>(true);
  const [scriptedFlow, setScriptedFlowFlag] = useState<boolean>(true);
  const [userExperience, setUserExperienceFlag] = useState<boolean>(true);
  
  const [testDuration, setTestDuration] = useState<string>();
  const [thinkTime, setThinkTime] = useState<string>();
  const [multiThreading, setMultiThreading] = useState<string>();
  const [browserType, setBrowserType] = useState<string>();
  const [crawlerURL, setCrawlerURL] = useState<string>();

  const [executeActionSpinner, setExecuteActionSpinner] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!testDuration || isNaN(Number(testDuration))) {
      tempErrors.testDuration = "Please enter a valid Test Duration.";
    }
    if (!thinkTime || isNaN(Number(thinkTime))) {
      tempErrors.thinkTime = "Please enter a valid Think Time.";
    }
    if (!multiThreading || isNaN(Number(multiThreading))) {
      tempErrors.multiThreading = "Please enter a valid Multi Threading.";
    }
    if (!browserType) {
      tempErrors.browserType = "Please enter Browser Type.";
    }
    if (!crawlerURL) {
      tempErrors.crawlerURL = "Please enter Crawler URL.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // const navigate = useNavigate();

  const onTestDurationChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTestDuration(value);
  };

  const onThinkTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setThinkTime(value);
  };

  const onMultiThreadingChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMultiThreading(value);
  };

  const onBrowserTypeChange = (value: string) => {
    setBrowserType(value);
  };

  const onCrawlerURLChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCrawlerURL(value);
  };

  const onIncognitoModeFlagChange = (checked: boolean) => {
    setIncognitoModeFlag(checked);
  };

  const onTakeScreenshotFlagChange = (checked: boolean) => {
    setTakeScreenshotFlag(checked);
  };

  const onScriptedFlowFlagChange = (checked: boolean) => {
    setScriptedFlowFlag(checked);
  };

  const onUserExperienceFlagChange = (checked: boolean) => {
    setUserExperienceFlag(checked);
  };
const router = useRouter();
  const executeAction = () => {
    // if (validate()) {
    setExecuteActionSpinner(true);
    const projectId = getProjectId();
    const url = END_POINTS.PERF_BOT_EXECUTE_API;

    const params: ExecuteApiParams = {
      scriptId: props?.row?.id,
      projectId: projectId,
      scriptType: props?.row?.scriptType,
      incognitoMode: incognitoMode,
      takeScreenshot: takeScreenshot,
      testDurationSeconds: testDuration,
      thinkTime: thinkTime,
      multiThreading: multiThreading,
      browserType: browserType,
    };

    console.log("POST Body", props?.row?.id);

    axios
      .post<ExecuteApiResponse>(url, params)
      .then(onSuccess)
      .catch(onFailure);
    // } else {
    //   console.log("Validation Failed");
    // }
  };

  const typww = props?.row?.scriptType;
  const typID = props?.row?.id;
  console.log("props tywp and id ", typww);
  console.log("props tywp and id ", typID);

  const onSuccess = (res: AxiosResponse<ExecuteApiResponse>) => {
    setExecuteActionSpinner(false);
    message.success({ content: " Execution Started " });
    if (res?.data?.runId) {
      uiBotLiveReportRunId.runId = res.data.runId;
    }
    // router.push();
    setOpen(false);
  };

  const onFailure = (res: AxiosError) => {
    setExecuteActionSpinner(false);
    console.error("API Call Failed:", res.response || res.message);
    message.error({ content: "failed to execute " });
  };

  return (
    <div className="bot-execute-action-button">
      <Tooltip title="Execute bot">
        <Button className="execute-drawer-button" onClick={showDrawer} type="primary">
          <PlayCircleOutlined />
        </Button>
      </Tooltip>
      <Drawer
        zIndex={4000}
        title="Execute"
        placement="right"
        onClose={onClose}
        open={open}
        className="execute-drawer"
      >
        <div className="drawer-content">
          <div className="drawer-form-field-type-switch">
            <div className="drawer-form-field-switch">
              <label className="label-text" style={{ textAlign: "center" }}>
                Incognito Mode
              </label>
              <div className="switch-active">
                <Switch
                  defaultChecked={incognitoMode}
                  onChange={onIncognitoModeFlagChange}
                />
              </div>
            </div>
            <div className="drawer-form-field-switch">
              <label className="label-text" style={{ textAlign: "center" }}>
                Take Screenshot
              </label>
              <div className="switch-active">
                <Switch
                  defaultChecked={takeScreenshot}
                  onChange={onTakeScreenshotFlagChange}
                />
              </div>
            </div>
          </div>

          <div className="drawer-form-field-type-switch">
            <div className="perf-drawer-input-field">
              <label className="label-text">Test Duration</label>
              <Input
                onChange={onTestDurationChange}
                placeholder="Test Duration"
              />
              {errors.testDuration && (
                <span className="error-message">{errors.testDuration}</span>
              )}
            </div>
            <div className="perf-drawer-input-field">
              <label className="label-text">Think Time</label>
              <Input onChange={onThinkTimeChange} placeholder="Think Time" />
              {errors.thinkTime && (
                <span className="error-message">{errors.thinkTime}</span>
              )}
            </div>
          </div>

          <div className="drawer-form-field-type-switch">
            <div className="perf-drawer-input-field">
              <label className="label-text">Thread Count</label>
              <Input
                onChange={onMultiThreadingChange}
                placeholder="Multi Threading"
              />
              {errors.multiThreading && (
                <span className="error-message">{errors.multiThreading}</span>
              )}
            </div>
            <div className="perf-drawer-input-field">
              <label className="label-text">Browser Type</label>
              <Select
                onChange={onBrowserTypeChange}
                className="upload-script-dropdown"
                placeholder={"Browser Type"}
              >
                <Select.Option value={"chrome"}>Chrome</Select.Option>
                <Select.Option value={"firefox"}>Firefox</Select.Option>
                <Select.Option value={"edge"}>Edge</Select.Option>
              </Select>
              {errors.browserType && (
                <span className="error-message">{errors.browserType}</span>
              )}
            </div>
          </div>
        </div>
        <Spin spinning={executeActionSpinner}>
          <Button
            className="execute-button"
            onClick={executeAction}
            type="primary"
          >
            <PlayCircleOutlined />
            <span>Execute</span>
          </Button>
        </Spin>
      </Drawer>
    </div>
  );
};

export default PerfBotExecute;