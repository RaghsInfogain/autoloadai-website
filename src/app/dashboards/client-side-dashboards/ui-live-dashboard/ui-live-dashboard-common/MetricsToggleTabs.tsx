// "use client";

// import React, { useState, useEffect, useCallback, FC, useMemo } from "react";
// import axios from "axios";
// import { Tabs, Segmented, Tooltip } from "antd";
// import { BarChartOutlined, AppstoreOutlined, FilterOutlined, ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

// import { END_POINTS } from "@/constants/EndPoints";
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from "@/constants/graph-utils";

// import { UemSection } from "./UemSection";
// import { RumSection } from "./RumSection";

// import "./MetricsToggleTabs.css";

// interface MetricSnapshot {
//   title: string;
//   value: string | number;
//   changePercent?: number;
//   snapshotId?: string;
// }

// interface UiReportDashboardProps {
//   status?: string;
//   runId?: string;
//   selectedPageUrls?: string[];
//   selectedTransaction?: any;
//   summaryData?: {
//     lcpRatio?: number;
//     fidRatio?: number;
//     clsRatio?: number;
//     waterfallTimings?: { dns: number; connect: number; ssl: number; ttfb: number; download: number };
//     uemMetricsList?: MetricSnapshot[];
//     rumMetricsList?: MetricSnapshot[];
//   };
// }

// const initialGraphState = { series: [], categories: [], width: [], yAxis: [], table: [] };

// export const UiReportDashboard: FC<UiReportDashboardProps> = ({
//   status,
//   runId,
//   selectedPageUrls,
//   selectedTransaction,
//   summaryData,
// }) => {
//   const [viewMode, setViewMode] = useState<"overview" | "graphs">("overview");
//   const [activeTabKey, setActiveTabKey] = useState<string>("1");
//   const [hasGraphTabBeenOpened, setHasGraphTabBeenOpened] = useState<boolean>(false);

//   // Dynamic Graph States
//   const [graphData, setGraphData] = useState({
//     performanceScore: initialGraphState,
//     fcp: initialGraphState,
//     lcp: initialGraphState,
//     tbt: initialGraphState,
//     si: initialGraphState,
//     cls: initialGraphState,
//     fullPageLoadTime: initialGraphState,
//     fullPageLoadTiming: initialGraphState,
//     fullPageLoadOverTime: initialGraphState,
//     plwpltByTransactions: initialGraphState,
//     eltByTransactions: initialGraphState,
//   });

//   const [spinners, setSpinners] = useState<Record<string, boolean>>({});

//   const setSpinner = (key: string, isLoading: boolean) => {
//     setSpinners((prev) => ({ ...prev, [key]: isLoading }));
//   };

//   const setGraph = (key: string, data: any) => {
//     setGraphData((prev) => ({ ...prev, [key]: data }));
//   };

//   const extractLatestVal = (graphObj: any) => {
//     const dataArr = graphObj?.series?.[0]?.data;
//     if (!dataArr || dataArr.length === 0) return 0;
//     return dataArr[dataArr.length - 1];
//   };

//   // 1. Dynamic UEM Cards Calculation
//   const dynamicUemCards = useMemo(() => {
//     if (summaryData?.uemMetricsList && summaryData.uemMetricsList.length > 0) {
//       return summaryData.uemMetricsList;
//     }

//     return [
//       { title: "Performance Score", value: `${extractLatestVal(graphData.performanceScore)}%`, changePercent: 5, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//       { title: "First Contentful Paint", value: `${extractLatestVal(graphData.fcp)}s`, changePercent: -2, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//       { title: "Largest Contentful Paint", value: `${extractLatestVal(graphData.lcp)}s`, changePercent: 12, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//       { title: "Total Blocking Time", value: `${extractLatestVal(graphData.tbt)}ms`, changePercent: 0, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//       { title: "Speed Index", value: `${extractLatestVal(graphData.si)}s`, changePercent: 1, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//       { title: "CLS Score", value: extractLatestVal(graphData.cls), changePercent: 0, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//     ];
//   }, [summaryData, graphData, runId]);

//   // 2. Dynamic RUM Cards Calculation (Ab RUM ke liye alag cards banenge)
//   const dynamicRumCards = useMemo(() => {
//     if (summaryData?.rumMetricsList && summaryData.rumMetricsList.length > 0) {
//       return summaryData.rumMetricsList;
//     }

//     return [
//       { title: "Full Page Load Time", value: `${extractLatestVal(graphData.fullPageLoadTime)}s`, changePercent: -4, snapshotId: runId ? `RUM-${runId.slice(-4)}` : "N/A" },
//       { title: "Page Load Timing Breakdown", value: `${extractLatestVal(graphData.fullPageLoadTiming)}ms`, changePercent: 3, snapshotId: runId ? `RUM-${runId.slice(-4)}` : "N/A" },
//       { title: "Page Load Over Time", value: `${extractLatestVal(graphData.fullPageLoadOverTime)}s`, changePercent: 1, snapshotId: runId ? `RUM-${runId.slice(-4)}` : "N/A" },
//       { title: "Transaction Load Time", value: `${extractLatestVal(graphData.plwpltByTransactions)}s`, changePercent: -1, snapshotId: runId ? `RUM-${runId.slice(-4)}` : "N/A" },
//       { title: "Element Load Time", value: `${extractLatestVal(graphData.eltByTransactions)}ms`, changePercent: 2, snapshotId: runId ? `RUM-${runId.slice(-4)}` : "N/A" },
//     ];
//   }, [summaryData, graphData, runId]);

//   // Donut Angles Calculation
//   const donutStyle = useMemo(() => {
//     const lcp = summaryData?.lcpRatio ?? 45;
//     const fid = summaryData?.fidRatio ?? 25;
//     const cls = summaryData?.clsRatio ?? 30;

//     const stop1 = lcp;
//     const stop2 = lcp + fid;

//     return {
//       background: `conic-gradient(#4338ca 0% ${stop1}%, #10b981 ${stop1}% ${stop2}%, #818cf8 ${stop2}% 100%)`,
//     };
//   }, [summaryData]);

//   // Waterfall Bars Calculation
//   const waterfallBars = useMemo(() => {
//     const defaultTimings = { dns: 20, connect: 30, ssl: 25, ttfb: 80, download: 45 };
//     const t = summaryData?.waterfallTimings || defaultTimings;
//     const total = t.dns + t.connect + t.ssl + t.ttfb + t.download || 1;

//     let accumulated = 0;
//     const calcRow = (label: string, val: number) => {
//       const widthPct = Math.max((val / total) * 100, 5);
//       const marginPct = (accumulated / total) * 100;
//       accumulated += val;
//       return { label, width: `${widthPct.toFixed(1)}%`, marginLeft: `${marginPct.toFixed(1)}%` };
//     };

//     return [
//       calcRow("DNS", t.dns),
//       calcRow("Connect", t.connect),
//       calcRow("SSL", t.ssl),
//       calcRow("TTFB", t.ttfb),
//       calcRow("Download", t.download),
//     ];
//   }, [summaryData]);

//   // Lazy API Handler
//   const fetchGraphMetric = useCallback(
//     async (key: string, endpoint: string, label: string) => {
//       if (!runId) return;

//       setSpinner(key, true);
//       const params = {
//         runId: runId,
//         selectedPageUrl: selectedPageUrls?.join(","),
//         selectedTransaction: Array.isArray(selectedTransaction)
//           ? selectedTransaction.join(",")
//           : selectedTransaction,
//       };

//       try {
//         const res = await axios.get(endpoint, { params });
//         const filteredData = getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, label);
//         setGraph(key, filteredData);
//       } catch (error) {
//         console.error(`Error fetching ${key}:`, error);
//       } finally {
//         setSpinner(key, false);
//       }
//     },
//     [runId, selectedPageUrls, selectedTransaction]
//   );

//   const fetchAllGraphs = useCallback(
//     (isLivePolling = false) => {
//       if (!hasGraphTabBeenOpened && viewMode !== "graphs") return;

//       fetchGraphMetric("performanceScore", END_POINTS.GET_ALL_PERF_AVG_PERFORMANCE_SCORE_DATA, "#AVG Performance Score (%)");
//       fetchGraphMetric("fcp", END_POINTS.GET_ALL_PERF_AVG_FCP_DATA, "#Average FCP (s)");
//       fetchGraphMetric("lcp", END_POINTS.GET_ALL_PERF_AVG_LCP_DATA, "#Average LCP (s)");
//       fetchGraphMetric("tbt", END_POINTS.GET_ALL_PERF_AVG_TBT_DATA, "#AVG Performance Score (%)");
//       fetchGraphMetric("si", END_POINTS.GET_ALL_PERF_AVG_SI_DATA, "#Average FCP (s)");
//       fetchGraphMetric("cls", END_POINTS.GET_ALL_PERF_AVG_CLS_DATA, "#Average LCP (s)");

//       fetchGraphMetric("fullPageLoadTime", END_POINTS.GET_ALL_PERF_AVG_FULLPSGELOADTIME_DATA, "#Average Response Time (s)");
//       fetchGraphMetric("fullPageLoadTiming", END_POINTS.GET_ALL_PERF_AVG_FULLPSGELOADTIMING_DATA, "#Average Response Time (s)");
//       fetchGraphMetric("plwpltByTransactions", END_POINTS.GET_ALL_PERF_AVG_PLWPLTBYTRANSACTION_DATA, "#Full Page Load Time (s)");
//       fetchGraphMetric("eltByTransactions", END_POINTS.GET_ALL_PERF_AVG_ELTBYTRANSACTION_DATA, "#Element Load Time (s)");

//       if (!isLivePolling) {
//         fetchGraphMetric("fullPageLoadOverTime", END_POINTS.GET_ALL_PERF_AVG_FULL_PAGELOAD_OVER_TIME_DATA, "#Full Page Load Time (s)");
//       }
//     },
//     [fetchGraphMetric, hasGraphTabBeenOpened, viewMode]
//   );

//   useEffect(() => {
//     if (viewMode === "graphs" && !hasGraphTabBeenOpened) {
//       setHasGraphTabBeenOpened(true);
//     }
//   }, [viewMode, hasGraphTabBeenOpened]);

//   useEffect(() => {
//     if (hasGraphTabBeenOpened && selectedPageUrls && selectedPageUrls.length > 0) {
//       fetchAllGraphs(false);

//       if (status === "InProgress") {
//         const intervalId = setInterval(() => {
//           if (runId) fetchAllGraphs(true);
//         }, 30000);

//         return () => clearInterval(intervalId);
//       }
//     }
//   }, [hasGraphTabBeenOpened, status, runId, selectedPageUrls, fetchAllGraphs]);

//   // Tab Items - DONO ME OVERVIEW vs GRAPHS LOGIC MATCHED
//   const items = [
//     {
//       key: "1",
//       label: `User Experience (UEM)`,
//       children: viewMode === "graphs" ? (
//         <UemSection
//           performanceScore={graphData.performanceScore}
//           performanceScoreSpinner={spinners.performanceScore}
//           firstContentfulPaint={graphData.fcp}
//           firstContentfulPaintSpinner={spinners.fcp}
//           largestContentfulPaint={graphData.lcp}
//           largestContentfulPaintSpinner={spinners.lcp}
//           totalBlockingTime={graphData.tbt}
//           totalBlockingTimeSpinner={spinners.tbt}
//           cumulativeLayoutShift={graphData.cls}
//           cumulativeLayoutShiftSpinner={spinners.cls}
//           speedIndex={graphData.si}
//           speedIndexSpinner={spinners.si}
//         />
//       ) : (
//         /* Dynamic UEM Cards */
//         <div className="ui-live-dashboard-cards-grid">
//           {dynamicUemCards.map((card, idx) => (
//             <div key={idx} className="ui-live-dashboard-metric-card">
//               <div className="metric-header">
//                 <span>{card.title}</span>
//                 {card.changePercent !== undefined && (
//                   <span className={`badge ${card.changePercent > 0 ? "positive" : card.changePercent < 0 ? "negative" : "neutral"}`}>
//                     {card.changePercent > 0 ? <ArrowUpOutlined /> : card.changePercent < 0 ? <ArrowDownOutlined /> : ""}
//                     {card.changePercent > 0 ? `+${card.changePercent}%` : `${card.changePercent}%`}
//                   </span>
//                 )}
//               </div>
//               <div className="metric-value">{card.value}</div>
//               <div className="metric-footer">Snapshot ID: {card.snapshotId || "N/A"}</div>
//             </div>
//           ))}
//         </div>
//       ),
//     },
//     {
//       key: "2",
//       label: `Real User (RUM)`,
//       children: viewMode === "graphs" ? (
//         <RumSection
//           pageLoadTiming={graphData.fullPageLoadTiming}
//           pageLoadTimingSpinner={spinners.fullPageLoadTiming}
//           pageLoadTime={graphData.fullPageLoadTime}
//           pageLoadTimeSpinner={spinners.fullPageLoadTime}
//           fullPageLoadOverTime={graphData.fullPageLoadOverTime}
//           fullPageLoadOverTimeSpinner={spinners.fullPageLoadOverTime}
//           fullPageLoadTimeByTransactionOverTime={graphData.plwpltByTransactions}
//           fullPageLoadTimeByTransactionOverTimeSpinner={spinners.plwpltByTransactions}
//           elementLoadTimeByTransactionOverTime={graphData.eltByTransactions}
//           elementLoadTimeByTransactionOverTimeSpinner={spinners.eltByTransactions}
//         />
//       ) : (
//         /* Dynamic RUM Cards (Now Correctly Shown in Overview Mode!) */
//         <div className="ui-live-dashboard-cards-grid">
//           {dynamicRumCards.map((card, idx) => (
//             <div key={idx} className="ui-live-dashboard-metric-card">
//               <div className="metric-header">
//                 <span>{card.title}</span>
//                 {card.changePercent !== undefined && (
//                   <span className={`badge ${card.changePercent > 0 ? "positive" : card.changePercent < 0 ? "negative" : "neutral"}`}>
//                     {card.changePercent > 0 ? <ArrowUpOutlined /> : card.changePercent < 0 ? <ArrowDownOutlined /> : ""}
//                     {card.changePercent > 0 ? `+${card.changePercent}%` : `${card.changePercent}%`}
//                   </span>
//                 )}
//               </div>
//               <div className="metric-value">{card.value}</div>
//               <div className="metric-footer">Snapshot ID: {card.snapshotId || "N/A"}</div>
//             </div>
//           ))}
//         </div>
//       ),
//     },
//   ];

