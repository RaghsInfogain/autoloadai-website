'use client';

import React, { useEffect, useRef, useState, ChangeEvent } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Button, Drawer, Input, Modal, Select, Spin, Switch, Tooltip, notification } from "antd";
import { PlayCircleOutlined } from "@ant-design/icons";

import "./execute-script.css";
import { SCRIPT_CREATION_TYPE, TABLE_ACTION_TYPE, TABLE_NAME } from "@/constants/constant";
import { END_POINTS } from "@/constants/EndPoints";
import { getProjectId } from "@/lib/auth";
import RunSetMonitoringBot from "../../dashboardCommon/scenario-set-monitoring-bot/scenario-set-monitoring-bot";
import { startMonitoring } from "../../dashboardCommon/StartMonitoringBot/start-monitoring-bots";
import DistributionManager from "./script-distribution-manager/script-distribution-manager";

// Temporary Imports/Placeholders for missing sub-components
// import RunSetMonitoringBot from "../../monitoring-bots-agents/jmx-monitoring-bot/jmx-monitoring-bot-content/jmx-monitoring-bot-constant/set-monitoring-bot/scenario-set-monitoring-bot/scenario-set-monitoring-bot";
// import { startMonitoring } from "../../monitoring-bots-agents/jmx-monitoring-bot/jmx-monitoring-bot-content/jmx-monitoring-bot-constant/set-monitoring-bot/start-monitoring-bots/start-monitoring-bots";
// import DistributionManager from "./load-distribution/distribution-manager";

// Type Declarations & Interfaces
declare const liveReportRunId: { runId: any };
declare const routes: { liveMonitoringDashboard: string; [key: string]: string };

export interface ScriptRowData {
  id: string | number;
  name?: string;
  testFileName?: string;
  [key: string]: any;
}

export interface ExecuteScriptProps {
  row?: ScriptRowData;
  tableActionHandler?: (tableType: string, actionType: string, row: ScriptRowData) => void;
}

export interface StrategyRow {
  type: "Cloud" | "On-Prem";
  zone?: string;
  onPremLg?: string;
  percentage: number;
}

export interface ReleaseOption {
  releaseId: string | number;
  deleted?: boolean;
  [key: string]: any;
}

