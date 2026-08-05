// "use client";

// import React, { useEffect, useState } from 'react';
// import "./live-dashboard.css";
// import { UI_LIVE_PAGE_NAV_COLUMNS } from '../ui-live-dashboard-common/ui-report-dashboard-contstants/ui-report-dashboard-table-columns-constants';
// import { Select, Spin } from 'antd';
// import { RightOutlined, ClockCircleOutlined, ThunderboltOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
// // import ClientSideTableCard from '../../performance-bot-common/performance-bot-common-table';
// // import TestRuns from '../../run-test/all-test-runs';
// // import FilterComponent from '../../performance-bot-common/perf-common-trans-url-filter';
// // import UiReportDashboardGraphs from '../../ui-report-dashboard/ui-report-dashboard-common.js/ui-report-dashboard-graphs';
// // import moment from 'moment';
// // import { END_POINTS } from '../../../../utilities/EndPoint';
// // import axios from 'axios';
// // import ProgramBreadcrumb from '../../../common-project-dropdown/program-dropdown-breadcrumb/program-dropdown-breadcrumb';
// // import DonutChart from '../../ui-report-dashboard/ui-report-dashboard-common.js/perf-report-donut-chart';
// // import { uiBotLiveReportRunId } from '../../../../utilities/constants';
// // import { getProjectId } from '../../../../utilities/common-utility';
// // import { PerformanceChart } from '../../dashboard-commom-utility/dashboard-common-utility';

// const UiLiveDashboard = () => {
//   const [isMobile, setIsMobile] = useState(false);
//   const [navExpanded, setNavExpanded] = useState(false);
//   const [ueExpanded, setUeExpanded] = useState(false);
//   const [statusExpanded, setStatusExpanded] = useState(false);
//   const [expandedRowKeys, setExpandedRowKeys] = useState([]);
//   const [selectedPageUrls, setSelectedPageUrls] = useState([]);
//   const [selectedTransaction, setSelectedTransaction] = useState();
//   const [selectedPercent, setSelectedPercent] = useState();
//   const [dataSource, setDataSource] = useState([]);
//   const [duration, setDuration] = useState(null);
//   const [updatedData, setUpdatedData] = useState({});
//   const [summaryData, setSummaryData] = useState();
//   const [navSummarySpinner, setNavSummarySpinner] = useState(false);
//   const [reportTotalCountSpinner, setReportTotalCountSpinner] = useState(false);
//   const [totalHits, setTotalHits] = useState("-");
//   const [passCount, setPassCount] = useState("-");
//   const [failCount, setFailCount] = useState("-");
//   const [runId, setRunId] = useState();
//   const [runIdDetails, setRunIdDetails] = useState([]);
//   const [status, setStatus] = useState("");
//   const [runIdOption, setRunIdOption] = useState([]);

//   useEffect(() => {
//     if (!runId) return;
//     getAllreportResult();
//     getHits();
//     const intervalId = setInterval(() => {
//       getAllreportResult();
//       getHits();
//     }, 30000);

//     return () => clearInterval(intervalId);
//   }, [runId]);

//   useEffect(() => {
//     if (selectedPageUrls?.length > 0) {
//       getSummaryData();
//     }
//   }, [runId, selectedPageUrls]);

//   useEffect(() => {
//     getRunIdOption();
//   }, []);

//   const getRunIdOption = () => {
//     const url = END_POINTS.GET_ALL_PERF_TEST_SUMMARY_RUNS;
//     axios.get(`${url}/${getProjectId()}`)
//       .then((res) => {
//         const data = res?.data?.data ?? res?.data;
//         setRunIdDetails(data);
//         const filteredData = Array.isArray(data)
//           ? data.filter(item => 
//               item?.status === "InProgress" &&
//               (item?.scriptType === "UI_FLOW" || item?.scriptType === "PAGE_NAV")
//             ).map(item => ({ runId: item.runId }))
//           : [];

//         setRunIdOption(filteredData);
//         if (uiBotLiveReportRunId.runId === filteredData.runId) {
//           const filteredStatus = Array.isArray(data) ? data.find(item => item.runId === uiBotLiveReportRunId.runId) : null;
//           if (filteredStatus && filteredStatus.status) {
//             setStatus(filteredStatus.status);
//           }
//         }
//         const ccRunId = uiBotLiveReportRunId.runId;
//         if (ccRunId) {
//           setRunId(ccRunId);
//         }
//       })
//       .catch((error) => console.error("Error fetching run IDs:", error));
//   };

//   const getAllreportResult = () => {
//     setNavSummarySpinner(true);
//     const url = END_POINTS.PAGE_NAV_RESULT_GET_API;
//     axios.get(`${url}/${runId}`)
//       .then((res) => {
//         setNavSummarySpinner(false);
//         const data = res.data.data;
//         setDataSource(data);
//         const processedResults = calculateTransactionResults(data);

//         const timeStampValues = data.flatMap(row => row.children || []).map(item => item.timeStamp).filter(t => !!t);
//         if (timeStampValues.length === 0) return;

//         const dateObjects = timeStampValues.map(ts => new Date(ts));
//         const earliest = new Date(Math.min(...dateObjects));
//         const latest = new Date(Math.max(...dateObjects));

//         const durations = moment.duration(moment(latest).diff(moment(earliest)));
//         const durationFormatted = [
//           String(durations.hours()).padStart(2, '0'),
//           String(durations.minutes()).padStart(2, '0'),
//           String(durations.seconds()).padStart(2, '0')
//         ].join(':');

//         setDuration(durationFormatted);
//       })
//       .catch((err) => {
//         setNavSummarySpinner(false);
//         setDataSource([]);
//         console.error("API Error:", err);
//       });
//   };

//   const calculateTransactionResults = (data) => {
//     const transactionMap = new Map();
//     if (!Array.isArray(data)) return [];
//     data.forEach((row) => {
//       const { transactionName, children } = row;
//       if (!children || !Array.isArray(children)) return;

//       children.forEach(({ pageUrl, status, noOfHits }) => {
//         if (!transactionMap.has(transactionName)) {
//           transactionMap.set(transactionName, { pageUrls: {} });
//         }
//         const transactionData = transactionMap.get(transactionName);
//         if (!transactionData.pageUrls[pageUrl]) {
//           transactionData.pageUrls[pageUrl] = { passCount: 0, failCount: 0, totalHits: 0, hasFail: false };
//         }
//         const pageData = transactionData.pageUrls[pageUrl];
//         if (status === "PASS") {
//           if (!pageData.hasFail) pageData.passCount += 1;
//         } else if (status === "FAIL") {
//           pageData.failCount += 1;
//           pageData.hasFail = true;
//           pageData.passCount = 0;
//         }
//         pageData.totalHits = pageData.passCount + pageData.failCount;
//       });
//     });

//     return Array.from(transactionMap.entries()).map(([transactionName, data]) => ({
//       transactionName,
//       pageUrls: Object.entries(data.pageUrls).map(([pageUrl, stats]: [string, any]) => ({
//         pageUrl,
//         passCount: stats.passCount,
//         failCount: stats.failCount,
//         totalHits: stats.totalHits,
//       })),
//     }));
//   };

//   const getHits = () => {
//     setReportTotalCountSpinner(true);
//     const url = `${END_POINTS.GET_HITS}/${runId}`;
//     axios.get(url)
//       .then((res) => {
//         setReportTotalCountSpinner(false);
//         const data = res?.data || [];
//         setTotalHits(data.map((row: any) => row.totalHits || 0).join(', ') || "0");
//         setPassCount(data.map((row: any) => row.passCount || 0).join(', ') || "0");
//         setFailCount(data.map((row: any) => row.failCount || 0).join(', ') || "0");
//       })
//       .catch((error) => {
//         setReportTotalCountSpinner(false);
//         console.error("Error fetching hits:", error);
//       });
//   };