//   return (
//     <div className="ui-live-dashboard-container">
//       {/* Dynamic Analytics Overview Box */}
//       <div className="ui-live-dashboard-analytics-card">
//         <div className="analytics-card-header">
//           <div>
//             <h3>ANALYTICS OVERVIEW</h3>
//             <p>
//               Filtered View: {selectedPageUrls?.length ? `${selectedPageUrls.length} Page(s)` : "All Pages"}
//               {selectedTransaction ? ` | Transaction: ${selectedTransaction}` : ""}
//             </p>
//           </div>
//           <div className="analytics-actions">
//             <button className="filter-btn">
//               <FilterOutlined /> Filter Applied ({selectedPageUrls?.length || 0})
//             </button>
//           </div>
//         </div>

//         <div className="analytics-grid">
//           {/* Dynamic Core Web Vitals Donut Chart */}
//           <div className="donut-chart-box">
//             <h4>CORE WEB VITALS DISTRIBUTION</h4>
//             <div className="donut-container">
//               <div className="donut-ring" style={donutStyle}>
//                 <div className="donut-center"></div>
//               </div>
//             </div>
//             <div className="donut-metrics-row">
//               <div className="metric-item">
//                 <span className="label">LCP</span>
//                 <span className="val">{summaryData?.lcpRatio ?? 45}%</span>
//               </div>
//               <div className="metric-item">
//                 <span className="label">FID</span>
//                 <span className="val">{summaryData?.fidRatio ?? 25}%</span>
//               </div>
//               <div className="metric-item">
//                 <span className="label">CLS</span>
//                 <span className="val">{summaryData?.clsRatio ?? 30}%</span>
//               </div>
//             </div>
//           </div>

//           {/* Dynamic Performance Waterfall */}
//           <div className="waterfall-box">
//             <h4>PERFORMANCE WATERFALL (MS)</h4>
//             <div className="waterfall-rows">
//               {waterfallBars.map((bar, i) => (
//                 <div key={i} className="waterfall-row">
//                   <span>{bar.label}</span>
//                   <div className="bar-bg">
//                     <div className="bar-fill" style={{ width: bar.width, marginLeft: bar.marginLeft }}></div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* View Switcher Toggle */}
//       <div className="ui-live-dashboard-toggle-bar">
//         <Segmented
//           value={viewMode}
//           onChange={(val: any) => setViewMode(val)}
//           options={[
//             {
//               label: (
//                 <Tooltip title="Summary Cards View">
//                   <div className="segmented-item">
//                     <AppstoreOutlined /> <span>Overview Cards</span>
//                   </div>
//                 </Tooltip>
//               ),
//               value: "overview",
//             },
//             {
//               label: (
//                 <Tooltip title="Detailed Graphs View">
//                   <div className="segmented-item">
//                     <BarChartOutlined /> <span>Graphs</span>
//                   </div>
//                 </Tooltip>
//               ),
//               value: "graphs",
//             },
//           ]}
//         />
//       </div>

//       {/* Tabs */}
//       <div className="ui-live-dashboard-tabs-wrapper">
//         <Tabs
//           activeKey={activeTabKey}
//           onChange={(key) => setActiveTabKey(key)}
//           items={items}
//           className="ui-live-custom-tabs"
//         />
//       </div>
//     </div>
//   );
// };

// "use client";

// import React, { useState, useEffect, useCallback, FC, useMemo } from "react";
// import axios from "axios";
// import { Tabs, Segmented, Tooltip } from "antd";
// import {
//   BarChartOutlined,
//   AppstoreOutlined,
//   FilterOutlined,
//   ArrowUpOutlined,
//   ArrowDownOutlined,
//   GlobalOutlined,
//   BranchesOutlined,
//   ReloadOutlined
// } from "@ant-design/icons";

// import { END_POINTS } from "@/constants/EndPoints";
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from "@/constants/graph-utils";

// import { UemSection } from "./UemSection";
// import { RumSection } from "./RumSection";

// import "./MetricsToggleTabs.css";

// interface MetricSnapshot {
//   title: string;
//   value: string | number;
//   changePercent?: number;
//   snapshotId?: string;
// }

// interface UiReportDashboardProps {
//   status?: string;
//   runId?: string;
//   selectedPageUrls?: string[];
//   selectedTransaction?: any;
//   summaryData?: {
//     lcpRatio?: number;
//     fidRatio?: number;
//     clsRatio?: number;
//     waterfallTimings?: { dns: number; connect: number; ssl: number; ttfb: number; download: number };
//     uemMetricsList?: MetricSnapshot[];
//     rumMetricsList?: MetricSnapshot[];
//   };
// }

// const initialGraphState = { series: [], categories: [], width: [], yAxis: [], table: [] };

// export const UiReportDashboard: FC<UiReportDashboardProps> = ({
//   status,
//   runId,
//   selectedPageUrls = [],
//   selectedTransaction,
//   summaryData,
// }) => {
//   const [viewMode, setViewMode] = useState<"overview" | "graphs">("overview");
//   const [activeTabKey, setActiveTabKey] = useState<string>("1");
//   const [hasGraphTabBeenOpened, setHasGraphTabBeenOpened] = useState<boolean>(false);

//   // Dynamic Graph States
//   const [graphData, setGraphData] = useState({
//     performanceScore: initialGraphState,
//     fcp: initialGraphState,
//     lcp: initialGraphState,
//     tbt: initialGraphState,
//     si: initialGraphState,
//     cls: initialGraphState,
//     fullPageLoadTime: initialGraphState,
//     fullPageLoadTiming: initialGraphState,
//     fullPageLoadOverTime: initialGraphState,
//     plwpltByTransactions: initialGraphState,
//     eltByTransactions: initialGraphState,
//   });

//   const [spinners, setSpinners] = useState<Record<string, boolean>>({});

//   const setSpinner = (key: string, isLoading: boolean) => {
//     setSpinners((prev) => ({ ...prev, [key]: isLoading }));
//   };

//   const setGraph = (key: string, data: any) => {
//     setGraphData((prev) => ({ ...prev, [key]: data }));
//   };

//   const extractLatestVal = (graphObj: any) => {
//     const dataArr = graphObj?.series?.[0]?.data;
//     if (!dataArr || dataArr.length === 0) return 0;
//     return dataArr[dataArr.length - 1];
//   };

//   // UEM Cards Data
//   const dynamicUemCards = useMemo(() => {
//     if (summaryData?.uemMetricsList && summaryData.uemMetricsList.length > 0) {
//       return summaryData.uemMetricsList;
//     }
//     return [
//       { title: "Performance Score", value: `${extractLatestVal(graphData.performanceScore)}%`, changePercent: 5, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//       { title: "First Contentful Paint", value: `${extractLatestVal(graphData.fcp)}s`, changePercent: -2, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//       { title: "Largest Contentful Paint", value: `${extractLatestVal(graphData.lcp)}s`, changePercent: 12, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//       { title: "Total Blocking Time", value: `${extractLatestVal(graphData.tbt)}ms`, changePercent: 0, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//       { title: "Speed Index", value: `${extractLatestVal(graphData.si)}s`, changePercent: 1, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//       { title: "CLS Score", value: extractLatestVal(graphData.cls), changePercent: 0, snapshotId: runId ? `RUN-${runId.slice(-4)}` : "N/A" },
//     ];
//   }, [summaryData, graphData, runId]);

//   // RUM Cards Data
//   const dynamicRumCards = useMemo(() => {
//     if (summaryData?.rumMetricsList && summaryData.rumMetricsList.length > 0) {
//       return summaryData.rumMetricsList;
//     }
//     return [
//       { title: "Full Page Load Time", value: `${extractLatestVal(graphData.fullPageLoadTime)}s`, changePercent: -4, snapshotId: runId ? `RUM-${runId.slice(-4)}` : "N/A" },
//       { title: "Page Load Timing Breakdown", value: `${extractLatestVal(graphData.fullPageLoadTiming)}ms`, changePercent: 3, snapshotId: runId ? `RUM-${runId.slice(-4)}` : "N/A" },
//       { title: "Page Load Over Time", value: `${extractLatestVal(graphData.fullPageLoadOverTime)}s`, changePercent: 1, snapshotId: runId ? `RUM-${runId.slice(-4)}` : "N/A" },
//       { title: "Transaction Load Time", value: `${extractLatestVal(graphData.plwpltByTransactions)}s`, changePercent: -1, snapshotId: runId ? `RUM-${runId.slice(-4)}` : "N/A" },
//       { title: "Element Load Time", value: `${extractLatestVal(graphData.eltByTransactions)}ms`, changePercent: 2, snapshotId: runId ? `RUM-${runId.slice(-4)}` : "N/A" },
//     ];
//   }, [summaryData, graphData, runId]);

//   // Donut Gradient CSS
//   const donutStyle = useMemo(() => {
//     const lcp = summaryData?.lcpRatio ?? 45;
//     const fid = summaryData?.fidRatio ?? 25;
//     const stop1 = lcp;
//     const stop2 = lcp + fid;

//     return {
//       background: `conic-gradient(var(--db-accent) 0% ${stop1}%, var(--status-success) ${stop1}% ${stop2}%, var(--sb-active-color) ${stop2}% 100%)`,
//     };
//   }, [summaryData]);

//   // Waterfall Scale
//   const waterfallBars = useMemo(() => {
//     const defaultTimings = { dns: 20, connect: 30, ssl: 25, ttfb: 80, download: 45 };
//     const t = summaryData?.waterfallTimings || defaultTimings;
//     const total = t.dns + t.connect + t.ssl + t.ttfb + t.download || 1;

//     let accumulated = 0;
//     const calcRow = (label: string, val: number) => {
//       const widthPct = Math.max((val / total) * 100, 5);
//       const marginPct = (accumulated / total) * 100;
//       accumulated += val;
//       return { label, width: `${widthPct.toFixed(1)}%`, marginLeft: `${marginPct.toFixed(1)}%` };
//     };

//     return [
//       calcRow("DNS", t.dns),
//       calcRow("Connect", t.connect),
//       calcRow("SSL", t.ssl),
//       calcRow("TTFB", t.ttfb),
//       calcRow("Download", t.download),
//     ];
//   }, [summaryData]);

//   // Dynamic API Fetching
//   const fetchGraphMetric = useCallback(
//     async (key: string, endpoint: string, label: string) => {
//       if (!runId) return;

//       setSpinner(key, true);
//       const params = {
//         runId: runId,
//         selectedPageUrl: selectedPageUrls?.join(","),
//         selectedTransaction: Array.isArray(selectedTransaction)
//           ? selectedTransaction.join(",")
//           : selectedTransaction,
//       };

//       try {
//         const res = await axios.get(endpoint, { params });
//         const filteredData = getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, label);
//         setGraph(key, filteredData);
//       } catch (error) {
//         console.error(`Error fetching ${key}:`, error);
//       } finally {
//         setSpinner(key, false);
//       }
//     },
//     [runId, selectedPageUrls, selectedTransaction]
//   );

//   const fetchAllGraphs = useCallback(
//     (isLivePolling = false) => {
//       if (!hasGraphTabBeenOpened && viewMode !== "graphs") return;

//       fetchGraphMetric("performanceScore", END_POINTS.GET_ALL_PERF_AVG_PERFORMANCE_SCORE_DATA, "#AVG Performance Score (%)");
//       fetchGraphMetric("fcp", END_POINTS.GET_ALL_PERF_AVG_FCP_DATA, "#Average FCP (s)");
//       fetchGraphMetric("lcp", END_POINTS.GET_ALL_PERF_AVG_LCP_DATA, "#Average LCP (s)");
//       fetchGraphMetric("tbt", END_POINTS.GET_ALL_PERF_AVG_TBT_DATA, "#AVG Performance Score (%)");
//       fetchGraphMetric("si", END_POINTS.GET_ALL_PERF_AVG_SI_DATA, "#Average FCP (s)");
//       fetchGraphMetric("cls", END_POINTS.GET_ALL_PERF_AVG_CLS_DATA, "#Average LCP (s)");

//       fetchGraphMetric("fullPageLoadTime", END_POINTS.GET_ALL_PERF_AVG_FULLPSGELOADTIME_DATA, "#Average Response Time (s)");
//       fetchGraphMetric("fullPageLoadTiming", END_POINTS.GET_ALL_PERF_AVG_FULLPSGELOADTIMING_DATA, "#Average Response Time (s)");
//       fetchGraphMetric("plwpltByTransactions", END_POINTS.GET_ALL_PERF_AVG_PLWPLTBYTRANSACTION_DATA, "#Full Page Load Time (s)");
//       fetchGraphMetric("eltByTransactions", END_POINTS.GET_ALL_PERF_AVG_ELTBYTRANSACTION_DATA, "#Element Load Time (s)");

//       if (!isLivePolling) {
//         fetchGraphMetric("fullPageLoadOverTime", END_POINTS.GET_ALL_PERF_AVG_FULL_PAGELOAD_OVER_TIME_DATA, "#Full Page Load Time (s)");
//       }
//     },
//     [fetchGraphMetric, hasGraphTabBeenOpened, viewMode]
//   );

//   useEffect(() => {
//     if (viewMode === "graphs" && !hasGraphTabBeenOpened) {
//       setHasGraphTabBeenOpened(true);
//     }
//   }, [viewMode, hasGraphTabBeenOpened]);

//   useEffect(() => {
//     if (hasGraphTabBeenOpened && selectedPageUrls && selectedPageUrls.length > 0) {
//       fetchAllGraphs(false);

//       if (status === "InProgress") {
//         const intervalId = setInterval(() => {
//           if (runId) fetchAllGraphs(true);
//         }, 30000);

