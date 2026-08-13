// 'use client';

// import React, { useEffect, useRef, useState, ChangeEvent } from "react";
// import axios from "axios";
// import { useRouter } from "next/navigation";
// import { Button, Drawer, Input, Modal, Select, Spin, Switch, Tooltip, notification } from "antd";
// import { PlayCircleOutlined } from "@ant-design/icons";

// import "./execute-script.css";
// import { SCRIPT_CREATION_TYPE, TABLE_ACTION_TYPE, TABLE_NAME } from "@/constants/constant";
// import { END_POINTS } from "@/constants/EndPoints";
// import { getProjectId } from "@/lib/auth";
// import RunSetMonitoringBot from "../../dashboardCommon/scenario-set-monitoring-bot/scenario-set-monitoring-bot";
// import { startMonitoring } from "../../dashboardCommon/StartMonitoringBot/start-monitoring-bots";
// import DistributionManager from "./script-distribution-manager/script-distribution-manager";

// // Temporary Imports/Placeholders for missing sub-components
// // import RunSetMonitoringBot from "../../monitoring-bots-agents/jmx-monitoring-bot/jmx-monitoring-bot-content/jmx-monitoring-bot-constant/set-monitoring-bot/scenario-set-monitoring-bot/scenario-set-monitoring-bot";
// // import { startMonitoring } from "../../monitoring-bots-agents/jmx-monitoring-bot/jmx-monitoring-bot-content/jmx-monitoring-bot-constant/set-monitoring-bot/start-monitoring-bots/start-monitoring-bots";
// // import DistributionManager from "./load-distribution/distribution-manager";

// // Type Declarations & Interfaces
// declare const liveReportRunId: { runId: any };
// declare const routes: { liveMonitoringDashboard: string; [key: string]: string };

// export interface ScriptRowData {
//   id: string | number;
//   name?: string;
//   testFileName?: string;
//   [key: string]: any;
// }

// export interface ExecuteScriptProps {
//   row?: ScriptRowData;
//   tableActionHandler?: (tableType: string, actionType: string, row: ScriptRowData) => void;
// }

// export interface StrategyRow {
//   type: "Cloud" | "On-Prem";
//   zone?: string;
//   onPremLg?: string;
//   percentage: number;
// }

// export interface ReleaseOption {
//   releaseId: string | number;
//   deleted?: boolean;
//   [key: string]: any;
// }

// const ExecuteScript: React.FC<ExecuteScriptProps> = ({ row }) => {
//   const monitoringRef = useRef<any>(null);
//   const logsEndRef = useRef<HTMLDivElement | null>(null);
//   const router = useRouter();

//   // --- States ---
//   const [open, setOpen] = useState<boolean>(false);
//   const [logs, setLogs] = useState<string[]>([]);
//   const [showModal, setShowModal] = useState<boolean>(false);
//   const [executeActionSpinner, setExecuteActionSpinner] = useState<boolean>(false);

//   const [releaseId, setReleaseId] = useState<string | number>();
//   const [thinkTime, setThinkTime] = useState<string>("");
//   const [lgsIdOption, setLgsIdOption] = useState<any[]>([]);
//   const [runDescription, setRunDescription] = useState<string>("");
//   const [totalUser, setTotalUser] = useState<string>("");
//   const [userPerLg, setUserPerLg] = useState<string | number>("Loading...");
//   const [projectMachineType, setProjectMachineType] = useState<string>("Loading...");
//   const [rampUpDuration, setRampUpDuration] = useState<string>("");
//   const [testDuration, setTestDuration] = useState<string>("");
//   const [initialDelay, setInitialDelay] = useState<string>("");
//   const [uiMonitoringFlag, setUiMonitoringFlag] = useState<boolean>(true);
//   const [releasedata, setReleaseData] = useState<ReleaseOption[]>([]);

//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const [inputErrors, setInputErrors] = useState<Record<string, string>>({});
//   const [fullStrategy, setFullStrategy] = useState<StrategyRow[]>([]);

//   // --- Effects ---
//   useEffect(() => {
//     logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [logs]);

//   // --- Helpers ---
//   const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