//   const getSummaryData = () => {
//     const url = END_POINTS.GET_ALL_PERF_SUMMARY_RESULT_DATA;
//     const params = {
//       runId,
//       selectedUrl: selectedPageUrls?.join(','),
//       selectedTransactions: selectedTransaction?.join(','),
//     };
//     axios.get(url, { params }).then((res) => {
//       setSummaryData(res.data);
//       updateSummaryData(res.data, selectedPercent);
//     }).catch((error) => console.error("Error fetching summary data:", error));
//   };

//   const updateSummaryData = (data, percentile) => {
//     if (!data || (!data.percentiles && !data.avgData)) {
//       setUpdatedData([]);
//       return;
//     }
//     let formattedData = [];
//     if (data.percentiles && data.percentiles[percentile]) {
//       const rawData = data.percentiles[percentile];
//       formattedData = Array.isArray(rawData) ? rawData : [rawData];
//     } else if (data.avgData) {
//       const rawData = data.avgData[0];
//       formattedData = rawData ? [rawData] : [];
//     }
//     setUpdatedData(formattedData);
//   };

//   const handleSelectedUrlsChange = (urls) => setSelectedPageUrls(urls);
//   const handleSelectedTransChange = (transaction) => setSelectedTransaction(transaction);
//   const handleSelectedPercentChange = (percent) => {
//     setSelectedPercent(percent);
//     updateSummaryData(summaryData, percent);
//   };

//   useEffect(() => {
//     if (runId && Array.isArray(runIdDetails)) {
//       const selectedItem = runIdDetails.find(item => item.runId === runId);
//       if (selectedItem && selectedItem.status) {
//         setStatus(selectedItem.status);
//       } else {
//         setStatus("");
//       }
//     }
//   }, [runId, runIdDetails]);

//   const onChangeRunId = (value) => {
//     setRunId(value);
//     uiBotLiveReportRunId.runId = value;
//   };

//   return (
//     <div className='live-dashboard-container'>
//       {/* Premium Unified Header Layer */}
//       <div className='live-dashboard-header'>
//         <div className="header-left-pane">
//           <div className="breadcrumb-wrapper">
//             <ProgramBreadcrumb onProgramChange={""} /> 
//             <RightOutlined className="separator-arrow" />
//           </div>
//           <h1 className="dashboard-main-title">UI Live Dashboard</h1>
//         </div>

//         <div className='header-actions-pane'>
//           {status === "InProgress" ? (
//             <div className="live-status-pill blinking">
//               <span className="live-dot">●</span> LIVE MONITORING
//             </div>
//           ) : (
//             status && <div className="status-static-tag">{status}</div>
//           )}

//           <div className="dropdown-selector-box">
//             <Select
//               className="premium-select"
//               dropdownClassName="premium-select-dropdown"
//               value={runId}
//               showSearch
//               placeholder="Select Run ID"
//               optionFilterProp="children"
//               onChange={onChangeRunId}
//               filterOption={(input, option) =>
//                 (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
//               }
//               options={runIdOption.map((row, idx) => ({
//                 key: idx,
//                 value: row.runId,
//                 label: `Run: ${row.runId}`,
//               }))}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Premium Redesigned Stats Row (image_c7ed3f style) */}
//       <div className='live-dashboard-stats-grid'>
//         {/* Card 1: Time */}
//         <div className="premium-metric-card color-purple">
//           <div className="metric-card-top">
//             <div className="metric-icon-box">
//               <ClockCircleOutlined />
//             </div>
//             <span className="metric-tag-pill">DURATION</span>
//           </div>
//           <div className="metric-card-body">
//             <span className="metric-label-mini">ELAPSED TIME</span>
//             <div className="metric-display-value">
//               {navSummarySpinner ? <Spin size="small" /> : (duration || "00:00:00")}
//             </div>
//           </div>
//         </div>

//         {/* Card 2: Hits */}
//         <div className="premium-metric-card color-blue">
//           <div className="metric-card-top">
//             <div className="metric-icon-box">
//               <ThunderboltOutlined />
//             </div>
//             <span className="metric-tag-pill">VOLUME</span>
//           </div>
//           <div className="metric-card-body">
//             <span className="metric-label-mini">TOTAL HITS</span>
//             <div className="metric-display-value">
//               {reportTotalCountSpinner ? <Spin size="small" /> : totalHits}
//             </div>
//           </div>
//         </div>

//         {/* Card 3: Pass */}
//         <div className="premium-metric-card color-green">
//           <div className="metric-card-top">
//             <div className="metric-icon-box">
//               <CheckCircleOutlined />
//             </div>
//             <span className="metric-tag-pill">STABLE</span>
//           </div>
//           <div className="metric-card-body">
//             <span className="metric-label-mini">PASS COUNT</span>
//             <div className="metric-display-value">
//               {reportTotalCountSpinner ? <Spin size="small" /> : passCount}
//             </div>
//           </div>
//         </div>

//         {/* Card 4: Fail */}
//         <div className="premium-metric-card color-gold">
//           <div className="metric-card-top">
//             <div className="metric-icon-box">
//               <CloseCircleOutlined />
//             </div>
//             <span className="metric-tag-pill">CRITICAL</span>
//           </div>
//           <div className="metric-card-body">
//             <span className="metric-label-mini">FAIL COUNT</span>
//             <div className="metric-display-value error-text">
//               {reportTotalCountSpinner ? <Spin size="small" /> : failCount}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Body Section */}
//       <div className='live-dashboard-body-content'>
//         <div className='table-card-container'>
//           <Spin spinning={navSummarySpinner}>
//             <ClientSideTableCard
//               className="premium-report-table"
//               columns={UI_LIVE_PAGE_NAV_COLUMNS(navExpanded, setNavExpanded, ueExpanded, setUeExpanded, statusExpanded, setStatusExpanded, expandedRowKeys, setExpandedRowKeys, dataSource)}
//               dataSource={dataSource?.map(row => {
//                 const transactionResults = calculateTransactionResults([row]);
//                 return {
//                   ...row,
//                   children: row.children?.map(({ cumulativeLayoutShift, pageUrl, ...rest }) => {
//                     const transactionData = transactionResults.find(t => t.transactionName === row.transactionName);
//                     const pageData = transactionData?.pageUrls.find(p => p.pageUrl === pageUrl);
//                     return {
//                       ...rest,
//                       transactionName: pageUrl,
//                       cumulativeLayoutShift: (cumulativeLayoutShift)?.toFixed(3),
//                       passCount: pageData?.passCount || 0,
//                       failCount: pageData?.failCount || 0,
//                       total: pageData?.totalHits || 0,
//                     };
//                   }),
//                 };
//               })}
//               expandable={{
//                 expandedRowKeys,
//                 onExpandedRowsChange: setExpandedRowKeys,
//               }}
//               scroll={{ x: "100%", y: "calc(45vh - 50px)" }}
//             />
//           </Spin>
//         </div>

//         {/* Percentile Graphs Grid section */}
//         <div className="percentile-analytics-section">
//           <div className='analytics-filter-header'>
//              <FilterComponent
//                transactions={dataSource}
//                onSelectedUrlsChange={handleSelectedUrlsChange}
//                onSeletedTransactionChange={handleSelectedTransChange}
//                onPercentageChange={handleSelectedPercentChange}
//              />
//           </div>