//         return () => clearInterval(intervalId);
//       }
//     }
//   }, [hasGraphTabBeenOpened, status, runId, selectedPageUrls, fetchAllGraphs]);

//   const items = [
//     {
//       key: "1",
//       label: `User Experience (UEM)`,
//       children: viewMode === "graphs" ? (
//         <UemSection
//           performanceScore={graphData.performanceScore}
//           performanceScoreSpinner={spinners.performanceScore}
//           firstContentfulPaint={graphData.fcp}
//           firstContentfulPaintSpinner={spinners.fcp}
//           largestContentfulPaint={graphData.lcp}
//           largestContentfulPaintSpinner={spinners.lcp}
//           totalBlockingTime={graphData.tbt}
//           totalBlockingTimeSpinner={spinners.tbt}
//           cumulativeLayoutShift={graphData.cls}
//           cumulativeLayoutShiftSpinner={spinners.cls}
//           speedIndex={graphData.si}
//           speedIndexSpinner={spinners.si}
//         />
//       ) : (
//         <div className="ui-live-dashboard-cards-grid">
//           {dynamicUemCards.map((card, idx) => (
//             <div key={idx} className="ui-live-dashboard-metric-card">
//               <div className="metric-header">
//                 <span>{card.title}</span>
//                 {card.changePercent !== undefined && (
//                   <span className={`badge ${card.changePercent > 0 ? "positive" : card.changePercent < 0 ? "negative" : "neutral"}`}>
//                     {card.changePercent > 0 ? <ArrowUpOutlined /> : card.changePercent < 0 ? <ArrowDownOutlined /> : ""}
//                     {card.changePercent > 0 ? `+${card.changePercent}%` : `${card.changePercent}%`}
//                   </span>
//                 )}
//               </div>
//               <div className="metric-value">{card.value}</div>
//               <div className="metric-footer">Run ID: {card.snapshotId || "N/A"}</div>
//             </div>
//           ))}
//         </div>
//       ),
//     },
//     {
//       key: "2",
//       label: `Real User (RUM)`,
//       children: viewMode === "graphs" ? (
//         <RumSection
//           pageLoadTiming={graphData.fullPageLoadTiming}
//           pageLoadTimingSpinner={spinners.fullPageLoadTiming}
//           pageLoadTime={graphData.fullPageLoadTime}
//           pageLoadTimeSpinner={spinners.fullPageLoadTime}
//           fullPageLoadOverTime={graphData.fullPageLoadOverTime}
//           fullPageLoadOverTimeSpinner={spinners.fullPageLoadOverTime}
//           fullPageLoadTimeByTransactionOverTime={graphData.plwpltByTransactions}
//           fullPageLoadTimeByTransactionOverTimeSpinner={spinners.plwpltByTransactions}
//           elementLoadTimeByTransactionOverTime={graphData.eltByTransactions}
//           elementLoadTimeByTransactionOverTimeSpinner={spinners.eltByTransactions}
//         />
//       ) : (
//         <div className="ui-live-dashboard-cards-grid">
//           {dynamicRumCards.map((card, idx) => (
//             <div key={idx} className="ui-live-dashboard-metric-card">
//               <div className="metric-header">
//                 <span>{card.title}</span>
//                 {card.changePercent !== undefined && (
//                   <span className={`badge ${card.changePercent > 0 ? "positive" : card.changePercent < 0 ? "negative" : "neutral"}`}>
//                     {card.changePercent > 0 ? <ArrowUpOutlined /> : card.changePercent < 0 ? <ArrowDownOutlined /> : ""}
//                     {card.changePercent > 0 ? `+${card.changePercent}%` : `${card.changePercent}%`}
//                   </span>
//                 )}
//               </div>
//               <div className="metric-value">{card.value}</div>
//               <div className="metric-footer">Run ID: {card.snapshotId || "N/A"}</div>
//             </div>
//           ))}
//         </div>
//       ),
//     },
//   ];

//   return (
//     <div className="ui-live-dashboard-container">
//       {/* Enhanced Next-Level Filter & Overview Header */}
//       <div className="ui-live-dashboard-analytics-card">
//         <div className="analytics-card-header">
//           <div className="header-title-group">
//             <h3>ANALYTICS OVERVIEW</h3>
//             <span className="live-status-pill">
//               <span className={`status-dot ${status === "InProgress" ? "pulsing" : ""}`}></span>
//               {status || "Completed"}
//             </span>
//           </div>

//           <div className="analytics-filter-bar">
//             {/* Pages Filter Badge */}
//             <div className="filter-chip">
//               <GlobalOutlined className="chip-icon" />
//               <div className="chip-content">
//                 <span className="chip-label">Page Filter</span>
//                 <span className="chip-value">
//                   {selectedPageUrls?.length ? `${selectedPageUrls.length} Page(s) Selected` : "All Pages"}
//                 </span>
//               </div>
//             </div>

//             {/* Transaction Filter Badge */}
//             {selectedTransaction && (
//               <div className="filter-chip">
//                 <BranchesOutlined className="chip-icon" />
//                 <div className="chip-content">
//                   <span className="chip-label">Transaction</span>
//                   <span className="chip-value">{selectedTransaction}</span>
//                 </div>
//               </div>
//             )}

//             <button className="filter-action-btn" onClick={() => fetchAllGraphs(false)}>
//               <ReloadOutlined /> Sync
//             </button>
//           </div>
//         </div>

//         {/* Visual Analytics Row */}
//         <div className="analytics-grid">
//           {/* Core Web Vitals Donut */}
//           <div className="donut-chart-box">
//             <h4>CORE WEB VITALS DISTRIBUTION</h4>
//             <div className="donut-container">
//               <div className="donut-ring" style={donutStyle}>
//                 <div className="donut-center"></div>
//               </div>
//             </div>
//             <div className="donut-metrics-row">
//               <div className="metric-item">
//                 <span className="label">LCP</span>
//                 <span className="val">{summaryData?.lcpRatio ?? 45}%</span>
//               </div>
//               <div className="metric-item">
//                 <span className="label">FID</span>
//                 <span className="val">{summaryData?.fidRatio ?? 25}%</span>
//               </div>
//               <div className="metric-item">
//                 <span className="label">CLS</span>
//                 <span className="val">{summaryData?.clsRatio ?? 30}%</span>
//               </div>
//             </div>
//           </div>

//           {/* Performance Waterfall */}
//           <div className="waterfall-box">
//             <h4>PERFORMANCE WATERFALL (MS)</h4>
//             <div className="waterfall-rows">
//               {waterfallBars.map((bar, i) => (
//                 <div key={i} className="waterfall-row">
//                   <span>{bar.label}</span>
//                   <div className="bar-bg">
//                     <div className="bar-fill" style={{ width: bar.width, marginLeft: bar.marginLeft }}></div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Switcher & Modern Tabs */}
//       <div className="ui-live-dashboard-toggle-bar">
//         <Segmented
//           value={viewMode}
//           onChange={(val: any) => setViewMode(val)}
//           options={[
//             {
//               label: (
//                 <Tooltip title="Summary Cards View">
//                   <div className="segmented-item">
//                     <AppstoreOutlined /> <span>Overview Cards</span>
//                   </div>
//                 </Tooltip>
//               ),
//               value: "overview",
//             },
//             {
//               label: (
//                 <Tooltip title="Detailed Graphs View">
//                   <div className="segmented-item">
//                     <BarChartOutlined /> <span>Graphs</span>
//                   </div>
//                 </Tooltip>
//               ),
//               value: "graphs",
//             },
//           ]}
//         />
//       </div>

//       <div className="ui-live-dashboard-tabs-wrapper">
//         <Tabs
//           activeKey={activeTabKey}
//           onChange={(key) => setActiveTabKey(key)}
//           items={items}
//           className="ui-live-custom-tabs"
//         />
//       </div>
//     </div>
//   );
// };

// "use client";

// import React, { useState, useEffect, useCallback, FC, useMemo } from "react";
// import axios from "axios";
// import { Tabs, Segmented, Tooltip, Spin } from "antd";
// import {
//   BarChartOutlined,
//   AppstoreOutlined,
//   GlobalOutlined,
//   BranchesOutlined,
//   ReloadOutlined,
// } from "@ant-design/icons";

// import { END_POINTS } from "@/constants/EndPoints";
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from "@/constants/graph-utils";

// import { UemSection } from "./UemSection";
// import { RumSection } from "./RumSection";

// import "./MetricsToggleTabs.css";

// interface UiReportDashboardProps {
//   status?: string;
//   runId?: string;
//   selectedPageUrls?: string[];
//   selectedTransaction?: any;
//   selectedPercent?: string; // "90th", "70th", "50th", or "avg"
//   summaryData?: any;
// }

// const initialGraphState = { series: [], categories: [], width: [], yAxis: [], table: [] };

// export const UiReportDashboard: FC<UiReportDashboardProps> = ({
//   status,
//   runId,
//   selectedPageUrls = [],
//   selectedTransaction,
//   selectedPercent = "90th",
//   summaryData: propSummaryData,
// }) => {
//   const [viewMode, setViewMode] = useState<"overview" | "graphs">("overview");
//   const [activeTabKey, setActiveTabKey] = useState<string>("1");
//   const [hasGraphTabBeenOpened, setHasGraphTabBeenOpened] = useState<boolean>(false);

//   // API State for GET_ALL_PERF_SUMMARY_RESULT_DATA
//   const [perfSummaryData, setPerfSummaryData] = useState<any>(null);
//   const [isSummaryLoading, setIsSummaryLoading] = useState<boolean>(false);

//   // Dynamic Graph States
//   const [graphData, setGraphData] = useState({
//     performanceScore: initialGraphState,
//     fcp: initialGraphState,
//     lcp: initialGraphState,
//     tbt: initialGraphState,
//     si: initialGraphState,
//     cls: initialGraphState,
//     fullPageLoadTime: initialGraphState,
//     fullPageLoadTiming: initialGraphState,
//     fullPageLoadOverTime: initialGraphState,
//     plwpltByTransactions: initialGraphState,
//     eltByTransactions: initialGraphState,
//   });

//   const [spinners, setSpinners] = useState<Record<string, boolean>>({});

//   const setSpinner = (key: string, isLoading: boolean) => {
//     setSpinners((prev) => ({ ...prev, [key]: isLoading }));
//   };

//   const setGraph = (key: string, data: any) => {
//     setGraphData((prev) => ({ ...prev, [key]: data }));
//   };

//   // -------------------------------------------------------------
//   // SAFE NUMBER PARSING & FORMATTING HELPERS (CRASH PREVENTERS)
//   // -------------------------------------------------------------
//   const extractGraphVal = (graphObj: any): number => {
//     const dataArr = graphObj?.series?.[0]?.data;
//     if (!dataArr || !Array.isArray(dataArr) || dataArr.length === 0) return 0;
//     const lastVal = Number(dataArr[dataArr.length - 1]);
//     return isNaN(lastVal) ? 0 : lastVal;
//   };

//   const getVal = (obj: any, key: string): number | null => {
//     if (!obj || obj[key] === null || obj[key] === undefined) return null;
//     const num = Number(obj[key]);
//     return isNaN(num) ? null : num;
//   };

//   const fmtSec = (val: any, fallbackGraphVal: number = 0): string => {
//     const numVal = val !== null && val !== undefined ? Number(val) : NaN;
//     const finalVal = !isNaN(numVal) && numVal > 0 ? numVal : Number(fallbackGraphVal) || 0;

//     if (finalVal <= 0) return "0s";
//     const formattedVal = finalVal > 100 ? finalVal / 1000 : finalVal;
//     return `${Number(formattedVal).toFixed(2)}s`;
//   };

//   const fmtMs = (val: any, fallbackGraphVal: number = 0): string => {
//     const numVal = val !== null && val !== undefined ? Number(val) : NaN;
//     const finalVal = !isNaN(numVal) && numVal > 0 ? numVal : Number(fallbackGraphVal) || 0;

//     if (finalVal <= 0) return "0ms";
//     const formattedVal = finalVal > 0 && finalVal < 100 ? finalVal * 1000 : finalVal;
//     return `${Math.round(formattedVal)}ms`;
//   };

//   // -------------------------------------------------------------
//   // 1. FETCH SUMMARY RESULT DATA (EXACT PARAM KEYS FIXED)
//   // -------------------------------------------------------------
//   const fetchSummaryResultData = useCallback(async () => {
//     if (!runId) return;

//     setIsSummaryLoading(true);

//     // 🎯 Parameter names fixed to match backend: selectedUrl & selectedTransactions
//     const params = {
//       runId: runId,
//      selectedUrl: selectedPageUrls?.join(","), // ✅ Fixed: selectedUrl
//   selectedTransactions: Array.isArray(selectedTransaction)
//     ? selectedTransaction.join(",")
//     : selectedTransaction,
//     };

//     try {
//       const res = await axios.get(END_POINTS.GET_ALL_PERF_SUMMARY_RESULT_DATA, { params });
//       setPerfSummaryData(res.data);
//     } catch (error) {
//       console.error("Error fetching summary result data:", error);
//     } finally {
//       setIsSummaryLoading(false);
//     }
//   }, [runId, selectedPageUrls, selectedTransaction]);

//   // Sync / Trigger summary API fetch
//   useEffect(() => {
//     fetchSummaryResultData();
//   }, [fetchSummaryResultData]);

//   // -------------------------------------------------------------
//   // 2. EXTRACT METRICS BASED ON SELECTED PERCENTILE / AVG
//   // -------------------------------------------------------------
// //   const activeMetrics = useMemo(() => {
// //     const rawData = perfSummaryData || propSummaryData;
// //     if (!rawData) return null;

// //     const key = selectedPercent?.toLowerCase() || "90th";

// //     if (key === "avg" || key === "average") {
// //       if (Array.isArray(rawData.avgData) && rawData.avgData.length > 0) {
// //         return rawData.avgData[0];
// //       }
// //     }

// //     if (rawData.percentiles) {
// //       if (rawData.percentiles[selectedPercent]) return rawData.percentiles[selectedPercent];
// //       if (rawData.percentiles[key]) return rawData.percentiles[key];
// //     }