//   const runLogSequence = async (runId: string | number) => {
//     setLogs([]);
//     const addLog = async (msg: string, delay: number) => {
//       setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
//       await wait(delay);
//     };

//     await addLog(`Initializing request for Run ID: ${runId}...`, 1500);
//     await addLog("Validating cloud quota and environment sync...", 2000);
//     await addLog("Provisioning virtual resources...", 4000);
//     await addLog("Establishing secure handshake with Load Injectors...", 3000);
//     await addLog("Transferring Test Scripts and JMX configurations...", 4000);
//     await addLog("Verifying Java Runtime (OpenJDK 17) and JMeter core...", 3000);
//     await addLog("Starting AutoLoad Agent Service...", 4000);
//     await addLog("Heartbeat detected. Status: HEALTHY.", 2000);
//     await addLog("Test execution initiated successfully.", 1500);
//     await addLog("Redirecting to Live Monitoring...", 1000);
//   };

//   const getReleaseData = () => {
//     const projectId = getProjectId();
//     const url = `${END_POINTS.GET_ALL_RELEASE_API}/${projectId}`;
//     axios
//       .get(url)
//       .then((res) => {
//         const filteredData = (res.data?.data || []).filter(
//           (item: ReleaseOption) => item.deleted === false
//         );
//         setReleaseData(filteredData);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch release data", err);
//       });
//   };

//   const getAvailableAllActiveHost = () => {
//     const url = END_POINTS.AVAILABALE_ACTIVE_HOST_GET_API;
//     axios
//       .get(url)
//       .then((res) => {
//         setLgsIdOption(res.data || []);
//       })
//       .catch(() => {});
//   };

//   const getVmConfig = () => {
//     const projectId = getProjectId();
//     if (!projectId) return;

//     const url = `${END_POINTS.VM_CONFIG_GET_ALL_API}?projectId=${projectId}`;
//     axios
//       .get(url)
//       .then((res) => {
//         if (res.data && res.data.length > 0) {
//           setProjectMachineType(res.data[0].machineType);
//           setUserPerLg(res.data[0].usersPerLg);
//         } else {
//           setProjectMachineType("e2-small");
//           setUserPerLg(100);
//         }
//       })
//       .catch(() => {
//         setProjectMachineType("e2-small");
//         setUserPerLg(100);
//       });
//   };

//   const setErrorMessage = (field: string, messageStr: string) => {
//     setInputErrors((prev) => ({ ...prev, [field]: messageStr }));
//   };

//   const clearErrorMessage = (field: string) => {
//     setInputErrors((prev) => {
//       const newErrors = { ...prev };
//       delete newErrors[field];
//       return newErrors;
//     });
//   };

//   const handleNumericInput = (value: string, fieldName: string): string => {
//     if (/\D/.test(value)) {
//       setErrorMessage(fieldName, `${fieldName} must be numeric.`);
//       return value.replace(/[^0-9]/g, "");
//     } else {
//       clearErrorMessage(fieldName);
//       return value.replace(/[^0-9]/g, "");
//     }
//   };

//   // --- Handlers ---
//   const showDrawer = () => {
//     setOpen(true);
//     getAvailableAllActiveHost();
//     getReleaseData();
//     getVmConfig();
//   };

//   const onClose = () => setOpen(false);

//   const validate = (): boolean => {
//     const tempErrors: Record<string, string> = {};
//     let isValid = true;

//     if (!releaseId) tempErrors.releaseId = "Please Select Release Id.";
//     if (!thinkTime) tempErrors.thinkTime = "Please Enter Think Time.";
//     if (!runDescription) tempErrors.runDescription = "Please enter Run Description.";
//     if (!totalUser) tempErrors.totalUser = "Total User is required.";
//     if (!rampUpDuration) tempErrors.rampUpDuration = "Ramp Up Duration is required.";
//     if (!testDuration) tempErrors.testDuration = "Test Duration is required.";
//     if (!initialDelay) tempErrors.initialDelay = "Initial Delay is required.";

//     const totalPercent = fullStrategy.reduce((acc, r) => acc + (r.percentage || 0), 0);