//           {Array.isArray(updatedData) && updatedData.length > 0 && (
//             <div className='analytics-visual-grid'> 
//               <div className='donut-chart-box-card'>
//                  <DonutChart 
//                    fcpValue={updatedData?.map(item => item.fcp.toFixed(2))}
//                    tbtValue={updatedData?.map(item => item.tbt ? item.tbt?.toFixed(2) : "0.0")}
//                    siValue={updatedData?.map(item => item.si ? item.si?.toFixed(2) : "0.0")}
//                    clsValue={updatedData?.map(item => item.cls ? item.cls.toFixed(2) :"0.0")}
//                    psValue={updatedData?.map(item => (item.ps * 100).toFixed(1))}
//                    lcpValue={updatedData?.map(item => item.lcp.toFixed(2))}
//                  />
//               </div>
//               <div className='bar-chart-box-card'>
//                 <PerformanceChart 
//                   dnslt={updatedData.map(item => item.dnslt.toFixed(2))}
//                   ct={updatedData.map(item => item.ct.toFixed(2))}
//                   rpt={updatedData.map(item => item.rpt.toFixed(2))}
//                   spt={updatedData.map(item => item.spt.toFixed(2))}
//                   rt={updatedData.map(item => item.rt.toFixed(2))}
//                   bt={updatedData.map(item => item.bt.toFixed(2))}
//                   dmit={updatedData.map(item => item.dmit.toFixed(2))}
//                   dmclt={updatedData.map(item => item.dmclt.toFixed(2))}
//                   dmpt={updatedData.map(item => item.dmpt.toFixed(2))}
//                   tct={updatedData.map(item => item.tct.toFixed(2))}
//                   pld={updatedData.map(item => item.pld.toFixed(2))}
//                 />
//               </div>
//             </div>
//           )}
//         </div>
      
//         {/* Real-time continuous monitoring layout component */}
//         <div className="live-graphs-row-container">
//            <UiReportDashboardGraphs status={status} runId={runId} selectedPageUrls={selectedPageUrls} selectedTransaction={selectedTransaction} />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default UiLiveDashboard;

// "use client";

// import React, { useEffect, useState, useRef, FC } from "react";
// import "./live-dashboard.css";
// import { Pause, Square } from "lucide-react";
// import axios from "axios";
// import moment from "moment";
// import { Select } from "antd";
// import { RightOutlined } from "@ant-design/icons";

// import { END_POINTS } from "@/constants/EndPoints"; // Apne path ke hisab se adjust kar sakte ho
// import { getProjectId } from "@/lib/auth"; // Apne path ke hisab se adjust kar sakte ho
// import { uiBotLiveReportRunId } from "@/constants/constant";

// // Dynamic Summary Card and Progress Bar
// // import SummaryReportsCard from "../../summary-reports/summary-reports-common/summary-cards/summary-report-cards";
// // import ExecutionProgressBar from "../../dashboardCommon/progress-bar";

// // Table, Filters and Charts
// // import ClientSideTableCard from "../../performance-bot-common/performance-bot-common-table";
// // import FilterComponent from "../../performance-bot-common/perf-common-trans-url-filter";
// // import UiReportDashboardGraphs from "../../ui-report-dashboard/ui-report-dashboard-common.js/ui-report-dashboard-graphs";
// // import DonutChart from "../../ui-report-dashboard/ui-report-dashboard-common.js/perf-report-donut-chart";
// // import { PerformanceChart } from "../../dashboard-commom-utility/dashboard-common-utility";
// import { UI_LIVE_PAGE_NAV_COLUMNS } from "../ui-live-dashboard-common/ui-report-dashboard-contstants/ui-report-dashboard-table-columns-constants";
// import SummaryReportsCard from "@/app/dashboards/summary-reports/summary-reports-common/summary-cards/summary-report-cards";

// /* =========================================================
//    ✅ FORMATTERS
//    ========================================================= */
// const formatNumber = (value: number | string): string => {
//   const num = Number(value);
//   if (isNaN(num)) return "0";

//   if (num >= 1_000_000_000) {
//     return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
//   }
//   if (num >= 1_000_000) {
//     return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
//   }
//   if (num >= 1000) {
//     return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
//   }
//   return num.toString();
// };

// /* =========================================================
//    TYPES & INTERFACES
//    ========================================================= */
// interface RunItemDetail {
//   runId: string;
//   name?: string;
//   status?: string;
//   scriptType?: string;
//   startTime?: number | string;
//   [key: string]: any;
// }

// interface PageChild {
//   pageUrl: string;
//   status: "PASS" | "FAIL" | string;
//   noOfHits?: number;
//   timeStamp?: string | number;
//   cumulativeLayoutShift?: number;
//   [key: string]: any;
// }

// interface DataSourceRow {
//   transactionName: string;
//   children?: PageChild[];
//   [key: string]: any;
// }

// interface PageStats {
//   passCount: number;
//   failCount: number;
//   totalHits: number;
//   hasFail: boolean;
// }

// interface CalculatedTransactionResult {
//   transactionName: string;
//   pageUrls: {
//     pageUrl: string;
//     passCount: number;
//     failCount: number;
//     totalHits: number;
//   }[];
// }

// interface UpdatedDataItem {
//   fcp?: number;
//   tbt?: number;
//   si?: number;
//   cls?: number;
//   ps?: number;
//   lcp?: number;
//   dnslt?: number;
//   ct?: number;
//   rpt?: number;
//   spt?: number;
//   rt?: number;
//   bt?: number;
//   dmit?: number;
//   dmclt?: number;
//   dmpt?: number;
//   tct?: number;
//   pld?: number;
//   [key: string]: any;
// }

// /* =========================================================
//    MAIN COMPONENT: UiLiveDashboard
//    ========================================================= */
// const UiLiveDashboard: FC = () => {
//   /* =========================
//      STATES
//   ========================= */
//   const [projectId, setProjectId] = useState<string>(getProjectId());
//   const [runningTests, setRunningTests] = useState<RunItemDetail[]>([]);
//   const [runId, setRunId] = useState<string | undefined>();
//   const [status, setStatus] = useState<string>("");

//   // Table Expansion States
//   const [navExpanded, setNavExpanded] = useState<boolean>(false);
//   const [ueExpanded, setUeExpanded] = useState<boolean>(false);
//   const [statusExpanded, setStatusExpanded] = useState<boolean>(false);
//   const [expandedRowKeys, setExpandedRowKeys] = useState<any[]>([]);

//   // Analytics & Filtering States
//   const [selectedPageUrls, setSelectedPageUrls] = useState<string[]>([]);
//   const [selectedTransaction, setSelectedTransaction] = useState<any>();
//   const [selectedPercent, setSelectedPercent] = useState<any>();
//   const [dataSource, setDataSource] = useState<DataSourceRow[] | undefined>();
//   const [updatedData, setUpdatedData] = useState<UpdatedDataItem[]>([]);
//   const [summaryData, setSummaryData] = useState<any>();

//   // Metrics States
//   const [duration, setDuration] = useState<string>("00:00:00");
//   const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
//   const [totalHits, setTotalHits] = useState<number>(0);
//   const [passCount, setPassCount] = useState<number>(0);
//   const [failCount, setFailCount] = useState<number>(0);

//   // Spinners / Loading
//   const [isCardLoading, setIsCardLoading] = useState<boolean>(false);

//   /* =========================
//      REFS
//   ========================= */
//   const durationsRef = useRef<Record<string, number>>({});

//   /* =========================
//      PROJECT CHANGE LISTENER
//   ========================= */
//   useEffect(() => {
//     const handleProjectChange = () => setProjectId(getProjectId());
//     window.addEventListener("projectChanged", handleProjectChange);
//     return () => window.removeEventListener("projectChanged", handleProjectChange);
//   }, []);

//   /* =========================
//      DURATIONS SESSION STORAGE
//   ========================= */
//   useEffect(() => {
//     try {
//       durationsRef.current = JSON.parse(sessionStorage.getItem("runDurations") || "{}");
//     } catch (e) {
//       durationsRef.current = {};
//     }
//   }, [projectId]);

//   const getDurationByRunId = (targetRunId?: string) => {
//     if (!targetRunId) return 300;
//     return durationsRef.current[targetRunId] || 300;
//   };

//   const calculateProgress = (startTime?: number | string, currentRunId?: string) => {
//     if (!startTime || !currentRunId) return 0;
//     const startMs = typeof startTime === "number" ? startTime : new Date(startTime).getTime();
//     const durationSec = getDurationByRunId(currentRunId);
//     const elapsedSec = (Date.now() - startMs) / 1000;
//     return Math.min(Math.max((elapsedSec / durationSec) * 100, 0), 100);
//   };