// //     return null;
// //   }, [perfSummaryData, propSummaryData, selectedPercent]);
// // const activeMetrics = useMemo(() => {
// //   // Data check (chahe state se aaye ya props se)
// //   const rawData = perfSummaryData || propSummaryData;
// //   if (!rawData) return null;

// //   const currentSelection = selectedPercent?.toString().trim();

// //   // 1. DEFAULT & AVERAGE CASE:
// //   // Agar selectedPercent nahi hai, empty hai, ya "avg"/"average" select kiya hai
// //   if (
// //     !currentSelection || 
// //     currentSelection.toLowerCase().includes("avg")
// //   ) {
// //     if (Array.isArray(rawData.avgData) && rawData.avgData.length > 0) {
// //       return rawData.avgData[0];
// //     }
// //   }

// //   // 2. PERCENTILE CASE (90th, 70th, 50th etc.):
// //   if (rawData.percentiles) {
// //     // Direct match (e.g. "90th")
// //     if (rawData.percentiles[currentSelection]) {
// //       return rawData.percentiles[currentSelection];
// //     }

// //     // Backup match: Agar dropdown me sirf '90' hai aur backend ko '90th' chahiye
// //     const formattedKey = currentSelection.endsWith("th") 
// //       ? currentSelection 
// //       : `${currentSelection}th`;

// //     if (rawData.percentiles[formattedKey]) {
// //       return rawData.percentiles[formattedKey];
// //     }
// //   }

// //   // 3. FALLBACK: Agar kuch match na ho toh default avgData hi do
// //   return rawData.avgData?.[0] || null;

// // }, [perfSummaryData, propSummaryData, selectedPercent]);
// const activeMetrics = useMemo(() => {
//   // Safe extraction (chahe API state se ho ya Direct Props se)
//   const rawData = perfSummaryData || propSummaryData;
//   if (!rawData) return null;

//   const currentSelection = selectedPercent?.toString().toLowerCase().trim();

//   // CASE 1: DEFAULT / AVERAGE
//   // Agar selection empty ho, "avg" ho, ya "average" ho -> avgData[0] bhejo
//   if (!currentSelection || currentSelection.includes("avg")) {
//     if (Array.isArray(rawData.avgData) && rawData.avgData.length > 0) {
//       return rawData.avgData[0];
//     }
//   }

//   // CASE 2: PERCENTILES (90th, 70th, 50th)
//   if (rawData.percentiles) {
//     // Exact Key Match (e.g., "90th", "70th", "50th")
//     if (rawData.percentiles[selectedPercent]) {
//       return rawData.percentiles[selectedPercent];
//     }

//     // Lowercase key match
//     if (rawData.percentiles[currentSelection]) {
//       return rawData.percentiles[currentSelection];
//     }

//     // Backup Formatting: Agar dropdown se sirf "90" aa raha ho toh "90th" bana do
//     const formattedKey = currentSelection.endsWith("th")
//       ? currentSelection
//       : `${currentSelection}th`;

//     if (rawData.percentiles[formattedKey]) {
//       return rawData.percentiles[formattedKey];
//     }
//   }

//   // FALLBACK: Agar kuch na mile toh safe side default avgData[0] hi do
//   return rawData.avgData?.[0] || null;

// }, [perfSummaryData, propSummaryData, selectedPercent]);
//   // -------------------------------------------------------------
//   // 3. CORE WEB VITALS & WATERFALL COMPUTATIONS
//   // -------------------------------------------------------------
//   const webVitalsRatios = useMemo(() => {
//     const lcp = getVal(activeMetrics, "lcp");
//     const fid = getVal(activeMetrics, "dmit") ?? getVal(activeMetrics, "tbt");
//     const cls = getVal(activeMetrics, "cls");

//     return {
//       lcp: fmtSec(lcp, extractGraphVal(graphData.lcp)),
//       fid: fmtMs(fid, extractGraphVal(graphData.tbt)),
//       cls: (cls ?? extractGraphVal(graphData.cls) ?? 0).toFixed(3),
//     };
//   }, [activeMetrics, graphData]);

//   // Conic Gradient style for Core Web Vitals Donut
//   const donutStyle = useMemo(() => {
//     const lcp = getVal(activeMetrics, "lcp") || extractGraphVal(graphData.lcp) || 1;
//     const fid = getVal(activeMetrics, "dmit") || getVal(activeMetrics, "tbt") || extractGraphVal(graphData.tbt) || 1;
//     const cls = (getVal(activeMetrics, "cls") || extractGraphVal(graphData.cls) || 0.1) * 1000;

//     const total = lcp + fid + cls || 1;
//     const stop1 = Math.min(Math.round((lcp / total) * 100), 75);
//     const stop2 = Math.min(stop1 + Math.round((fid / total) * 100), 92);

//     return {
//       background: `conic-gradient(var(--db-accent) 0% ${stop1}%, var(--status-success) ${stop1}% ${stop2}%, #f59e0b ${stop2}% 100%)`,
//     };
//   }, [activeMetrics, graphData]);

//   // Waterfall Scale
//   const waterfallBars = useMemo(() => {
//     const dns = getVal(activeMetrics, "dnslt") || 0;
//     const connect = getVal(activeMetrics, "ct") || 0;
//     const ssl = getVal(activeMetrics, "spt") || 0;
//     const ttfb = getVal(activeMetrics, "tbt") || 0;
//     const download = getVal(activeMetrics, "dmpt") || 0;

//     const total = dns + connect + ssl + ttfb + download || 1;

//     let accumulated = 0;
//     const calcRow = (label: string, val: number) => {
//       const widthPct = total > 0 && val > 0 ? Math.max((val / total) * 100, 5) : 0;
//       const marginPct = total > 0 ? (accumulated / total) * 100 : 0;
//       accumulated += val;
//       return {
//         label,
//         val: Math.round(val),
//         width: `${widthPct.toFixed(1)}%`,
//         marginLeft: `${marginPct.toFixed(1)}%`,
//       };
//     };

//     return [
//       calcRow("DNS", dns),
//       calcRow("Connect", connect),
//       calcRow("SSL", ssl),
//       calcRow("TTFB", ttfb),
//       calcRow("Download", download),
//     ];
//   }, [activeMetrics]);

//   // -------------------------------------------------------------
//   // 4. DYNAMIC UEM & RUM CARDS WITH REAL DATA
//   // -------------------------------------------------------------
//   const dynamicUemCards = useMemo(() => {
//     const runLabel = runId ? `RUN-${runId.slice(-4)}` : "N/A";

//     const ps = getVal(activeMetrics, "ps");
//     const fcp = getVal(activeMetrics, "fcp");
//     const lcp = getVal(activeMetrics, "lcp");
//     const tbt = getVal(activeMetrics, "tbt");
//     const si = getVal(activeMetrics, "si");
//     const cls = getVal(activeMetrics, "cls");

//     return [
//       {
//         title: "Performance Score",
//         value: ps !== null && ps > 0 ? `${Math.round(ps)}%` : `${extractGraphVal(graphData.performanceScore)}%`,
//         snapshotId: runLabel,
//       },
//       {
//         title: "First Contentful Paint (FCP)",
//         value: fmtSec(fcp, extractGraphVal(graphData.fcp)),
//         snapshotId: runLabel,
//       },
//       {
//         title: "Largest Contentful Paint (LCP)",
//         value: fmtSec(lcp, extractGraphVal(graphData.lcp)),
//         snapshotId: runLabel,
//       },
//       {
//         title: "Total Blocking Time (TBT)",
//         value: fmtMs(tbt, extractGraphVal(graphData.tbt)),
//         snapshotId: runLabel,
//       },
//       {
//         title: "Speed Index (SI)",
//         value: fmtSec(si, extractGraphVal(graphData.si)),
//         snapshotId: runLabel,
//       },
//       {
//         title: "Cumulative Layout Shift (CLS)",
//         value: (cls !== null && cls > 0 ? cls : extractGraphVal(graphData.cls) || 0).toFixed(3),
//         snapshotId: runLabel,
//       },
//     ];
//   }, [activeMetrics, graphData, runId]);

//   const dynamicRumCards = useMemo(() => {
//     const rumLabel = runId ? `RUM-${runId.slice(-4)}` : "N/A";

//     const pld = getVal(activeMetrics, "pld");
//     const dmpt = getVal(activeMetrics, "dmpt");
//     const dmit = getVal(activeMetrics, "dmit");
//     const dmclt = getVal(activeMetrics, "dmclt");
//     const rpt = getVal(activeMetrics, "rpt");

//     return [
//       {
//         title: "Page Load Duration (PLD)",
//         value: fmtSec(pld, extractGraphVal(graphData.fullPageLoadTime)),
//         snapshotId: rumLabel,
//       },
//       {
//         title: "DOM Processing Time",
//         value: fmtMs(dmpt, extractGraphVal(graphData.fullPageLoadTiming)),
//         snapshotId: rumLabel,
//       },
//       {
//         title: "DOM Interactive Time",
//         value: fmtMs(dmit, extractGraphVal(graphData.fullPageLoadTiming)),
//         snapshotId: rumLabel,
//       },
//       {
//         title: "DOM Content Loaded",
//         value: fmtMs(dmclt, extractGraphVal(graphData.fullPageLoadOverTime)),
//         snapshotId: rumLabel,
//       },
//       {
//         title: "Render Processing Time",
//         value: fmtMs(rpt, extractGraphVal(graphData.eltByTransactions)),
//         snapshotId: rumLabel,
//       },
//     ];
//   }, [activeMetrics, graphData, runId]);

//   // -------------------------------------------------------------
//   // 5. GRAPH METRICS FETCHING
//   // -------------------------------------------------------------
//   const fetchGraphMetric = useCallback(
//     async (key: string, endpoint: string, label: string) => {
//       if (!runId) return;

//       setSpinner(key, true);
//       const params = {
//         runId: runId,
//         selectedUrl: selectedPageUrls?.join(","),
//         selectedTransactions: Array.isArray(selectedTransaction)
//           ? selectedTransaction.join(",")
//           : selectedTransaction,
//       };

//       try {
//         const res = await axios.get(endpoint, { params });
//         const filteredData = getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, label);
//         setGraph(key, filteredData);
//       } catch (error) {
//         console.error(`Error fetching ${key}:`, error);
//       } finally {
//         setSpinner(key, false);
//       }
//     },
//     [runId, selectedPageUrls, selectedTransaction]
//   );

//   const fetchAllGraphs = useCallback(
//     (isLivePolling = false) => {
//       fetchGraphMetric("performanceScore", END_POINTS.GET_ALL_PERF_AVG_PERFORMANCE_SCORE_DATA, "#AVG Performance Score (%)");
//       fetchGraphMetric("fcp", END_POINTS.GET_ALL_PERF_AVG_FCP_DATA, "#Average FCP (s)");
//       fetchGraphMetric("lcp", END_POINTS.GET_ALL_PERF_AVG_LCP_DATA, "#Average LCP (s)");
//       fetchGraphMetric("tbt", END_POINTS.GET_ALL_PERF_AVG_TBT_DATA, "#AVG Performance Score (%)");
//       fetchGraphMetric("si", END_POINTS.GET_ALL_PERF_AVG_SI_DATA, "#Average FCP (s)");
//       fetchGraphMetric("cls", END_POINTS.GET_ALL_PERF_AVG_CLS_DATA, "#Average LCP (s)");

//       fetchGraphMetric("fullPageLoadTime", END_POINTS.GET_ALL_PERF_AVG_FULLPSGELOADTIME_DATA, "#Average Response Time (s)");
//       fetchGraphMetric("fullPageLoadTiming", END_POINTS.GET_ALL_PERF_AVG_FULLPSGELOADTIMING_DATA, "#Average Response Time (s)");
//       fetchGraphMetric("plwpltByTransactions", END_POINTS.GET_ALL_PERF_AVG_PLWPLTBYTRANSACTION_DATA, "#Full Page Load Time (s)");
//       fetchGraphMetric("eltByTransactions", END_POINTS.GET_ALL_PERF_AVG_ELTBYTRANSACTION_DATA, "#Element Load Time (s)");

//       if (!isLivePolling) {
//         fetchGraphMetric("fullPageLoadOverTime", END_POINTS.GET_ALL_PERF_AVG_FULL_PAGELOAD_OVER_TIME_DATA, "#Full Page Load Time (s)");
//       }
//     },
//     [fetchGraphMetric]
//   );

//   useEffect(() => {
//     if (viewMode === "graphs" && !hasGraphTabBeenOpened) {
//       setHasGraphTabBeenOpened(true);
//     }
//   }, [viewMode, hasGraphTabBeenOpened]);

//   useEffect(() => {
//     if (selectedPageUrls && selectedPageUrls.length > 0) {
//       fetchAllGraphs(false);

//       if (status === "InProgress") {
//         const intervalId = setInterval(() => {
//           if (runId) {
//             fetchAllGraphs(true);
//             fetchSummaryResultData();
//           }
//         }, 30000);

//         return () => clearInterval(intervalId);
//       }
//     }
//   }, [status, runId, selectedPageUrls, fetchAllGraphs, fetchSummaryResultData]);