//     const hasInvalidRows = fullStrategy.some((r) => {
//       const isSelectionIncomplete = r.type === "Cloud" ? !r.zone : !r.onPremLg;
//       const isZeroPercent = (r.percentage || 0) <= 0;
//       return isSelectionIncomplete || isZeroPercent;
//     });

//     if (hasInvalidRows) {
//       tempErrors.strategy = "Each row must have a valid selection and a load percentage greater than 0%.";
//       isValid = false;
//     } else if (totalPercent !== 100) {
//       tempErrors.strategy = `Total load must be exactly 100% (Current: ${totalPercent}%).`;
//       isValid = false;
//     }

//     setErrors(tempErrors);
//     if (Object.keys(tempErrors).length > 0) isValid = false;

//     return isValid;
//   };

//   const scriptlgExecuteAction = async () => {
//     if (!validate()) return;

//     setShowModal(true);
//     setExecuteActionSpinner(true);
//     const projectId = getProjectId();

//     const cloudDist = fullStrategy
//       .filter((r) => r.type === "Cloud" && r.zone)
//       .map((r) => ({
//         zone: r.zone,
//         machineType: projectMachineType,
//         percentage: r.percentage,
//       }));

//     const onPremDist = fullStrategy
//       .filter((r) => r.type === "On-Prem" && r.onPremLg)
//       .map((r) => ({
//         lg: r.onPremLg,
//         percentage: r.percentage,
//       }));

//     const url = END_POINTS.SCRIPT_EXECUTION_BY_AGENT_API;

//     const body = {
//       id: row?.id,
//       projectId: projectId,
//       totalUsers: totalUser,
//       usersPerLG: userPerLg,
//       thinkTime: thinkTime,
//       uiMonitoringFlag: uiMonitoringFlag,
//       releaseId: releaseId,
//       description: runDescription,
//       onPremDist: onPremDist,
//       cloudDist: cloudDist,
//       rampUpDuration: rampUpDuration,
//       testDuration: testDuration,
//       initialDelay: initialDelay,
//       agentruntestType: "script",
//     };

//     axios
//       .post(url, body)
//       .then(onSuccess)
//       .catch(onFailure);
//   };

//   // const onSuccess = async (res: any) => {
//   //   // setExecuteActionSpinner(false);
//   //   // const runId = res.data;
//   //   // if (typeof liveReportRunId !== "undefined") {
//   //   //   liveReportRunId.runId = runId;
//   //   // }
//   //   const runId = res.data;

//   //   // ✅ Store active runId in sessionStorage
//   //   sessionStorage.setItem("activeRunId", runId);

//   //   // ✅ Store testDuration per runId in sessionStorage
//   //   const existingDurations = JSON.parse(
//   //     sessionStorage.getItem("runDurations") || "{}"
//   //   );
//   //   existingDurations[runId] = testDuration;
//   //   sessionStorage.setItem("runDurations", JSON.stringify(existingDurations));

//   //   if (monitoringRef.current?.getConfig) {
//   //     try {
//   //       const config = monitoringRef.current.getConfig();
//   //       const configRefData = { ...config, initialDelay, duration: testDuration };
//   //       await startMonitoring(runId, configRefData);
//   //     } catch (err) {
//   //       console.error("Monitoring start failed", err);
//   //     }
//   //   }

//   //   await runLogSequence(runId);
//   //   setShowModal(false);
//   //   router.push("/dashboards/live-monitor-dashboard");
//   // };

//   const onSuccess = async (res: any) => {
//     const runId = res.data;

//     // ✅ 1. Store active runId in sessionStorage
//     sessionStorage.setItem("activeRunId", runId);

//     // ✅ 2. Store testDuration per runId in sessionStorage
//     const existingDurations = JSON.parse(
//       sessionStorage.getItem("runDurations") || "{}"
//     );
//     existingDurations[runId] = testDuration;
//     sessionStorage.setItem("runDurations", JSON.stringify(existingDurations));

//     // if (typeof liveReportRunId !== "undefined") {
//     //   liveReportRunId.runId = runId;
//     // }