//   /* =========================
//      FETCH ACTIVE RUNS
//   ========================= */
//   useEffect(() => {
//     if (!projectId) return;
//     getRunIdOptions();
//   }, [projectId]);

//   const getRunIdOptions = () => {
//     const url = END_POINTS.GET_ALL_PERF_TEST_SUMMARY_RUNS;
//     axios
//       .get(`${url}/${projectId}`)
//       .then((res) => {
//         const data: RunItemDetail[] = res?.data?.data ?? res?.data;

//         // InProgress aur UI_FLOW / PAGE_NAV runs filter kar rahe hain
//         const filteredRunning: RunItemDetail[] = Array.isArray(data)
//           ? data.filter(
//               (item) =>
//                 (item?.status === "InProgress" || item?.status?.toUpperCase() === "IN_PROGRESS") &&
//                 (item?.scriptType === "UI_FLOW" || item?.scriptType === "PAGE_NAV")
//             )
//           : [];

//         setRunningTests(filteredRunning);

//         // Agar specific run selected nahi h to pehla in-progress select kar lo
//         const initialRun = uiBotLiveReportRunId.runId || filteredRunning[0]?.runId;
//         if (initialRun) {
//           handleRunSelect(initialRun, filteredRunning);
//         }
//       })
//       .catch((error) => {
//         console.error("Error fetching run IDs:", error);
//       });
//   };

//   const handleRunSelect = (selectedId: string, testList = runningTests) => {
//     setIsCardLoading(true);
//     setRunId(selectedId);
//     uiBotLiveReportRunId.runId = selectedId;

//     const matchedItem = testList.find((item) => item.runId === selectedId);
//     if (matchedItem) {
//       setStatus(matchedItem.status || "InProgress");
//     } else {
//       setStatus("InProgress");
//     }
//   };

//   /* =========================
//      POLLING DATA FOR SELECTED RUN
//   ========================= */
//   useEffect(() => {
//     if (!runId) return;

//     const fetchAllData = () => {
//       getAllreportResult();
//       getHits();
//     };

//     fetchAllData();
//     const intervalId = setInterval(fetchAllData, 30000);

//     return () => clearInterval(intervalId);
//   }, [runId]);

//   useEffect(() => {
//     if (selectedPageUrls?.length > 0 && runId) {
//       getSummaryData();
//     }
//   }, [runId, selectedPageUrls]);

//   /* =========================
//      CALCULATE TRANSACTION RESULTS
//   ========================= */
//   const calculateTransactionResults = (data: DataSourceRow[]): CalculatedTransactionResult[] => {
//     const transactionMap = new Map<string, { pageUrls: Record<string, PageStats> }>();

//     data.forEach((row) => {
//       const { transactionName, children } = row;
//       if (!children || !Array.isArray(children)) return;

//       children.forEach(({ pageUrl, status: itemStatus }) => {
//         if (!transactionMap.has(transactionName)) {
//           transactionMap.set(transactionName, { pageUrls: {} });
//         }

//         const transactionData = transactionMap.get(transactionName)!;

//         if (!transactionData.pageUrls[pageUrl]) {
//           transactionData.pageUrls[pageUrl] = {
//             passCount: 0,
//             failCount: 0,
//             totalHits: 0,
//             hasFail: false,
//           };
//         }

//         const pageData = transactionData.pageUrls[pageUrl];

//         if (itemStatus === "PASS") {
//           if (!pageData.hasFail) {
//             pageData.passCount += 1;
//           }
//         } else if (itemStatus === "FAIL") {
//           pageData.failCount += 1;
//           pageData.hasFail = true;
//           pageData.passCount = 0;
//         }

//         pageData.totalHits = pageData.passCount + pageData.failCount;
//       });
//     });

//     return Array.from(transactionMap.entries()).map(([transactionName, data]) => ({
//       transactionName,
//       pageUrls: Object.entries(data.pageUrls).map(([pageUrl, stats]) => ({
//         pageUrl,
//         passCount: stats.passCount,
//         failCount: stats.failCount,
//         totalHits: stats.totalHits,
//       })),
//     }));
//   };

//   /* =========================
//      API CALLS
//   ========================= */
//   const getAllreportResult = (): void => {
//     const url = END_POINTS.PAGE_NAV_RESULT_GET_API;

//     axios
//       .get(`${url}/${runId}`)
//       .then((res) => {
//         const data: DataSourceRow[] = res.data.data;
//         setDataSource(data);

//         const timeStampValues = data
//           .flatMap((row) => row.children || [])
//           .map((item) => item.timeStamp)
//           .filter((timestamp): timestamp is string | number => !!timestamp);

//         if (timeStampValues.length === 0) return;

//         const dateObjects = timeStampValues.map((timestamp) => new Date(timestamp));
//         const earliest = new Date(Math.min(...dateObjects.map((d) => d.getTime())));
//         const latest = new Date(Math.max(...dateObjects.map((d) => d.getTime())));

//         const diffSeconds = Math.floor((latest.getTime() - earliest.getTime()) / 1000);
//         setElapsedSeconds(diffSeconds > 0 ? diffSeconds : 0);

//         const durations = moment.duration(moment(latest).diff(moment(earliest)));
//         const durationFormatted = [
//           String(durations.hours()).padStart(2, "0"),
//           String(durations.minutes()).padStart(2, "0"),
//           String(durations.seconds()).padStart(2, "0"),
//         ].join(":");

//         setDuration(durationFormatted);
//       })
//       .catch((err) => {
//         setDataSource([]);
//         console.error("API Error:", err);
//       });
//   };

//   const getHits = (): void => {
//     const url = `${END_POINTS.GET_HITS}/${runId}`;

//     axios
//       .get(url)
//       .then((res) => {
//         setIsCardLoading(false);
//         const data = res?.data;
//         if (Array.isArray(data)) {
//           const sumTotalHits = data.reduce((acc: number, row: any) => acc + (row.totalHits || 0), 0);
//           const sumPass = data.reduce((acc: number, row: any) => acc + (row.passCount || 0), 0);
//           const sumFail = data.reduce((acc: number, row: any) => acc + (row.failCount || 0), 0);

//           setTotalHits(sumTotalHits);
//           setPassCount(sumPass);
//           setFailCount(sumFail);
//         }
//       })
//       .catch((error) => {
//         setIsCardLoading(false);
//         console.error("Error fetching hits:", error);
//       });
//   };

//   const updateSummaryData = (data: any, percentile: any): void => {
//     if (!data || (!data.percentiles && !data.avgData)) {
//       setUpdatedData([]);
//       return;
//     }

//     let formattedData: UpdatedDataItem[] = [];

//     if (data.percentiles && data.percentiles[percentile]) {
//       const rawData = data.percentiles[percentile];
//       formattedData = Array.isArray(rawData) ? rawData : [rawData];
//     } else if (data.avgData) {
//       const rawData = data.avgData[0];
//       formattedData = rawData ? [rawData] : [];
//     } else {
//       formattedData = [];
//     }

//     setUpdatedData(formattedData);
//   };

//   const getSummaryData = (): void => {
//     const url = END_POINTS.GET_ALL_PERF_SUMMARY_RESULT_DATA;
//     const params = {
//       runId: runId,
//       selectedUrl: selectedPageUrls?.join(","),
//       selectedTransactions: Array.isArray(selectedTransaction)
//         ? selectedTransaction.join(",")
//         : selectedTransaction,
//     };

//     axios
//       .get(url, { params })
//       .then((res) => {
//         setSummaryData(res.data);
//         updateSummaryData(res.data, selectedPercent);
//       })
//       .catch((error) => {
//         console.error("Error fetching summary:", error);
//       });
//   };

