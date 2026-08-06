"use client";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { message } from "antd";
import { getProjectId } from "@/lib/auth";
import { END_POINTS } from "@/constants/EndPoints";
// import { END_POINTS } from "../../../utilities/EndPoint";
// import { getProjectId } from "../../../utilities/common-utility";
// import { uiBotStormReportRunId } from "../../../utilities/constants";

const useUIStorm = () => {
  const [pageURLData, setPageURLData] = useState([]);
  const [uiStormData, setUiStormData] = useState([]);
  const [selectedMetrics, setSelectedMetrics] = useState<any>(null);
  const [sla, setSla] = useState({
  fcp: 1800,
  lcp: 2500,
  cls: 0.1,
  tbt: 200,
  si: 3400,
  tti: 3800,
});

  const [identifiedCount, setIdentifiedCount] = useState(0);
  const [testedUrlCount, setTestedUrlCount] = useState(0);
//   const [projectId, setProjectId] =
//   useState(getProjectId());
// const [projectId, setProjectId] =
//   useState<string | null>(
//     getProjectId()
//   );
const [projectId, setProjectId] = useState<string | null>(null);
  const [runId, setRunId] = useState<any>(null);
//   const [runIdOption, setRunIdOption] = useState([]);
const [runIdOption, setRunIdOption] =
  useState<any[]>([]);

  const [testStatus, setTestStatus] = useState("");
  const [hostName, setHostName] = useState("");

  const intervalRef = useRef<any>(null);

//   useEffect(() => {
//     // setRunId(uiBotStormReportRunId.runId);
//     getRunIds();
//   }, []);
// useEffect(() => {

//   const handleProjectChange = () => {

//     const newProjectId =
//       getProjectId();

//     setProjectId(newProjectId);

//     setRunId(null);

//     setPageURLData([]);
//     setUiStormData([]);

//     setSelectedMetrics(null);

//     setIdentifiedCount(0);
//     setTestedUrlCount(0);
//   };

//   window.addEventListener(
//     "projectChanged",
//     handleProjectChange
//   );

//   return () =>
//     window.removeEventListener(
//       "projectChanged",
//       handleProjectChange
//     );

// }, []);

useEffect(() => {

  const handleProjectChange = () => {

    const newProjectId =
      getProjectId();

    setProjectId(newProjectId);

    setRunId(null);
    setRunIdOption([]);

    setPageURLData([]);
    setUiStormData([]);

    setSelectedMetrics(null);

    setIdentifiedCount(0);
    setTestedUrlCount(0);

    setHostName("");
    setTestStatus("");

  };

  window.addEventListener(
    "projectChanged",
    handleProjectChange
  );

  return () =>
    window.removeEventListener(
      "projectChanged",
      handleProjectChange
    );

}, []);

useEffect(() => {

  if (!projectId) return;

  getRunIds();

}, [projectId]);

  useEffect(() => {
    if (!runId) return;

    fetchAllData(runId);

    intervalRef.current = setInterval(() => {
      fetchAllData(runId);
    }, 20000);

    return () => clearInterval(intervalRef.current);
  }, [runId]);

  const fetchAllData = async (runId: string) => {
    await Promise.all([
      getRunStatus(runId),
      getCrawlerUrls(runId),
      getUIStormReport(runId),
      getRunIds(),
    ]);
  };

//   const getRunIds = async () => {
//     try {
//       const projectId:any = getProjectId();

//       const url =
//         END_POINTS.PERF_PROJECT_SUMMARY_TEST_API.replace(
//           "{projectId}",
//           projectId
//         );

//       const res = await axios.get(url);

//       const runs =
//         res.data?.data
//           ?.filter(
//             (item: any) =>
//               item.scriptType === "UI_STORM" &&
//               ["InProgress", "Completed", "CrawlCompleted"].includes(
//                 item.status
//               )
//           )
//           .map((item: any) => item.runId) || [];

//       setRunIdOption(runs);
//     } catch (e) {
//       console.error(e);
//     }
//   };

// const getRunIds = async () => {
//   try {
//     // const projectId:any = getProjectId();

//     const url =
//       END_POINTS.PERF_PROJECT_SUMMARY_TEST_API.replace(
//         "{projectId}",
//         projectId
//       );

//     const res = await axios.get(url);

//     // const runs =
//     //   res.data?.data
//     //     ?.filter(
//     //       (item: any) =>
//     //         item.scriptType === "UI_STORM" &&
//     //         [
//     //           "InProgress",
//     //           "Completed",
//     //           "CrawlCompleted",
//     //         ].includes(item.status)
//     //     )
//     //     ?.sort(
//     //       (a: any, b: any) =>
//     //         new Date(b.endTime || 0).getTime() -
//     //         new Date(a.endTime || 0).getTime()
//     //     ) || [];

//     // setRunIdOption(runs);

//     // // First load pe latest run auto select
//     // if (!runId && runs.length > 0) {
//     //   setRunId(runs[0].runId);
//     // }
//     const runs =
//   res.data?.data
//     ?.filter(
//       (item: any) =>
//         item.scriptType === "UI_STORM" &&
//         [
//           "InProgress",
//           "Completed",
//           "CrawlCompleted",
//         ].includes(item.status)
//     )
//     ?.sort(
//       (a: any, b: any) =>
//         new Date(b.endTime || 0).getTime() -
//         new Date(a.endTime || 0).getTime()
//     ) || [];

// setRunIdOption(runs);

// // if (!runId && runs.length > 0) {
// //   setRunId(runs[0].runId);
// // }
// const currentExists =
//   runs.some(
//     (x:any) =>
//       x.runId === runId
//   );

// if (
//   !currentExists &&
//   runs.length > 0
// ) {

//   setRunId(
//     runs[0].runId
//   );

// }

//   } catch (e) {
//     console.error(e);
//   }
// };
// const reportTriggered = useRef(false);
const reportTriggered = useRef<Set<string>>(new Set());
const getRunIds = async () => {
  try {

    if (!projectId) return;

    const url =
      END_POINTS.PERF_PROJECT_SUMMARY_TEST_API.replace(
        "{projectId}",
        projectId
      );

    const res = await axios.get(url);

    const runs =
      res.data?.data
        ?.filter(
          (item: any) =>
            item.scriptType === "UI_STORM" &&
            [
              "InProgress",
              "Completed",
              "CrawlCompleted",
            ].includes(item.status)
        )
        ?.sort(
          (a: any, b: any) =>
            new Date(
              b.endTime || 0
            ).getTime() -
            new Date(
              a.endTime || 0
            ).getTime()
        ) || [];

    setRunIdOption(runs);

//     const currentRun = runs.find(
//   (item: any) => item.runId === runId
// );

// if (
//   currentRun &&
//   !reportTriggered.current &&
//   ["Completed"].includes(currentRun.status)
// ) {
//   reportTriggered.current = true;

//   try {
//     await axios.post("http://localhost:8000/api/reports/generate-from-db", {
//       run_id: currentRun.runId,
//       source: "bot",
//       response_format: "json",
//       regenerate: false,
//     });

//     console.log("Report generated");
//   } catch (err) {
//     console.error(err);

//     // Retry next poll if failed
//     reportTriggered.current = false;
//   }
// }

const currentRun = runs.find(
  (item: any) => item.runId === runId
);

if (
  currentRun &&
  currentRun.status === "Completed" &&
  !reportTriggered.current.has(currentRun.runId)
) {
  reportTriggered.current.add(currentRun.runId);

  try {
    await axios.post(`${END_POINTS.REPORT_ANALYZER_GENERATE}`,
      {
        run_id: currentRun.runId,
        source: "bot",
        response_format: "json",
        regenerate: false,
      }
    );
  } catch (e) {
    // Retry on next poll if API failed
    reportTriggered.current.delete(currentRun.runId);
    console.error(e);
  }
}

    const currentExists =
      runs.some(
        (x: any) =>
          x.runId === runId
      );

    if (
      !currentExists &&
      runs.length > 0
    ) {
      setRunId(
        runs[0].runId
      );
    }

  } catch (e) {
    console.error(e);
  }
};

  const getRunStatus = async (runId: string) => {
    try {
      const url =
        END_POINTS.PERF_SUMMARY_TEST_API.replace(
          "{runId}",
          runId
        );

      const res = await axios.get(url);

      setTestStatus(res.data?.data?.status);

      if (res.data?.data?.status === "Completed") {
        clearInterval(intervalRef.current);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const getCrawlerUrls = async (runId: string) => {
    try {
      const url =
        END_POINTS.PERF_BOT_URL_CRAWLER_API.replace(
          "{runId}",
          runId
        );

      const res = await axios.get(url);

      const extracted =
        res.data?.data?.flatMap(
          (item: any) => item.children || []
        ) || [];

      setPageURLData(extracted);
      setIdentifiedCount(extracted.length);

      const host = extracted.find(
        (item: any) => item.hostName
      );

      setHostName(host?.hostName || "");
    } catch (e) {
      console.error(e);
    }
  };

  const getUIStormReport = async (runId: string) => {
    try {
      const url =
        END_POINTS.PERF_BOT_UI_STORM_REPORT_DATA_API.replace(
          "{runId}",
          runId
        );

      const res = await axios.get(url);

      const rows =
        res.data?.data?.flatMap(
          (item: any) => item.children || []
        ) || [];

      setUiStormData(rows);
      setTestedUrlCount(rows.length);

      if (!selectedMetrics && rows.length) {
        setSelectedMetrics(rows[0]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const executeStorm = async (payload: any) => {
    try {
      const res = await axios.post(
        END_POINTS.PERF_BOT_EXECUTE_API,
        payload
      );

      const newRunId =
        res.data?.runId || res.data;

       reportTriggered.current.delete(newRunId);

setRunId(newRunId);

        setUiStormData([]);
setPageURLData([]);
setSelectedMetrics(null);

setIdentifiedCount(0);
setTestedUrlCount(0);


      // setRunId(newRunId);

      message.success(
        "Monitoring Started Successfully"
      );

      return newRunId;
    } catch (e) {
      message.error("Execution Failed");
      throw e;
    }
  };

  const passCount =
    uiStormData.filter(
      (x: any) => x.status === "PASS"
    ).length;

  const failCount =
    uiStormData.filter(
      (x: any) => x.status === "FAIL"
    ).length;

  const chartData = uiStormData.map(
    (item: any, index) => ({
      name: `P${index + 1}`,
      performance:
        Math.round(
          (item.performanceScore || 0) * 100
        ),
      accessibility:
        Math.round(
          (item.accessibility || 0) * 100
        ),
      seo:
        Math.round(
          (item.seo || 0) * 100
        ),
        bestPractices:
 Math.round(
  (item.bestPractices||0)*100
 ),
    })
  );

  return {
    pageURLData,
    uiStormData,
    selectedMetrics,
    setSelectedMetrics,

    identifiedCount,
    testedUrlCount,

    runId,
    setRunId,

    runIdOption,

    testStatus,
    hostName,

    passCount,
    failCount,

    chartData,

    executeStorm,
     sla,
  setSla,
  };
};

export default useUIStorm;