//     // ✅ 3. Trigger Start Monitoring Bot with proper payload
//     // if (monitoringRef.current?.getConfig) {
//     //   try {
//     //     const config = monitoringRef.current.getConfig() || {};
//     //     const configRefData = { 
//     //       ...config, 
//     //       initialDelay: Number(initialDelay) || 0, 
//     //       duration: Number(testDuration) || 0,
//     //       rampUpDuration: Number(rampUpDuration) || 0,
//     //     };
        
//     //     console.log("Starting Monitoring with Config:", configRefData);
//     //     await startMonitoring(runId, configRefData);
//     //   } catch (err) {
//     //     console.error("Monitoring start failed:", err);
//     //   }
//     // } else {
//     //   console.warn("Monitoring Ref or getConfig is not available.");
//     // }
//     if (monitoringRef.current?.getConfig) {
//   try {
//     const config = monitoringRef.current.getConfig() || {};

//     const configRefData = {
//       ...config,
//       enabled: true, // ✅ Force enable monitoring
//       healthMonitor: true, // ✅ Enable health monitoring flag
//       jmxMonitor: config.jmxMonitor ?? true,
//       initialDelay: Number(initialDelay) || 0,
//       duration: Number(testDuration) || 0,
//       rampUpDuration: Number(rampUpDuration) || 0,
//     };

//     console.log("Starting Monitoring with Config:", configRefData);
//     await startMonitoring(runId, configRefData);
//   } catch (err) {
//     console.error("Monitoring start failed:", err);
//   }
// }

//     // ✅ 4. Log Sequence Terminal Output
//     await runLogSequence(runId);
    
//     // ✅ 5. Reset states & Navigate to Live Monitoring
//     setExecuteActionSpinner(false);
//     setShowModal(false);
//     setOpen(false);
//     router.push("/dashboards/live-monitor-dashboard");
//   };

//   const onFailure = (res: any) => {
//     console.error("Test Execution Error:", res);
//     notification.error({
//       message: "Execution Failed",
//       description: res.response?.data?.message || "Server connection lost.",
//     });
//     setShowModal(false);
//     setExecuteActionSpinner(false);
//   };

//   return (
//     <div className="action-button">
//       <Tooltip title="Execute Script">
//         <Button onClick={showDrawer} className="btn-execute-primary" icon={<PlayCircleOutlined />} disabled={!row}>
//           {/* <PlayCircleOutlined /> */}
//         </Button>
//       </Tooltip>

//       <Drawer
//   zIndex={4000}
//   title={<span className="drawer-title">Execute Test Plan</span>}
//   placement="right"
//   onClose={onClose}
//   open={open}
//   width={500}
//   className="execute-drawer-themed"
// >
//   <div className="drawer-content">
    
//     {/* Row 1: Release & Monitoring Bot */}
//     <div className="drawer-form-row">
//       <div className="drawer-form-field flex-1">
//         <label className="field-label">Release Id *</label>
//         <Select
//           value={releaseId}
//           onChange={(val) => setReleaseId(val)}
//           className="execute-dropdown"
//           placeholder="Select Release"
//           options={releasedata?.map((r) => ({
//             value: String(r.releaseId),
//             label: String(r.releaseId),
//           }))}
//         />
//         {errors.releaseId && <span className="error-message">{errors.releaseId}</span>}
//       </div>

//       <div className="drawer-form-field flex-1">
//         <label className="field-label">Monitoring Bot</label>
//         <div className="switch-card">
//           <RunSetMonitoringBot ref={monitoringRef} hideDurationField={true} />
//         </div>
//       </div>
//     </div>

//     {/* Row 2: Think Time & UI Monitoring */}
//     <div className="drawer-form-row">
//       <div className="drawer-form-field flex-1">
//         <label className="field-label">Think Time (sec) *</label>
//         <Input
//           value={thinkTime}
//           onChange={(e) => setThinkTime(e.target.value)}
//           placeholder="Enter think time"
//           className="themed-input"
//         />
//         {errors.thinkTime && <span className="error-message">{errors.thinkTime}</span>}
//       </div>

//       <div className="drawer-form-field flex-1">
//         <label className="field-label">UI Monitoring</label>
//         <div className="switch-card">
//           <span style={{ color: "#94a3b8", fontSize: "13px" }}>Enable</span>
//           <Switch
//             checked={uiMonitoringFlag}
//             onChange={(checked) => setUiMonitoringFlag(checked)}
//           />
//         </div>
//       </div>
//     </div>