//   /* =========================
//      CHANGE HANDLERS
//   ========================= */
//   const handleSelectedUrlsChange = (urls: string[]): void => setSelectedPageUrls(urls);
//   const handleSelectedTransChange = (transaction: any): void => setSelectedTransaction(transaction);
//   const handleSelectedPercentChange = (percent: any): void => {
//     setSelectedPercent(percent);
//     updateSummaryData(summaryData, percent);
//   };

//   const activeTest = runningTests.find((t) => t.runId === runId);

//   /* =========================
//      PASS / FAIL RATE CALCULATIONS
//   ========================= */
//   const evaluatedRequests = passCount + failCount;
//   const successPct =
//     evaluatedRequests === 0 ? 100 : Math.max(0, Math.min(100, (passCount / evaluatedRequests) * 100));
//   const successRateFormatted = successPct.toFixed(2).replace(/\.00$/, "");

//   const isStable = successPct >= 95 && failCount === 0;
//   const integrityColor = isStable ? "#528a2c" : "#ef4444";
//   const integrityBg = isStable ? "#eef5e9" : "#fff5f5";

//   return (
//     <div className="dashboard-container">
//       {/* =========================================================
//           1. SIDE PANEL (Active Runs Selection)
//          ========================================================= */}
//       <div className="side-panel">
//         <div className="console-card">
//           <h3 className="card-title">Active Tests ({runningTests.length})</h3>
//           <div className="active-tests-list">
//             {runningTests.length === 0 ? (
//               <div style={{ padding: "12px", color: "#64748b", fontSize: "13px" }}>
//                 No active runs found.
//               </div>
//             ) : (
//               runningTests.map((test) => {
//                 const progressVal = calculateProgress(test.startTime, test.runId);
//                 const isSelected = runId === test.runId;

//                 return (
//                   <div
//                     key={test.runId}
//                     onClick={() => handleRunSelect(test.runId)}
//                     className={`test-item ${isSelected ? "active-tab" : ""}`}
//                   >
//                     <div className="test-row header-row">
//                       <span className="test-name">{test.name || `Run #${test.runId}`}</span>
//                       <span className="running-badge">● Running</span>
//                     </div>

//                     <div className="test-row metrics-row">
//                       <div className="metric-box">🆔 #{test.runId}</div>
//                       <div className="metric-box">⚡ {test.scriptType || "UI_FLOW"}</div>
//                     </div>

//                     <div className="test-row progress-row">
//                       <span>Progress</span>
//                       <span className="progress-text">{progressVal.toFixed(0)}%</span>
//                     </div>

//                     <div className="custom-progress">
//                       <div
//                         className="progress-fill"
//                         style={{ width: `${progressVal.toFixed(0)}%` }}
//                       />
//                     </div>
//                   </div>
//                 );
//               })
//             )}
//           </div>
//         </div>
//       </div>

//       {/* =========================================================
//           2. MAIN CONTENT AREA
//          ========================================================= */}
//       <div className="main-content">
//         <div className="console-card">
//           {/* HEADER CONTROLS */}
//           <div className="execution-header">
//             <div className="header-left">
//               <h1 className="test-title">
//                 {activeTest?.name || (runId ? `UI Run #${runId}` : "No Active Run Selected")}
//               </h1>
//               {status === "InProgress" || status?.toUpperCase() === "IN_PROGRESS" ? (
//                 <div className="badge badge-running">
//                   <span className="blinking-dot">●</span> Running
//                 </div>
//               ) : (
//                 <div className="badge badge-live">
//                   <span>{status || "OFFLINE"}</span>
//                 </div>
//               )}
//             </div>

//             <div className="header-right">
//               <div className="badge badge-live">
//                 <span className="blinking-dot">●</span> Live
//               </div>

//               {/* Run Selector Dropdown */}
//               <Select
//                 className="styled-run-select"
//                 style={{ width: 170 }}
//                 value={runId}
//                 showSearch
//                 placeholder="Select Run ID"
//                 onChange={(val) => handleRunSelect(val)}
//                 options={runningTests.map((row) => ({
//                   value: row.runId,
//                   label: `Run #${row.runId}`,
//                 }))}
//               />

//               <div className="divider" />
//               <button className="action-btn" title="Pause">
//                 <Pause size={18} />
//               </button>
//               <button className="action-btn btn-stop" title="Stop">
//                 <Square size={18} />
//               </button>
//             </div>
//           </div>

//           {/* =========================================================
//               PASTEL SUMMARY CARDS (REFERENCE LOOK)
//              ========================================================= */}
//           <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
//             {/* Card 1: Time Elapsed */}
//             <SummaryReportsCard
//               width="25%"
//               title="Time Elapsed"
//               subtitle="Current test duration"
//               mainValue={duration || "00:00:00"}
//               iconName="Clock"
//               statusText="Active"
//               percentage={100}
//               color="#1890ff"
//               bgColor="#e6f7ff"
//               chartData={[20, 40, 35, 50, 70, 60, 90]}
//               spinning={isCardLoading}
//             />

//             {/* Card 2: Total Hits */}
//             <SummaryReportsCard
//               width="25%"
//               title="Total Hits"
//               subtitle="Accumulated request load"
//               mainValue={formatNumber(totalHits)}
//               iconName="Activity"
//               statusText="Monitoring"
//               percentage={85}
//               color="#722ed1"
//               bgColor="#f9f0ff"
//               chartData={[30, 40, 45, 50, 55, 65, 85]}
//               spinning={isCardLoading}
//             />

//             {/* Card 3: Passed Requests */}
//             <SummaryReportsCard
//               width="25%"
//               title="Passed Requests"
//               subtitle="Successful executions"
//               mainValue={formatNumber(passCount)}
//               iconName="CheckCircle"
//               statusText="Passed"
//               percentage={95}
//               color="#16a34a"
//               bgColor="#f0fdf4"
//               chartData={[40, 50, 60, 70, 80, 88, 95]}
//               spinning={isCardLoading}
//             />

//             {/* Card 4: Integrity & Success Rate */}
//             <SummaryReportsCard
//               width="25%"
//               title="INTEGRITY"
//               subtitle="Success Rate"
//               mainValue={`${successRateFormatted}%`}
//               secondaryValue={
//                 <div style={{ fontSize: "13px", display: "flex", gap: "8px", marginTop: "4px" }}>
//                   <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
//                     <span style={{ color: "#528a2c", fontWeight: 600 }}>● Pass:</span>
//                     <span>{formatNumber(passCount)}</span>
//                   </div>
//                   <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
//                     <span style={{ color: "#ef4444", fontWeight: 600 }}>● Fail:</span>
//                     <span>{formatNumber(failCount)}</span>
//                   </div>
//                 </div>
//               }
//               iconName="ShieldCheck"
//               statusText={isStable ? "Stable" : "Critical"}
//               percentage={Math.round(successPct)}
//               color={integrityColor}
//               bgColor={integrityBg}
//               chartData={[90, 95, 99, 100, 98, 99, Math.round(successPct)]}
//               spinning={isCardLoading}
//             />
//           </div>

//           {/* PROGRESS BAR */}
//           <ExecutionProgressBar
//             elapsedSeconds={elapsedSeconds}
//             totalSeconds={getDurationByRunId(runId)}
//           />
//         </div>

//         {/* =========================================================
//             3. TABLE SECTION
//            ========================================================= */}
//         <div className="console-card" style={{ marginTop: "16px" }}>
//           <ClientSideTableCard
//             className="styled-live-table"
//             columns={UI_LIVE_PAGE_NAV_COLUMNS(
//               navExpanded,
//               setNavExpanded,
//               ueExpanded,
//               setUeExpanded,
//               statusExpanded,
//               setStatusExpanded,
//               expandedRowKeys,
//               setExpandedRowKeys,
//               dataSource
//             )}
//             dataSource={dataSource?.map((row) => {
//               const transactionResults = calculateTransactionResults([row]);