//   const items = [
//     {
//       key: "1",
//       label: `User Experience (UEM)`,
//       children:
//         viewMode === "graphs" ? (
//           <UemSection
//             performanceScore={graphData.performanceScore}
//             performanceScoreSpinner={spinners.performanceScore}
//             firstContentfulPaint={graphData.fcp}
//             firstContentfulPaintSpinner={spinners.fcp}
//             largestContentfulPaint={graphData.lcp}
//             largestContentfulPaintSpinner={spinners.lcp}
//             totalBlockingTime={graphData.tbt}
//             totalBlockingTimeSpinner={spinners.tbt}
//             cumulativeLayoutShift={graphData.cls}
//             cumulativeLayoutShiftSpinner={spinners.cls}
//             speedIndex={graphData.si}
//             speedIndexSpinner={spinners.si}
//           />
//         ) : (
//           <Spin spinning={isSummaryLoading}>
//             <div className="ui-live-dashboard-cards-grid">
//               {dynamicUemCards.map((card, idx) => (
//                 <div key={idx} className="ui-live-dashboard-metric-card">
//                   <div className="metric-header">
//                     <span>{card.title}</span>
//                   </div>
//                   <div className="metric-value">{card.value}</div>
//                   <div className="metric-footer">Run ID: {card.snapshotId || "N/A"}</div>
//                 </div>
//               ))}
//             </div>
//           </Spin>
//         ),
//     },
//     {
//       key: "2",
//       label: `Real User (RUM)`,
//       children:
//         viewMode === "graphs" ? (
//           <RumSection
//             pageLoadTiming={graphData.fullPageLoadTiming}
//             pageLoadTimingSpinner={spinners.fullPageLoadTiming}
//             pageLoadTime={graphData.fullPageLoadTime}
//             pageLoadTimeSpinner={spinners.fullPageLoadTime}
//             fullPageLoadOverTime={graphData.fullPageLoadOverTime}
//             fullPageLoadOverTimeSpinner={spinners.fullPageLoadOverTime}
//             fullPageLoadTimeByTransactionOverTime={graphData.plwpltByTransactions}
//             fullPageLoadTimeByTransactionOverTimeSpinner={spinners.plwpltByTransactions}
//             elementLoadTimeByTransactionOverTime={graphData.eltByTransactions}
//             elementLoadTimeByTransactionOverTimeSpinner={spinners.eltByTransactions}
//           />
//         ) : (
//           <Spin spinning={isSummaryLoading}>
//             <div className="ui-live-dashboard-cards-grid">
//               {dynamicRumCards.map((card, idx) => (
//                 <div key={idx} className="ui-live-dashboard-metric-card">
//                   <div className="metric-header">
//                     <span>{card.title}</span>
//                   </div>
//                   <div className="metric-value">{card.value}</div>
//                   <div className="metric-footer">Run ID: {card.snapshotId || "N/A"}</div>
//                 </div>
//               ))}
//             </div>
//           </Spin>
//         ),
//     },
//   ];

//   return (
//     <div className="ui-live-dashboard-container">
//       {/* Header Info */}
//       <div className="ui-live-dashboard-analytics-card">
//         <div className="analytics-card-header">
//           <div className="header-title-group">
//             <h3>ANALYTICS OVERVIEW ({selectedPercent.toUpperCase()})</h3>
//             <span className="live-status-pill">
//               <span className={`status-dot ${status === "InProgress" ? "pulsing" : ""}`}></span>
//               {status || "Completed"}
//             </span>
//           </div>

//           <div className="analytics-filter-bar">
//             <div className="filter-chip">
//               <GlobalOutlined className="chip-icon" />
//               <div className="chip-content">
//                 <span className="chip-label">Page Filter</span>
//                 <span className="chip-value">
//                   {selectedPageUrls?.length ? `${selectedPageUrls.length} Page(s) Selected` : "All Pages"}
//                 </span>
//               </div>
//             </div>

//             {selectedTransaction && (
//               <div className="filter-chip">
//                 <BranchesOutlined className="chip-icon" />
//                 <div className="chip-content">
//                   <span className="chip-label">Transaction</span>
//                   <span className="chip-value">
//                     {Array.isArray(selectedTransaction) ? selectedTransaction.join(", ") : selectedTransaction}
//                   </span>
//                 </div>
//               </div>
//             )}

//             <button className="filter-action-btn" onClick={() => fetchSummaryResultData()}>
//               <ReloadOutlined /> Sync
//             </button>
//           </div>
//         </div>

//         {/* Visual Analytics Row */}
//         <Spin spinning={isSummaryLoading}>
//           <div className="analytics-grid">
//             {/* Core Web Vitals Donut */}
//             <div className="donut-chart-box">
//               <h4>CORE WEB VITALS DISTRIBUTION</h4>
//               <div className="donut-container">
//                 <div className="donut-ring" style={donutStyle}>
//                   <div className="donut-center"></div>
//                 </div>
//               </div>
//               <div className="donut-metrics-row">
//                 <div className="metric-item">
//                   <span className="label">LCP</span>
//                   <span className="val">{webVitalsRatios.lcp}</span>
//                 </div>
//                 <div className="metric-item">
//                   <span className="label">FID/INP</span>
//                   <span className="val">{webVitalsRatios.fid}</span>
//                 </div>
//                 <div className="metric-item">
//                   <span className="label">CLS</span>
//                   <span className="val">{webVitalsRatios.cls}</span>
//                 </div>
//               </div>
//             </div>

//             {/* Performance Waterfall */}
//             <div className="waterfall-box">
//               <h4>PERFORMANCE WATERFALL (MS)</h4>
//               <div className="waterfall-rows">
//                 {waterfallBars.map((bar, i) => (
//                   <div key={i} className="waterfall-row">
//                     <span>
//                       {bar.label} ({bar.val}ms)
//                     </span>
//                     <div className="bar-bg">
//                       <div className="bar-fill" style={{ width: bar.width, marginLeft: bar.marginLeft }}></div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </Spin>
//       </div>

//       {/* Switcher & Modern Tabs */}
//       <div className="ui-live-dashboard-toggle-bar">
//         <Segmented
//           value={viewMode}
//           onChange={(val: any) => setViewMode(val)}
//           options={[
//             {
//               label: (
//                 <Tooltip title="Summary Cards View">
//                   <div className="segmented-item">
//                     <AppstoreOutlined /> <span>Overview Cards</span>
//                   </div>
//                 </Tooltip>
//               ),
//               value: "overview",
//             },
//             {
//               label: (
//                 <Tooltip title="Detailed Graphs View">
//                   <div className="segmented-item">
//                     <BarChartOutlined /> <span>Graphs</span>
//                   </div>
//                 </Tooltip>
//               ),
//               value: "graphs",
//             },
//           ]}
//         />
//       </div>

//       <div className="ui-live-dashboard-tabs-wrapper">
//         <Tabs
//           activeKey={activeTabKey}
//           onChange={(key) => setActiveTabKey(key)}
//           items={items}
//           className="ui-live-custom-tabs"
//         />
//       </div>
//     </div>
//   );
// };


// "use client";

// import React, { useState, useEffect, useCallback, FC, useMemo } from "react";
// import axios from "axios";
// import { Tabs, Segmented, Tooltip, Spin } from "antd";
// import {
//   BarChartOutlined,
//   AppstoreOutlined,
//   GlobalOutlined,
//   BranchesOutlined,
//   ReloadOutlined,
// } from "@ant-design/icons";

// import { END_POINTS } from "@/constants/EndPoints";
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from "@/constants/graph-utils";

// import { UemSection } from "./UemSection";
// import { RumSection } from "./RumSection";

// import "./MetricsToggleTabs.css";

// interface UiReportDashboardProps {
//   status?: string;
//   runId?: string;
//   selectedPageUrls?: string[];
//   selectedTransaction?: any;
//   selectedPercent?: string; // "90th", "70th", "50th", or "avg"
//   summaryData?: any;
// }

// const initialGraphState = { series: [], categories: [], width: [], yAxis: [], table: [] };

// export const UiReportDashboard: FC<UiReportDashboardProps> = ({
//   status,
//   runId,
//   selectedPageUrls = [],
//   selectedTransaction,
//   selectedPercent = "avg",
//   summaryData: propSummaryData,
// }) => {
//   const [viewMode, setViewMode] = useState<"overview" | "graphs">("overview");
//   const [activeTabKey, setActiveTabKey] = useState<string>("1");
//   const [hasGraphTabBeenOpened, setHasGraphTabBeenOpened] = useState<boolean>(false);

//   // API State for GET_ALL_PERF_SUMMARY_RESULT_DATA
//   const [perfSummaryData, setPerfSummaryData] = useState<any>(null);
//   const [isSummaryLoading, setIsSummaryLoading] = useState<boolean>(false);

//   // Dynamic Graph States
//   const [graphData, setGraphData] = useState({
//     performanceScore: initialGraphState,
//     fcp: initialGraphState,
//     lcp: initialGraphState,
//     tbt: initialGraphState,
//     si: initialGraphState,
//     cls: initialGraphState,
//     fullPageLoadTime: initialGraphState,
//     fullPageLoadTiming: initialGraphState,
//     fullPageLoadOverTime: initialGraphState,
//     plwpltByTransactions: initialGraphState,
//     eltByTransactions: initialGraphState,
//   });

//   const [spinners, setSpinners] = useState<Record<string, boolean>>({});

//   const setSpinner = (key: string, isLoading: boolean) => {
//     setSpinners((prev) => ({ ...prev, [key]: isLoading }));
//   };

//   const setGraph = (key: string, data: any) => {
//     setGraphData((prev) => ({ ...prev, [key]: data }));
//   };

//   // -------------------------------------------------------------
//   // SAFE NUMBER PARSING & FORMATTING HELPERS
//   // -------------------------------------------------------------
//   const extractGraphVal = (graphObj: any): number => {
//     const dataArr = graphObj?.series?.[0]?.data;
//     if (!dataArr || !Array.isArray(dataArr) || dataArr.length === 0) return 0;
//     const lastVal = Number(dataArr[dataArr.length - 1]);
//     return isNaN(lastVal) ? 0 : lastVal;
//   };

//   const getVal = (obj: any, key: string): number | null => {
//     if (!obj || obj[key] === null || obj[key] === undefined) return null;
//     const num = Number(obj[key]);
//     return isNaN(num) ? null : num;
//   };

//   const fmtSec = (val: any, fallbackGraphVal: number = 0): string => {
//     if (val === null || val === undefined) {
//       val = fallbackGraphVal;
//     }
//     const numVal = Number(val);
//     if (isNaN(numVal) || numVal <= 0) return "0s";
    
//     // Check if raw value is in milliseconds (e.g. 1388ms or 12134ms)
//     const finalVal = numVal > 100 ? numVal / 1000 : numVal;
//     return `${Number(finalVal).toFixed(2)}s`;
//   };

//   const fmtMs = (val: any, fallbackGraphVal: number = 0): string => {
//     if (val === null || val === undefined) {
//       val = fallbackGraphVal;
//     }
//     const numVal = Number(val);
//     if (isNaN(numVal) || numVal <= 0) return "0ms";

//     return `${Math.round(numVal)}ms`;
//   };

//   // -------------------------------------------------------------
//   // 1. FETCH SUMMARY RESULT DATA
//   // -------------------------------------------------------------
//   const fetchSummaryResultData = useCallback(async () => {
//     if (!runId) return;

//     setIsSummaryLoading(true);

//     const params = {
//       runId: runId,
//       selectedUrl: selectedPageUrls?.join(","), 
//       selectedTransactions: Array.isArray(selectedTransaction)
//         ? selectedTransaction.join(",")
//         : selectedTransaction,
//     };

//     try {
//       const res = await axios.get(END_POINTS.GET_ALL_PERF_SUMMARY_RESULT_DATA, { params });
//       setPerfSummaryData(res.data);
//     } catch (error) {
//       console.error("Error fetching summary result data:", error);
//     } finally {
//       setIsSummaryLoading(false);
//     }
//   }, [runId, selectedPageUrls, selectedTransaction]);

//   useEffect(() => {
//     fetchSummaryResultData();
//   }, [fetchSummaryResultData]);

//   // -------------------------------------------------------------
//   // 2. EXTRACT METRICS BASED ON SELECTED PERCENTILE / AVG (DYNAMIC FIX)
//   // -------------------------------------------------------------
//   const activeMetrics = useMemo(() => {
//     const rawData = perfSummaryData || propSummaryData;
//     if (!rawData) return null;

//     const sel = (selectedPercent || "avg").toString().trim().toLowerCase();

//     // 🔴 CASE 1: AVERAGE DATA ("avg", "avgdata", "average")
//     if (sel.includes("avg") || sel.includes("average")) {
//       if (Array.isArray(rawData.avgData) && rawData.avgData.length > 0) {
//         return rawData.avgData[0];
//       }
//     }

//     // 🔴 CASE 2: PERCENTILES DATA ("90th", "70th", "50th")
//     if (rawData.percentiles) {
//       // Direct Match
//       if (rawData.percentiles[selectedPercent]) {
//         return rawData.percentiles[selectedPercent];
//       }
//       // Lowercase Match
//       if (rawData.percentiles[sel]) {
//         return rawData.percentiles[sel];
//       }
//       // Formatted Match (e.g. '90' -> '90th')
//       const formatted = sel.endsWith("th") ? sel : `${sel}th`;
//       if (rawData.percentiles[formatted]) {
//         return rawData.percentiles[formatted];
//       }
//     }

//     // Fallback: If nothing matches, send default avgData
//     return rawData.avgData?.[0] || null;

//   }, [perfSummaryData, propSummaryData, selectedPercent]);

//   // -------------------------------------------------------------
//   // 3. CORE WEB VITALS & WATERFALL COMPUTATIONS
//   // -------------------------------------------------------------
//   const webVitalsRatios = useMemo(() => {
//     const lcp = getVal(activeMetrics, "lcp");
//     const fid = getVal(activeMetrics, "dmit") ?? getVal(activeMetrics, "tbt");
//     const cls = getVal(activeMetrics, "cls");

//     return {
//       lcp: fmtSec(lcp, extractGraphVal(graphData.lcp)),
//       fid: fmtMs(fid, extractGraphVal(graphData.tbt)),
//       cls: (cls ?? extractGraphVal(graphData.cls) ?? 0).toFixed(3),
//     };
//   }, [activeMetrics, graphData]);

//   const donutStyle = useMemo(() => {
//     const lcp = getVal(activeMetrics, "lcp") || extractGraphVal(graphData.lcp) || 1;
//     const fid = getVal(activeMetrics, "dmit") || getVal(activeMetrics, "tbt") || extractGraphVal(graphData.tbt) || 1;
//     const cls = (getVal(activeMetrics, "cls") || extractGraphVal(graphData.cls) || 0.1) * 1000;

//     const total = lcp + fid + cls || 1;
//     const stop1 = Math.min(Math.round((lcp / total) * 100), 75);
//     const stop2 = Math.min(stop1 + Math.round((fid / total) * 100), 92);

//     return {
//       background: `conic-gradient(var(--db-accent) 0% ${stop1}%, var(--status-success) ${stop1}% ${stop2}%, #f59e0b ${stop2}% 100%)`,
//     };
//   }, [activeMetrics, graphData]);

