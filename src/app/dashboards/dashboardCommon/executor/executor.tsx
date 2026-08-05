import { PlayCircleOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import { Button, Modal, Select, Spin, Tooltip } from "antd";
import { useEffect, useRef, useState } from "react";
// import "./execute-script.css";
import axios from "axios";
// import { useNavigate } from "react-router-dom";
import { getProjectId } from "@/lib/auth";
import { END_POINTS } from "@/constants/EndPoints";
import { startMonitoring } from "../StartMonitoringBot/start-monitoring-bots";
import { useRouter } from "next/navigation";
import { saveRunTargets } from "@/constants/analyzer-constant";

// -------- TYPES --------

interface ExecuteScenarioProps {
  row?: {
    id: number;
  };
  disabled?: boolean;
   savedTargets?: any;
}

interface LogType {
  message: string;
}

interface ReleaseType {
  releaseId: string;
  deleted: boolean;
}

interface StrategyType {
  type: string;
  zone?: string;
  machineType?: string;
  onPremLg?: string;
  percentage: number;
}

// -------- COMPONENT --------

const ExecuteScenario: React.FC<ExecuteScenarioProps> = (props) => {
  const logsEndRef = useRef<HTMLDivElement | null>(null);
//   const navigate = useNavigate();

  // --- UI States ---
  const [isConfirmOpen, setIsConfirmOpen] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [executeActionSpinner, setExecuteActionSpinner] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([]);

  // --- Data States ---
  const [releaseId, setReleaseId] = useState<string | undefined>();
  const [releasedata, setReleaseData] = useState<ReleaseType[]>([]);
  const [lgsIdOption, setLgsIdOption] = useState<any[]>([]);
  const [runDescription, setRunDescription] = useState<string>("scenario execution from scenario design page");
  const [uiMonitoringFlag, setUiMonitoringFlag] = useState<boolean>(false);
  const [monitoringBotData, setMonitoringBotData] = useState<any>({});
  const [totalUser, setTotalUser] = useState<number>(0);
  const [userPerLg, setUserPerLg] = useState<number>(0);
  const [fullStrategy, setFullStrategy] = useState<StrategyType[]>([]);
  const [duration, setDuration] = useState<number>(300); // default
const [initialDelay, setInitialDelay] = useState<number>(0);
  const [errors, setErrors] = useState<{ releaseId?: string }>({});

  // --- Effects ---
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // --- Handlers ---
  const handleOpenConfirm = () => {
    setIsConfirmOpen(true);
    getAvailableAllActiveHost();
    fetchMonitoringBot();
    getReleaseData();
  };

  const getAvailableAllActiveHost = () => {
    axios.get(END_POINTS.AVAILABALE_ACTIVE_HOST_GET_API)
      .then((res) => setLgsIdOption(res.data))
      .catch(() => {});
  };

  const getReleaseData = () => {
    const projectId = getProjectId();
    const url = `${END_POINTS.GET_ALL_RELEASE_API}/${projectId}`;

    axios.get(url)
      .then((res) => {
        const filteredData: ReleaseType[] = res.data.data.filter((item: ReleaseType) => !item.deleted);
        setReleaseData(filteredData);
      })
      .catch(() => {});
  };

  const fetchMonitoringBot = async () => {
    try {
      const projectId = getProjectId();
      const url = `${END_POINTS.GET_SCENARIO_PROJECT_ID_ALL_API}/${projectId}/${props?.row?.id}`;
      const res = await axios.get(url);
      const data = res?.data?.data;

      if (data?.generalSetting) {
        const parsedGeneral = JSON.parse(data.generalSetting);

        const botData = parsedGeneral.find((row: any) => row.parameters === "Monitoring Bot");
        setMonitoringBotData(botData?.values || {});

        const uiMonitoringRow = parsedGeneral.find((row: any) => row.parameters === "UI Monitoring");

        if (uiMonitoringRow && uiMonitoringRow.values !== undefined) {
          setUiMonitoringFlag(uiMonitoringRow.values === true || uiMonitoringRow.values === "true");
        } else {
          setUiMonitoringFlag(false);
        }
      } else {
        setMonitoringBotData({});
        setUiMonitoringFlag(false);
      }

      if (data?.locations) {
        const parsedLocations = JSON.parse(data.locations);
        setTotalUser(parsedLocations.totalUsers || 0);
        setUserPerLg(parsedLocations.usersPerLg || 0);
        setFullStrategy(parsedLocations.strategy || []);
      }
      if (data?.threadGroup) {
  const parsedThread = JSON.parse(data.threadGroup);

  setDuration(Number(parsedThread.duration) || 300);
  setInitialDelay(Number(parsedThread.initialDelay) || 0);
}
    } catch (err) {
      console.error("Failed:", err);
    }
  };

  // --- Validation ---
  const validate = (): boolean => {
    const tempErrors: { releaseId?: string } = {};
    if (!releaseId) tempErrors.releaseId = "Please Select Release Id.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // --- Log Sequence ---
  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const runLogSequence = async (runId: string) => {
    setLogs([]);

    const addLog = async (msg: string, delay: number) => {
      setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
      await wait(delay);
    };

    await addLog(`Initializing request for Run ID: ${runId}...`, 1500);
    await addLog("Validating cloud quota...", 2000);
    await addLog("Provisioning resources...", 4000);
    await addLog("Starting execution...", 2000);
  };

  // --- Execute ---
  const scenariolgExecuteAction = async () => {
    if (!validate()) return;

    setIsConfirmOpen(false);
    setShowModal(true);
    setExecuteActionSpinner(true);

    const projectId = getProjectId();

    const cloudDist = fullStrategy
      .filter(r => r.type === 'Cloud' && r.zone)
      .map(r => ({
        zone: r.zone,
        machineType: r.machineType,
        percentage: r.percentage
      }));

    const onPremDist = fullStrategy
      .filter(r => r.type === 'On-Prem' && r.onPremLg)
      .map(r => ({
        lg: r.onPremLg,
        percentage: r.percentage
      }));

    const body = {
      id: props?.row?.id,
      projectId,
      totalUsers: totalUser,
      usersPerLG: userPerLg,
      uiMonitoringFlag,
      releaseId,
      description: runDescription,
      duration,        // ✅ ADD
  initialDelay, 
      onPremDist,
      cloudDist,
    };

    try {
      const res = await axios.post(END_POINTS.SCENARIO_EXECUTION_BY_AGENT_API, body);
      await onSuccess(res);
    } catch (err) {
      onFailure(err);
    }
  };
const router = useRouter();
  const onSuccess = async (res: any) => {
    setExecuteActionSpinner(false);

    // const runId: string = res.data;
    // // liveReportRunId.runId = runId;
    // if (runId) {
    //   try {
    //     await startMonitoring(runId, monitoringBotData);
    //   } catch (err) {
    //     console.error("Monitoring failed", err);
    //   }
    // }

    // await runLogSequence(runId);
    // setShowModal(false);
    // // navigate(routes.liveMonitoringDashboard);
//     const runId: string = res.data;

//   if (!runId) return;

//   // ✅ store runId
//   sessionStorage.setItem("activeRunId", runId);

//   sessionStorage.setItem("duration", duration.toString());
const runId: string = res.data;


if (!runId) return;

if (props.savedTargets) {
  try {
    await saveRunTargets(
      runId,
      props.savedTargets
    );

    console.log(
      "Targets saved against run:",
      runId
    );
  } catch (err) {
    console.error(
      "Target save failed",
      err
    );
  }
}
// ✅ store active runId
sessionStorage.setItem("activeRunId", runId);

// ✅ FIX: store duration per runId
const existingDurations = JSON.parse(
  sessionStorage.getItem("runDurations") || "{}"
);

existingDurations[runId] = duration;

sessionStorage.setItem("runDurations", JSON.stringify(existingDurations));

  // ✅ start monitoring
  try {
    await startMonitoring(runId, monitoringBotData);
  } catch (err) {
    console.error("Monitoring failed", err);
  }

  await runLogSequence(runId);

  setShowModal(false);

  // ✅ navigate to live dashboard (NO query param)
  router.push("/dashboards/live-monitor-dashboard");
  };

  const onFailure = (err: any) => {
    console.error("Execution Error:", err);
    setShowModal(false);
    setExecuteActionSpinner(false);
  };

  // --- UI ---
  return (
    <div className="action-button">
      <Tooltip title="Execute Scenario">
        <Button type="primary" onClick={handleOpenConfirm} disabled={props.disabled}>
          <PlayCircleOutlined />
        </Button>
      </Tooltip>

      <Modal
        open={isConfirmOpen}
        onOk={scenariolgExecuteAction}
        onCancel={() => setIsConfirmOpen(false)}
      >
        <Select
          style={{ width: "100%" }}
          value={releaseId}
          onChange={(val) => setReleaseId(val)}
          placeholder="Select Release Id"
          options={releasedata.map((r) => ({
            value: r.releaseId,
            label: r.releaseId,
          }))}
        />
      </Modal>

      <Modal className="execution-logs" open={showModal} footer={null} style={{color:"var(--bg-text-main)", background:"var(--db-bg-body)"}}>
        <div>
          {logs.map((log, i) => (
            <div key={i}>{log}</div>
          ))}
          <div ref={logsEndRef} />
        </div>
      </Modal>
    </div>
  );
};

export default ExecuteScenario;