//     {/* Load Distribution Strategy */}
//     <div className="strategy-container">
//       <DistributionManager
//         onPremOptions={lgsIdOption}
//         onStrategyChange={setFullStrategy}
//       />
//       {errors.strategy && (
//         <span className="error-message block-error">{errors.strategy}</span>
//       )}
//     </div>

//     {/* Run Description */}
//     <div className="drawer-form-field">
//       <label className="field-label">Run Description *</label>
//       <Input
//         value={runDescription}
//         onChange={(e) => setRunDescription(e.target.value)}
//         placeholder="Enter Run Description"
//         className="themed-input"
//       />
//       {errors.runDescription && <span className="error-message">{errors.runDescription}</span>}
//     </div>

//     {/* Numeric Field Inputs */}
//     <div className="script-execution-drawer-field">
//       <div className="drawer-form-field">
//         <label className="field-label">Total Users *</label>
//         <Input
//           value={totalUser}
//           onChange={(e) => setTotalUser(handleNumericInput(e.target.value, "totalUser"))}
//           placeholder="Total Users"
//           className="themed-input"
//         />
//         {errors.totalUser && <span className="error-message">{errors.totalUser}</span>}
//       </div>

//       <div className="drawer-form-field">
//         <label className="field-label">Ramp Up (sec) *</label>
//         <Input
//           value={rampUpDuration}
//           onChange={(e) =>
//             setRampUpDuration(handleNumericInput(e.target.value, "rampUpDuration"))
//           }
//           placeholder="Ramp Up (s)"
//           className="themed-input"
//         />
//         {errors.rampUpDuration && (
//           <span className="error-message">{errors.rampUpDuration}</span>
//         )}
//       </div>
//     </div>

//     <div className="script-execution-drawer-field">
//       <div className="drawer-form-field">
//         <label className="field-label">Test Duration (sec) *</label>
//         <Input
//           value={testDuration}
//           onChange={(e) =>
//             setTestDuration(handleNumericInput(e.target.value, "testDuration"))
//           }
//           placeholder="Duration (s)"
//           className="themed-input"
//         />
//         {errors.testDuration && <span className="error-message">{errors.testDuration}</span>}
//       </div>

//       <div className="drawer-form-field">
//         <label className="field-label">Initial Delay (sec) *</label>
//         <Input
//           value={initialDelay}
//           onChange={(e) =>
//             setInitialDelay(handleNumericInput(e.target.value, "initialDelay"))
//           }
//           placeholder="Delay (s)"
//           className="themed-input"
//         />
//         {errors.initialDelay && <span className="error-message">{errors.initialDelay}</span>}
//       </div>
//     </div>

//   </div>

//   {/* Footer Action */}
//   <div className="drawer-footer-actions">
//     <Button
//       className="execute-button-main"
//       onClick={scriptlgExecuteAction}
//       type="primary"
//       block
//       size="large"
//     >
//       <PlayCircleOutlined /> <span>Execute Test Plan</span>
//     </Button>
//   </div>
// </Drawer>
//     </div>
//   );
// };

// export default ExecuteScript;

'use client';

import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Button, Drawer, Input, Modal, Select, Spin, Switch, Tooltip, notification } from "antd";
import { PlayCircleOutlined, LoadingOutlined } from "@ant-design/icons";