//   const waterfallBars = useMemo(() => {
//     const dns = getVal(activeMetrics, "dnslt") || 0;
//     const connect = getVal(activeMetrics, "ct") || 0;
//     const ssl = getVal(activeMetrics, "spt") || 0;
//     const ttfb = getVal(activeMetrics, "tbt") || 0;
//     const download = getVal(activeMetrics, "dmpt") || 0;

//     const total = dns + connect + ssl + ttfb + download || 1;

//     let accumulated = 0;
//     const calcRow = (label: string, val: number) => {
//       const widthPct = total > 0 && val > 0 ? Math.max((val / total) * 100, 5) : 0;
//       const marginPct = total > 0 ? (accumulated / total) * 100 : 0;
//       accumulated += val;
//       return {
//         label,
//         val: Math.round(val),
//         width: `${widthPct.toFixed(1)}%`,
//         marginLeft: `${marginPct.toFixed(1)}%`,
//       };
//     };

//     return [
//       calcRow("DNS", dns),
//       calcRow("Connect", connect),
//       calcRow("SSL", ssl),
//       calcRow("TTFB", ttfb),
//       calcRow("Download", download),
//     ];
//   }, [activeMetrics]);

//   // -------------------------------------------------------------
//   // 4. DYNAMIC UEM & RUM CARDS WITH REAL DATA
//   // -------------------------------------------------------------
//   const dynamicUemCards = useMemo(() => {
//     const runLabel = runId ? `RUN-${runId.slice(-4)}` : "N/A";

//     const ps = getVal(activeMetrics, "ps");
//     const fcp = getVal(activeMetrics, "fcp");
//     const lcp = getVal(activeMetrics, "lcp");
//     const tbt = getVal(activeMetrics, "tbt");
//     const si = getVal(activeMetrics, "si");
//     const cls = getVal(activeMetrics, "cls");

//     // Performance score string calculation
//     let psDisplay = "0%";
//     if (ps !== null && ps !== undefined) {
//       psDisplay = ps > 1 ? `${Math.round(ps)}%` : `${Math.round(ps * 100)}%`;
//     } else {
//       psDisplay = `${extractGraphVal(graphData.performanceScore)}%`;
//     }

//     return [
//       {
//         title: "Performance Score",
//         value: psDisplay,
//         snapshotId: runLabel,
//       },
//       {
//         title: "First Contentful Paint (FCP)",
//         value: fmtMs(fcp, extractGraphVal(graphData.fcp)),
//         snapshotId: runLabel,
//       },
//       {
//         title: "Largest Contentful Paint (LCP)",
//         value: fmtMs(lcp, extractGraphVal(graphData.lcp)),
//         snapshotId: runLabel,
//       },
//       {
//         title: "Total Blocking Time (TBT)",
//         value: fmtMs(tbt, extractGraphVal(graphData.tbt)),
//         snapshotId: runLabel,
//       },
//       {
//         title: "Speed Index (SI)",
//         value: fmtMs(si, extractGraphVal(graphData.si)),
//         snapshotId: runLabel,
//       },
//       {
//         title: "Cumulative Layout Shift (CLS)",
//         value: (cls !== null && cls !== undefined ? cls : extractGraphVal(graphData.cls) || 0).toFixed(3),
//         snapshotId: runLabel,
//       },
//     ];
//   }, [activeMetrics, graphData, runId]);

//   const dynamicRumCards = useMemo(() => {
//     const rumLabel = runId ? `RUM-${runId.slice(-4)}` : "N/A";

//     const pld = getVal(activeMetrics, "pld");
//     const dmpt = getVal(activeMetrics, "dmpt");
//     const dmit = getVal(activeMetrics, "dmit");
//     const dmclt = getVal(activeMetrics, "dmclt");
//     const rpt = getVal(activeMetrics, "rpt");

//     return [
//       {
//         title: "Page Load Duration (PLD)",
//         value: fmtMs(pld, extractGraphVal(graphData.fullPageLoadTime)),
//         snapshotId: rumLabel,
//       },
//       {
//         title: "DOM Processing Time",
//         value: fmtMs(dmpt, extractGraphVal(graphData.fullPageLoadTiming)),
//         snapshotId: rumLabel,
//       },
//       {
//         title: "DOM Interactive Time",
//         value: fmtMs(dmit, extractGraphVal(graphData.fullPageLoadTiming)),
//         snapshotId: rumLabel,
//       },
//       {
//         title: "DOM Content Loaded",
//         value: fmtMs(dmclt, extractGraphVal(graphData.fullPageLoadOverTime)),
//         snapshotId: rumLabel,
//       },
//       {
//         title: "Render Processing Time",
//         value: fmtMs(rpt, extractGraphVal(graphData.eltByTransactions)),
//         snapshotId: rumLabel,
//       },
//     ];
//   }, [activeMetrics, graphData, runId]);

//   // -------------------------------------------------------------
//   // 5. GRAPH METRICS FETCHING
//   // -------------------------------------------------------------
//   const fetchGraphMetric = useCallback(
//     async (key: string, endpoint: string, label: string) => {
//       if (!runId) return;

//       setSpinner(key, true);
//       const params = {
//         runId: runId,
//         selectedUrl: selectedPageUrls?.join(","),
//         selectedTransactions: Array.isArray(selectedTransaction)
//           ? selectedTransaction.join(",")
//           : selectedTransaction,
//       };

//       try {
//         const res = await axios.get(endpoint, { params });
//         const filteredData = getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, label);
//         setGraph(key, filteredData);
//       } catch (error) {
//         console.error(`Error fetching ${key}:`, error);
//       } finally {
//         setSpinner(key, false);
//       }
//     },
//     [runId, selectedPageUrls, selectedTransaction]
//   );

//   const fetchAllGraphs = useCallback(
//     (isLivePolling = false) => {
//       fetchGraphMetric("performanceScore", END_POINTS.GET_ALL_PERF_AVG_PERFORMANCE_SCORE_DATA, "#AVG Performance Score (%)");
//       fetchGraphMetric("fcp", END_POINTS.GET_ALL_PERF_AVG_FCP_DATA, "#Average FCP (s)");
//       fetchGraphMetric("lcp", END_POINTS.GET_ALL_PERF_AVG_LCP_DATA, "#Average LCP (s)");
//       fetchGraphMetric("tbt", END_POINTS.GET_ALL_PERF_AVG_TBT_DATA, "#AVG Performance Score (%)");
//       fetchGraphMetric("si", END_POINTS.GET_ALL_PERF_AVG_SI_DATA, "#Average FCP (s)");
//       fetchGraphMetric("cls", END_POINTS.GET_ALL_PERF_AVG_CLS_DATA, "#Average LCP (s)");

//       fetchGraphMetric("fullPageLoadTime", END_POINTS.GET_ALL_PERF_AVG_FULLPSGELOADTIME_DATA, "#Average Response Time (s)");
//       fetchGraphMetric("fullPageLoadTiming", END_POINTS.GET_ALL_PERF_AVG_FULLPSGELOADTIMING_DATA, "#Average Response Time (s)");
//       fetchGraphMetric("plwpltByTransactions", END_POINTS.GET_ALL_PERF_AVG_PLWPLTBYTRANSACTION_DATA, "#Full Page Load Time (s)");
//       fetchGraphMetric("eltByTransactions", END_POINTS.GET_ALL_PERF_AVG_ELTBYTRANSACTION_DATA, "#Element Load Time (s)");

//       if (!isLivePolling) {
//         fetchGraphMetric("fullPageLoadOverTime", END_POINTS.GET_ALL_PERF_AVG_FULL_PAGELOAD_OVER_TIME_DATA, "#Full Page Load Time (s)");
//       }
//     },
//     [fetchGraphMetric]
//   );

//   useEffect(() => {
//     if (viewMode === "graphs" && !hasGraphTabBeenOpened) {
//       setHasGraphTabBeenOpened(true);
//     }
//   }, [viewMode, hasGraphTabBeenOpened]);

//   useEffect(() => {
//     if (selectedPageUrls && selectedPageUrls.length > 0) {
//       fetchAllGraphs(false);

//       if (status === "InProgress") {
//         const intervalId = setInterval(() => {
//           if (runId) {
//             fetchAllGraphs(true);
//             fetchSummaryResultData();
//           }
//         }, 30000);

//         return () => clearInterval(intervalId);
//       }
//     }
//   }, [status, runId, selectedPageUrls, fetchAllGraphs, fetchSummaryResultData]);

//   const items = [
//     {
//       key: "1",
//       label: `User Experience (UEM)`,
//       children:
//         viewMode === "graphs" ? (
//           <UemSection
//             performanceScore={graphData.performanceScore}
//             performanceScoreSpinner={spinners.performanceScore}
//             firstContentfulPaint={graphData.fcp}
//             firstContentfulPaintSpinner={spinners.fcp}
//             largestContentfulPaint={graphData.lcp}
//             largestContentfulPaintSpinner={spinners.lcp}
//             totalBlockingTime={graphData.tbt}
//             totalBlockingTimeSpinner={spinners.tbt}
//             cumulativeLayoutShift={graphData.cls}
//             cumulativeLayoutShiftSpinner={spinners.cls}
//             speedIndex={graphData.si}
//             speedIndexSpinner={spinners.si}
//           />
//         ) : (
//           <Spin spinning={isSummaryLoading}>
//             <div className="ui-live-dashboard-cards-grid">
//               {dynamicUemCards.map((card, idx) => (
//                 <div key={idx} className="ui-live-dashboard-metric-card">
//                   <div className="metric-header">
//                     <span>{card.title}</span>
//                   </div>
//                   <div className="metric-value">{card.value}</div>
//                   <div className="metric-footer">Run ID: {card.snapshotId || "N/A"}</div>
//                 </div>
//               ))}
//             </div>
//           </Spin>
//         ),
//     },
//     {
//       key: "2",
//       label: `Real User (RUM)`,
//       children:
//         viewMode === "graphs" ? (
//           <RumSection
//             pageLoadTiming={graphData.fullPageLoadTiming}
//             pageLoadTimingSpinner={spinners.fullPageLoadTiming}
//             pageLoadTime={graphData.fullPageLoadTime}
//             pageLoadTimeSpinner={spinners.fullPageLoadTime}
//             fullPageLoadOverTime={graphData.fullPageLoadOverTime}
//             fullPageLoadOverTimeSpinner={spinners.fullPageLoadOverTime}
//             fullPageLoadTimeByTransactionOverTime={graphData.plwpltByTransactions}
//             fullPageLoadTimeByTransactionOverTimeSpinner={spinners.plwpltByTransactions}
//             elementLoadTimeByTransactionOverTime={graphData.eltByTransactions}
//             elementLoadTimeByTransactionOverTimeSpinner={spinners.eltByTransactions}
//           />
//         ) : (
//           <Spin spinning={isSummaryLoading}>
//             <div className="ui-live-dashboard-cards-grid">
//               {dynamicRumCards.map((card, idx) => (
//                 <div key={idx} className="ui-live-dashboard-metric-card">
//                   <div className="metric-header">
//                     <span>{card.title}</span>
//                   </div>
//                   <div className="metric-value">{card.value}</div>
//                   <div className="metric-footer">Run ID: {card.snapshotId || "N/A"}</div>
//                 </div>
//               ))}
//             </div>
//           </Spin>
//         ),
//     },
//   ];

//   return (
//     <div className="ui-live-dashboard-container">
//       {/* Header Info */}
//       <div className="ui-live-dashboard-analytics-card">
//         <div className="analytics-card-header">
//           <div className="header-title-group">
//             <h3>ANALYTICS OVERVIEW ({(selectedPercent || "AVG").toUpperCase()})</h3>
//             <span className="live-status-pill">
//               <span className={`status-dot ${status === "InProgress" ? "pulsing" : ""}`}></span>
//               {status || "Completed"}
//             </span>
//           </div>

//           <div className="analytics-filter-bar">
//             <div className="filter-chip">
//               <GlobalOutlined className="chip-icon" />
//               <div className="chip-content">
//                 <span className="chip-label">Page Filter</span>
//                 <span className="chip-value">
//                   {selectedPageUrls?.length ? `${selectedPageUrls.length} Page(s) Selected` : "All Pages"}
//                 </span>
//               </div>
//             </div>

//             {selectedTransaction && (
//               <div className="filter-chip">
//                 <BranchesOutlined className="chip-icon" />
//                 <div className="chip-content">
//                   <span className="chip-label">Transaction</span>
//                   <span className="chip-value">
//                     {Array.isArray(selectedTransaction) ? selectedTransaction.join(", ") : selectedTransaction}
//                   </span>
//                 </div>
//               </div>
//             )}

//             <button className="filter-action-btn" onClick={() => fetchSummaryResultData()}>
//               <ReloadOutlined /> Sync
//             </button>
//           </div>
//         </div>

//         {/* Visual Analytics Row */}
//         <Spin spinning={isSummaryLoading}>
//           <div className="analytics-grid">
//             {/* Core Web Vitals Donut */}
//             <div className="donut-chart-box">
//               <h4>CORE WEB VITALS DISTRIBUTION</h4>
//               <div className="donut-container">
//                 <div className="donut-ring" style={donutStyle}>
//                   <div className="donut-center"></div>
//                 </div>
//               </div>
//               <div className="donut-metrics-row">
//                 <div className="metric-item">
//                   <span className="label">LCP</span>
//                   <span className="val">{webVitalsRatios.lcp}</span>
//                 </div>
//                 <div className="metric-item">
//                   <span className="label">FID/INP</span>
//                   <span className="val">{webVitalsRatios.fid}</span>
//                 </div>
//                 <div className="metric-item">
//                   <span className="label">CLS</span>
//                   <span className="val">{webVitalsRatios.cls}</span>
//                 </div>
//               </div>
//             </div>