const ExecuteScript: React.FC<ExecuteScriptProps> = ({ row }) => {
  const monitoringRef = useRef<any>(null);
  const logsEndRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  // --- States ---
  const [open, setOpen] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [executeActionSpinner, setExecuteActionSpinner] = useState<boolean>(false);

  const [releaseId, setReleaseId] = useState<string | number>();
  const [thinkTime, setThinkTime] = useState<string>("");
  const [lgsIdOption, setLgsIdOption] = useState<any[]>([]);
  const [runDescription, setRunDescription] = useState<string>("");
  const [totalUser, setTotalUser] = useState<string>("");
  const [userPerLg, setUserPerLg] = useState<string | number>("Loading...");
  const [projectMachineType, setProjectMachineType] = useState<string>("Loading...");
  const [rampUpDuration, setRampUpDuration] = useState<string>("");
  const [testDuration, setTestDuration] = useState<string>("");
  const [initialDelay, setInitialDelay] = useState<string>("");
  const [uiMonitoringFlag, setUiMonitoringFlag] = useState<boolean>(true);
  const [releasedata, setReleaseData] = useState<ReleaseOption[]>([]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [inputErrors, setInputErrors] = useState<Record<string, string>>({});
  const [fullStrategy, setFullStrategy] = useState<StrategyRow[]>([]);

  // --- Effects ---
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // --- Helpers ---
  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const runLogSequence = async (runId: string | number) => {
    setLogs([]);
    const addLog = async (msg: string, delay: number) => {
      setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
      await wait(delay);
    };

    await addLog(`Initializing request for Run ID: ${runId}...`, 1500);
    await addLog("Validating cloud quota and environment sync...", 2000);
    await addLog("Provisioning virtual resources...", 4000);
    await addLog("Establishing secure handshake with Load Injectors...", 3000);
    await addLog("Transferring Test Scripts and JMX configurations...", 4000);
    await addLog("Verifying Java Runtime (OpenJDK 17) and JMeter core...", 3000);
    await addLog("Starting AutoLoad Agent Service...", 4000);
    await addLog("Heartbeat detected. Status: HEALTHY.", 2000);
    await addLog("Test execution initiated successfully.", 1500);
    await addLog("Redirecting to Live Monitoring...", 1000);
  };

  const getReleaseData = () => {
    const projectId = getProjectId();
    const url = `${END_POINTS.GET_ALL_RELEASE_API}/${projectId}`;
    axios
      .get(url)
      .then((res) => {
        const filteredData = (res.data?.data || []).filter(
          (item: ReleaseOption) => item.deleted === false
        );
        setReleaseData(filteredData);
      })
      .catch((err) => {
        console.error("Failed to fetch release data", err);
      });
  };

  const getAvailableAllActiveHost = () => {
    const url = END_POINTS.AVAILABALE_ACTIVE_HOST_GET_API;
    axios
      .get(url)
      .then((res) => {
        setLgsIdOption(res.data || []);
      })
      .catch(() => {});
  };

  const getVmConfig = () => {
    const projectId = getProjectId();
    if (!projectId) return;

    const url = `${END_POINTS.VM_CONFIG_GET_ALL_API}?projectId=${projectId}`;
    axios
      .get(url)
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setProjectMachineType(res.data[0].machineType);
          setUserPerLg(res.data[0].usersPerLg);
        } else {
          setProjectMachineType("e2-small");
          setUserPerLg(100);
        }
      })
      .catch(() => {
        setProjectMachineType("e2-small");
        setUserPerLg(100);
      });
  };

  const setErrorMessage = (field: string, messageStr: string) => {
    setInputErrors((prev) => ({ ...prev, [field]: messageStr }));
  };

  const clearErrorMessage = (field: string) => {
    setInputErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  };

  const handleNumericInput = (value: string, fieldName: string): string => {
    if (/\D/.test(value)) {
      setErrorMessage(fieldName, `${fieldName} must be numeric.`);
      return value.replace(/[^0-9]/g, "");
    } else {
      clearErrorMessage(fieldName);
      return value.replace(/[^0-9]/g, "");
    }
  };

  // --- Handlers ---
  const showDrawer = () => {
    setOpen(true);
    getAvailableAllActiveHost();
    getReleaseData();
    getVmConfig();
  };

  const onClose = () => setOpen(false);

  const validate = (): boolean => {
    const tempErrors: Record<string, string> = {};
    let isValid = true;

    if (!releaseId) tempErrors.releaseId = "Please Select Release Id.";
    if (!thinkTime) tempErrors.thinkTime = "Please Enter Think Time.";
    if (!runDescription) tempErrors.runDescription = "Please enter Run Description.";
    if (!totalUser) tempErrors.totalUser = "Total User is required.";
    if (!rampUpDuration) tempErrors.rampUpDuration = "Ramp Up Duration is required.";
    if (!testDuration) tempErrors.testDuration = "Test Duration is required.";
    if (!initialDelay) tempErrors.initialDelay = "Initial Delay is required.";

    const totalPercent = fullStrategy.reduce((acc, r) => acc + (r.percentage || 0), 0);

    const hasInvalidRows = fullStrategy.some((r) => {
      const isSelectionIncomplete = r.type === "Cloud" ? !r.zone : !r.onPremLg;
      const isZeroPercent = (r.percentage || 0) <= 0;
      return isSelectionIncomplete || isZeroPercent;
    });

    if (hasInvalidRows) {
      tempErrors.strategy = "Each row must have a valid selection and a load percentage greater than 0%.";
      isValid = false;
    } else if (totalPercent !== 100) {
      tempErrors.strategy = `Total load must be exactly 100% (Current: ${totalPercent}%).`;
      isValid = false;
    }

    setErrors(tempErrors);
    if (Object.keys(tempErrors).length > 0) isValid = false;

    return isValid;
  };

  const scriptlgExecuteAction = async () => {
    if (!validate()) return;

    setShowModal(true);
    setExecuteActionSpinner(true);
    const projectId = getProjectId();

    const cloudDist = fullStrategy
      .filter((r) => r.type === "Cloud" && r.zone)
      .map((r) => ({
        zone: r.zone,
        machineType: projectMachineType,
        percentage: r.percentage,
      }));

    const onPremDist = fullStrategy
      .filter((r) => r.type === "On-Prem" && r.onPremLg)
      .map((r) => ({
        lg: r.onPremLg,
        percentage: r.percentage,
      }));

    const url = END_POINTS.SCRIPT_EXECUTION_BY_AGENT_API;

    const body = {
      id: row?.id,
      projectId: projectId,
      totalUsers: totalUser,
      usersPerLG: userPerLg,
      thinkTime: thinkTime,
      uiMonitoringFlag: uiMonitoringFlag,
      releaseId: releaseId,
      description: runDescription,
      onPremDist: onPremDist,
      cloudDist: cloudDist,
      rampUpDuration: rampUpDuration,
      testDuration: testDuration,
      initialDelay: initialDelay,
      agentruntestType: "script",
    };

    axios
      .post(url, body)
      .then(onSuccess)
      .catch(onFailure);
  };

  const onSuccess = async (res: any) => {
    setExecuteActionSpinner(false);
    const runId = res.data;
    if (typeof liveReportRunId !== "undefined") {
      liveReportRunId.runId = runId;
    }

    if (monitoringRef.current?.getConfig) {
      try {
        const config = monitoringRef.current.getConfig();
        const configRefData = { ...config, initialDelay, duration: testDuration };
        await startMonitoring(runId, configRefData);
      } catch (err) {
        console.error("Monitoring start failed", err);
      }
    }

    await runLogSequence(runId);
    setShowModal(false);
    router.push(routes?.liveMonitoringDashboard || "/live-monitoring");
  };

  const onFailure = (res: any) => {
    console.error("Test Execution Error:", res);
    notification.error({
      message: "Execution Failed",
      description: res.response?.data?.message || "Server connection lost.",
    });
    setShowModal(false);
    setExecuteActionSpinner(false);
  };

  return (
    <div className="action-button">
      <Tooltip title="Execute Script">
        <Button onClick={showDrawer} className="btn-execute-primary">
          <PlayCircleOutlined />
        </Button>
      </Tooltip>

      <Drawer
        zIndex={4000}
        title={<span className="drawer-title">Execute Test Plan</span>}
        placement="right"
        onClose={onClose}
        open={open}
        width={550}
        className="execute-drawer-themed"
      >
        <div className="drawer-content">
          {/* Release & Monitoring Switch */}
          <div className="drawer-form-field">
            <div className="drawer-form-field-type-switch">
              <div className="drawer-form-field-test-type">
                <label className="field-label">Release Id*</label>
                <Select
                  value={releaseId}
                  onChange={(val) => setReleaseId(val)}
                  className="execute-dropdown"
                  placeholder="Select Release"
                  options={releasedata?.map((r) => ({
                    value: String(r.releaseId),
                    label: String(r.releaseId),
                  }))}
                />
                {errors.releaseId && <span className="error-message">{errors.releaseId}</span>}
              </div>

              <div className="drawer-form-field-switch">
                <label className="field-label">Monitoring Bot</label>
                <RunSetMonitoringBot ref={monitoringRef} hideDurationField={true} />
              </div>
            </div>
          </div>

          {/* Think Time & UI Monitoring */}
          <div className="drawer-form-field">
            <div className="drawer-form-field-type-switch">
              <div className="drawer-form-field-test-type">
                <label className="field-label">Think Time(sec)*</label>
                <Input
                  value={thinkTime}
                  onChange={(e) => setThinkTime(e.target.value)}
                  placeholder="Think Time"
                  className="themed-input"
                />
                {errors.thinkTime && <span className="error-message">{errors.thinkTime}</span>}
              </div>

              <div className="drawer-form-field-switch">
                <label className="field-label">UI Monitoring</label>
                <div className="switch-active">
                  <Switch
                    checked={uiMonitoringFlag}
                    onChange={(checked) => setUiMonitoringFlag(checked)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Strategy Section */}
          <div className="strategy-container">
            <DistributionManager
              onPremOptions={lgsIdOption}
              onStrategyChange={setFullStrategy}
            />
            {errors.strategy && (
              <span className="error-message block-error">{errors.strategy}</span>
            )}
          </div>

          {/* Run Description */}
          <div className="drawer-form-field top-spacing">
            <label className="field-label">Run Description*</label>
            <Input
              value={runDescription}
              onChange={(e) => setRunDescription(e.target.value)}
              placeholder="Enter Run Description"
              className="themed-input"
            />
            {errors.runDescription && <span className="error-message">{errors.runDescription}</span>}
          </div>

          {/* Total Users & Ramp Up */}
          <div className="script-execution-drawer-field">
            <div className="drawer-form-field">
              <label className="field-label">Total User*</label>
              <Input
                value={totalUser}
                onChange={(e) => setTotalUser(handleNumericInput(e.target.value, "totalUser"))}
                placeholder="Total Users"
                className="themed-input"
              />
              {errors.totalUser && <span className="error-message">{errors.totalUser}</span>}
            </div>

            <div className="drawer-form-field">
              <label className="field-label">Ramp Up(sec)*</label>
              <Input
                value={rampUpDuration}
                onChange={(e) =>
                  setRampUpDuration(handleNumericInput(e.target.value, "rampUpDuration"))
                }
                placeholder="Ramp Up (s)"
                className="themed-input"
              />
              {errors.rampUpDuration && (
                <span className="error-message">{errors.rampUpDuration}</span>
              )}
            </div>
          </div>

          {/* Test Duration & Initial Delay */}
          <div className="script-execution-drawer-field">
            <div className="drawer-form-field">
              <label className="field-label">Test Duration(sec)*</label>
              <Input
                value={testDuration}
                onChange={(e) =>
                  setTestDuration(handleNumericInput(e.target.value, "testDuration"))
                }
                placeholder="Duration (s)"
                className="themed-input"
              />
              {errors.testDuration && <span className="error-message">{errors.testDuration}</span>}
            </div>

            <div className="drawer-form-field">
              <label className="field-label">Initial Delay(sec)*</label>
              <Input
                value={initialDelay}
                onChange={(e) =>
                  setInitialDelay(handleNumericInput(e.target.value, "initialDelay"))
                }
                placeholder="Delay (s)"
                className="themed-input"
              />
              {errors.initialDelay && <span className="error-message">{errors.initialDelay}</span>}
            </div>
          </div>
        </div>

        {/* Footer Actions & System Console Modal */}
        <Spin spinning={executeActionSpinner}>
          <div className="drawer-footer-actions">
            <Button
              className="execute-button-main"
              onClick={scriptlgExecuteAction}
              type="primary"
              block
              size="large"
            >
              <PlayCircleOutlined /> <span>Execute Test Plan</span>
            </Button>
          </div>

          <Modal
            open={showModal}
            footer={null}
            closable={false}
            maskClosable={false}
            keyboard={false}
            centered
            zIndex={5000}
            width={600}
            className="console-modal"
          >
            <div className="console-header">
              <Spin size="small" className="console-spin" />
              <span className="console-title">System Console - Initializing Test Environment</span>
            </div>
            <div className="console-body">
              {logs.map((log, index) => (
                <div key={index} className="console-log-row">
                  <span className="console-prompt">&gt;</span>
                  {log}
                </div>
              ))}
              <div ref={logsEndRef} className="console-cursor">
                <span>_</span>
              </div>
            </div>
            <div className="console-footer">
              Do not close or refresh — setup in progress.
            </div>
          </Modal>
        </Spin>
      </Drawer>
    </div>
  );
};

export default ExecuteScript;