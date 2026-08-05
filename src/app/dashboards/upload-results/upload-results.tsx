"use client";
import React, { useEffect, useState } from "react";
import "./upload-result.css";

import {
  EyeOutlined,
  RightOutlined,
  UploadOutlined,
} from "@ant-design/icons";

import {
  Button,
  Card,
  Progress,
  Select,
  Spin,
  Tooltip,
  Upload,
  message,
} from "antd";

import type { UploadChangeParam, UploadFile } from "antd/es/upload";
import type { UploadProps } from "antd";

import axios from "axios";
import { BASE_URL, END_POINTS } from "@/constants/EndPoints";
import { getProjectId } from "@/lib/auth";
import { Client } from "@stomp/stompjs";
import { liveReportRunId } from "@/constants/constant";
import { RunTargets, saveRunTargets } from "@/constants/analyzer-constant";
import TargetValuesModal from "../summary-reports/ai-analysis-reports/ai-analysis-reports-common/target-values-modal";
import { useReleaseStore } from "@/store/releaseStore";
import ReleaseDashboardContents from "../release-dashboard/release-dashboard-contents/release-dashboard-contents";
import ProjectDashboard from "../project-dashboard/project-dashboard";

/* =========================
   TYPES
========================= */

interface ReleaseItem {
  releaseId: string;
  deleted: boolean;
}

interface UploadResultProps {
  [key: string]: any;
}

/* =========================
   COMPONENT
========================= */