//             {/* Performance Waterfall */}
//             <div className="waterfall-box">
//               <h4>PERFORMANCE WATERFALL (MS)</h4>
//               <div className="waterfall-rows">
//                 {waterfallBars.map((bar, i) => (
//                   <div key={i} className="waterfall-row">
//                     <span>
//                       {bar.label} ({bar.val}ms)
//                     </span>
//                     <div className="bar-bg">
//                       <div className="bar-fill" style={{ width: bar.width, marginLeft: bar.marginLeft }}></div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </Spin>
//       </div>

//       {/* Switcher & Modern Tabs */}
//       <div className="ui-live-dashboard-toggle-bar">
//         <Segmented
//           value={viewMode}
//           onChange={(val: any) => setViewMode(val)}
//           options={[
//             {
//               label: (
//                 <Tooltip title="Summary Cards View">
//                   <div className="segmented-item">
//                     <AppstoreOutlined /> <span>Overview Cards</span>
//                   </div>
//                 </Tooltip>
//               ),
//               value: "overview",
//             },
//             {
//               label: (
//                 <Tooltip title="Detailed Graphs View">
//                   <div className="segmented-item">
//                     <BarChartOutlined /> <span>Graphs</span>
//                   </div>
//                 </Tooltip>
//               ),
//               value: "graphs",
//             },
//           ]}
//         />
//       </div>

//       <div className="ui-live-dashboard-tabs-wrapper">
//         <Tabs
//           activeKey={activeTabKey}
//           onChange={(key) => setActiveTabKey(key)}
//           items={items}
//           className="ui-live-custom-tabs"
//         />
//       </div>
//     </div>
//   );
// };


"use client";

import React, { useState, useEffect, useCallback, FC, useMemo } from "react";
import axios from "axios";
import { Tabs, Segmented, Tooltip, Spin } from "antd";
import {
  BarChartOutlined,
  AppstoreOutlined,
  GlobalOutlined,
  BranchesOutlined,
  ReloadOutlined,
} from "@ant-design/icons";

import { END_POINTS } from "@/constants/EndPoints";
import { getGraphDataWithoutTable, X_AXIS_TYPE } from "@/constants/graph-utils";

import { UemSection } from "./UemSection";
import { RumSection } from "./RumSection";

import "./MetricsToggleTabs.css";

interface UiReportDashboardProps {
  status?: string;
  runId?: string;
  selectedPageUrls?: string[];
  selectedTransaction?: any;
  selectedPercent?: string; // "90th", "70th", "50th", or "avg"
  summaryData?: any;
}

const initialGraphState = { series: [], categories: [], width: [], yAxis: [], table: [] };