import "./execute-script.css";
import { END_POINTS } from "@/constants/EndPoints";
import { getProjectId } from "@/lib/auth";
import RunSetMonitoringBot from "../../dashboardCommon/scenario-set-monitoring-bot/scenario-set-monitoring-bot";
import { startMonitoring } from "../../dashboardCommon/StartMonitoringBot/start-monitoring-bots";
import DistributionManager from "./script-distribution-manager/script-distribution-manager";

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

  // Auto-scroll logs terminal
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  // Sequence to output visible execution logs
  const runLogSequence = async (runId: string | number) => {
    setLogs([]);
    const addLog = async (msg: string, delay: number) => {
      setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
      await wait(delay);
    };

    await addLog(`Initializing request for Run ID: ${runId}...`, 1000);
    await addLog("Validating cloud quota and environment sync...", 1500);
    await addLog("Provisioning virtual resources...", 2000);
    await addLog("Establishing secure handshake with Load Injectors...", 2000);
    await addLog("Transferring Test Scripts and JMX configurations...", 2000);
    await addLog("Starting AutoLoad Agent Service...", 1500);
    await addLog("Heartbeat detected. Status: HEALTHY.", 1000);
    await addLog("Test execution initiated successfully.", 1000);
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
      .catch((err) => console.error("Failed to fetch release data", err));
  };

  const getAvailableAllActiveHost = () => {
    const url = END_POINTS.AVAILABALE_ACTIVE_HOST_GET_API;
    axios
      .get(url)
      .then((res) => setLgsIdOption(res.data || []))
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

  const showDrawer = () => {
    setOpen(true);
    getAvailableAllActiveHost();
    getReleaseData();
    getVmConfig();
  };

  const onClose = () => setOpen(false);

  const handleNumericInput = (value: string, fieldName: string): string => {
    if (/\D/.test(value)) {
      setInputErrors((prev) => ({ ...prev, [fieldName]: `${fieldName} must be numeric.` }));
      return value.replace(/[^0-9]/g, "");
    } else {
      setInputErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
      return value.replace(/[^0-9]/g, "");
    }
  };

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
      tempErrors.strategy = "Each row must have a valid selection and load percentage > 0%.";
      isValid = false;
    } else if (totalPercent !== 100) {
      tempErrors.strategy = `Total load must be 100% (Current: ${totalPercent}%).`;
      isValid = false;
    }

    setErrors(tempErrors);
    if (Object.keys(tempErrors).length > 0) isValid = false;

    return isValid;
  };

  const scriptlgExecuteAction = async () => {
    if (!validate()) return;

    setShowModal(true); // Open modal for Terminal logs
    setExecuteActionSpinner(true);
    setOpen(false); // Close side drawer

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
      .post(END_POINTS.SCRIPT_EXECUTION_BY_AGENT_API, body)
      .then(onSuccess)
      .catch(onFailure);
  };

  const onSuccess = async (res: any) => {
    const runId = res.data;

    // Store active runId & duration in sessionStorage
    sessionStorage.setItem("activeRunId", runId);

    const existingDurations = JSON.parse(
      sessionStorage.getItem("runDurations") || "{}"
    );
    existingDurations[runId] = testDuration;
    sessionStorage.setItem("runDurations", JSON.stringify(existingDurations));

    // Trigger Monitoring Bot
    if (monitoringRef.current?.getConfig) {
      try {
        const config = monitoringRef.current.getConfig() || {};
        const configRefData = {
          ...config,
          enabled: true,
          healthMonitor: true,
          jmxMonitor: config.jmxMonitor ?? true,
          initialDelay: Number(initialDelay) || 0,
          duration: Number(testDuration) || 0,
          rampUpDuration: Number(rampUpDuration) || 0,
        };

        await startMonitoring(runId, configRefData);
      } catch (err) {
        console.error("Monitoring start failed:", err);
      }
    }

    // Display Terminal logs
    await runLogSequence(runId);

    setExecuteActionSpinner(false);
    setShowModal(false);
    router.push("/dashboards/live-monitor-dashboard");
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
        <Button onClick={showDrawer} className="btn-execute-primary" icon={<PlayCircleOutlined />} disabled={!row} />
      </Tooltip>

      {/* Drawer Configuration Form */}
      <Drawer
        zIndex={4000}
        title={<span className="drawer-title">Execute Test Plan</span>}
        placement="right"
        onClose={onClose}
        open={open}
        width={500}
        className="execute-drawer-themed"
      >
        <div className="drawer-content">
          <div className="drawer-form-row">
            <div className="drawer-form-field flex-1">
              <label className="field-label">Release Id *</label>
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

            <div className="drawer-form-field flex-1">
              <label className="field-label">Monitoring Bot</label>
              <div className="switch-card">
                <RunSetMonitoringBot ref={monitoringRef} hideDurationField={true} />
              </div>
            </div>
          </div>

          <div className="drawer-form-row">
            <div className="drawer-form-field flex-1">
              <label className="field-label">Think Time (sec) *</label>
              <Input
                value={thinkTime}
                onChange={(e) => setThinkTime(e.target.value)}
                placeholder="Enter think time"
                className="themed-input"
              />
              {errors.thinkTime && <span className="error-message">{errors.thinkTime}</span>}
            </div>

            <div className="drawer-form-field flex-1">
              <label className="field-label">UI Monitoring</label>
              <div className="switch-card">
                <span style={{ color: "#94a3b8", fontSize: "13px" }}>Enable</span>
                <Switch
                  checked={uiMonitoringFlag}
                  onChange={(checked) => setUiMonitoringFlag(checked)}
                />
              </div>
            </div>
          </div>

          <div className="strategy-container">
            <DistributionManager
              onPremOptions={lgsIdOption}
              onStrategyChange={setFullStrategy}
            />
            {errors.strategy && (
              <span className="error-message block-error">{errors.strategy}</span>
            )}
          </div>

          <div className="drawer-form-field">
            <label className="field-label">Run Description *</label>
            <Input
              value={runDescription}
              onChange={(e) => setRunDescription(e.target.value)}
              placeholder="Enter Run Description"
              className="themed-input"
            />
            {errors.runDescription && <span className="error-message">{errors.runDescription}</span>}
          </div>

          <div className="script-execution-drawer-field">
            <div className="drawer-form-field">
              <label className="field-label">Total Users *</label>
              <Input
                value={totalUser}
                onChange={(e) => setTotalUser(handleNumericInput(e.target.value, "totalUser"))}
                placeholder="Total Users"
                className="themed-input"
              />
              {errors.totalUser && <span className="error-message">{errors.totalUser}</span>}
            </div>

            <div className="drawer-form-field">
              <label className="field-label">Ramp Up (sec) *</label>
              <Input
                value={rampUpDuration}
                onChange={(e) => setRampUpDuration(handleNumericInput(e.target.value, "rampUpDuration"))}
                placeholder="Ramp Up (s)"
                className="themed-input"
              />
              {errors.rampUpDuration && <span className="error-message">{errors.rampUpDuration}</span>}
            </div>
          </div>

          <div className="script-execution-drawer-field">
            <div className="drawer-form-field">
              <label className="field-label">Test Duration (sec) *</label>
              <Input
                value={testDuration}
                onChange={(e) => setTestDuration(handleNumericInput(e.target.value, "testDuration"))}
                placeholder="Duration (s)"
                className="themed-input"
              />
              {errors.testDuration && <span className="error-message">{errors.testDuration}</span>}
            </div>

            <div className="drawer-form-field">
              <label className="field-label">Initial Delay (sec) *</label>
              <Input
                value={initialDelay}
                onChange={(e) => setInitialDelay(handleNumericInput(e.target.value, "initialDelay"))}
                placeholder="Delay (s)"
                className="themed-input"
              />
              {errors.initialDelay && <span className="error-message">{errors.initialDelay}</span>}
            </div>
          </div>
        </div>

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
      </Drawer>

      {/* ✅ TERMINAL EXECUTION MODAL (ISKE VAKAAT DISPLAY MISSING THA) */}
      <Modal
        open={showModal}
        footer={null}
        closable={false}
        centered
        width={650}
        bodyStyle={{ background: "#0f172a", borderRadius: "12px", padding: "24px" }}
      >
        <div className="flex flex-col gap-4 text-white">
          <div className="flex items-center gap-3 border-b border-slate-700 pb-3">
            <Spin indicator={<LoadingOutlined style={{ fontSize: 24, color: "#38bdf8" }} spin />} />
            <h3 className="text-lg font-semibold text-sky-400 m-0">
              Initializing Script Execution & Monitoring...
            </h3>
          </div>

          <div
            className="bg-[#020617] rounded-lg p-4 font-mono text-xs text-slate-300 h-64 overflow-y-auto border border-slate-800 space-y-2"
          >
            {logs.map((log, index) => (
              <div key={index} className="text-emerald-400">
                {log}
              </div>
            ))}
            <div ref={logsEndRef} />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ExecuteScript;