const UploadResult: React.FC<UploadResultProps> = (
  props
) => {
  const [uploadFile, setUploadFile] =
    useState<File[]>([]);

  const [msg, setMessage] = useState<string>("");

  const [onUploadSpinner, setOnUploadSpinner] =
    useState<boolean>(false);

  const [client, setClient] =
    useState<Client | null>(null);

  const [percentage, setPercentage] =
    useState<number>(0);

  const [liveRunId, setLiveRunId] =
    useState<any>(null);

  const [releasedata, setReleaseData] =
    useState<ReleaseItem[]>([]);

  // const [releaseId, setReleaseId] =
  //   useState<string>();

const [targetModalOpen, setTargetModalOpen] =
  useState(false);

const [targetsSaved, setTargetsSaved] =
  useState(false);

const [savedTargets, setSavedTargets] =
  useState<RunTargets | null>(null);
  // const navigate = useNavigate();

  /* =========================
     EFFECTS
  ========================= */

  // useEffect(() => {
  //   getReleaseData();
  // }, []);
  const releaseId = useReleaseStore(
  (state) => state.releaseId
);

  useEffect(() => {
    const newClient = new Client({
      brokerURL: `${BASE_URL.WEBSOCKET_BASE_URI}autoloadai`,
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,

      onConnect: () => {
        console.log("Connected!!");
      },

      onDisconnect: () => {
        console.log("Disconnected!!");
      },
    });

    newClient.activate();

    setClient(newClient);

    return () => {
      newClient.deactivate();
    };
  }, []);

  /* =========================
     FILE VALIDATION
  ========================= */

  const beforeUpload: UploadProps["beforeUpload"] = (
    file
  ) => {
    const allowedExtensions = ["csv", "jmx", "jtl"];

    const fileExtension = file.name
      .split(".")
      .pop()
      ?.toLowerCase();

    if (
      !fileExtension ||
      !allowedExtensions.includes(fileExtension)
    ) {
      message.error(
        "You can only upload CSV or JMX files!"
      );

      return Upload.LIST_IGNORE;
    }

    return true;
  };

  /* =========================
     FILE CHANGE
  ========================= */

  const onUploadFileChange = (
    e: UploadChangeParam<UploadFile<any>>
  ) => {
    const files: File[] = [];

    e?.fileList?.forEach((row) => {
      if (row.originFileObj) {
        files.push(row.originFileObj as File);
      }
    });

    setUploadFile(files);
  };

  /* =========================
     UPLOAD
  ========================= */
  

  const onClickUpload = () => {
    if (!releaseId) return;

    setOnUploadSpinner(true);

    const projectId = getProjectId();

    const runId = `P-${new Date().getTime()}`;

    const url = END_POINTS.UPLOAD_RESULT_API;

    setLiveRunId(runId);

    const formData = new FormData();

    uploadFile?.forEach((f) =>
      formData.append("results", f)
    );

    axios
      .post(url, formData, {
        responseType: "text",

        params: {
          projectId,
          runId,
          releaseId,
        },
      })
      .then((res) => onSuccess(res, runId))
      .catch(onFailure);

    client?.subscribe(
      `/uploadResults/${runId}`,
      (data:any) => {
        if (data.body) {
          const response = JSON.parse(data.body);

          setPercentage(Number(response || 0));

          console.log(
            "Received data:",
            response
          );
        }
      }
    );
  };

  /* =========================
     SUCCESS / FAILURE
  ========================= */

  const onSuccess = async (res: any, runId: string) => {
    setOnUploadSpinner(false);

    setMessage(res?.data);

    message.success({
      content: res?.data,
    });

    setPercentage(100);
  //   try {
  //   await axios.post(
  //     `${END_POINTS.PERFORMANCE_LIVE_DASHBOARD_EXPORT_AND_UPLOAD}/${liveRunId}`
  //   );

  //   console.log(
  //     "Post upload API triggered for:",
  //     liveRunId
  //   );
  // } catch (error) {
  //   console.error(
  //     "Failed to trigger API:",
  //     error
  //   );
  // }

  try {
  // Wait a little if needed
  await new Promise((resolve) => setTimeout(resolve, 3000));

  // Save targets
  if (savedTargets) {
    await saveRunTargets(runId, savedTargets);
  }

  // Generate report from DB
  await axios.post(
    "http://127.0.0.1:8000/api/reports/generate-from-db",
    {
      run_id: runId,
      source: "autometer",
      response_format: "html",
    }
  );

  message.success("Report generation started successfully");

  setTargetsSaved(false);
  setSavedTargets(null);
} catch (error) {
  console.error(error);

  message.error("Report generation failed");
}

//   try {
//     // Existing API
//     await axios.post(
//       `${END_POINTS.PERFORMANCE_LIVE_DASHBOARD_EXPORT_AND_UPLOAD}/${runId}`
//     );

//     // Wait a little if analyzer needs time to save data
//     await new Promise((resolve) =>
//       setTimeout(resolve, 3000)
//     );

//     // Save targets
//    if (savedTargets) {
//   await saveRunTargets(
//     runId,
//     savedTargets
//   );
// }

//     // Generate report
//     await axios.post(
//       `http://localhost:8000/api/runs/${runId}/generate-report?regenerate=false`
//     );

//     message.success(
//       "Report generation started successfully"
//     );
//     setTargetsSaved(false);
// setSavedTargets(null);
//   } catch (error) {
//     console.error(error);

//     message.error(
//       "Upload completed but report generation failed"
//     );
//   }
  };

  const onFailure = (error: any) => {
    console.error(error);

    setOnUploadSpinner(false);

    message.open({
      type: "error",
      content: "Upload Failed",
    });
  };

  /* =========================
     PROJECT CHANGE
  ========================= */

  const onProjectChange = (
    value: any
  ) => {
    console.log(value);
  };

  /* =========================
     RELEASE DATA
  ========================= */

  // const getReleaseData = () => {
  //   const projectId = getProjectId();

  //   const url = `${END_POINTS.GET_ALL_RELEASE_API}/${projectId}`;

  //   axios
  //     .get(url)
  //     .then((res) => {
  //       const filteredData =
  //         res.data.data.filter(
  //           (item: ReleaseItem) =>
  //             item.deleted === false
  //         );

  //       setReleaseData(filteredData);
  //     })
  //     .catch((err) => {
  //       console.error(err);
  //     });
  // };

  /* =========================
     RELEASE CHANGE
  ========================= */

  // const onReleaseIdChange = (
  //   value: string
  // ) => {
  //   setReleaseId(value);
  // };

  /* =========================
     VIEW LIVE REPORT
  ========================= */
// const router = useRouter();
  const handleRunIdClick = () => {
    if (!liveRunId) return;

    liveReportRunId.runId = liveRunId;

    //  router.push(
    //         "/dashboards/summary-reports"
    //       );

    console.log(
      "Updated liveReportRunId:",
      {
        liveRunId,
      }
    );
  };

  /* =========================
     JSX
  ========================= */

  return (
    <>
      <div className="upload-header">
        <span>Upload Result</span>
      </div>

      <div>
        <Card bordered={false}
  style={{
    background: "#111318",
    border: "1px solid #1E2330",
    borderRadius: "20px",
  }}>
          <div className="upload-content">
            {/* Upload */}
            <div className="upload-file-button">
              <Upload
                beforeUpload={
                  beforeUpload
                }
                accept=".csv,.jmx,.jtl"
                onChange={
                  onUploadFileChange
                }
                multiple={false}
                {...props}
              >
                <Button
                  className="upload-file"
                  icon={
                    <UploadOutlined />
                  }
                >
                  Please Upload
                </Button>
              </Upload>
            </div>

            {/* Release */}
            <div className="upload-release">
              {/* <Select
                value={releaseId}
                optionFilterProp="children"
                onChange={
                  onReleaseIdChange
                }
                style={{
                  width: "100%",
                }}
                placeholder="Release Id"
                options={releasedata?.map(
                  (row, idx) => ({
                    key: idx,
                    value:
                      row.releaseId,
                    label:
                      row.releaseId,
                  })
                )}
              /> */}
            </div>

            {/* Upload Button */}
            <div className="upload-button">
              <Spin
                spinning={
                  onUploadSpinner
                }
                
              >
                <Button
                  onClick={
                    onClickUpload
                  }
                  disabled={
  !releaseId ||
  !targetsSaved
}
                  type="primary"
                >
                  <UploadOutlined />
                  Upload
                </Button>
              </Spin>
              
            </div>
<Button
  onClick={() =>
    setTargetModalOpen(true)
  }
>
  Configure Targets
</Button>
            {/* Progress */}
            <div className="upload-progress">
              <Progress
                percent={percentage}
                type="circle"
              />
            </div>

            {/* Run ID */}
            <div className="upload-runid">
              <Tooltip title="View Result Progress">
                <Button
                  onClick={
                    handleRunIdClick
                  }
                  disabled={!liveRunId}
                >
                  {liveRunId}

                  <EyeOutlined />
                </Button>
              </Tooltip>
            </div>

            {/* Message */}
            <div
              style={{
                marginTop: 20,
              }}
            >
              {msg
                ? `Run id is ${msg}`
                : ""}
            </div>
          </div>
        </Card>
        {/* <ReleaseDashboardContents/> */}
        <ProjectDashboard/>
      </div>
      <TargetValuesModal
       mode="draft"
  isOpen={targetModalOpen}
  runId="new-upload"
  runLabel="New Upload"
  onClose={() =>
    setTargetModalOpen(false)
  }
  onConfirm={async (targets) => {
    setSavedTargets(targets);

    setTargetsSaved(true);

    message.success(
      "Targets saved successfully"
    );

    setTargetModalOpen(false);
  }}
/>
    </>
  );
};

export default UploadResult;