//               return {
//                 ...row,
//                 children: row.children?.map(({ cumulativeLayoutShift, pageUrl, ...rest }) => {
//                   const transactionData = transactionResults.find(
//                     (t) => t.transactionName === row.transactionName
//                   );
//                   const pageData = transactionData?.pageUrls.find((p) => p.pageUrl === pageUrl);

//                   return {
//                     ...rest,
//                     transactionName: pageUrl,
//                     cumulativeLayoutShift: cumulativeLayoutShift?.toFixed(3),
//                     passCount: pageData?.passCount || 0,
//                     failCount: pageData?.failCount || 0,
//                     total: pageData?.totalHits || 0,
//                   };
//                 }),
//               };
//             })}
//             expandable={{
//               expandedRowKeys,
//               onExpandedRowsChange: (keys: any) => setExpandedRowKeys(keys),
//             }}
//             scroll={{ x: "100%", y: "400px" }}
//           />
//         </div>

//         {/* =========================================================
//             4. FILTERS & CHARTS (DONUT & PERFORMANCE)
//            ========================================================= */}
//         <div className="console-card" style={{ marginTop: "16px" }}>
//           <div className="filter-bar-header" style={{ marginBottom: "16px" }}>
//             <FilterComponent
//               transactions={dataSource}
//               onSelectedUrlsChange={handleSelectedUrlsChange}
//               onSeletedTransactionChange={handleSelectedTransChange}
//               onPercentageChange={handleSelectedPercentChange}
//             />
//           </div>

//           {Array.isArray(updatedData) && updatedData.length > 0 && (
//             <div
//               className="charts-split-view"
//               style={{
//                 display: "grid",
//                 gridTemplateColumns: "1fr 2fr",
//                 gap: "16px",
//                 marginTop: "16px",
//               }}
//             >
//               <div className="donut-chart-wrapper">
//                 <DonutChart
//                   fcpValue={updatedData?.map((item) => (item.fcp ? item.fcp.toFixed(2) : "0.00"))}
//                   tbtValue={updatedData?.map((item) => (item.tbt ? item.tbt.toFixed(2) : "0.00"))}
//                   siValue={updatedData?.map((item) => (item.si ? item.si.toFixed(2) : "0.00"))}
//                   clsValue={updatedData?.map((item) => (item.cls ? item.cls.toFixed(2) : "0.00"))}
//                   psValue={updatedData?.map((item) =>
//                     item.ps ? (item.ps * 100).toFixed(1) : "0.0"
//                   )}
//                   lcpValue={updatedData?.map((item) => (item.lcp ? item.lcp.toFixed(2) : "0.00"))}
//                 />
//               </div>
//               <div className="performance-chart-wrapper">
//                 <PerformanceChart
//                   dnslt={updatedData.map((item) => (item.dnslt ? item.dnslt.toFixed(2) : "0.00"))}
//                   ct={updatedData.map((item) => (item.ct ? item.ct.toFixed(2) : "0.00"))}
//                   rpt={updatedData.map((item) => (item.rpt ? item.rpt.toFixed(2) : "0.00"))}
//                   spt={updatedData.map((item) => (item.spt ? item.spt.toFixed(2) : "0.00"))}
//                   rt={updatedData.map((item) => (item.rt ? item.rt.toFixed(2) : "0.00"))}
//                   bt={updatedData.map((item) => (item.bt ? item.bt.toFixed(2) : "0.00"))}
//                   dmit={updatedData.map((item) => (item.dmit ? item.dmit.toFixed(2) : "0.00"))}
//                   dmclt={updatedData.map((item) => (item.dmclt ? item.dmclt.toFixed(2) : "0.00"))}
//                   dmpt={updatedData.map((item) => (item.dmpt ? item.dmpt.toFixed(2) : "0.00"))}
//                   tct={updatedData.map((item) => (item.tct ? item.tct.toFixed(2) : "0.00"))}
//                   pld={updatedData.map((item) => (item.pld ? item.pld.toFixed(2) : "0.00"))}
//                 />
//               </div>
//             </div>
//           )}
//         </div>

//         {/* =========================================================
//             5. UI LIVE MONITOR GRAPHS SECTION
//            ========================================================= */}
//         <div className="console-card" style={{ marginTop: "16px" }}>
//           <UiReportDashboardGraphs
//             status={status}
//             runId={runId}
//             selectedPageUrls={selectedPageUrls}
//             selectedTransaction={selectedTransaction}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// // export default UiLiveDashboard;

// "use client";

// import React, { useEffect, useState, useRef, FC } from "react";
// // import "./live-dashboard.css";
// import axios from "axios";
// import moment from "moment";

// import { END_POINTS } from "@/constants/EndPoints";
// import { getProjectId } from "@/lib/auth";
// // import { uiBotLiveReportRunId } from "@/constants/constant";

// // Modular Components Import
// // import { ActiveRunsSidebar } from "./components/ActiveRunsSidebar";
// // import { DashboardHeader } from "./components/DashboardHeader";
// // import { SummaryCardsGrid } from "./components/SummaryCardsGrid";
// // import { MetricsToggleTabs } from "./components/MetricsToggleTabs";

// // import ExecutionProgressBar from "../../dashboardCommon/progress-bar";
// // import ClientSideTableCard from "../../performance-bot-common/performance-bot-common-table";
// // import FilterComponent from "../../performance-bot-common/perf-common-trans-url-filter";
// // import DonutChart from "../../ui-report-dashboard/ui-report-dashboard-common.js/perf-report-donut-chart";
// // import { PerformanceChart } from "../../dashboard-commom-utility/dashboard-common-utility";
// import { getUiLivePageNavColumns, uiBotLiveReportRunId } from "../ui-live-dashboard-common/ui-report-dashboard-contstants/ui-report-dashboard-table-columns-constants";
// // import { MetricsToggleTabs } from "../ui-live-dashboard-common/MetricsToggleTabs";
// import ExecutionProgressBar from "@/app/dashboards/dashboardCommon/progress-bar";
// import { SummaryCardsGrid } from "../ui-live-dashboard-common/SummaryCardsGrid";
// import { DashboardHeader } from "../ui-live-dashboard-common/DashboardHeader";
// import { ActiveRunsSidebar } from "../ui-live-dashboard-common/ActiveRunsSidebar";
// import { DonutPerformanceCharts } from "../ui-live-dashboard-common/DonutPerformanceCharts";
// import { FilterBarComponent } from "../ui-live-dashboard-common/FilterBarComponent";
// import UiReportDashboardTable from "../ui-live-dashboard-common/ui-report-dashboard-table-common/ui-report-dashboard-common-table";
// import { UiReportDashboard } from "../ui-live-dashboard-common/MetricsToggleTabs";

// const formatNumber = (value: number | string): string => {
//   const num = Number(value);
//   if (isNaN(num)) return "0";
//   if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
//   if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
//   if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
//   return num.toString();
// };

// const UiLiveDashboardContainer: FC = () => {
//   const [projectId, setProjectId] = useState<string>(getProjectId() || "");
//   const [runningTests, setRunningTests] = useState<any[]>([]);
//   const [runId, setRunId] = useState<string | undefined>();
//   const [status, setStatus] = useState<string>("");

//   // Table Expansion States
//   const [navExpanded, setNavExpanded] = useState<boolean>(false);
//   const [ueExpanded, setUeExpanded] = useState<boolean>(false);
//   const [statusExpanded, setStatusExpanded] = useState<boolean>(false);
//   const [expandedRowKeys, setExpandedRowKeys] = useState<any[]>([]);

//   // Analytics & Filtering States
//   const [selectedPageUrls, setSelectedPageUrls] = useState<string[]>([]);
//   const [selectedTransaction, setSelectedTransaction] = useState<any>();
//   const [selectedPercent, setSelectedPercent] = useState<any>();
//   const [dataSource, setDataSource] = useState<any[] | undefined>();
//   const [updatedData, setUpdatedData] = useState<any[]>([]);
//   const [summaryData, setSummaryData] = useState<any>();