export const UiReportDashboard: FC<UiReportDashboardProps> = ({
  status,
  runId,
  selectedPageUrls = [],
  selectedTransaction,
  selectedPercent = "avg",
  summaryData: propSummaryData,
}) => {
  const [viewMode, setViewMode] = useState<"overview" | "graphs">("overview");
  const [activeTabKey, setActiveTabKey] = useState<string>("1");
  const [hasGraphTabBeenOpened, setHasGraphTabBeenOpened] = useState<boolean>(false);

  // API State for GET_ALL_PERF_SUMMARY_RESULT_DATA
  const [perfSummaryData, setPerfSummaryData] = useState<any>(null);
  const [isSummaryLoading, setIsSummaryLoading] = useState<boolean>(false);

  // Dynamic Graph States
  const [graphData, setGraphData] = useState({
    performanceScore: initialGraphState,
    fcp: initialGraphState,
    lcp: initialGraphState,
    tbt: initialGraphState,
    si: initialGraphState,
    cls: initialGraphState,
    fullPageLoadTime: initialGraphState,
    fullPageLoadTiming: initialGraphState,
    fullPageLoadOverTime: initialGraphState,
    plwpltByTransactions: initialGraphState,
    eltByTransactions: initialGraphState,
  });

  const [spinners, setSpinners] = useState<Record<string, boolean>>({});

  const setSpinner = (key: string, isLoading: boolean) => {
    setSpinners((prev) => ({ ...prev, [key]: isLoading }));
  };

  const setGraph = (key: string, data: any) => {
    setGraphData((prev) => ({ ...prev, [key]: data }));
  };

  // -------------------------------------------------------------
  // SAFE NUMBER PARSING & FORMATTING HELPERS
  // -------------------------------------------------------------
  const extractGraphVal = (graphObj: any): number => {
    const dataArr = graphObj?.series?.[0]?.data;
    if (!dataArr || !Array.isArray(dataArr) || dataArr.length === 0) return 0;
    const lastVal = Number(dataArr[dataArr.length - 1]);
    return isNaN(lastVal) ? 0 : lastVal;
  };

  const getVal = (obj: any, key: string): number | null => {
    if (!obj || obj[key] === null || obj[key] === undefined) return null;
    const num = Number(obj[key]);
    return isNaN(num) ? null : num;
  };

  const fmtSec = (val: any, fallbackGraphVal: number = 0): string => {
    if (val === null || val === undefined) {
      val = fallbackGraphVal;
    }
    const numVal = Number(val);
    if (isNaN(numVal) || numVal <= 0) return "0s";
    
    const finalVal = numVal > 100 ? numVal / 1000 : numVal;
    return `${Number(finalVal).toFixed(2)}s`;
  };

  const fmtMs = (val: any, fallbackGraphVal: number = 0): string => {
    if (val === null || val === undefined) {
      val = fallbackGraphVal;
    }
    const numVal = Number(val);
    if (isNaN(numVal) || numVal <= 0) return "0ms";

    return `${Math.round(numVal)}ms`;
  };

  // -------------------------------------------------------------
  // 1. FETCH SUMMARY RESULT DATA (STATS API)
  // Expected params: runId, selectedUrl, selectedTransactions
  // -------------------------------------------------------------
  const fetchSummaryResultData = useCallback(async () => {
    if (!runId) return;

    setIsSummaryLoading(true);

    const params: Record<string, any> = { runId };

    if (Array.isArray(selectedPageUrls) && selectedPageUrls.length > 0) {
      params.selectedUrl = selectedPageUrls.join(",");
    }

    if (selectedTransaction) {
      const txn = Array.isArray(selectedTransaction)
        ? selectedTransaction.join(",")
        : String(selectedTransaction);
      if (txn.trim()) params.selectedTransactions = txn;
    }

    try {
      const res = await axios.get(END_POINTS.GET_ALL_PERF_SUMMARY_RESULT_DATA, { params });
      setPerfSummaryData(res.data);
    } catch (error) {
      console.error("Error fetching summary result data:", error);
    } finally {
      setIsSummaryLoading(false);
    }
  }, [runId, selectedPageUrls, selectedTransaction]);

  useEffect(() => {
    fetchSummaryResultData();
  }, [fetchSummaryResultData]);

  // -------------------------------------------------------------
  // 2. EXTRACT METRICS BASED ON SELECTED PERCENTILE / AVG
  // -------------------------------------------------------------
  const activeMetrics = useMemo(() => {
    const rawData = perfSummaryData || propSummaryData;
    if (!rawData) return null;

    const sel = (selectedPercent || "avg").toString().trim().toLowerCase();

    // CASE 1: AVERAGE DATA ("avg", "avgdata", "average")
    if (sel.includes("avg") || sel.includes("average")) {
      if (Array.isArray(rawData.avgData) && rawData.avgData.length > 0) {
        return rawData.avgData[0];
      }
    }

    // CASE 2: PERCENTILES DATA ("90th", "70th", "50th")
    if (rawData.percentiles) {
      if (rawData.percentiles[selectedPercent]) return rawData.percentiles[selectedPercent];
      if (rawData.percentiles[sel]) return rawData.percentiles[sel];
      
      const formatted = sel.endsWith("th") ? sel : `${sel}th`;
      if (rawData.percentiles[formatted]) return rawData.percentiles[formatted];
    }

    return rawData.avgData?.[0] || null;

  }, [perfSummaryData, propSummaryData, selectedPercent]);
  console.log("Performance data ", graphData.performanceScore);

  // -------------------------------------------------------------
  // 3. CORE WEB VITALS & WATERFALL COMPUTATIONS
  // -------------------------------------------------------------
  const webVitalsRatios = useMemo(() => {
    const lcp = getVal(activeMetrics, "lcp");
    const fid = getVal(activeMetrics, "dmit") ?? getVal(activeMetrics, "tbt");
    const cls = getVal(activeMetrics, "cls");

    return {
      lcp: fmtSec(lcp, extractGraphVal(graphData.lcp)),
      fid: fmtMs(fid, extractGraphVal(graphData.tbt)),
      cls: (cls ?? extractGraphVal(graphData.cls) ?? 0).toFixed(3),
    };
  }, [activeMetrics, graphData]);

  const donutStyle = useMemo(() => {
    const lcp = getVal(activeMetrics, "lcp") || extractGraphVal(graphData.lcp) || 1;
    const fid = getVal(activeMetrics, "dmit") || getVal(activeMetrics, "tbt") || extractGraphVal(graphData.tbt) || 1;
    const cls = (getVal(activeMetrics, "cls") || extractGraphVal(graphData.cls) || 0.1) * 1000;

    const total = lcp + fid + cls || 1;
    const stop1 = Math.min(Math.round((lcp / total) * 100), 75);
    const stop2 = Math.min(stop1 + Math.round((fid / total) * 100), 92);

    return {
      background: `conic-gradient(var(--db-accent) 0% ${stop1}%, var(--status-success) ${stop1}% ${stop2}%, #f59e0b ${stop2}% 100%)`,
    };
  }, [activeMetrics, graphData]);

  const waterfallBars = useMemo(() => {
    const dns = getVal(activeMetrics, "dnslt") || 0;
    const connect = getVal(activeMetrics, "ct") || 0;
    const ssl = getVal(activeMetrics, "spt") || 0;
    const ttfb = getVal(activeMetrics, "tbt") || 0;
    const download = getVal(activeMetrics, "dmpt") || 0;

    const total = dns + connect + ssl + ttfb + download || 1;

    let accumulated = 0;
    const calcRow = (label: string, val: number) => {
      const widthPct = total > 0 && val > 0 ? Math.max((val / total) * 100, 5) : 0;
      const marginPct = total > 0 ? (accumulated / total) * 100 : 0;
      accumulated += val;
      return {
        label,
        val: Math.round(val),
        width: `${widthPct.toFixed(1)}%`,
        marginLeft: `${marginPct.toFixed(1)}%`,
      };
    };

    return [
      calcRow("DNS", dns),
      calcRow("Connect", connect),
      calcRow("SSL", ssl),
      calcRow("TTFB", ttfb),
      calcRow("Download", download),
    ];
  }, [activeMetrics]);

  // -------------------------------------------------------------
  // 4. DYNAMIC UEM & RUM CARDS
  // -------------------------------------------------------------
  const dynamicUemCards = useMemo(() => {
    const runLabel = runId ? `RUN-${runId.slice(-4)}` : "N/A";

    const ps = getVal(activeMetrics, "ps");
    const fcp = getVal(activeMetrics, "fcp");
    const lcp = getVal(activeMetrics, "lcp");
    const tbt = getVal(activeMetrics, "tbt");
    const si = getVal(activeMetrics, "si");
    const cls = getVal(activeMetrics, "cls");

    let psDisplay = "0%";
    if (ps !== null && ps !== undefined) {
      psDisplay = ps > 1 ? `${Math.round(ps)}%` : `${Math.round(ps * 100)}%`;
    } else {
      psDisplay = `${extractGraphVal(graphData.performanceScore)}%`;
    }

    return [
      { title: "Performance Score", value: psDisplay, snapshotId: runLabel },
      { title: "First Contentful Paint (FCP)", value: fmtMs(fcp, extractGraphVal(graphData.fcp)), snapshotId: runLabel },
      { title: "Largest Contentful Paint (LCP)", value: fmtMs(lcp, extractGraphVal(graphData.lcp)), snapshotId: runLabel },
      { title: "Total Blocking Time (TBT)", value: fmtMs(tbt, extractGraphVal(graphData.tbt)), snapshotId: runLabel },
      { title: "Speed Index (SI)", value: fmtMs(si, extractGraphVal(graphData.si)), snapshotId: runLabel },
      { title: "Cumulative Layout Shift (CLS)", value: (cls !== null && cls !== undefined ? cls : extractGraphVal(graphData.cls) || 0).toFixed(3), snapshotId: runLabel },
    ];
  }, [activeMetrics, graphData, runId]);

  const dynamicRumCards = useMemo(() => {
    const rumLabel = runId ? `RUM-${runId.slice(-4)}` : "N/A";

    const pld = getVal(activeMetrics, "pld");
    const dmpt = getVal(activeMetrics, "dmpt");
    const dmit = getVal(activeMetrics, "dmit");
    const dmclt = getVal(activeMetrics, "dmclt");
    const rpt = getVal(activeMetrics, "rpt");

    return [
      { title: "Page Load Duration (PLD)", value: fmtMs(pld, extractGraphVal(graphData.fullPageLoadTime)), snapshotId: rumLabel },
      { title: "DOM Processing Time", value: fmtMs(dmpt, extractGraphVal(graphData.fullPageLoadTiming)), snapshotId: rumLabel },
      { title: "DOM Interactive Time", value: fmtMs(dmit, extractGraphVal(graphData.fullPageLoadTiming)), snapshotId: rumLabel },
      { title: "DOM Content Loaded", value: fmtMs(dmclt, extractGraphVal(graphData.fullPageLoadOverTime)), snapshotId: rumLabel },
      { title: "Render Processing Time", value: fmtMs(rpt, extractGraphVal(graphData.eltByTransactions)), snapshotId: rumLabel },
    ];
  }, [activeMetrics, graphData, runId]);

  // -------------------------------------------------------------
  // 5. GRAPH METRICS FETCHING (FIXED PARAM NAMES & LABELS)
  // Expected params: runId, selectedPageUrl, selectedTransaction
  const parseDataSetGraphData = (apiData: any, defaultLabel: string) => {
  if (!apiData) return null;

  // Case A: Standard dataSets structure
  if (apiData.dataSets && Array.isArray(apiData.dataSets) && apiData.dataSets.length > 0) {
    const categories = (apiData.labels || []).map((lbl: any) => String(lbl));
    
    const series = apiData.dataSets.map((ds: any) => ({
      name: ds.label || defaultLabel,
      data: (ds.data || []).map((pt: any) => (typeof pt === "object" ? Number(pt?.y || 0) : Number(pt))),
    }));

    return {
      categories,
      series,
      width: categories.map(() => "auto"),
      yAxis: [],
      table: [],
    };
  }

  return null;
};
  // -------------------------------------------------------------
  const fetchGraphMetric = useCallback(
    async (key: string, endpoint: string, label: string) => {
      if (!runId) return;

      setSpinner(key, true);

      const params: Record<string, any> = { runId };

      // 🎯 Fix: Graph API expects 'selectedPageUrl'
      if (Array.isArray(selectedPageUrls) && selectedPageUrls.length > 0) {
        params.selectedPageUrl = selectedPageUrls.join(",");
      }

      // 🎯 Fix: Graph API expects singular 'selectedTransaction'
      if (selectedTransaction) {
        const txn = Array.isArray(selectedTransaction)
          ? selectedTransaction.join(",")
          : String(selectedTransaction);
        if (txn.trim() && txn !== "undefined") {
          params.selectedTransaction = txn;
        }
      }

      try {
        const res = await axios.get(endpoint, { params });
        const filteredData = getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, label);
        setGraph(key, filteredData);
      } catch (error) {
        console.error(`Error fetching graph metric [${key}]:`, error);
      } finally {
        setSpinner(key, false);
      }
    },
    [runId, selectedPageUrls, selectedTransaction]
  );

  const fetchAllGraphs = useCallback(
    (isLivePolling = false) => {
      // 🎯 Fix: Labels corrected for chart parsing
      fetchGraphMetric("performanceScore", END_POINTS.GET_ALL_PERF_AVG_PERFORMANCE_SCORE_DATA, "#AVG Performance Score (%)");
      fetchGraphMetric("fcp", END_POINTS.GET_ALL_PERF_AVG_FCP_DATA, "#Average FCP (s)");
      fetchGraphMetric("lcp", END_POINTS.GET_ALL_PERF_AVG_LCP_DATA, "#Average LCP (s)");
      fetchGraphMetric("tbt", END_POINTS.GET_ALL_PERF_AVG_TBT_DATA, "#Average TBT (ms)");
      fetchGraphMetric("si", END_POINTS.GET_ALL_PERF_AVG_SI_DATA, "#Average Speed Index (s)");
      fetchGraphMetric("cls", END_POINTS.GET_ALL_PERF_AVG_CLS_DATA, "#Average CLS");

      fetchGraphMetric("fullPageLoadTime", END_POINTS.GET_ALL_PERF_AVG_FULLPSGELOADTIME_DATA, "#Average Response Time (s)");
      fetchGraphMetric("fullPageLoadTiming", END_POINTS.GET_ALL_PERF_AVG_FULLPSGELOADTIMING_DATA, "#Average Response Time (s)");
      fetchGraphMetric("plwpltByTransactions", END_POINTS.GET_ALL_PERF_AVG_PLWPLTBYTRANSACTION_DATA, "#Full Page Load Time (s)");
      fetchGraphMetric("eltByTransactions", END_POINTS.GET_ALL_PERF_AVG_ELTBYTRANSACTION_DATA, "#Element Load Time (s)");

      if (!isLivePolling) {
        fetchGraphMetric("fullPageLoadOverTime", END_POINTS.GET_ALL_PERF_AVG_FULL_PAGELOAD_OVER_TIME_DATA, "#Full Page Load Time (s)");
      }
    },
    [fetchGraphMetric]
  );

  useEffect(() => {
    if (viewMode === "graphs" && !hasGraphTabBeenOpened) {
      setHasGraphTabBeenOpened(true);
    }
  }, [viewMode, hasGraphTabBeenOpened]);

  useEffect(() => {
    if (runId) {
      fetchAllGraphs(false);

      if (status === "InProgress") {
        const intervalId = setInterval(() => {
          fetchAllGraphs(true);
          fetchSummaryResultData();
        }, 30000);

        return () => clearInterval(intervalId);
      }
    }
  }, [status, runId, selectedPageUrls, selectedTransaction, fetchAllGraphs, fetchSummaryResultData]);

  const items = [
    {
      key: "1",
      label: `User Experience (UEM)`,
      children:
        viewMode === "graphs" ? (
          <UemSection
            performanceScore={graphData.performanceScore}
            performanceScoreSpinner={spinners.performanceScore}
            firstContentfulPaint={graphData.fcp}
            firstContentfulPaintSpinner={spinners.fcp}
            largestContentfulPaint={graphData.lcp}
            largestContentfulPaintSpinner={spinners.lcp}
            totalBlockingTime={graphData.tbt}
            totalBlockingTimeSpinner={spinners.tbt}
            cumulativeLayoutShift={graphData.cls}
            cumulativeLayoutShiftSpinner={spinners.cls}
            speedIndex={graphData.si}
            speedIndexSpinner={spinners.si}
          />
        ) : (
          <Spin spinning={isSummaryLoading}>
            <div className="ui-live-dashboard-cards-grid">
              {dynamicUemCards.map((card, idx) => (
                <div key={idx} className="ui-live-dashboard-metric-card">
                  <div className="metric-header">
                    <span>{card.title}</span>
                  </div>
                  <div className="metric-value">{card.value}</div>
                  <div className="metric-footer">Run ID: {card.snapshotId || "N/A"}</div>
                </div>
              ))}
            </div>
          </Spin>
        ),
    },
    {
      key: "2",
      label: `Real User (RUM)`,
      children:
        viewMode === "graphs" ? (
          <RumSection
            pageLoadTiming={graphData.fullPageLoadTiming}
            pageLoadTimingSpinner={spinners.fullPageLoadTiming}
            pageLoadTime={graphData.fullPageLoadTime}
            pageLoadTimeSpinner={spinners.fullPageLoadTime}
            fullPageLoadOverTime={graphData.fullPageLoadOverTime}
            fullPageLoadOverTimeSpinner={spinners.fullPageLoadOverTime}
            fullPageLoadTimeByTransactionOverTime={graphData.plwpltByTransactions}
            fullPageLoadTimeByTransactionOverTimeSpinner={spinners.plwpltByTransactions}
            elementLoadTimeByTransactionOverTime={graphData.eltByTransactions}
            elementLoadTimeByTransactionOverTimeSpinner={spinners.eltByTransactions}
          />
        ) : (
          <Spin spinning={isSummaryLoading}>
            <div className="ui-live-dashboard-cards-grid">
              {dynamicRumCards.map((card, idx) => (
                <div key={idx} className="ui-live-dashboard-metric-card">
                  <div className="metric-header">
                    <span>{card.title}</span>
                  </div>
                  <div className="metric-value">{card.value}</div>
                  <div className="metric-footer">Run ID: {card.snapshotId || "N/A"}</div>
                </div>
              ))}
            </div>
          </Spin>
        ),
    },
  ];

  return (
    <div className="ui-live-dashboard-container">
      {/* Header Info */}
      <div className="ui-live-dashboard-analytics-card">
        <div className="analytics-card-header">
          <div className="header-title-group">
            <h3>ANALYTICS OVERVIEW ({(selectedPercent || "AVG").toUpperCase()})</h3>
            <span className="live-status-pill">
              <span className={`status-dot ${status === "InProgress" ? "pulsing" : ""}`}></span>
              {status || "Completed"}
            </span>
          </div>

          <div className="analytics-filter-bar">
            <div className="filter-chip">
              <GlobalOutlined className="chip-icon" />
              <div className="chip-content">
                <span className="chip-label">Page Filter</span>
                <span className="chip-value">
                  {selectedPageUrls?.length ? `${selectedPageUrls.length} Page(s) Selected` : "All Pages"}
                </span>
              </div>
            </div>

            {selectedTransaction && (
              <div className="filter-chip">
                <BranchesOutlined className="chip-icon" />
                <div className="chip-content">
                  <span className="chip-label">Transaction</span>
                  <span className="chip-value">
                    {Array.isArray(selectedTransaction) ? selectedTransaction.join(", ") : selectedTransaction}
                  </span>
                </div>
              </div>
            )}

            <button className="filter-action-btn" onClick={() => fetchSummaryResultData()}>
              <ReloadOutlined /> Sync
            </button>
          </div>
        </div>

        {/* Visual Analytics Row */}
        <Spin spinning={isSummaryLoading}>
          <div className="analytics-grid">
            {/* Core Web Vitals Donut */}
            {/* <div className="donut-chart-box">
              <h4>CORE WEB VITALS DISTRIBUTION</h4>
              <div className="donut-container">
                <div className="donut-ring" style={donutStyle}>
                  <div className="donut-center"></div>
                </div>
              </div>
              <div className="donut-metrics-row">
                <div className="metric-item">
                  <span className="label">LCP</span>
                  <span className="val">{webVitalsRatios.lcp}</span>
                </div>
                <div className="metric-item">
                  <span className="label">FID/INP</span>
                  <span className="val">{webVitalsRatios.fid}</span>
                </div>
                <div className="metric-item">
                  <span className="label">CLS</span>
                  <span className="val">{webVitalsRatios.cls}</span>
                </div>
              </div>
            </div> */}
            {/* Enhanced Core Web Vitals Distribution */}
            <div className="donut-chart-box">
              <div className="donut-box-header">
                <div className="title-with-pulse">
                  <span className="live-pulse-dot"></span>
                  <h4>CORE WEB VITALS DISTRIBUTION</h4>
                </div>
                <span className="p75-badge">p75 Assessment</span>
              </div>

              {/* Animated Donut Ring with Center Indicator */}
              <div className="donut-container">
                <div className="donut-ring" style={donutStyle}>
                  <div className="donut-center">
                    <span className="center-vitals-label">CWV</span>
                    <span className="center-vitals-sub">RATIO</span>
                  </div>
                </div>
              </div>

              {/* Status Breakdown Legend */}
              <div className="donut-legend-bar">
                <div className="legend-chip good">
                  <span className="legend-dot"></span> Good
                </div>
                <div className="legend-chip needs">
                  <span className="legend-dot"></span> Needs Imp.
                </div>
                <div className="legend-chip poor">
                  <span className="legend-dot"></span> Poor
                </div>
              </div>

              {/* Informative & Animated Metrics Row with Health Badges */}
              <div className="donut-metrics-row">
                {/* LCP Metric */}
                {(() => {
                  const numLcp = parseFloat(webVitalsRatios.lcp);
                  const isPoor = numLcp > 4.0;
                  const isNeeds = numLcp > 2.5 && numLcp <= 4.0;
                  const statusClass = isPoor ? "poor" : isNeeds ? "needs" : "good";
                  const statusLabel = isPoor ? "Poor" : isNeeds ? "Needs Imp." : "Good";
                  return (
                    <div className={`metric-item ${statusClass}`}>
                      <div className="metric-item-top">
                        <span className="label">LCP</span>
                        <span className={`status-pill ${statusClass}`}>{statusLabel}</span>
                      </div>
                      <span className="val">{webVitalsRatios.lcp}</span>
                      <span className="threshold-hint">&le; 2.5s</span>
                    </div>
                  );
                })()}

                {/* FID / INP Metric */}
                {(() => {
                  const numFid = parseFloat(webVitalsRatios.fid);
                  const isPoor = numFid > 300;
                  const isNeeds = numFid > 100 && numFid <= 300;
                  const statusClass = isPoor ? "poor" : isNeeds ? "needs" : "good";
                  const statusLabel = isPoor ? "Poor" : isNeeds ? "Needs Imp." : "Good";
                  return (
                    <div className={`metric-item ${statusClass}`}>
                      <div className="metric-item-top">
                        <span className="label">FID/INP</span>
                        <span className={`status-pill ${statusClass}`}>{statusLabel}</span>
                      </div>
                      <span className="val">{webVitalsRatios.fid}</span>
                      <span className="threshold-hint">&le; 200ms</span>
                    </div>
                  );
                })()}

                {/* CLS Metric */}
                {(() => {
                  const numCls = parseFloat(webVitalsRatios.cls);
                  const isPoor = numCls > 0.25;
                  const isNeeds = numCls > 0.1 && numCls <= 0.25;
                  const statusClass = isPoor ? "poor" : isNeeds ? "needs" : "good";
                  const statusLabel = isPoor ? "Poor" : isNeeds ? "Needs Imp." : "Good";
                  return (
                    <div className={`metric-item ${statusClass}`}>
                      <div className="metric-item-top">
                        <span className="label">CLS</span>
                        <span className={`status-pill ${statusClass}`}>{statusLabel}</span>
                      </div>
                      <span className="val">{webVitalsRatios.cls}</span>
                      <span className="threshold-hint">&le; 0.1</span>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Performance Waterfall */}
            <div className="waterfall-box">
              <h4>PERFORMANCE WATERFALL (MS)</h4>
              <div className="waterfall-rows">
                {waterfallBars.map((bar, i) => (
                  <div key={i} className="waterfall-row">
                    <span>
                      {bar.label} ({bar.val}ms)
                    </span>
                    <div className="bar-bg">
                      <div className="bar-fill" style={{ width: bar.width, marginLeft: bar.marginLeft }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Spin>
      </div>

      {/* Switcher & Modern Tabs */}
      <div className="ui-live-dashboard-toggle-bar">
        <Segmented
          value={viewMode}
          onChange={(val: any) => setViewMode(val)}
          options={[
            {
              label: (
                <Tooltip title="Summary Cards View">
                  <div className="segmented-item">
                    <AppstoreOutlined /> <span>Overview Cards</span>
                  </div>
                </Tooltip>
              ),
              value: "overview",
            },
            {
              label: (
                <Tooltip title="Detailed Graphs View">
                  <div className="segmented-item">
                    <BarChartOutlined /> <span>Graphs</span>
                  </div>
                </Tooltip>
              ),
              value: "graphs",
            },
          ]}
        />
      </div>

      <div className="ui-live-dashboard-tabs-wrapper">
        <Tabs
          activeKey={activeTabKey}
          onChange={(key) => setActiveTabKey(key)}
          items={items}
          className="ui-live-custom-tabs"
        />
      </div>
    </div>
  );
};