//   // Metrics States
//   const [duration, setDuration] = useState<string>("00:00:00");
//   const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
//   const [totalHits, setTotalHits] = useState<number>(0);
//   const [passCount, setPassCount] = useState<number>(0);
//   const [failCount, setFailCount] = useState<number>(0);
//   const [isCardLoading, setIsCardLoading] = useState<boolean>(false);

//   const durationsRef = useRef<Record<string, number>>({});

//   useEffect(() => {
//     const handleProjectChange = () => setProjectId(getProjectId() || "");
//     window.addEventListener("projectChanged", handleProjectChange);
//     return () => window.removeEventListener("projectChanged", handleProjectChange);
//   }, []);

//   const calculateProgress = (startTime?: number | string, currentRunId?: string) => {
//     if (!startTime || !currentRunId) return 0;
//     const startMs = typeof startTime === "number" ? startTime : new Date(startTime).getTime();
//     const durationSec = durationsRef.current[currentRunId] || 300;
//     const elapsedSec = (Date.now() - startMs) / 1000;
//     return Math.min(Math.max((elapsedSec / durationSec) * 100, 0), 100);
//   };

//   useEffect(() => {
//     if (!projectId) return;
//     axios.get(`${END_POINTS.GET_ALL_PERF_TEST_SUMMARY_RUNS}/${projectId}`).then((res) => {
//       const data = res?.data?.data ?? res?.data;
//       const filteredRunning = Array.isArray(data)
//         ? data.filter(
//             (item) =>
//               (item?.status === "InProgress" || item?.status?.toUpperCase() === "IN_PROGRESS") &&
//               (item?.scriptType === "UI_FLOW" || item?.scriptType === "PAGE_NAV")
//           )
//         : [];

//       setRunningTests(filteredRunning);
//       const initialRun = uiBotLiveReportRunId.runId || filteredRunning[0]?.runId;
//       if (initialRun) handleRunSelect(initialRun, filteredRunning);
//     });
//   }, [projectId]);

//   const handleRunSelect = (selectedId: string, testList = runningTests) => {
//     setIsCardLoading(true);
//     setRunId(selectedId);
//     uiBotLiveReportRunId.runId = selectedId;
//     const matchedItem = testList.find((item) => item.runId === selectedId);
//     setStatus(matchedItem?.status || "InProgress");
//   };

//   useEffect(() => {
//     if (!runId) return;
//     const fetchAllData = () => {
//       axios.get(`${END_POINTS.PAGE_NAV_RESULT_GET_API}/${runId}`).then((res) => {
//         setDataSource(res.data.data);
//       });
//       axios.get(`${END_POINTS.GET_HITS}/${runId}`).then((res) => {
//         setIsCardLoading(false);
//         if (Array.isArray(res.data)) {
//           setTotalHits(res.data.reduce((a, b) => a + (b.totalHits || 0), 0));
//           setPassCount(res.data.reduce((a, b) => a + (b.passCount || 0), 0));
//           setFailCount(res.data.reduce((a, b) => a + (b.failCount || 0), 0));
//         }
//       });
//     };

//     fetchAllData();
//     const intervalId = setInterval(fetchAllData, 30000);
//     return () => clearInterval(intervalId);
//   }, [runId]);

//   const activeTest = runningTests.find((t) => t.runId === runId);

//   return (
//     <div className="dashboard-container">
//       {/* 1. Left Side Panel Component */}
//       <ActiveRunsSidebar
//         runningTests={runningTests}
//         selectedRunId={runId}
//         onSelectRun={(selectedId) => handleRunSelect(selectedId)}
//         calculateProgress={calculateProgress}
//       />

//       {/* 2. Main Dashboard Area */}
//       <div className="main-content">
//         <div className="console-card">
//           <DashboardHeader
//             testName={activeTest?.name}
//             runId={runId}
//             status={status}
//           />

//           {/* KPI Summary Cards Component */}
//           <SummaryCardsGrid
//             duration={duration}
//             totalHits={totalHits}
//             passCount={passCount}
//             failCount={failCount}
//             isLoading={isCardLoading}
//             formatNumber={formatNumber}
//           />

//           <ExecutionProgressBar
//             elapsedSeconds={elapsedSeconds}
//             totalSeconds={durationsRef.current[runId || ""] || 300}
//           />
//         </div>

//         {/* Table Component */}
//         <div className="console-card" style={{ marginTop: "16px" }}>
//         <UiReportDashboardTable
//     title="Page Navigation & Transaction Details"
//     className="script-view-table-card"
//     dataSource={dataSource || []} // 👈 Fallback empty array added
//     rowKey="key"
//     columns={getUiLivePageNavColumns({
//       navExpanded,
//       setNavExpanded,
//       ueExpanded,
//       setUeExpanded,
//       statusExpanded,
//       setStatusExpanded,
//       expandedRowKeys,
//       setExpandedRowKeys,
//       dataSource: dataSource || [], // 👈 Here also
//     })}
//     expandable={{
//       expandedRowKeys,
//       onExpandedRowsChange: (keys: any) => setExpandedRowKeys(keys),
//     }}
//     pagination={{ pageSize: 5, showSizeChanger: false }}
//     scroll={{ x: "max-content" }}
//     height={50}
//   />
//         </div>

//         {/* Filters & Charts Component */}
//         <div className="console-card" style={{ marginTop: "16px" }}>
//           <FilterBarComponent
//             transactions={dataSource}
//             onSelectedUrlsChange={(urls) => setSelectedPageUrls(urls)}
//             onSeletedTransactionChange={(t) => setSelectedTransaction(t)}
//             onPercentageChange={(p) => setSelectedPercent(p)}
//           />

//           {/* {updatedData.length > 0 && (
//             <div className="charts-split-view" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "16px", marginTop: "16px" }}>
//               <DonutPerformanceCharts />
//               <DonutPerformanceCharts />
//             </div>
//           )} */}
//         </div>

//         {/* 3. Metrics & Graphs Component (Cards vs Graphs Switcher) */}
//         <div className="console-card" style={{ marginTop: "16px" }}>
//           <UiReportDashboard
//             status={status}
//             runId={runId}
//             selectedPageUrls={selectedPageUrls}
//             selectedTransaction={selectedTransaction}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UiLiveDashboardContainer;

"use client";

import React, { useEffect, useState, useRef, FC } from "react";
import axios from "axios";
import moment from "moment";

import { END_POINTS } from "@/constants/EndPoints";
import { getProjectId } from "@/lib/auth";

import { getUiLivePageNavColumns, uiBotLiveReportRunId } from "../ui-live-dashboard-common/ui-report-dashboard-contstants/ui-report-dashboard-table-columns-constants";
import ExecutionProgressBar from "@/app/dashboards/dashboardCommon/progress-bar";
import { SummaryCardsGrid } from "../ui-live-dashboard-common/SummaryCardsGrid";
import { DashboardHeader } from "../ui-live-dashboard-common/DashboardHeader";
import { ActiveRunsSidebar } from "../ui-live-dashboard-common/ActiveRunsSidebar";
import { DonutPerformanceCharts } from "../ui-live-dashboard-common/DonutPerformanceCharts";
import { FilterBarComponent } from "../ui-live-dashboard-common/FilterBarComponent";
import UiReportDashboardTable from "../ui-live-dashboard-common/ui-report-dashboard-table-common/ui-report-dashboard-common-table";
import { UiReportDashboard } from "../ui-live-dashboard-common/MetricsToggleTabs";

import "./live-dashboard.css";

const formatNumber = (value: number | string): string => {
  const num = Number(value);
  if (isNaN(num)) return "0";
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return num.toString();
};

const UiLiveDashboardContainer: FC = () => {
  const [projectId, setProjectId] = useState<string>(getProjectId() || "");
  const [runningTests, setRunningTests] = useState<any[]>([]);
  const [runId, setRunId] = useState<string | undefined>();
  const [status, setStatus] = useState<string>("");

  // Table Expansion States
  const [navExpanded, setNavExpanded] = useState<boolean>(false);
  const [ueExpanded, setUeExpanded] = useState<boolean>(false);
  const [statusExpanded, setStatusExpanded] = useState<boolean>(false);
  const [expandedRowKeys, setExpandedRowKeys] = useState<any[]>([]);

  // Analytics & Filtering States
  const [selectedPageUrls, setSelectedPageUrls] = useState<string[]>([]);
  const [selectedTransaction, setSelectedTransaction] = useState<any>();
  const [selectedPercent, setSelectedPercent] = useState<any>();
  const [dataSource, setDataSource] = useState<any[] | undefined>();
  const [updatedData, setUpdatedData] = useState<any[]>([]);
  const [summaryData, setSummaryData] = useState<any>();

  // Metrics States
  const [duration, setDuration] = useState<string>("00:00:00");
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [totalHits, setTotalHits] = useState<number>(0);
  const [passCount, setPassCount] = useState<number>(0);
  const [failCount, setFailCount] = useState<number>(0);
  const [isCardLoading, setIsCardLoading] = useState<boolean>(false);

  const durationsRef = useRef<Record<string, number>>({});

  useEffect(() => {
    const handleProjectChange = () => setProjectId(getProjectId() || "");
    window.addEventListener("projectChanged", handleProjectChange);
    return () => window.removeEventListener("projectChanged", handleProjectChange);
  }, []);

  const calculateProgress = (startTime?: number | string, currentRunId?: string) => {
    if (!startTime || !currentRunId) return 0;
    const startMs = typeof startTime === "number" ? startTime : new Date(startTime).getTime();
    const durationSec = durationsRef.current[currentRunId] || 300;
    const elapsedSec = (Date.now() - startMs) / 1000;
    return Math.min(Math.max((elapsedSec / durationSec) * 100, 0), 100);
  };

  useEffect(() => {
    if (!projectId) return;
    axios.get(`${END_POINTS.GET_ALL_PERF_TEST_SUMMARY_RUNS}/${projectId}`).then((res) => {
      const data = res?.data?.data ?? res?.data;
      const filteredRunning = Array.isArray(data)
        ? data.filter(
            (item) =>
              (item?.status === "InProgress" || item?.status?.toUpperCase() === "IN_PROGRESS") &&
              (item?.scriptType === "UI_FLOW" || item?.scriptType === "PAGE_NAV")
          )
        : [];

      setRunningTests(filteredRunning);
      const initialRun = uiBotLiveReportRunId.runId || filteredRunning[0]?.runId;
      if (initialRun) handleRunSelect(initialRun, filteredRunning);
    });
  }, [projectId]);
  
//   useEffect(() => {
//   if (!projectId) return;

//   axios.get(`${END_POINTS.GET_ALL_PERF_TEST_SUMMARY_RUNS}/${projectId}`).then((res) => {
//     // Array Extract karna
//     const data = res?.data?.data ?? res?.data;
//     const testList = Array.isArray(data) ? data : [];

//     // Bina kisi filter ke direct state me save
//     setRunningTests(testList);

//     // Initial run select logic
//     const initialRun = uiBotLiveReportRunId.runId || testList[0]?.runId;
//     if (initialRun) {
//       handleRunSelect(initialRun, testList);
//     }
//   });
// }, [projectId]);

  const handleRunSelect = (selectedId: string, testList = runningTests) => {
    setIsCardLoading(true);
    setRunId(selectedId);
    uiBotLiveReportRunId.runId = selectedId;
    const matchedItem = testList.find((item) => item.runId === selectedId);
    setStatus(matchedItem?.status || "InProgress");
  };

  useEffect(() => {
    if (!runId) return;
    const fetchAllData = () => {
      axios.get(`${END_POINTS.PAGE_NAV_RESULT_GET_API}/${runId}`).then((res) => {
        const data = res.data.data || [];
        setDataSource(res.data.data);
        const timestamps = data
    .flatMap((row: any) => row.children || [])
    .map((item: any) => item.timeStamp)
    .filter(Boolean);

  if (!timestamps.length) {
    setDuration("00:00:00");
    return;
  }

  const times = timestamps
    .map((ts: any) => new Date(ts).getTime())
    .filter((t: number) => !isNaN(t));

  if (!times.length) {
    setDuration("00:00:00");
    return;
  }

  const start = Math.min(...times);
  const end = Math.max(...times);

  const diff = end - start;

  const duration = moment.duration(diff);

  const formatted = [
    String(Math.floor(duration.asHours())).padStart(2, "0"),
    String(duration.minutes()).padStart(2, "0"),
    String(duration.seconds()).padStart(2, "0"),
  ].join(":");

  setDuration(formatted);
});
      axios.get(`${END_POINTS.GET_HITS}/${runId}`).then((res) => {
        setIsCardLoading(false);
        if (Array.isArray(res.data)) {
          setTotalHits(res.data.reduce((a, b) => a + (b.totalHits || 0), 0));
          setPassCount(res.data.reduce((a, b) => a + (b.passCount || 0), 0));
          setFailCount(res.data.reduce((a, b) => a + (b.failCount || 0), 0));
        }
      });
    };

    fetchAllData();
    const intervalId = setInterval(fetchAllData, 30000);
    return () => clearInterval(intervalId);
  }, [runId]);

  const activeTest = runningTests.find((t) => t.runId === runId);

  return (
    <div className="client-dashboard-root">
      {/* 1. Sidebar Section */}
      <aside className="client-sidebar-wrapper">
        <ActiveRunsSidebar
          runningTests={runningTests}
          selectedRunId={runId}
          onSelectRun={(selectedId) => handleRunSelect(selectedId)}
          calculateProgress={calculateProgress}
        />
      </aside>

      {/* 2. Main Workspace */}
      <main className="client-main-workspace">
        {/* <div style={{height:"2000px" , background:"red"}}></div> */}
        <section className="client-card-panel">
          <DashboardHeader
            testName={activeTest?.name}
            runId={runId}
            status={status}
          />

          <SummaryCardsGrid
            duration={duration}
            totalHits={totalHits}
            passCount={passCount}
            failCount={failCount}
            isLoading={isCardLoading}
            formatNumber={formatNumber}
          />

          <ExecutionProgressBar
            elapsedSeconds={elapsedSeconds}
            totalSeconds={durationsRef.current[runId || ""] || 300}
          />
        </section>

        {/* Table Section */}
        <section className="client-card-panel">
          <UiReportDashboardTable
            title="Page Navigation & Transaction Details"
            className="client-dashboard-table"
            dataSource={dataSource || []}
            rowKey="key"
            columns={getUiLivePageNavColumns({
              navExpanded,
              setNavExpanded,
              ueExpanded,
              setUeExpanded,
              statusExpanded,
              setStatusExpanded,
              expandedRowKeys,
              setExpandedRowKeys,
              dataSource: dataSource || [],
            })}
            expandable={{
              expandedRowKeys,
              onExpandedRowsChange: (keys: any) => setExpandedRowKeys(keys),
            }}
            pagination={{ pageSize: 5, showSizeChanger: false }}
            scroll={{ x: "max-content" }}
            height={50}
          />
        </section>

        {/* Filters Section */}
        <section className="client-card-panel">
          <FilterBarComponent
            transactions={dataSource}
            onSelectedUrlsChange={(urls) => setSelectedPageUrls(urls)}
            onSeletedTransactionChange={(t) => setSelectedTransaction(t)}
            onPercentageChange={(p) => setSelectedPercent(p)}
          />
        </section>

        {/* Metrics Section */}
        <section className="client-card-panel">
          <UiReportDashboard
            status={status}
            runId={runId}
            selectedPageUrls={selectedPageUrls}
            selectedTransaction={selectedTransaction}
            selectedPercent={selectedPercent}
          />
        </section>
      </main>
    </div>
  );
};

export default UiLiveDashboardContainer;