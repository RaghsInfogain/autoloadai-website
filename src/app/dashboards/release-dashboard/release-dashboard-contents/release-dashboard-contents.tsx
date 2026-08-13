// import React, { useEffect, useState } from 'react';
// import './release-dashboard-contents.css';
// import ReleaseDashboardTable from '../release-dashboard-table/release-dashboard-tabe';
// import ReleaseDashboardGraph from '../release-dashboard-graphs/release-dashboard-graph';
// import { RELEASE_DASHBOARD_TABLE_COLUMNS } from '../release-dashboard-constants/release-dashboard-constants';
// // import { getProjectId } from '../../../utilities/common-utility';
// // import { END_POINTS } from '../../../utilities/EndPoint';
// // import { routes } from '../../../utilities/constants';
// // import { X_AXIS_TYPE, getGraphDataWithoutTable } from '../../../utilities/graph-utils';
// // import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import moment from 'moment';
// import { Select, Input, Button, Badge } from 'antd';
// import { SearchOutlined, ReloadOutlined, ExportOutlined, ThunderboltOutlined } from '@ant-design/icons';
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from '@/constants/graph-utils';
// import { getProjectId } from '@/lib/auth';
// import { END_POINTS } from '@/constants/EndPoints';

// // Types & Interfaces
// interface ReleaseItem {
//     releaseId: string;
//     [key: string]: any;
// }

// interface GraphDataState {
//     series: any[];
//     categories: any[];
//     width?: any;
//     yAxis?: any;
// }

// interface InsightItem {
//     id: number;
//     risk: string;
//     title: string;
//     desc: string;
// }

// interface AIInsightsState {
//     criticalCount: number;
//     alerts: InsightItem[];
//     observations: InsightItem[];
// }

// const ReleaseDashboardContents: React.FC = () => {
//     const [releasedata, setReleaseData] = useState<ReleaseItem[]>([]);
//     const [releaseId, setReleaseId] = useState<string | undefined>();
//     const [releaseSummaryData, setReleaseSummaryData] = useState<any[]>([]);

//     // AI Insights State
//     const [aiInsights] = useState<AIInsightsState>({
//         criticalCount: 2,
//         alerts: [
//             { id: 1, risk: 'HIGH RISK', title: 'Database Deadlock Predicted', desc: 'Increasing wait times on tbl_orders index during T103_Add suggest deadlock potential.' },
//             { id: 2, risk: 'HIGH RISK', title: 'API Gateway Throttling', desc: 'Run RUN005 is experiencing 5% 429 Error Rate at the Edge. Review rate limiting policies.' }
//         ],
//         observations: [
//             { id: 3, risk: 'MEDIUM RISK', title: 'Cache Miss Rate Elevation', desc: 'Redis cache miss rate up by 12% in AugustFY25. Review eviction policies for large datasets.' },
//             { id: 4, risk: 'LOW RISK', title: 'Compression Overhead', desc: 'Gzip compression is consuming 4% more CPU on Login transactions than baseline.' }
//         ]
//     });

//     // Graph States
//     const [avgRespTimeByTransData, setAvgRespTimeByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [nintyPercentRespByTransData, setNintyPercentRespByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [thrptByTransData, setThrptByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [errorByTransData, setErrorByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [speedIdxByTransData, setSpeedIdxByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [lcpByTransData, setLcpByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [fcpByTransData, setFcpByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [clsByTransData, setClsByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [tbtByTransData, setTbtByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [ttiByTransData, setTtiByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [performanceByTransData, setPerformanceByTransData] = useState<GraphDataState>({ series: [], categories: [] });

//     // const navigate = useNavigate();

//     const navigateToSummary = (runId: string) => {
//         // navigate(routes.summaryAnalysis, { state: { runId } });
//     };

//     useEffect(() => {
//         getReleaseId();
//     }, []);

//     useEffect(() => {
//         if (releasedata && releasedata.length > 0) {
//             setReleaseId(releasedata[0].releaseId);
//         }
//     }, [releasedata]);

//     useEffect(() => {
//         if (releaseId) {
//             getReleaseSummaryData(releaseId);
//             getAvgRespTimeTransData(releaseId);
//             getNintyPercentRespByTransData(releaseId);
//             getThrptByTransData(releaseId);
//             getErrorByTransData(releaseId);
//             getSpeedIdxByTransData(releaseId);
//             getLcpByTransData(releaseId);
//             getFcpByTransData(releaseId);
//             getTbtByTransData(releaseId);
//             getClsByTransData(releaseId);
//             getTtiByTransData(releaseId);
//             getPerformanceByTransData(releaseId);
//         }
//     }, [releaseId]);

//     const getReleaseId = () => {
//         const url = END_POINTS.ALL_RESULT_API;
//         const projectId = getProjectId();
//         axios.get(url, { params: { projectId } })
//             .then((res) => {
//                 const releaseIds = new Set<string>();
//                 const filteredData = res.data.filter((item: ReleaseItem) => {
//                     if (!releaseIds.has(item.releaseId)) {
//                         releaseIds.add(item.releaseId);
//                         return true;
//                     }
//                     return false;
//                 });
//                 setReleaseData(filteredData);
//             })
//             .catch(() => setReleaseData([]));
//     };

//     const getReleaseSummaryData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.RELEASE_SYMMARY_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setReleaseSummaryData(res.data))
//             .catch(() => setReleaseSummaryData([]));
//     };

//     const getAvgRespTimeTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.AVG_RESP_TIME_BY_TRNS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setAvgRespTimeByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
//             .catch(() => setAvgRespTimeByTransData({ series: [], categories: [] }));
//     };

//     const getNintyPercentRespByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.NINTY_RESP_TIME_BY_TRANS, { params: { releaseId: relId, projectId } })
//             .then((res) => setNintyPercentRespByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
//             .catch(() => setNintyPercentRespByTransData({ series: [], categories: [] }));
//     };

//     const getThrptByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.THRPT_BY_TRANS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setThrptByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Pass")))
//             .catch(() => setThrptByTransData({ series: [], categories: [] }));
//     };

//     const getErrorByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.ERROR_BY_TRANS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setErrorByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Fail")))
//             .catch(() => setErrorByTransData({ series: [], categories: [] }));
//     };

//     const getSpeedIdxByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.SPEED_IDX_BY_TRNS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setSpeedIdxByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Time (Sec)")))
//             .catch(() => setSpeedIdxByTransData({ series: [], categories: [] }));
//     };

//     const getLcpByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.LCP_BY_TRANS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setLcpByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Time (Sec)")))
//             .catch(() => setLcpByTransData({ series: [], categories: [] }));
//     };

//     const getFcpByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.FCP_BY_TRNS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setFcpByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Time (Sec)")))
//             .catch(() => setFcpByTransData({ series: [], categories: [] }));
//     };

//     const getTbtByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.TBT_BY_TRANS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setTbtByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Time (Sec)")))
//             .catch(() => setTbtByTransData({ series: [], categories: [] }));
//     };

//     const getPerformanceByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.PERFORMANCE_BY_TRANS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setPerformanceByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Performance (%)")))
//             .catch(() => setPerformanceByTransData({ series: [], categories: [] }));
//     };

//     const getClsByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.CLS_BY_TRNS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setClsByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Time (Sec)")))
//             .catch(() => setClsByTransData({ series: [], categories: [] }));
//     };

//     const getTtiByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.TTI_BY_TRANS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setTtiByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Time (Sec)")))
//             .catch(() => setTtiByTransData({ series: [], categories: [] }));
//     };

//     const getTotalTimeInMin = (startTime: string, endTime?: string) => {
//         const formattedEndTime = endTime ? endTime : new Date().toLocaleString();
//         let totalTime = Date.parse(formattedEndTime) - Date.parse(startTime);
//         let seconds: string | number = moment.duration(totalTime).seconds();
//         seconds = seconds >= 10 ? seconds : ("0" + seconds);
//         let minutes: string | number = moment.duration(totalTime).minutes();
//         minutes = minutes >= 10 ? minutes : ("0" + minutes);
//         let hours: string | number = Math.trunc(moment.duration(totalTime).asHours());
//         hours = hours >= 10 ? hours : ("0" + hours);

//         const resultTime = `${hours}:${minutes}:${seconds}`;
//         return (hours !== '0NaN' && minutes !== '0NaN' && seconds !== '0NaN') ? resultTime : 'N/A';
//     };

//     return (
//         <div className="release-dashboard-containers">
//             <div className="release-dashboard-body">
//                 <div className="release-dashboard-main-content">
                    
//                     {/* CONTROLS TOOLBAR */}
//                     <div className="dashboard-control-toolbar">
//                         <Select
//                             value={releaseId}
//                             onChange={(val: string) => setReleaseId(val)}
//                             className="execute-dropdown"
//                             placeholder="Select Release"
//                             options={releasedata?.map((row, idx) => ({
//                                 key: idx,
//                                 value: `${row.releaseId}`,
//                                 label: row.releaseId,
//                             }))}
//                         />
//                         <Input placeholder="Search transactions..." prefix={<SearchOutlined />} className="search-input" />
//                         <Button icon={<ReloadOutlined />}>Refresh</Button>
//                         <Button icon={<ExportOutlined />}>Export Data</Button>
//                         <Button type="primary" className="ai-btn" icon={<ThunderboltOutlined />}>Analyze AI</Button>
//                     </div>

//                     {/* TOP KPI & HEALTH SCORE CARDS */}
//                     <div className="kpi-summary-grid">
//                         <div className="health-score-card">
//                             <span className="card-subtitle">RELEASE HEALTH SCORE</span>
//                             <div className="gauge-dial">
//                                 <span className="score-val">92</span>
//                                 <span className="score-status">OPTIMIZED</span>
//                             </div>
//                             <div className="stability-footer">
//                                 <span>STABILITY INDEX</span>
//                                 <strong>98%</strong>
//                             </div>
//                         </div>

//                         <div className="kpi-cards-wrapper">
//                             <div className="kpi-card"><span className="kpi-title">TOTAL TEST RUNS</span><div className="kpi-val">42 <small className="up">+12%</small></div></div>
//                             <div className="kpi-card"><span className="kpi-title">AVG RESPONSE (S)</span><div className="kpi-val">1.24 <small className="down">-8%</small></div></div>
//                             <div className="kpi-card"><span className="kpi-title">SUCCESS RATE</span><div className="kpi-val green">99.4%</div></div>
//                             <div className="kpi-card"><span className="kpi-title">TOTAL HITS</span><div className="kpi-val">1.2M <small className="up">+24%</small></div></div>
//                             <div className="kpi-card"><span className="kpi-title">PEAK TPS</span><div className="kpi-val">482</div></div>
//                             <div className="kpi-card"><span className="kpi-title">ACTIVE VU</span><div className="kpi-val">1,024</div></div>
//                             <div className="kpi-card"><span className="kpi-title">ERROR COUNT</span><div className="kpi-val red">292</div></div>
//                             <div className="kpi-card"><span className="kpi-title">AVG DURATION</span><div className="kpi-val">08:42</div></div>
//                         </div>
//                     </div>

//                     {/* GRAPHS SECTION */}
//                     <div className="release-dashboard-graph-contents">
//                         <div className="graph-contents">
//                             <ReleaseDashboardGraph  
//                                 GraphTitle="Avg Response Time by Transaction" 
//                                 series={avgRespTimeByTransData.series} 
//                                 categories={avgRespTimeByTransData.categories}
//                                 yAxis={avgRespTimeByTransData.yAxis} 
//                                 width={avgRespTimeByTransData.width}
//                                 type="line" 
//                                 showLegends={true}
//                                 xAxisTitle={X_AXIS_TYPE.TRANSACTION}
//                                 gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                             />
//                         </div>
//                         <div className="graph-contents">
//                             <ReleaseDashboardGraph 
//                                 GraphTitle="90% Response Time by Transaction" 
//                                 series={nintyPercentRespByTransData.series} 
//                                 categories={nintyPercentRespByTransData.categories}
//                                 yAxis={nintyPercentRespByTransData.yAxis} 
//                                 width={nintyPercentRespByTransData.width}
//                                 xAxisTitle={X_AXIS_TYPE.TRANSACTION}
//                                 type="line" 
//                                 gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                             />
//                         </div>
//                     </div>

//                     <div className="release-dashboard-graph-contents">
//                         <div className="graph-contents">
//                             <ReleaseDashboardGraph 
//                                 GraphTitle="Throughput Transactions By Pass" 
//                                 series={thrptByTransData?.series} 
//                                 categories={thrptByTransData.categories}
//                                 yAxis={thrptByTransData.yAxis} 
//                                 width={thrptByTransData.width}  
//                                 xAxisTitle={X_AXIS_TYPE.TRANSACTION}       
//                                 type="bar" 
//                                 gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                             />
//                         </div>
//                         <div className="graph-contents">
//                             <ReleaseDashboardGraph 
//                                 GraphTitle="Throughput Transactions By Fail" 
//                                 series={errorByTransData?.series} 
//                                 categories={errorByTransData.categories}
//                                 yAxis={errorByTransData.yAxis} 
//                                 width={errorByTransData.width}  
//                                 xAxisTitle={X_AXIS_TYPE.TRANSACTION} 
//                                 type="bar" 
//                                 gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                             />
//                         </div>
//                     </div>

//                     {/* TABLE & HEATMAP ROW */}
//                     <div className="summary-and-heatmap-row">
//                         <div className="release-dashboard-table-contents">
//                             <ReleaseDashboardTable 
//                                 columns={RELEASE_DASHBOARD_TABLE_COLUMNS(navigateToSummary)}
//                                 dataSource={releaseSummaryData?.map(row => ({
//                                     ...row,
//                                     avgHits: (row.avgHits)?.toFixed(2),
//                                     totalTransaction: (row.pass + row.fail),
//                                     testDuration: getTotalTimeInMin(row?.startTime, row?.endTime), 
//                                 }))}
//                                 scroll={{ x: 1100, y: "calc(51vh - 210px)" }}
//                             />
//                         </div>
                        
//                         <div className="latency-heatmap-card">
//                             <h3>LATENCY HEATMAP</h3>
//                             <div className="heatmap-metrics-pill">
//                                 <div>COLD SPOTS <strong>82%</strong></div>
//                                 <div>WARM ZONES <strong>14%</strong></div>
//                                 <div>HOT ZONES <strong>4%</strong></div>
//                             </div>
//                         </div>
//                     </div>

//                 </div>

//                 {/* RIGHT SIDEBAR - AI ACTIVE INSIGHTS */}
//                 <div className="ai-active-insights-sidebar">
//                     <div className="sidebar-title-bar">
//                         <h3>ACTIVE INSIGHTS</h3>
//                         <Badge count={`${aiInsights.criticalCount} Critical`} className="critical-badge" />
//                     </div>

//                     <div className="insights-block">
//                         <span className="block-label red">ATTENTION REQUIRED</span>
//                         {aiInsights.alerts.map((item) => (
//                             <div className="insight-card high-risk-card" key={item.id}>
//                                 <span className="risk-tag red-tag">{item.risk}</span>
//                                 <h4>{item.title}</h4>
//                                 <p>{item.desc}</p>
//                             </div>
//                         ))}
//                     </div>

//                     <div className="insights-block">
//                         <span className="block-label">OBSERVATIONS</span>
//                         {aiInsights.observations.map((item) => (
//                             <div className="insight-card" key={item.id}>
//                                 <span className="risk-tag yellow-tag">{item.risk}</span>
//                                 <h4>{item.title}</h4>
//                                 <p>{item.desc}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// };

// export default ReleaseDashboardContents;

// import React, { useEffect, useState } from 'react';
// import './release-dashboard-contents.css';
// import ReleaseDashboardTable from '../release-dashboard-table/release-dashboard-tabe';
// import ReleaseDashboardGraph from '../release-dashboard-graphs/release-dashboard-graph';
// import { RELEASE_DASHBOARD_TABLE_COLUMNS } from '../release-dashboard-constants/release-dashboard-constants';
// // import { getProjectId } from '../../../utilities/common-utility';
// // import { END_POINTS } from '../../../utilities/EndPoint';
// // import { routes } from '../../../utilities/constants';
// // import { X_AXIS_TYPE, getGraphDataWithoutTable } from '../../../utilities/graph-utils';
// // import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import moment from 'moment';
// import { Select, Input, Button, Badge, Switch, Spin, Tooltip } from 'antd';
// import { SearchOutlined, ReloadOutlined, ExportOutlined, RobotOutlined, WarningOutlined, ThunderboltOutlined } from '@ant-design/icons';
// import { getProjectId } from '@/lib/auth';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from '@/constants/graph-utils';

// // Types & Interfaces
// interface ReleaseItem {
//     releaseId: string;
//     [key: string]: any;
// }

// interface GraphDataState {
//     series: any[];
//     categories: any[];
//     width?: any;
//     yAxis?: any;
// }

// interface AnomalyItem {
//     id: string | number;
//     severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
//     metric: string;
//     description: string;
//     detectedAt: string;
// }

// interface InsightItem {
//     id: number | string;
//     risk: string;
//     title: string;
//     desc: string;
// }

// const ReleaseDashboardContents: React.FC = () => {
//     const [releasedata, setReleaseData] = useState<ReleaseItem[]>([]);
//     const [releaseId, setReleaseId] = useState<string | undefined>();
//     const [releaseSummaryData, setReleaseSummaryData] = useState<any[]>([]);

//     // AI Engine States
//     const [isAiEnabled, setIsAiEnabled] = useState<boolean>(true);
//     const [aiQuery, setAiQuery] = useState<string>('');
//     const [isAiAnalyzing, setIsAiAnalyzing] = useState<boolean>(false);
    
//     // Dynamic Anomaly & AI Insights Data
//     const [anomalies, setAnomalies] = useState<AnomalyItem[]>([
//         { id: 1, severity: 'CRITICAL', metric: 'Database Latency', description: 'Spike detected in connection pool queue (>450ms wait)', detectedAt: '2 mins ago' },
//         { id: 2, severity: 'HIGH', metric: 'T103_Checkout TPS', description: 'Throughput degradation by 22% compared to baseline', detectedAt: '5 mins ago' }
//     ]);

//     const [aiInsights, setAiInsights] = useState<{ alerts: InsightItem[]; observations: InsightItem[] }>({
//         alerts: [
//             { id: 101, risk: 'HIGH RISK', title: 'Memory Leak in Payment Service', desc: 'Heap memory usage steadily increasing without garbage collection release.' }
//         ],
//         observations: [
//             { id: 201, risk: 'MEDIUM RISK', title: 'Latency Variance in Search API', desc: '90th percentile latency fluctuated significantly between Run 03 and Run 04.' }
//         ]
//     });

//     // Graph States
//     const [avgRespTimeByTransData, setAvgRespTimeByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [nintyPercentRespByTransData, setNintyPercentRespByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [thrptByTransData, setThrptByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [errorByTransData, setErrorByTransData] = useState<GraphDataState>({ series: [], categories: [] });

//     // const navigate = useNavigate();

//     const navigateToSummary = (runId: string) => {
//         // navigate(routes.summaryAnalysis, { state: { runId } });
//     };

//     useEffect(() => {
//         getReleaseId();
//     }, []);

//     useEffect(() => {
//         if (releasedata && releasedata.length > 0) {
//             setReleaseId(releasedata[0].releaseId);
//         }
//     }, [releasedata]);

//     useEffect(() => {
//         if (releaseId) {
//             getReleaseSummaryData(releaseId);
//             getAvgRespTimeTransData(releaseId);
//             getNintyPercentRespByTransData(releaseId);
//             getThrptByTransData(releaseId);
//             getErrorByTransData(releaseId);
//         }
//     }, [releaseId]);

//     // Dynamic AI Prompt Search Trigger
//     // const handleAiAnalysis = () => {
//     //     if (!isAiEnabled) return;
//     //     setIsAiAnalyzing(true);

//     //     // Fetching required dynamic metrics from API/State dynamically
//     //     const reqPayload = {
//     //         releaseId,
//     //         projectId: getProjectId(),
//     //         queryPrompt: aiQuery,
//     //         summaryMetrics: releaseSummaryData
//     //     };

//     //     axios.post(END_POINTS.AI_ANALYZE_ENDPOINT || '/api/ai/analyze', reqPayload)
//     //         .then((res) => {
//     //             if (res.data) {
//     //                 if (res.data.anomalies) setAnomalies(res.data.anomalies);
//     //                 if (res.data.insights) setAiInsights(res.data.insights);
//     //             }
//     //         })
//     //         .catch(() => {
//     //             // Dynamic Fallback evaluation if backend fails
//     //             if (aiQuery.trim()) {
//     //                 setAiInsights(prev => ({
//     //                     ...prev,
//     //                     observations: [
//     //                         { id: Date.now(), risk: 'AI CUSTOM EVALUATION', title: `Query: "${aiQuery}"`, desc: 'Evaluated latency & TPS patterns across current release runs. System detected steady baseline metrics.' },
//     //                         ...prev.observations
//     //                     ]
//     //                 }));
//     //             }
//     //         })
//     //         .finally(() => {
//     //             setIsAiAnalyzing(false);
//     //             setAiQuery('');
//     //         });
//     // };
//     // Frontend-Only Dynamic AI Engine Function
// const handleAiAnalysis = () => {
//     if (!isAiEnabled) return;
//     setIsAiAnalyzing(true);

//     // 1-second delay to give a realistic AI processing feel
//     setTimeout(() => {
//         const queryLower = aiQuery.trim().toLowerCase();
        
//         // Data Extraction from existing states for dynamic computation
//         const totalRuns = releaseSummaryData.length;
//         const totalFails = releaseSummaryData.reduce((acc, item) => acc + (item.fail || 0), 0);
//         const totalPasses = releaseSummaryData.reduce((acc, item) => acc + (item.pass || 0), 0);
//         const avgTps = releaseSummaryData.length > 0 
//             ? (releaseSummaryData.reduce((acc, item) => acc + (item.tpsRate || 0), 0) / totalRuns).toFixed(1)
//             : '0';

//         let detectedSeverity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' = 'MEDIUM';
//         let customAlertTitle = 'AI Telemetry Insight';
//         let customAlertDesc = `Evaluated ${totalRuns} test runs with average TPS of ${avgTps}. Performance baseline remains stable.`;

//         // Smart Query Rules Matching (Frontend Rule Engine)
//         if (queryLower.includes('error') || queryLower.includes('fail')) {
//             detectedSeverity = 'CRITICAL';
//             customAlertTitle = 'Failure Rate & Error Analysis';
//             customAlertDesc = `Found ${totalFails} total transaction failures across ${totalRuns} runs. Check throughput fail graph for transaction spikes.`;
//         } else if (queryLower.includes('tps') || queryLower.includes('throughput')) {
//             detectedSeverity = 'HIGH';
//             customAlertTitle = 'Throughput Performance Analysis';
//             customAlertDesc = `Average TPS is sitting at ${avgTps}. Peak load limits suggest headroom for up to 1,000 active VUs.`;
//         } else if (queryLower.includes('latency') || queryLower.includes('response') || queryLower.includes('slow')) {
//             detectedSeverity = 'HIGH';
//             customAlertTitle = 'Latency & Delay Detection';
//             customAlertDesc = '90% response time graphs show minor tail-latency variation during initial ramp-up phase.';
//         } else if (queryLower.length > 0) {
//             customAlertTitle = `Custom Prompt: "${aiQuery}"`;
//             customAlertDesc = `Analyzed current dataset for "${aiQuery}". All active user profiles and response time indexes are within normal boundaries.`;
//         }

//         // Updating Autonomous Anomaly Detection List
//         const newAnomaly: AnomalyItem = {
//             id: Date.now(),
//             severity: detectedSeverity,
//             metric: aiQuery ? `Query: ${aiQuery}` : 'Real-time Telemetry Monitor',
//             description: customAlertDesc,
//             detectedAt: 'Just now'
//         };

//         // Updating Active Insights Sidebar
//         const newInsight: InsightItem = {
//             id: Date.now() + 1,
//             risk: detectedSeverity === 'CRITICAL' ? 'HIGH RISK' : 'MEDIUM RISK',
//             title: customAlertTitle,
//             desc: customAlertDesc
//         };

//         setAnomalies(prev => [newAnomaly, ...prev.slice(0, 4)]); // Keep top 5 latest anomalies
//         setAiInsights(prev => ({
//             ...prev,
//             observations: [newInsight, ...prev.observations]
//         }));

//         setIsAiAnalyzing(false);
//         setAiQuery('');
//     }, 800);
// };

//     const getReleaseId = () => {
//         const url = END_POINTS.ALL_RESULT_API;
//         const projectId = getProjectId();
//         axios.get(url, { params: { projectId } })
//             .then((res) => {
//                 const releaseIds = new Set<string>();
//                 const filteredData = res.data.filter((item: ReleaseItem) => {
//                     if (!releaseIds.has(item.releaseId)) {
//                         releaseIds.add(item.releaseId);
//                         return true;
//                     }
//                     return false;
//                 });
//                 setReleaseData(filteredData);
//             })
//             .catch(() => setReleaseData([]));
//     };

//     const getReleaseSummaryData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.RELEASE_SYMMARY_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setReleaseSummaryData(res.data))
//             .catch(() => setReleaseSummaryData([]));
//     };

//     const getAvgRespTimeTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.AVG_RESP_TIME_BY_TRNS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setAvgRespTimeByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
//             .catch(() => setAvgRespTimeByTransData({ series: [], categories: [] }));
//     };

//     const getNintyPercentRespByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.NINTY_RESP_TIME_BY_TRANS, { params: { releaseId: relId, projectId } })
//             .then((res) => setNintyPercentRespByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
//             .catch(() => setNintyPercentRespByTransData({ series: [], categories: [] }));
//     };

//     const getThrptByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.THRPT_BY_TRANS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setThrptByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Pass")))
//             .catch(() => setThrptByTransData({ series: [], categories: [] }));
//     };

//     const getErrorByTransData = (relId: string) => {
//         const projectId = getProjectId();
//         axios.get(END_POINTS.ERROR_BY_TRANS_API, { params: { releaseId: relId, projectId } })
//             .then((res) => setErrorByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Fail")))
//             .catch(() => setErrorByTransData({ series: [], categories: [] }));
//     };

//     const getTotalTimeInMin = (startTime: string, endTime?: string) => {
//         const formattedEndTime = endTime ? endTime : new Date().toLocaleString();
//         let totalTime = Date.parse(formattedEndTime) - Date.parse(startTime);
//         let seconds: string | number = moment.duration(totalTime).seconds();
//         seconds = seconds >= 10 ? seconds : ("0" + seconds);
//         let minutes: string | number = moment.duration(totalTime).minutes();
//         minutes = minutes >= 10 ? minutes : ("0" + minutes);
//         let hours: string | number = Math.trunc(moment.duration(totalTime).asHours());
//         hours = hours >= 10 ? hours : ("0" + hours);

//         const resultTime = `${hours}:${minutes}:${seconds}`;
//         return (hours !== '0NaN' && minutes !== '0NaN' && seconds !== '0NaN') ? resultTime : 'N/A';
//     };

//     return (
//         <div className="release-dashboard-containers">
//             <div className="release-dashboard-body">
//                 <div className="release-dashboard-main-content">
                    
//                     {/* CONTROLS TOOLBAR & AI PROMPT INPUT */}
//                     <div className="dashboard-control-toolbar">
//                         <Select
//                             value={releaseId}
//                             onChange={(val: string) => setReleaseId(val)}
//                             className="execute-dropdown"
//                             placeholder="Select Release"
//                             options={releasedata?.map((row, idx) => ({
//                                 key: idx,
//                                 value: `${row.releaseId}`,
//                                 label: row.releaseId,
//                             }))}
//                         />
//                         <Input 
//                             placeholder="Ask AI Engine (e.g. Find TPS drop)..." 
//                             prefix={<RobotOutlined />} 
//                             value={aiQuery}
//                             onChange={(e:any) => setAiQuery(e.target.value)}
//                             onPressEnter={handleAiAnalysis}
//                             className="ai-search-input"
//                             disabled={!isAiEnabled}
//                         />
//                         <Button 
//                             type="primary" 
//                             className="ai-btn" 
//                             icon={<ThunderboltOutlined />}
//                             loading={isAiAnalyzing}
//                             onClick={handleAiAnalysis}
//                             disabled={!isAiEnabled}
//                         >
//                             Analyze AI
//                         </Button>
//                         <div className="ai-toggle-wrapper">
//                             <span>Enable AI</span>
//                             <Switch checked={isAiEnabled} onChange={(val:any) => setIsAiEnabled(val)} size="small" />
//                         </div>
//                     </div>

//                     {/* TOP SUMMARY & RELEASE HEALTH SCORE (WITH PUBLIC IMAGE) */}
//                     <div className="kpi-summary-grid">
//                         <div className="health-score-card">
//                             <span className="card-subtitle">RELEASE HEALTH SCORE</span>
//                             <div className="image-health-wrapper">
//                                 <img 
//                                     src="/visily-image.png" 
//                                     alt="Release Health Dial" 
//                                     className="health-score-img"
//                                 />
//                                 <div className="gauge-center-text">
//                                     <span className="score-val">92</span>
//                                     <span className="score-status">OPTIMIZED</span>
//                                 </div>
//                             </div>
//                             <div className="stability-footer">
//                                 <span>STABILITY INDEX</span>
//                                 <strong>98%</strong>
//                             </div>
//                         </div>

//                         <div className="kpi-cards-wrapper">
//                             <div className="kpi-card"><span className="kpi-title">TOTAL TEST RUNS</span><div className="kpi-val">42 <small className="up">+12%</small></div></div>
//                             <div className="kpi-card"><span className="kpi-title">AVG RESPONSE (S)</span><div className="kpi-val">1.24 <small className="down">-8%</small></div></div>
//                             <div className="kpi-card"><span className="kpi-title">SUCCESS RATE</span><div className="kpi-val green">99.4%</div></div>
//                             <div className="kpi-card"><span className="kpi-title">TOTAL HITS</span><div className="kpi-val">1.2M <small className="up">+24%</small></div></div>
//                             <div className="kpi-card"><span className="kpi-title">PEAK TPS</span><div className="kpi-val">482</div></div>
//                             <div className="kpi-card"><span className="kpi-title">ACTIVE VU</span><div className="kpi-val">1,024</div></div>
//                             <div className="kpi-card"><span className="kpi-title">ERROR COUNT</span><div className="kpi-val red">292</div></div>
//                             <div className="kpi-card"><span className="kpi-title">AVG DURATION</span><div className="kpi-val">08:42</div></div>
//                         </div>
//                     </div>

//                     {/* GRAPHS SECTION */}
//                     <div className="release-dashboard-graph-contents">
//                         <div className="graph-contents">
//                             <ReleaseDashboardGraph  
//                                 GraphTitle="Avg Response Time by Transaction" 
//                                 series={avgRespTimeByTransData.series} 
//                                 categories={avgRespTimeByTransData.categories}
//                                 yAxis={avgRespTimeByTransData.yAxis} 
//                                 width={avgRespTimeByTransData.width}
//                                 type="line" 
//                                 showLegends={true}
//                                 xAxisTitle={X_AXIS_TYPE.TRANSACTION}
//                                 gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                             />
//                         </div>
//                         <div className="graph-contents">
//                             <ReleaseDashboardGraph 
//                                 GraphTitle="90% Response Time by Transaction" 
//                                 series={nintyPercentRespByTransData.series} 
//                                 categories={nintyPercentRespByTransData.categories}
//                                 yAxis={nintyPercentRespByTransData.yAxis} 
//                                 width={nintyPercentRespByTransData.width}
//                                 xAxisTitle={X_AXIS_TYPE.TRANSACTION}
//                                 type="line" 
//                                 gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                             />
//                         </div>
//                     </div>

//                     <div className="release-dashboard-graph-contents">
//                         <div className="graph-contents">
//                             <ReleaseDashboardGraph 
//                                 GraphTitle="Throughput Transactions By Pass" 
//                                 series={thrptByTransData?.series} 
//                                 categories={thrptByTransData.categories}
//                                 yAxis={thrptByTransData.yAxis} 
//                                 width={thrptByTransData.width}  
//                                 xAxisTitle={X_AXIS_TYPE.TRANSACTION}       
//                                 type="bar" 
//                                 gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                             />
//                         </div>
//                         <div className="graph-contents">
//                             <ReleaseDashboardGraph 
//                                 GraphTitle="Throughput Transactions By Fail" 
//                                 series={errorByTransData?.series} 
//                                 categories={errorByTransData.categories}
//                                 yAxis={errorByTransData.yAxis} 
//                                 width={errorByTransData.width}  
//                                 xAxisTitle={X_AXIS_TYPE.TRANSACTION} 
//                                 type="bar" 
//                                 gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                             />
//                         </div>
//                     </div>

//                     {/* TABLE & LATENCY HEATMAP (WITH PUBLIC JPG IMAGE) */}
//                     <div className="summary-and-heatmap-row">
//                         <div className="release-dashboard-table-contents">
//                             <ReleaseDashboardTable 
//                                 columns={RELEASE_DASHBOARD_TABLE_COLUMNS(navigateToSummary)}
//                                 dataSource={releaseSummaryData?.map(row => ({
//                                     ...row,
//                                     avgHits: (row.avgHits)?.toFixed(2),
//                                     totalTransaction: (row.pass + row.fail),
//                                     testDuration: getTotalTimeInMin(row?.startTime, row?.endTime), 
//                                 }))}
//                                 scroll={{ x: 1100, y: "calc(51vh - 210px)" }}
//                             />
//                         </div>
                        
//                         <div className="latency-heatmap-card">
//                             <h3>LATENCY HEATMAP</h3>
//                             <div className="heatmap-image-wrapper">
//                                 <img 
//                                     src="/visily-image.jpg" 
//                                     alt="Latency Heatmap Spectrum" 
//                                     className="heatmap-spectrum-img" 
//                                 />
//                             </div>
//                             <div className="heatmap-metrics-pill">
//                                 <div>COLD <strong>82%</strong></div>
//                                 <div>WARM <strong>14%</strong></div>
//                                 <div>HOT <strong>4%</strong></div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* AUTONOMOUS ANOMALY DETECTION SECTION (BOTTOM DOWNSIDE) */}
//                     <div className="autonomous-anomaly-section">
//                         <div className="anomaly-header">
//                             <div className="anomaly-title">
//                                 <WarningOutlined className="warning-icon" />
//                                 <h3>AUTONOMOUS ANOMALY DETECTION</h3>
//                             </div>
//                             <Badge count={`${anomalies.length} Detected`} className="anomaly-badge" />
//                         </div>

//                         <div className="anomaly-list">
//                             {anomalies.map((item) => (
//                                 <div key={item.id} className={`anomaly-card ${item.severity.toLowerCase()}`}>
//                                     <div className="anomaly-card-top">
//                                         <span className="anomaly-metric">{item.metric}</span>
//                                         <span className="anomaly-time">{item.detectedAt}</span>
//                                     </div>
//                                     <p className="anomaly-desc">{item.description}</p>
//                                     <span className="anomaly-tag">{item.severity}</span>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                 </div>

//                 {/* RIGHT SIDEBAR - ACTIVE INSIGHTS */}
//                 <div className="ai-active-insights-sidebar">
//                     <div className="sidebar-title-bar">
//                         <h3>ACTIVE INSIGHTS</h3>
//                         <Badge count={`${aiInsights.alerts.length} Critical`} className="critical-badge" />
//                     </div>

//                     {isAiAnalyzing ? (
//                         <div className="ai-loading-box">
//                             <Spin size="small" />
//                             <span>AI Evaluating Telemetry...</span>
//                         </div>
//                     ) : (
//                         <>
//                             <div className="insights-block">
//                                 <span className="block-label red">ATTENTION REQUIRED</span>
//                                 {aiInsights.alerts.map((item) => (
//                                     <div className="insight-card high-risk-card" key={item.id}>
//                                         <span className="risk-tag red-tag">{item.risk}</span>
//                                         <h4>{item.title}</h4>
//                                         <p>{item.desc}</p>
//                                     </div>
//                                 ))}
//                             </div>

//                             <div className="insights-block">
//                                 <span className="block-label">OBSERVATIONS</span>
//                                 {aiInsights.observations.map((item) => (
//                                     <div className="insight-card" key={item.id}>
//                                         <span className="risk-tag yellow-tag">{item.risk}</span>
//                                         <h4>{item.title}</h4>
//                                         <p>{item.desc}</p>
//                                     </div>
//                                 ))}
//                             </div>
//                         </>
//                     )}
//                 </div>

//             </div>
//         </div>
//     );
// };

// export default ReleaseDashboardContents;

// "use client";

// import React, { useEffect, useState, useMemo } from 'react';
// import './release-dashboard-contents.css';
// import ReleaseDashboardTable from '../release-dashboard-table/release-dashboard-tabe';
// import ReleaseDashboardGraph from '../release-dashboard-graphs/release-dashboard-graph';
// import { RELEASE_DASHBOARD_TABLE_COLUMNS } from '../release-dashboard-constants/release-dashboard-constants';
// import axios from 'axios';
// import moment from 'moment';
// import { Select, Input, Button, Switch, Spin, Badge } from 'antd';
// import { RobotOutlined, ThunderboltOutlined } from '@ant-design/icons';
// import { getProjectId } from '@/lib/auth';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from '@/constants/graph-utils';
// import AutonomousAnomalyDetection, { AnomalyItem } from '../release-dashboard-constants/AutonomousAnomalyDetection';
// import ReleaseHealthScore from '../release-dashboard-constants/ReleaseHealthScore';
// import LatencyHeatmap from '../release-dashboard-constants/LatencyHeatmap';

// interface ReleaseItem {
//     releaseId: string;
//     [key: string]: any;
// }

// interface SummaryItem {
//     activeUser?: number;
//     avgThroughput?: number;
//     fail?: number;
//     pass?: number;
//     totalHits?: number;
//     totalThroughput?: number;
//     avgHits?: number;
//     error?: number;
//     runId?: string;
//     startTime?: string;
//     endTime?: string;
// }

// interface GraphDataState {
//     series: any[];
//     categories: any[];
//     width?: any;
//     yAxis?: any;
// }

// interface InsightItem {
//     id: number | string;
//     risk: string;
//     title: string;
//     desc: string;
// }

// const ReleaseDashboardContents: React.FC = () => {
//     const [releasedata, setReleaseData] = useState<ReleaseItem[]>([]);
//     const [releaseId, setReleaseId] = useState<string | undefined>();
//     const [releaseSummaryData, setReleaseSummaryData] = useState<SummaryItem[]>([]);

//     const [isAiEnabled, setIsAiEnabled] = useState<boolean>(true);
//     const [aiQuery, setAiQuery] = useState<string>('');
//     const [isAiAnalyzing, setIsAiAnalyzing] = useState<boolean>(false);

//     const [anomalies, setAnomalies] = useState<AnomalyItem[]>([
//         {
//             id: 'anm-1',
//             title: 'HIGH FAILURE RATE DETECTED',
//             subtitle: 'Run: RUN005',
//             desc: 'Significant transaction failures observed in RUN005 (692,051 failures out of total hits).',
//             primaryAction: 'Run Trace Diagnostic',
//             secondaryAction: 'View Raw Logs'
//         }
//     ]);

//     const [aiInsights, setAiInsights] = useState<{ alerts: InsightItem[]; observations: InsightItem[] }>({
//         alerts: [
//             { id: 101, risk: 'HIGH RISK', title: 'High Failure Ratio in Peak Run', desc: 'Over 28% of total hits resulting in errors across current test runs.' }
//         ],
//         observations: [
//             { id: 201, risk: 'MEDIUM RISK', title: 'Throughput Fluctuation', desc: 'Average Throughput varies widely from 12.0 to 51,264.0 across runs.' }
//         ]
//     });

//     const [avgRespTimeByTransData, setAvgRespTimeByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [nintyPercentRespByTransData, setNintyPercentRespByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [thrptByTransData, setThrptByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [errorByTransData, setErrorByTransData] = useState<GraphDataState>({ series: [], categories: [] });

//     const navigateToSummary = (runId: string) => {};

//     useEffect(() => { getReleaseId(); }, []);

//     useEffect(() => {
//         if (releasedata && releasedata.length > 0) {
//             setReleaseId(releasedata[0].releaseId);
//         }
//     }, [releasedata]);

//     useEffect(() => {
//         if (releaseId) {
//             getReleaseSummaryData(releaseId);
//             getAvgRespTimeTransData(releaseId);
//             getNintyPercentRespByTransData(releaseId);
//             getThrptByTransData(releaseId);
//             getErrorByTransData(releaseId);
//         }
//     }, [releaseId]);

//     const kpiMetrics = useMemo(() => {
//         if (!releaseSummaryData || releaseSummaryData.length === 0) {
//             return {
//                 totalTestRuns: 0,
//                 avgHits: '0.00',
//                 successRate: '0.0%',
//                 totalHits: '0',
//                 peakTps: '0',
//                 activeUsers: '0',
//                 errorCount: '0',
//                 avgDuration: '00:00:00'
//             };
//         }

//         const totalTestRuns = releaseSummaryData.length;
//         let sumPass = 0, sumFail = 0, sumTotalHits = 0, sumErrors = 0;
//         let maxActiveUsers = 0, maxTps = 0, sumAvgHits = 0;
//         let totalDurationMs = 0, validDurationCount = 0;

//         releaseSummaryData.forEach((item) => {
//             sumPass += item.pass || 0;
//             sumFail += item.fail || 0;
//             sumTotalHits += item.totalHits || 0;
//             sumErrors += (item.error || 0) + (item.fail || 0);
//             sumAvgHits += item.avgHits || 0;

//             if ((item.activeUser || 0) > maxActiveUsers) maxActiveUsers = item.activeUser || 0;
//             if ((item.avgThroughput || 0) > maxTps) maxTps = item.avgThroughput || 0;

//             if (item.startTime && item.endTime) {
//                 const diff = Date.parse(item.endTime) - Date.parse(item.startTime);
//                 if (!isNaN(diff) && diff > 0) {
//                     totalDurationMs += diff;
//                     validDurationCount++;
//                 }
//             }
//         });

//         const totalPassFail = sumPass + sumFail;
//         const successRateVal = totalPassFail > 0 ? ((sumPass / totalPassFail) * 100).toFixed(1) : '0.0';

//         let totalHitsFormatted = sumTotalHits.toString();
//         if (sumTotalHits >= 1000000) totalHitsFormatted = (sumTotalHits / 1000000).toFixed(1) + 'M';
//         else if (sumTotalHits >= 1000) totalHitsFormatted = (sumTotalHits / 1000).toFixed(1) + 'K';

//         let formattedAvgDuration = 'N/A';
//         if (validDurationCount > 0) {
//             const dur = moment.duration(totalDurationMs / validDurationCount);
//             const hrs = String(Math.floor(dur.asHours())).padStart(2, '0');
//             const mins = String(dur.minutes()).padStart(2, '0');
//             const secs = String(dur.seconds()).padStart(2, '0');
//             formattedAvgDuration = `${hrs}:${mins}:${secs}`;
//         }

//         return {
//             totalTestRuns,
//             avgHits: (sumAvgHits / totalTestRuns).toFixed(2),
//             successRate: `${successRateVal}%`,
//             totalHits: totalHitsFormatted,
//             peakTps: maxTps.toLocaleString(),
//             activeUsers: maxActiveUsers.toLocaleString(),
//             errorCount: sumErrors.toLocaleString(),
//             avgDuration: formattedAvgDuration
//         };
//     }, [releaseSummaryData]);

//     const handleAiAnalysis = () => {
//         if (!isAiEnabled || !aiQuery.trim()) return;
//         setIsAiAnalyzing(true);
//         setTimeout(() => {
//             const q = aiQuery.trim().toLowerCase();
//             let newRisk = 'MEDIUM RISK';
//             let title = `Custom Evaluation: "${aiQuery}"`;
//             let desc = `Analyzed performance parameters across ${kpiMetrics.totalTestRuns} test runs. Telemetry shows expected trends.`;

//             if (q.includes('fail') || q.includes('error')) {
//                 newRisk = 'HIGH RISK';
//                 title = 'Error & Failure Breakdown';
//                 desc = `Current summary dataset accumulated ${kpiMetrics.errorCount} total errors/failures. Success rate stands at ${kpiMetrics.successRate}.`;
//             } else if (q.includes('tps') || q.includes('throughput')) {
//                 title = 'Throughput Performance Analysis';
//                 desc = `Peak throughput recorded at ${kpiMetrics.peakTps} TPS across active runs.`;
//             }

//             setAiInsights(prev => ({
//                 ...prev,
//                 observations: [{ id: Date.now(), risk: newRisk, title, desc }, ...prev.observations]
//             }));

//             setAnomalies(prev => [
//                 {
//                     id: `anm-${Date.now()}`,
//                     title: title.toUpperCase(),
//                     subtitle: `User Query: "${aiQuery}"`,
//                     desc,
//                     primaryAction: 'Inspect Telemetry',
//                     secondaryAction: 'Export Findings'
//                 },
//                 ...prev
//             ]);

//             setIsAiAnalyzing(false);
//             setAiQuery('');
//         }, 800);
//     };

//     const getReleaseId = () => {
//         axios.get(END_POINTS.ALL_RESULT_API, { params: { projectId: getProjectId() } })
//             .then((res) => {
//                 const releaseIds = new Set<string>();
//                 const filteredData = res.data.filter((item: ReleaseItem) => {
//                     if (!releaseIds.has(item.releaseId)) {
//                         releaseIds.add(item.releaseId);
//                         return true;
//                     }
//                     return false;
//                 });
//                 setReleaseData(filteredData);
//             })
//             .catch(() => setReleaseData([]));
//     };

//     const getReleaseSummaryData = (relId: string) => {
//         axios.get(END_POINTS.RELEASE_SYMMARY_API, { params: { releaseId: relId, projectId: getProjectId() } })
//             .then((res) => setReleaseSummaryData(res.data))
//             .catch(() => setReleaseSummaryData([]));
//     };

//     const getAvgRespTimeTransData = (relId: string) => {
//         axios.get(END_POINTS.AVG_RESP_TIME_BY_TRNS_API, { params: { releaseId: relId, projectId: getProjectId() } })
//             .then((res) => setAvgRespTimeByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
//             .catch(() => setAvgRespTimeByTransData({ series: [], categories: [] }));
//     };

//     const getNintyPercentRespByTransData = (relId: string) => {
//         axios.get(END_POINTS.NINTY_RESP_TIME_BY_TRANS, { params: { releaseId: relId, projectId: getProjectId() } })
//             .then((res) => setNintyPercentRespByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
//             .catch(() => setNintyPercentRespByTransData({ series: [], categories: [] }));
//     };

//     const getThrptByTransData = (relId: string) => {
//         axios.get(END_POINTS.THRPT_BY_TRANS_API, { params: { releaseId: relId, projectId: getProjectId() } })
//             .then((res) => setThrptByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Pass")))
//             .catch(() => setThrptByTransData({ series: [], categories: [] }));
//     };

//     const getErrorByTransData = (relId: string) => {
//         axios.get(END_POINTS.ERROR_BY_TRANS_API, { params: { releaseId: relId, projectId: getProjectId() } })
//             .then((res) => setErrorByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Fail")))
//             .catch(() => setErrorByTransData({ series: [], categories: [] }));
//     };

//     const getTotalTimeInMin = (startTime?: string, endTime?: string) => {
//         if (!startTime) return 'N/A';
//         const formattedEndTime = endTime ? endTime : new Date().toLocaleString();
//         let totalTime = Date.parse(formattedEndTime) - Date.parse(startTime);
//         let seconds: string | number = moment.duration(totalTime).seconds();
//         seconds = seconds >= 10 ? seconds : ("0" + seconds);
//         let minutes: string | number = moment.duration(totalTime).minutes();
//         minutes = minutes >= 10 ? minutes : ("0" + minutes);
//         let hours: string | number = Math.trunc(moment.duration(totalTime).asHours());
//         hours = hours >= 10 ? hours : ("0" + hours);

//         const resultTime = `${hours}:${minutes}:${seconds}`;
//         return (hours !== '0NaN' && minutes !== '0NaN' && seconds !== '0NaN') ? resultTime : 'N/A';
//     };

//     return (
//         <div className="release-dashboard-containers">
//             <div className="release-dashboard-body">
                
//                 {/* TOOLBAR AT TOP */}
//                 <div className="dashboard-control-toolbar">
//                     <Select
//                         value={releaseId}
//                         onChange={(val: string) => setReleaseId(val)}
//                         className="execute-dropdown"
//                         placeholder="Select Release"
//                         options={releasedata?.map((row, idx) => ({
//                             key: idx,
//                             value: `${row.releaseId}`,
//                             label: row.releaseId,
//                         }))}
//                     />
//                     <Input 
//                         placeholder={isAiEnabled ? "Ask AI Engine..." : "AI Disabled"} 
//                         prefix={<RobotOutlined />} 
//                         value={aiQuery}
//                         onChange={(e: any) => setAiQuery(e.target.value)}
//                         onPressEnter={handleAiAnalysis}
//                         className="ai-search-input"
//                         disabled={!isAiEnabled}
//                     />
//                     <Button 
//                         type="primary" 
//                         className="ai-btn" 
//                         icon={<ThunderboltOutlined />}
//                         loading={isAiAnalyzing}
//                         onClick={handleAiAnalysis}
//                         disabled={!isAiEnabled}
//                     >
//                         Analyze AI
//                     </Button>
//                     <div className="ai-toggle-wrapper">
//                         <span>Enable AI</span>
//                         <Switch checked={isAiEnabled} onChange={(val: boolean) => setIsAiEnabled(val)} size="small" />
//                     </div>
//                 </div>

//                 {/* TWO COLUMN GRID: LEFT DASHBOARD CONTENT | RIGHT SIDEBAR */}
//                 <div className="release-dashboard-layout-grid">
                    
//                     {/* LEFT MAIN AREA */}
//                     <div className="release-dashboard-main-content">
                        
//                         {/* KPI SUMMARY ROW */}
//                         <div className="kpi-summary-grid">
//                             <ReleaseHealthScore score={92} stabilityIndex={98} />

//                             <div className="kpi-cards-wrapper">
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">TOTAL TEST RUNS</span>
//                                     <div className="kpi-val">{kpiMetrics.totalTestRuns}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">AVG HITS</span>
//                                     <div className="kpi-val">{kpiMetrics.avgHits}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">SUCCESS RATE</span>
//                                     <div className="kpi-val green">{kpiMetrics.successRate}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">TOTAL HITS</span>
//                                     <div className="kpi-val">{kpiMetrics.totalHits}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">PEAK TPS</span>
//                                     <div className="kpi-val">{kpiMetrics.peakTps}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">ACTIVE VU</span>
//                                     <div className="kpi-val">{kpiMetrics.activeUsers}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">ERROR COUNT</span>
//                                     <div className="kpi-val red">{kpiMetrics.errorCount}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">AVG DURATION</span>
//                                     <div className="kpi-val">{kpiMetrics.avgDuration}</div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* GRAPHS GRID (2 BY 2) */}
//                         <div className="release-dashboard-graph-contents">
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph  
//                                     GraphTitle="Avg Response Time by Transaction" 
//                                     series={avgRespTimeByTransData.series} 
//                                     categories={avgRespTimeByTransData.categories}
//                                     yAxis={avgRespTimeByTransData.yAxis} 
//                                     width={avgRespTimeByTransData.width}
//                                     type="line" 
//                                     showLegends={true}
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION}
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph 
//                                     GraphTitle="90% Response Time by Transaction" 
//                                     series={nintyPercentRespByTransData.series} 
//                                     categories={nintyPercentRespByTransData.categories}
//                                     yAxis={nintyPercentRespByTransData.yAxis} 
//                                     width={nintyPercentRespByTransData.width}
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION}
//                                     type="line" 
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph 
//                                     GraphTitle="Throughput Transactions By Pass" 
//                                     series={thrptByTransData?.series} 
//                                     categories={thrptByTransData.categories}
//                                     yAxis={thrptByTransData.yAxis} 
//                                     width={thrptByTransData.width}  
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION}       
//                                     type="bar" 
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph 
//                                     GraphTitle="Throughput Transactions By Fail" 
//                                     series={errorByTransData?.series} 
//                                     categories={errorByTransData.categories}
//                                     yAxis={errorByTransData.yAxis} 
//                                     width={errorByTransData.width}  
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION} 
//                                     type="bar" 
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                         </div>

//                         {/* TABLE & HEATMAP SIDE BY SIDE ROW */}
//                         <div className="summary-and-heatmap-row">
//                             <div className="release-dashboard-table-contents">
//                                 <ReleaseDashboardTable 
//                                     columns={RELEASE_DASHBOARD_TABLE_COLUMNS(navigateToSummary)}
//                                     dataSource={releaseSummaryData?.map(row => ({
//                                         ...row,
//                                         avgHits: (row.avgHits)?.toFixed(2),
//                                         totalTransaction: ((row.pass || 0) + (row.fail || 0)),
//                                         testDuration: getTotalTimeInMin(row?.startTime, row?.endTime), 
//                                     }))}
//                                     scroll={{ x: 800, y: 260 }}
//                                 />
//                             </div>
                            
//                             <div className="heatmap-container-box">
//                                 <LatencyHeatmap />
//                             </div>
//                         </div>

//                         {/* ANOMALY DETECTION */}
//                         <AutonomousAnomalyDetection anomalies={anomalies} />

//                     </div>

//                     {/* RIGHT ACTIVE INSIGHTS SIDEBAR */}
//                     <div className="ai-active-insights-sidebar">
//                         <div className="sidebar-title-bar">
//                             <h3>ACTIVE INSIGHTS</h3>
//                             <Badge count={`${aiInsights.alerts.length} Critical`} className="critical-badge" />
//                         </div>

//                         {isAiAnalyzing ? (
//                             <div className="ai-loading-box">
//                                 <Spin size="small" />
//                                 <span>AI Evaluating Telemetry...</span>
//                             </div>
//                         ) : (
//                             <>
//                                 <div className="insights-block">
//                                     <span className="block-label red">ATTENTION REQUIRED</span>
//                                     {aiInsights.alerts.map((item) => (
//                                         <div className="insight-card high-risk-card" key={item.id}>
//                                             <span className="risk-tag red-tag">{item.risk}</span>
//                                             <h4>{item.title}</h4>
//                                             <p>{item.desc}</p>
//                                         </div>
//                                     ))}
//                                 </div>

//                                 <div className="insights-block">
//                                     <span className="block-label">OBSERVATIONS</span>
//                                     {aiInsights.observations.map((item) => (
//                                         <div className="insight-card" key={item.id}>
//                                             <span className="risk-tag yellow-tag">{item.risk}</span>
//                                             <h4>{item.title}</h4>
//                                             <p>{item.desc}</p>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </>
//                         )}
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ReleaseDashboardContents;


// "use client";

// import React, { useEffect, useState, useMemo } from 'react';
// import './release-dashboard-contents.css';
// import ReleaseDashboardTable from '../release-dashboard-table/release-dashboard-tabe';
// import ReleaseDashboardGraph from '../release-dashboard-graphs/release-dashboard-graph';
// import { RELEASE_DASHBOARD_TABLE_COLUMNS } from '../release-dashboard-constants/release-dashboard-constants';
// import axios from 'axios';
// import moment from 'moment';
// import { Select, Input, Button, Switch, Spin, Badge } from 'antd';
// import { RobotOutlined, ThunderboltOutlined } from '@ant-design/icons';
// import { getProjectId } from '@/lib/auth';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from '@/constants/graph-utils';
// import AutonomousAnomalyDetection from '../release-dashboard-constants/AutonomousAnomalyDetection';
// import ReleaseHealthScore from '../release-dashboard-constants/ReleaseHealthScore';
// import LatencyHeatmap from '../release-dashboard-constants/LatencyHeatmap';

// interface ReleaseItem {
//     releaseId: string;
//     [key: string]: any;
// }

// export interface SummaryItem {
//     activeUser?: number;
//     avgThroughput?: number;
//     fail?: number;
//     pass?: number;
//     totalHits?: number;
//     totalThroughput?: number;
//     avgHits?: number;
//     error?: number;
//     runId?: string;
//     startTime?: string;
//     endTime?: string;
// }

// interface GraphDataState {
//     series: any[];
//     categories: any[];
//     width?: any;
//     yAxis?: any;
// }

// const ReleaseDashboardContents: React.FC = () => {
//     const [releasedata, setReleaseData] = useState<ReleaseItem[]>([]);
//     const [releaseId, setReleaseId] = useState<string | undefined>();
//     const [releaseSummaryData, setReleaseSummaryData] = useState<SummaryItem[]>([]);

//     const [isAiEnabled, setIsAiEnabled] = useState<boolean>(true);
//     const [aiQuery, setAiQuery] = useState<string>('');
//     const [isAiAnalyzing, setIsAiAnalyzing] = useState<boolean>(false);
//     const [customQueryInsight, setCustomQueryInsight] = useState<any>(null);

//     const [avgRespTimeByTransData, setAvgRespTimeByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [nintyPercentRespByTransData, setNintyPercentRespByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [thrptByTransData, setThrptByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [errorByTransData, setErrorByTransData] = useState<GraphDataState>({ series: [], categories: [] });

//     const navigateToSummary = (runId: string) => {};

//     useEffect(() => { getReleaseId(); }, []);

//     useEffect(() => {
//         if (releasedata && releasedata.length > 0) {
//             setReleaseId(releasedata[0].releaseId);
//         }
//     }, [releasedata]);

//     useEffect(() => {
//         if (releaseId) {
//             getReleaseSummaryData(releaseId);
//             getAvgRespTimeTransData(releaseId);
//             getNintyPercentRespByTransData(releaseId);
//             getThrptByTransData(releaseId);
//             getErrorByTransData(releaseId);
//         }
//     }, [releaseId]);

//     // KPI Metrics calculation based on Real Telemetry Data
//     const kpiMetrics = useMemo(() => {
//         if (!releaseSummaryData || releaseSummaryData.length === 0) {
//             return {
//                 totalTestRuns: 0,
//                 avgHits: '0.00',
//                 successRateVal: 0,
//                 successRate: '0.0%',
//                 totalHits: '0',
//                 peakTps: '0',
//                 activeUsers: '0',
//                 errorCount: '0',
//                 avgDuration: '00:00:00'
//             };
//         }

//         const totalTestRuns = releaseSummaryData.length;
//         let sumPass = 0, sumFail = 0, sumTotalHits = 0, sumErrors = 0;
//         let maxActiveUsers = 0, maxTps = 0, sumAvgHits = 0;
//         let totalDurationMs = 0, validDurationCount = 0;

//         releaseSummaryData.forEach((item) => {
//             sumPass += item.pass || 0;
//             sumFail += item.fail || 0;
//             sumTotalHits += item.totalHits || 0;
//             sumErrors += (item.error || 0) + (item.fail || 0);
//             sumAvgHits += item.avgHits || 0;

//             if ((item.activeUser || 0) > maxActiveUsers) maxActiveUsers = item.activeUser || 0;
//             if ((item.avgThroughput || 0) > maxTps) maxTps = item.avgThroughput || 0;

//             if (item.startTime && item.endTime) {
//                 const diff = Date.parse(item.endTime) - Date.parse(item.startTime);
//                 if (!isNaN(diff) && diff > 0) {
//                     totalDurationMs += diff;
//                     validDurationCount++;
//                 }
//             }
//         });

//         const totalPassFail = sumPass + sumFail;
//         const rawSuccessRate = totalPassFail > 0 ? (sumPass / totalPassFail) * 100 : 0;
//         const successRateVal = Number(rawSuccessRate.toFixed(1));

//         let totalHitsFormatted = sumTotalHits.toString();
//         if (sumTotalHits >= 1000000) totalHitsFormatted = (sumTotalHits / 1000000).toFixed(1) + 'M';
//         else if (sumTotalHits >= 1000) totalHitsFormatted = (sumTotalHits / 1000).toFixed(1) + 'K';

//         let formattedAvgDuration = 'N/A';
//         if (validDurationCount > 0) {
//             const dur = moment.duration(totalDurationMs / validDurationCount);
//             const hrs = String(Math.floor(dur.asHours())).padStart(2, '0');
//             const mins = String(dur.minutes()).padStart(2, '0');
//             const secs = String(dur.seconds()).padStart(2, '0');
//             formattedAvgDuration = `${hrs}:${mins}:${secs}`;
//         }

//         return {
//             totalTestRuns,
//             avgHits: (sumAvgHits / totalTestRuns).toFixed(2),
//             successRateVal,
//             successRate: `${successRateVal}%`,
//             totalHits: totalHitsFormatted,
//             peakTps: maxTps.toLocaleString(),
//             activeUsers: maxActiveUsers.toLocaleString(),
//             errorCount: sumErrors.toLocaleString(),
//             avgDuration: formattedAvgDuration
//         };
//     }, [releaseSummaryData]);

//     // Dynamic AI Insights Generator driven by Telemetry
//     const dynamicAiInsights = useMemo(() => {
//         const alerts = [];
//         const observations = [];

//         if (releaseSummaryData.length > 0) {
//             if (kpiMetrics.successRateVal < 90) {
//                 alerts.push({
//                     id: 'alt-1',
//                     risk: 'HIGH RISK',
//                     title: 'High Failure Ratio Detected',
//                     desc: `Current release success rate dropped to ${kpiMetrics.successRate}. Accumulated ${kpiMetrics.errorCount} total errors/failures.`
//                 });
//             }

//             if (kpiMetrics.totalTestRuns > 1) {
//                 observations.push({
//                     id: 'obs-1',
//                     risk: 'MEDIUM RISK',
//                     title: 'Throughput Variation Across Runs',
//                     desc: `Peak TPS reached ${kpiMetrics.peakTps} under load with ${kpiMetrics.activeUsers} Active Users.`
//                 });
//             }
//         }

//         if (customQueryInsight) {
//             observations.unshift(customQueryInsight);
//         }

//         return { alerts, observations };
//     }, [releaseSummaryData, kpiMetrics, customQueryInsight]);

//     const handleAiAnalysis = () => {
//         if (!isAiEnabled || !aiQuery.trim()) return;
//         setIsAiAnalyzing(true);
//         setTimeout(() => {
//             const q = aiQuery.trim().toLowerCase();
//             let newRisk = 'MEDIUM RISK';
//             let title = `Query Insight: "${aiQuery}"`;
//             let desc = `Analyzed ${kpiMetrics.totalTestRuns} test runs. Active VUs: ${kpiMetrics.activeUsers}, Peak TPS: ${kpiMetrics.peakTps}.`;

//             if (q.includes('fail') || q.includes('error')) {
//                 newRisk = 'HIGH RISK';
//                 title = 'Error Evaluation Result';
//                 desc = `Identified ${kpiMetrics.errorCount} total failures. Overall success rate stands at ${kpiMetrics.successRate}.`;
//             }

//             setCustomQueryInsight({ id: Date.now(), risk: newRisk, title, desc });
//             setIsAiAnalyzing(false);
//             setAiQuery('');
//         }, 800);
//     };

//     const getReleaseId = () => {
//         axios.get(END_POINTS.ALL_RESULT_API, { params: { projectId: getProjectId() } })
//             .then((res) => {
//                 const releaseIds = new Set<string>();
//                 const filteredData = res.data.filter((item: ReleaseItem) => {
//                     if (!releaseIds.has(item.releaseId)) {
//                         releaseIds.add(item.releaseId);
//                         return true;
//                     }
//                     return false;
//                 });
//                 setReleaseData(filteredData);
//             })
//             .catch(() => setReleaseData([]));
//     };

//     const getReleaseSummaryData = (relId: string) => {
//         axios.get(END_POINTS.RELEASE_SYMMARY_API, { params: { releaseId: relId, projectId: getProjectId() } })
//             .then((res) => setReleaseSummaryData(res.data))
//             .catch(() => setReleaseSummaryData([]));
//     };

//     const getAvgRespTimeTransData = (relId: string) => {
//         axios.get(END_POINTS.AVG_RESP_TIME_BY_TRNS_API, { params: { releaseId: relId, projectId: getProjectId() } })
//             .then((res) => setAvgRespTimeByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
//             .catch(() => setAvgRespTimeByTransData({ series: [], categories: [] }));
//     };

//     const getNintyPercentRespByTransData = (relId: string) => {
//         axios.get(END_POINTS.NINTY_RESP_TIME_BY_TRANS, { params: { releaseId: relId, projectId: getProjectId() } })
//             .then((res) => setNintyPercentRespByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
//             .catch(() => setNintyPercentRespByTransData({ series: [], categories: [] }));
//     };

//     const getThrptByTransData = (relId: string) => {
//         axios.get(END_POINTS.THRPT_BY_TRANS_API, { params: { releaseId: relId, projectId: getProjectId() } })
//             .then((res) => setThrptByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Pass")))
//             .catch(() => setThrptByTransData({ series: [], categories: [] }));
//     };

//     const getErrorByTransData = (relId: string) => {
//         axios.get(END_POINTS.ERROR_BY_TRANS_API, { params: { releaseId: relId, projectId: getProjectId() } })
//             .then((res) => setErrorByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Fail")))
//             .catch(() => setErrorByTransData({ series: [], categories: [] }));
//     };

//     const getTotalTimeInMin = (startTime?: string, endTime?: string) => {
//         if (!startTime) return 'N/A';
//         const formattedEndTime = endTime ? endTime : new Date().toLocaleString();
//         let totalTime = Date.parse(formattedEndTime) - Date.parse(startTime);
//         let seconds: string | number = moment.duration(totalTime).seconds();
//         seconds = seconds >= 10 ? seconds : ("0" + seconds);
//         let minutes: string | number = moment.duration(totalTime).minutes();
//         minutes = minutes >= 10 ? minutes : ("0" + minutes);
//         let hours: string | number = Math.trunc(moment.duration(totalTime).asHours());
//         hours = hours >= 10 ? hours : ("0" + hours);

//         const resultTime = `${hours}:${minutes}:${seconds}`;
//         return (hours !== '0NaN' && minutes !== '0NaN' && seconds !== '0NaN') ? resultTime : 'N/A';
//     };

//     return (
//         <div className="release-dashboard-containers">
//             <div className="release-dashboard-body">
                
//                 {/* TOOLBAR AT TOP */}
//                 <div className="dashboard-control-toolbar">
//                     <Select
//                         value={releaseId}
//                         onChange={(val: string) => setReleaseId(val)}
//                         className="execute-dropdown"
//                         placeholder="Select Release"
//                         options={releasedata?.map((row, idx) => ({
//                             key: idx,
//                             value: `${row.releaseId}`,
//                             label: row.releaseId,
//                         }))}
//                     />
//                     <Input 
//                         placeholder={isAiEnabled ? "Ask AI Engine..." : "AI Disabled"} 
//                         prefix={<RobotOutlined />} 
//                         value={aiQuery}
//                         onChange={(e: any) => setAiQuery(e.target.value)}
//                         onPressEnter={handleAiAnalysis}
//                         className="ai-search-input"
//                         disabled={!isAiEnabled}
//                     />
//                     <Button 
//                         type="primary" 
//                         className="ai-btn" 
//                         icon={<ThunderboltOutlined />}
//                         loading={isAiAnalyzing}
//                         onClick={handleAiAnalysis}
//                         disabled={!isAiEnabled}
//                     >
//                         Analyze AI
//                     </Button>
//                     <div className="ai-toggle-wrapper">
//                         <span>Enable AI</span>
//                         <Switch checked={isAiEnabled} onChange={(val: boolean) => setIsAiEnabled(val)} size="small" />
//                     </div>
//                 </div>

//                 {/* TWO COLUMN GRID: LEFT DASHBOARD CONTENT | RIGHT SIDEBAR */}
//                 <div className="release-dashboard-layout-grid">
                    
//                     {/* LEFT MAIN AREA */}
//                     <div className="release-dashboard-main-content">
                        
//                         {/* KPI SUMMARY ROW */}
//                         <div className="kpi-summary-grid">
//                             <ReleaseHealthScore 
//                                 score={kpiMetrics.successRateVal || 100} 
//                                 stabilityIndex={kpiMetrics.successRateVal > 95 ? 98 : 88} 
//                             />

//                             <div className="kpi-cards-wrapper">
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">TOTAL TEST RUNS</span>
//                                     <div className="kpi-val">{kpiMetrics.totalTestRuns}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">AVG HITS</span>
//                                     <div className="kpi-val">{kpiMetrics.avgHits}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">SUCCESS RATE</span>
//                                     <div className="kpi-val green">{kpiMetrics.successRate}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">TOTAL HITS</span>
//                                     <div className="kpi-val">{kpiMetrics.totalHits}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">PEAK TPS</span>
//                                     <div className="kpi-val">{kpiMetrics.peakTps}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">ACTIVE VU</span>
//                                     <div className="kpi-val">{kpiMetrics.activeUsers}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">ERROR COUNT</span>
//                                     <div className="kpi-val red">{kpiMetrics.errorCount}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">AVG DURATION</span>
//                                     <div className="kpi-val">{kpiMetrics.avgDuration}</div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* GRAPHS GRID (2 BY 2) */}
//                         <div className="release-dashboard-graph-contents">
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph  
//                                     GraphTitle="Avg Response Time by Transaction" 
//                                     series={avgRespTimeByTransData.series} 
//                                     categories={avgRespTimeByTransData.categories}
//                                     yAxis={avgRespTimeByTransData.yAxis} 
//                                     width={avgRespTimeByTransData.width}
//                                     type="line" 
//                                     showLegends={true}
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION}
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph 
//                                     GraphTitle="90% Response Time by Transaction" 
//                                     series={nintyPercentRespByTransData.series} 
//                                     categories={nintyPercentRespByTransData.categories}
//                                     yAxis={nintyPercentRespByTransData.yAxis} 
//                                     width={nintyPercentRespByTransData.width}
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION}
//                                     type="line" 
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph 
//                                     GraphTitle="Throughput Transactions By Pass" 
//                                     series={thrptByTransData?.series} 
//                                     categories={thrptByTransData.categories}
//                                     yAxis={thrptByTransData.yAxis} 
//                                     width={thrptByTransData.width}  
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION}       
//                                     type="bar" 
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph 
//                                     GraphTitle="Throughput Transactions By Fail" 
//                                     series={errorByTransData?.series} 
//                                     categories={errorByTransData.categories}
//                                     yAxis={errorByTransData.yAxis} 
//                                     width={errorByTransData.width}  
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION} 
//                                     type="bar" 
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                         </div>

//                         {/* TABLE & HEATMAP SIDE BY SIDE ROW */}
//                         <div className="summary-and-heatmap-row">
//                             <div className="release-dashboard-table-contents">
//                                 <ReleaseDashboardTable 
//                                     columns={RELEASE_DASHBOARD_TABLE_COLUMNS(navigateToSummary)}
//                                     dataSource={releaseSummaryData?.map(row => ({
//                                         ...row,
//                                         avgHits: (row.avgHits)?.toFixed(2),
//                                         totalTransaction: ((row.pass || 0) + (row.fail || 0)),
//                                         testDuration: getTotalTimeInMin(row?.startTime, row?.endTime), 
//                                     }))}
//                                     scroll={{ x: 800, y: 260 }}
//                                 />
//                             </div>
                            
//                             <div className="heatmap-container-box">
//                                 <LatencyHeatmap />
//                             </div>
//                         </div>

//                         {/* DYNAMIC ANOMALY DETECTION DRIVEN BY REAL SUMMARY DATA */}
//                         <AutonomousAnomalyDetection summaryData={releaseSummaryData} />

//                     </div>

//                     {/* RIGHT ACTIVE INSIGHTS SIDEBAR */}
//                     <div className="ai-active-insights-sidebar">
//                         <div className="sidebar-title-bar">
//                             <h3>ACTIVE INSIGHTS</h3>
//                             <Badge count={`${dynamicAiInsights.alerts.length} Critical`} className="critical-badge" />
//                         </div>

//                         {isAiAnalyzing ? (
//                             <div className="ai-loading-box">
//                                 <Spin size="small" />
//                                 <span>AI Evaluating Telemetry...</span>
//                             </div>
//                         ) : (
//                             <>
//                                 {dynamicAiInsights.alerts.length > 0 && (
//                                     <div className="insights-block">
//                                         <span className="block-label red">ATTENTION REQUIRED</span>
//                                         {dynamicAiInsights.alerts.map((item) => (
//                                             <div className="insight-card high-risk-card" key={item.id}>
//                                                 <span className="risk-tag red-tag">{item.risk}</span>
//                                                 <h4>{item.title}</h4>
//                                                 <p>{item.desc}</p>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 )}

//                                 <div className="insights-block">
//                                     <span className="block-label">OBSERVATIONS</span>
//                                     {dynamicAiInsights.observations.length === 0 ? (
//                                         <div className="no-obs-text">All parameters stable. No risk alerts generated.</div>
//                                     ) : (
//                                         dynamicAiInsights.observations.map((item) => (
//                                             <div className="insight-card" key={item.id}>
//                                                 <span className="risk-tag yellow-tag">{item.risk}</span>
//                                                 <h4>{item.title}</h4>
//                                                 <p>{item.desc}</p>
//                                             </div>
//                                         ))
//                                     )}
//                                 </div>
//                             </>
//                         )}
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ReleaseDashboardContents;



// "use client";

// import React, { useEffect, useState, useMemo } from 'react';
// import './release-dashboard-contents.css';
// import ReleaseDashboardTable from '../release-dashboard-table/release-dashboard-tabe';
// import ReleaseDashboardGraph from '../release-dashboard-graphs/release-dashboard-graph';
// import { RELEASE_DASHBOARD_TABLE_COLUMNS } from '../release-dashboard-constants/release-dashboard-constants';
// import axios from 'axios';
// import moment from 'moment';
// import { Select, Input, Button, Switch, Spin, Badge } from 'antd';
// import { RobotOutlined, ThunderboltOutlined } from '@ant-design/icons';
// import { getProjectId } from '@/lib/auth';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from '@/constants/graph-utils';
// import AutonomousAnomalyDetection from '../release-dashboard-constants/AutonomousAnomalyDetection';
// import ReleaseHealthScore from '../release-dashboard-constants/ReleaseHealthScore';
// import LatencyHeatmap from '../release-dashboard-constants/LatencyHeatmap';
// import { useReleaseStore } from '@/store/releaseStore';

// interface ReleaseItem {
//     releaseId: string;
//     [key: string]: any;
// }

// export interface SummaryItem {
//     activeUser?: number;
//     avgThroughput?: number;
//     fail?: number;
//     pass?: number;
//     totalHits?: number;
//     totalThroughput?: number;
//     avgHits?: number;
//     error?: number;
//     runId?: string;
//     startTime?: string;
//     endTime?: string;
// }

// interface GraphDataState {
//     series: any[];
//     categories: any[];
//     width?: any;
//     yAxis?: any;
// }

// const ReleaseDashboardContents: React.FC = () => {
//     const [releasedata, setReleaseData] = useState<ReleaseItem[]>([]);
//     // const [releaseId, setReleaseId] = useState<string | undefined>();
//     const [releaseSummaryData, setReleaseSummaryData] = useState<SummaryItem[]>([]);

//     // 💥 Track Current Project ID
//     const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);

//     const [isAiEnabled, setIsAiEnabled] = useState<boolean>(true);
//     const [aiQuery, setAiQuery] = useState<string>('');
//     const [isAiAnalyzing, setIsAiAnalyzing] = useState<boolean>(false);
//     const [customQueryInsight, setCustomQueryInsight] = useState<any>(null);

//     const [avgRespTimeByTransData, setAvgRespTimeByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [nintyPercentRespByTransData, setNintyPercentRespByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [thrptByTransData, setThrptByTransData] = useState<GraphDataState>({ series: [], categories: [] });
//     const [errorByTransData, setErrorByTransData] = useState<GraphDataState>({ series: [], categories: [] });

//     const navigateToSummary = (runId: string) => {};

//     const releaseId = useReleaseStore(
//       (state) => state.releaseId
//     );

//     // 💥 Polling Effect to monitor projectId changes in localStorage
//     useEffect(() => {
//         const initialPId = getProjectId();
//         if (initialPId) {
//             setCurrentProjectId(initialPId);
//             getReleaseId(initialPId);
//         }

//         const intervalId = setInterval(() => {
//             const latestPId = getProjectId();

//             setCurrentProjectId((prevId) => {
//                 if (latestPId && latestPId !== prevId) {
//                     // Project ID badal gaya! Fresh API hit call karo
//                     getReleaseId(latestPId);
//                     return latestPId;
//                 }
//                 return prevId;
//             });
//         }, 500);

//         return () => clearInterval(intervalId);
//     }, []);

//     useEffect(() => {
//         if (releasedata && releasedata.length > 0) {
//             // setReleaseId(releasedata[0].releaseId);
//         } else {
//             // Agar project change hone par naye project ke paas releases nahi hain
//             // setReleaseId(undefined);
//             setReleaseSummaryData([]);
//             setAvgRespTimeByTransData({ series: [], categories: [] });
//             setNintyPercentRespByTransData({ series: [], categories: [] });
//             setThrptByTransData({ series: [], categories: [] });
//             setErrorByTransData({ series: [], categories: [] });
//         }
//     }, [releasedata]);

//     useEffect(() => {
//         if (releaseId && currentProjectId) {
//             getReleaseSummaryData(releaseId, currentProjectId);
//             getAvgRespTimeTransData(releaseId, currentProjectId);
//             getNintyPercentRespByTransData(releaseId, currentProjectId);
//             getThrptByTransData(releaseId, currentProjectId);
//             getErrorByTransData(releaseId, currentProjectId);
//         }
//     }, [releaseId, currentProjectId]);

//     // KPI Metrics calculation based on Real Telemetry Data
//     const kpiMetrics = useMemo(() => {
//         if (!releaseSummaryData || releaseSummaryData.length === 0) {
//             return {
//                 totalTestRuns: 0,
//                 avgHits: '0.00',
//                 successRateVal: 0,
//                 successRate: '0.0%',
//                 totalHits: '0',
//                 peakTps: '0',
//                 activeUsers: '0',
//                 errorCount: '0',
//                 avgDuration: '00:00:00'
//             };
//         }

//         const totalTestRuns = releaseSummaryData.length;
//         let sumPass = 0, sumFail = 0, sumTotalHits = 0, sumErrors = 0;
//         let maxActiveUsers = 0, maxTps = 0, sumAvgHits = 0;
//         let totalDurationMs = 0, validDurationCount = 0;

//         releaseSummaryData.forEach((item) => {
//             sumPass += item.pass || 0;
//             sumFail += item.fail || 0;
//             sumTotalHits += item.totalHits || 0;
//             sumErrors += (item.error || 0) + (item.fail || 0);
//             sumAvgHits += item.avgHits || 0;

//             if ((item.activeUser || 0) > maxActiveUsers) maxActiveUsers = item.activeUser || 0;
//             if ((item.avgThroughput || 0) > maxTps) maxTps = item.avgThroughput || 0;

//             if (item.startTime && item.endTime) {
//                 const diff = Date.parse(item.endTime) - Date.parse(item.startTime);
//                 if (!isNaN(diff) && diff > 0) {
//                     totalDurationMs += diff;
//                     validDurationCount++;
//                 }
//             }
//         });

//         const totalPassFail = sumPass + sumFail;
//         const rawSuccessRate = totalPassFail > 0 ? (sumPass / totalPassFail) * 100 : 0;
//         const successRateVal = Number(rawSuccessRate.toFixed(1));

//         let totalHitsFormatted = sumTotalHits.toString();
//         if (sumTotalHits >= 1000000) totalHitsFormatted = (sumTotalHits / 1000000).toFixed(1) + 'M';
//         else if (sumTotalHits >= 1000) totalHitsFormatted = (sumTotalHits / 1000).toFixed(1) + 'K';

//         let formattedAvgDuration = 'N/A';
//         if (validDurationCount > 0) {
//             const dur = moment.duration(totalDurationMs / validDurationCount);
//             const hrs = String(Math.floor(dur.asHours())).padStart(2, '0');
//             const mins = String(dur.minutes()).padStart(2, '0');
//             const secs = String(dur.seconds()).padStart(2, '0');
//             formattedAvgDuration = `${hrs}:${mins}:${secs}`;
//         }

//         return {
//             totalTestRuns,
//             avgHits: (sumAvgHits / totalTestRuns).toFixed(2),
//             successRateVal,
//             successRate: `${successRateVal}%`,
//             totalHits: totalHitsFormatted,
//             peakTps: maxTps.toLocaleString(),
//             activeUsers: maxActiveUsers.toLocaleString(),
//             errorCount: sumErrors.toLocaleString(),
//             avgDuration: formattedAvgDuration
//         };
//     }, [releaseSummaryData]);

//     // Dynamic AI Insights Generator driven by Telemetry
//     const dynamicAiInsights = useMemo(() => {
//         const alerts = [];
//         const observations = [];

//         if (releaseSummaryData.length > 0) {
//             if (kpiMetrics.successRateVal < 90) {
//                 alerts.push({
//                     id: 'alt-1',
//                     risk: 'HIGH RISK',
//                     title: 'High Failure Ratio Detected',
//                     desc: `Current release success rate dropped to ${kpiMetrics.successRate}. Accumulated ${kpiMetrics.errorCount} total errors/failures.`
//                 });
//             }

//             if (kpiMetrics.totalTestRuns > 1) {
//                 observations.push({
//                     id: 'obs-1',
//                     risk: 'MEDIUM RISK',
//                     title: 'Throughput Variation Across Runs',
//                     desc: `Peak TPS reached ${kpiMetrics.peakTps} under load with ${kpiMetrics.activeUsers} Active Users.`
//                 });
//             }
//         }

//         if (customQueryInsight) {
//             observations.unshift(customQueryInsight);
//         }

//         return { alerts, observations };
//     }, [releaseSummaryData, kpiMetrics, customQueryInsight]);

//     const handleAiAnalysis = () => {
//         if (!isAiEnabled || !aiQuery.trim()) return;
//         setIsAiAnalyzing(true);
//         setTimeout(() => {
//             const q = aiQuery.trim().toLowerCase();
//             let newRisk = 'MEDIUM RISK';
//             let title = `Query Insight: "${aiQuery}"`;
//             let desc = `Analyzed ${kpiMetrics.totalTestRuns} test runs. Active VUs: ${kpiMetrics.activeUsers}, Peak TPS: ${kpiMetrics.peakTps}.`;

//             if (q.includes('fail') || q.includes('error')) {
//                 newRisk = 'HIGH RISK';
//                 title = 'Error Evaluation Result';
//                 desc = `Identified ${kpiMetrics.errorCount} total failures. Overall success rate stands at ${kpiMetrics.successRate}.`;
//             }

//             setCustomQueryInsight({ id: Date.now(), risk: newRisk, title, desc });
//             setIsAiAnalyzing(false);
//             setAiQuery('');
//         }, 800);
//     };

//     // 💥 Updated API Calls with explicit projectId parameter
//     const getReleaseId = (pId: string) => {
//         axios.get(END_POINTS.ALL_RESULT_API, { params: { projectId: pId } })
//             .then((res) => {
//                 const releaseIds = new Set<string>();
//                 const filteredData = res.data.filter((item: ReleaseItem) => {
//                     if (!releaseIds.has(item.releaseId)) {
//                         releaseIds.add(item.releaseId);
//                         return true;
//                     }
//                     return false;
//                 });
//                 setReleaseData(filteredData);
//             })
//             .catch(() => setReleaseData([]));
//     };

//     const getReleaseSummaryData = (relId: string, pId: string) => {
//         axios.get(END_POINTS.RELEASE_SYMMARY_API, { params: { releaseId: relId, projectId: pId } })
//             .then((res) => setReleaseSummaryData(res.data))
//             .catch(() => setReleaseSummaryData([]));
//     };

//     const getAvgRespTimeTransData = (relId: string, pId: string) => {
//         axios.get(END_POINTS.AVG_RESP_TIME_BY_TRNS_API, { params: { releaseId: relId, projectId: pId } })
//             .then((res) => setAvgRespTimeByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
//             .catch(() => setAvgRespTimeByTransData({ series: [], categories: [] }));
//     };

//     const getNintyPercentRespByTransData = (relId: string, pId: string) => {
//         axios.get(END_POINTS.NINTY_RESP_TIME_BY_TRANS, { params: { releaseId: relId, projectId: pId } })
//             .then((res) => setNintyPercentRespByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
//             .catch(() => setNintyPercentRespByTransData({ series: [], categories: [] }));
//     };

//     const getThrptByTransData = (relId: string, pId: string) => {
//         axios.get(END_POINTS.THRPT_BY_TRANS_API, { params: { releaseId: relId, projectId: pId } })
//             .then((res) => setThrptByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Pass")))
//             .catch(() => setThrptByTransData({ series: [], categories: [] }));
//     };

//     const getErrorByTransData = (relId: string, pId: string) => {
//         axios.get(END_POINTS.ERROR_BY_TRANS_API, { params: { releaseId: relId, projectId: pId } })
//             .then((res) => setErrorByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Fail")))
//             .catch(() => setErrorByTransData({ series: [], categories: [] }));
//     };

//     const getTotalTimeInMin = (startTime?: string, endTime?: string) => {
//         if (!startTime) return 'N/A';
//         const formattedEndTime = endTime ? endTime : new Date().toLocaleString();
//         let totalTime = Date.parse(formattedEndTime) - Date.parse(startTime);
//         let seconds: string | number = moment.duration(totalTime).seconds();
//         seconds = seconds >= 10 ? seconds : ("0" + seconds);
//         let minutes: string | number = moment.duration(totalTime).minutes();
//         minutes = minutes >= 10 ? minutes : ("0" + minutes);
//         let hours: string | number = Math.trunc(moment.duration(totalTime).asHours());
//         hours = hours >= 10 ? hours : ("0" + hours);

//         const resultTime = `${hours}:${minutes}:${seconds}`;
//         return (hours !== '0NaN' && minutes !== '0NaN' && seconds !== '0NaN') ? resultTime : 'N/A';
//     };

//     return (
//         <div className="release-dashboard-containers">
//             <div className="release-dashboard-body">
                
//                 {/* TOOLBAR AT TOP */}
//                 <div className="dashboard-control-toolbar">
//                     {/* <Select
//                         value={releaseId}
//                         onChange={(val: string) => setReleaseId(val)}
//                         className="execute-dropdown"
//                         placeholder="Select Release"
//                         options={releasedata?.map((row, idx) => ({
//                             key: idx,
//                             value: `${row.releaseId}`,
//                             label: row.releaseId,
//                         }))}
//                     /> */}
//                     <Input 
//                         placeholder={isAiEnabled ? "Ask AI Engine..." : "AI Disabled"} 
//                         prefix={<RobotOutlined />} 
//                         value={aiQuery}
//                         onChange={(e: any) => setAiQuery(e.target.value)}
//                         onPressEnter={handleAiAnalysis}
//                         className="ai-search-input"
//                         disabled={!isAiEnabled}
//                     />
//                     <Button 
//                         type="primary" 
//                         className="ai-btn" 
//                         icon={<ThunderboltOutlined />}
//                         loading={isAiAnalyzing}
//                         onClick={handleAiAnalysis}
//                         disabled={!isAiEnabled}
//                     >
//                         Analyze AI
//                     </Button>
//                     <div className="ai-toggle-wrapper">
//                         <span>Enable AI</span>
//                         <Switch checked={isAiEnabled} onChange={(val: boolean) => setIsAiEnabled(val)} size="small" />
//                     </div>
//                 </div>

//                 {/* TWO COLUMN GRID: LEFT DASHBOARD CONTENT | RIGHT SIDEBAR */}
//                 <div className="release-dashboard-layout-grid">
                    
//                     {/* LEFT MAIN AREA */}
//                     <div className="release-dashboard-main-content">
                        
//                         {/* KPI SUMMARY ROW */}
//                         <div className="kpi-summary-grid">
//                             <ReleaseHealthScore 
//                                 score={kpiMetrics.successRateVal || 100} 
//                                 stabilityIndex={kpiMetrics.successRateVal > 95 ? 98 : 88} 
//                             />

//                             <div className="kpi-cards-wrapper">
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">TOTAL TEST RUNS</span>
//                                     <div className="kpi-val">{kpiMetrics.totalTestRuns}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">AVG HITS</span>
//                                     <div className="kpi-val">{kpiMetrics.avgHits}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">SUCCESS RATE</span>
//                                     <div className="kpi-val green">{kpiMetrics.successRate}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">TOTAL HITS</span>
//                                     <div className="kpi-val">{kpiMetrics.totalHits}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">PEAK TPS</span>
//                                     <div className="kpi-val">{kpiMetrics.peakTps}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">ACTIVE VU</span>
//                                     <div className="kpi-val">{kpiMetrics.activeUsers}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">ERROR COUNT</span>
//                                     <div className="kpi-val red">{kpiMetrics.errorCount}</div>
//                                 </div>
//                                 <div className="kpi-card">
//                                     <span className="kpi-title">AVG DURATION</span>
//                                     <div className="kpi-val">{kpiMetrics.avgDuration}</div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* GRAPHS GRID (2 BY 2) */}
//                         <div className="release-dashboard-graph-contents">
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph  
//                                     GraphTitle="Avg Response Time by Transaction" 
//                                     series={avgRespTimeByTransData.series} 
//                                     categories={avgRespTimeByTransData.categories}
//                                     yAxis={avgRespTimeByTransData.yAxis} 
//                                     width={avgRespTimeByTransData.width}
//                                     type="line" 
//                                     showLegends={true}
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION}
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph 
//                                     GraphTitle="90% Response Time by Transaction" 
//                                     series={nintyPercentRespByTransData.series} 
//                                     categories={nintyPercentRespByTransData.categories}
//                                     yAxis={nintyPercentRespByTransData.yAxis} 
//                                     width={nintyPercentRespByTransData.width}
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION}
//                                     type="line" 
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph 
//                                     GraphTitle="Throughput Transactions By Pass" 
//                                     series={thrptByTransData?.series} 
//                                     categories={thrptByTransData.categories}
//                                     yAxis={thrptByTransData.yAxis} 
//                                     width={thrptByTransData.width}  
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION}       
//                                     type="bar" 
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                             <div className="graph-contents">
//                                 <ReleaseDashboardGraph 
//                                     GraphTitle="Throughput Transactions By Fail" 
//                                     series={errorByTransData?.series} 
//                                     categories={errorByTransData.categories}
//                                     yAxis={errorByTransData.yAxis} 
//                                     width={errorByTransData.width}  
//                                     xAxisTitle={X_AXIS_TYPE.TRANSACTION} 
//                                     type="bar" 
//                                     gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
//                                 />
//                             </div>
//                         </div>

//                         {/* TABLE & HEATMAP SIDE BY SIDE ROW */}
//                         <div className="summary-and-heatmap-row">
//                             <div className="release-dashboard-table-contents">
//                                 <ReleaseDashboardTable 
//                                     columns={RELEASE_DASHBOARD_TABLE_COLUMNS(navigateToSummary)}
//                                     dataSource={releaseSummaryData?.map(row => ({
//                                         ...row,
//                                         avgHits: (row.avgHits)?.toFixed(2),
//                                         totalTransaction: ((row.pass || 0) + (row.fail || 0)),
//                                         testDuration: getTotalTimeInMin(row?.startTime, row?.endTime), 
//                                     }))}
//                                     scroll={{ x: 800, y: 260 }}
//                                 />
//                             </div>
                            
//                             <div className="heatmap-container-box">
//                                 <LatencyHeatmap />
//                             </div>
//                         </div>

//                         {/* DYNAMIC ANOMALY DETECTION DRIVEN BY REAL SUMMARY DATA */}
//                         <AutonomousAnomalyDetection summaryData={releaseSummaryData} />

//                     </div>

//                     {/* RIGHT ACTIVE INSIGHTS SIDEBAR */}
//                     <div className="ai-active-insights-sidebar">
//                         <div className="sidebar-title-bar">
//                             <h3>ACTIVE INSIGHTS</h3>
//                             <Badge count={`${dynamicAiInsights.alerts.length} Critical`} className="critical-badge" />
//                         </div>

//                         {isAiAnalyzing ? (
//                             <div className="ai-loading-box">
//                                 <Spin size="small" />
//                                 <span>AI Evaluating Telemetry...</span>
//                             </div>
//                         ) : (
//                             <>
//                                 {dynamicAiInsights.alerts.length > 0 && (
//                                     <div className="insights-block">
//                                         <span className="block-label red">ATTENTION REQUIRED</span>
//                                         {dynamicAiInsights.alerts.map((item) => (
//                                             <div className="insight-card high-risk-card" key={item.id}>
//                                                 <span className="risk-tag red-tag">{item.risk}</span>
//                                                 <h4>{item.title}</h4>
//                                                 <p>{item.desc}</p>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 )}

//                                 <div className="insights-block">
//                                     <span className="block-label">OBSERVATIONS</span>
//                                     {dynamicAiInsights.observations.length === 0 ? (
//                                         <div className="no-obs-text">All parameters stable. No risk alerts generated.</div>
//                                     ) : (
//                                         dynamicAiInsights.observations.map((item) => (
//                                             <div className="insight-card" key={item.id}>
//                                                 <span className="risk-tag yellow-tag">{item.risk}</span>
//                                                 <h4>{item.title}</h4>
//                                                 <p>{item.desc}</p>
//                                             </div>
//                                         ))
//                                     )}
//                                 </div>
//                             </>
//                         )}
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ReleaseDashboardContents;

"use client";

import React, { useEffect, useState, useMemo } from 'react';
import './release-dashboard-contents.css';
import ReleaseDashboardTable from '../release-dashboard-table/release-dashboard-tabe';
import ReleaseDashboardGraph from '../release-dashboard-graphs/release-dashboard-graph';
import { RELEASE_DASHBOARD_TABLE_COLUMNS } from '../release-dashboard-constants/release-dashboard-constants';
import axios from 'axios';
import moment from 'moment';
import { Select, Input, Button, Switch, Spin, Badge } from 'antd';
import { RobotOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { 
  PlayCircle, 
  Activity, 
  CheckCircle2, 
  BarChart3, 
  Zap, 
  Users, 
  AlertOctagon, 
  Clock 
} from 'lucide-react';
import { getProjectId } from '@/lib/auth';
import { END_POINTS } from '@/constants/EndPoints';
import { getGraphDataWithoutTable, X_AXIS_TYPE } from '@/constants/graph-utils';
import AutonomousAnomalyDetection from '../release-dashboard-constants/AutonomousAnomalyDetection';
import ReleaseHealthScore from '../release-dashboard-constants/ReleaseHealthScore';
import LatencyHeatmap from '../release-dashboard-constants/LatencyHeatmap';
import { useReleaseStore } from '@/store/releaseStore';

interface ReleaseItem {
    releaseId: string;
    [key: string]: any;
}

export interface SummaryItem {
    activeUser?: number;
    avgThroughput?: number;
    fail?: number;
    pass?: number;
    totalHits?: number;
    totalThroughput?: number;
    avgHits?: number;
    error?: number;
    runId?: string;
    startTime?: string;
    endTime?: string;
}

interface GraphDataState {
    series: any[];
    categories: any[];
    width?: any;
    yAxis?: any;
}

const ReleaseDashboardContents: React.FC = () => {
    const [releasedata, setReleaseData] = useState<ReleaseItem[]>([]);
    const [releaseSummaryData, setReleaseSummaryData] = useState<SummaryItem[]>([]);

    // Track Current Project ID
    const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);

    const [isAiEnabled, setIsAiEnabled] = useState<boolean>(true);
    const [aiQuery, setAiQuery] = useState<string>('');
    const [isAiAnalyzing, setIsAiAnalyzing] = useState<boolean>(false);
    const [customQueryInsight, setCustomQueryInsight] = useState<any>(null);

    const [avgRespTimeByTransData, setAvgRespTimeByTransData] = useState<GraphDataState>({ series: [], categories: [] });
    const [nintyPercentRespByTransData, setNintyPercentRespByTransData] = useState<GraphDataState>({ series: [], categories: [] });
    const [thrptByTransData, setThrptByTransData] = useState<GraphDataState>({ series: [], categories: [] });
    const [errorByTransData, setErrorByTransData] = useState<GraphDataState>({ series: [], categories: [] });

    const navigateToSummary = (runId: string) => {};

    const releaseId = useReleaseStore(
      (state) => state.releaseId
    );

    // Polling Effect to monitor projectId changes in localStorage
    useEffect(() => {
        const initialPId = getProjectId();
        if (initialPId) {
            setCurrentProjectId(initialPId);
            getReleaseId(initialPId);
        }

        const intervalId = setInterval(() => {
            const latestPId = getProjectId();

            setCurrentProjectId((prevId) => {
                if (latestPId && latestPId !== prevId) {
                    getReleaseId(latestPId);
                    return latestPId;
                }
                return prevId;
            });
        }, 500);

        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        if (!releasedata || releasedata.length === 0) {
            setReleaseSummaryData([]);
            setAvgRespTimeByTransData({ series: [], categories: [] });
            setNintyPercentRespByTransData({ series: [], categories: [] });
            setThrptByTransData({ series: [], categories: [] });
            setErrorByTransData({ series: [], categories: [] });
        }
    }, [releasedata]);

    useEffect(() => {
        if (releaseId && currentProjectId) {
            getReleaseSummaryData(releaseId, currentProjectId);
            getAvgRespTimeTransData(releaseId, currentProjectId);
            getNintyPercentRespByTransData(releaseId, currentProjectId);
            getThrptByTransData(releaseId, currentProjectId);
            getErrorByTransData(releaseId, currentProjectId);
        }
    }, [releaseId, currentProjectId]);

    // KPI Metrics calculation based on Real Telemetry Data
    const kpiMetrics = useMemo(() => {
        if (!releaseSummaryData || releaseSummaryData.length === 0) {
            return {
                totalTestRuns: 0,
                avgHits: '0.00',
                successRateVal: 0,
                successRate: '0.0%',
                totalHits: '0',
                peakTps: '0',
                activeUsers: '0',
                errorCount: '0',
                avgDuration: '00:00:00'
            };
        }

        const totalTestRuns = releaseSummaryData.length;
        let sumPass = 0, sumFail = 0, sumTotalHits = 0, sumErrors = 0;
        let maxActiveUsers = 0, maxTps = 0, sumAvgHits = 0;
        let totalDurationMs = 0, validDurationCount = 0;

        releaseSummaryData.forEach((item) => {
            sumPass += item.pass || 0;
            sumFail += item.fail || 0;
            sumTotalHits += item.totalHits || 0;
            sumErrors += (item.error || 0) + (item.fail || 0);
            sumAvgHits += item.avgHits || 0;

            if ((item.activeUser || 0) > maxActiveUsers) maxActiveUsers = item.activeUser || 0;
            if ((item.avgThroughput || 0) > maxTps) maxTps = item.avgThroughput || 0;

            if (item.startTime && item.endTime) {
                const diff = Date.parse(item.endTime) - Date.parse(item.startTime);
                if (!isNaN(diff) && diff > 0) {
                    totalDurationMs += diff;
                    validDurationCount++;
                }
            }
        });

        const totalPassFail = sumPass + sumFail;
        const rawSuccessRate = totalPassFail > 0 ? (sumPass / totalPassFail) * 100 : 0;
        const successRateVal = Number(rawSuccessRate.toFixed(1));

        let totalHitsFormatted = sumTotalHits.toString();
        if (sumTotalHits >= 1000000) totalHitsFormatted = (sumTotalHits / 1000000).toFixed(1) + 'M';
        else if (sumTotalHits >= 1000) totalHitsFormatted = (sumTotalHits / 1000).toFixed(1) + 'K';

        let formattedAvgDuration = 'N/A';
        if (validDurationCount > 0) {
            const dur = moment.duration(totalDurationMs / validDurationCount);
            const hrs = String(Math.floor(dur.asHours())).padStart(2, '0');
            const mins = String(dur.minutes()).padStart(2, '0');
            const secs = String(dur.seconds()).padStart(2, '0');
            formattedAvgDuration = `${hrs}:${mins}:${secs}`;
        }

        return {
            totalTestRuns,
            avgHits: (sumAvgHits / totalTestRuns).toFixed(2),
            successRateVal,
            successRate: `${successRateVal}%`,
            totalHits: totalHitsFormatted,
            peakTps: maxTps.toLocaleString(),
            activeUsers: maxActiveUsers.toLocaleString(),
            errorCount: sumErrors.toLocaleString(),
            avgDuration: formattedAvgDuration
        };
    }, [releaseSummaryData]);

    // Dynamic AI Insights Generator driven by Telemetry
    const dynamicAiInsights = useMemo(() => {
        const alerts = [];
        const observations = [];

        if (releaseSummaryData.length > 0) {
            if (kpiMetrics.successRateVal < 90) {
                alerts.push({
                    id: 'alt-1',
                    risk: 'HIGH RISK',
                    title: 'High Failure Ratio Detected',
                    desc: `Current release success rate dropped to ${kpiMetrics.successRate}. Accumulated ${kpiMetrics.errorCount} total errors/failures.`
                });
            }

            if (kpiMetrics.totalTestRuns > 1) {
                observations.push({
                    id: 'obs-1',
                    risk: 'MEDIUM RISK',
                    title: 'Throughput Variation Across Runs',
                    desc: `Peak TPS reached ${kpiMetrics.peakTps} under load with ${kpiMetrics.activeUsers} Active Users.`
                });
            }
        }

        if (customQueryInsight) {
            observations.unshift(customQueryInsight);
        }

        return { alerts, observations };
    }, [releaseSummaryData, kpiMetrics, customQueryInsight]);

    const handleAiAnalysis = () => {
        if (!isAiEnabled || !aiQuery.trim()) return;
        setIsAiAnalyzing(true);
        setTimeout(() => {
            const q = aiQuery.trim().toLowerCase();
            let newRisk = 'MEDIUM RISK';
            let title = `Query Insight: "${aiQuery}"`;
            let desc = `Analyzed ${kpiMetrics.totalTestRuns} test runs. Active VUs: ${kpiMetrics.activeUsers}, Peak TPS: ${kpiMetrics.peakTps}.`;

            if (q.includes('fail') || q.includes('error')) {
                newRisk = 'HIGH RISK';
                title = 'Error Evaluation Result';
                desc = `Identified ${kpiMetrics.errorCount} total failures. Overall success rate stands at ${kpiMetrics.successRate}.`;
            }

            setCustomQueryInsight({ id: Date.now(), risk: newRisk, title, desc });
            setIsAiAnalyzing(false);
            setAiQuery('');
        }, 800);
    };

    const getReleaseId = (pId: string) => {
        axios.get(END_POINTS.ALL_RESULT_API, { params: { projectId: pId } })
            .then((res) => {
                const releaseIds = new Set<string>();
                const filteredData = res.data.filter((item: ReleaseItem) => {
                    if (!releaseIds.has(item.releaseId)) {
                        releaseIds.add(item.releaseId);
                        return true;
                    }
                    return false;
                });
                setReleaseData(filteredData);
            })
            .catch(() => setReleaseData([]));
    };

    const getReleaseSummaryData = (relId: string, pId: string) => {
        axios.get(END_POINTS.RELEASE_SYMMARY_API, { params: { releaseId: relId, projectId: pId } })
            .then((res) => setReleaseSummaryData(res.data))
            .catch(() => setReleaseSummaryData([]));
    };

    const getAvgRespTimeTransData = (relId: string, pId: string) => {
        axios.get(END_POINTS.AVG_RESP_TIME_BY_TRNS_API, { params: { releaseId: relId, projectId: pId } })
            .then((res) => setAvgRespTimeByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
            .catch(() => setAvgRespTimeByTransData({ series: [], categories: [] }));
    };

    const getNintyPercentRespByTransData = (relId: string, pId: string) => {
        axios.get(END_POINTS.NINTY_RESP_TIME_BY_TRANS, { params: { releaseId: relId, projectId: pId } })
            .then((res) => setNintyPercentRespByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Elapsed Time(sec)")))
            .catch(() => setNintyPercentRespByTransData({ series: [], categories: [] }));
    };

    const getThrptByTransData = (relId: string, pId: string) => {
        axios.get(END_POINTS.THRPT_BY_TRANS_API, { params: { releaseId: relId, projectId: pId } })
            .then((res) => setThrptByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Pass")))
            .catch(() => setThrptByTransData({ series: [], categories: [] }));
    };

    const getErrorByTransData = (relId: string, pId: string) => {
        axios.get(END_POINTS.ERROR_BY_TRANS_API, { params: { releaseId: relId, projectId: pId } })
            .then((res) => setErrorByTransData(getGraphDataWithoutTable(X_AXIS_TYPE.TRANSACTION, res.data, "#Count of Fail")))
            .catch(() => setErrorByTransData({ series: [], categories: [] }));
    };

    const getTotalTimeInMin = (startTime?: string, endTime?: string) => {
        if (!startTime) return 'N/A';
        const formattedEndTime = endTime ? endTime : new Date().toLocaleString();
        let totalTime = Date.parse(formattedEndTime) - Date.parse(startTime);
        let seconds: string | number = moment.duration(totalTime).seconds();
        seconds = seconds >= 10 ? seconds : ("0" + seconds);
        let minutes: string | number = moment.duration(totalTime).minutes();
        minutes = minutes >= 10 ? minutes : ("0" + minutes);
        let hours: string | number = Math.trunc(moment.duration(totalTime).asHours());
        hours = hours >= 10 ? hours : ("0" + hours);

        const resultTime = `${hours}:${minutes}:${seconds}`;
        return (hours !== '0NaN' && minutes !== '0NaN' && seconds !== '0NaN') ? resultTime : 'N/A';
    };

    return (
        <div className="release-dashboard-containers">
            <div className="release-dashboard-body">
                
                {/* TOOLBAR AT TOP */}
                <div className="dashboard-control-toolbar">
                    <Input 
                        placeholder={isAiEnabled ? "Ask AI Engine..." : "AI Disabled"} 
                        prefix={<RobotOutlined />} 
                        value={aiQuery}
                        onChange={(e: any) => setAiQuery(e.target.value)}
                        onPressEnter={handleAiAnalysis}
                        className="ai-search-input"
                        disabled={!isAiEnabled}
                    />
                    <Button 
                        type="primary" 
                        className="ai-btn" 
                        icon={<ThunderboltOutlined />}
                        loading={isAiAnalyzing}
                        onClick={handleAiAnalysis}
                        disabled={!isAiEnabled}
                    >
                        Analyze AI
                    </Button>
                    <div className="ai-toggle-wrapper">
                        <span>Enable AI</span>
                        <Switch checked={isAiEnabled} onChange={(val: boolean) => setIsAiEnabled(val)} size="small" />
                    </div>
                </div>

                {/* TWO COLUMN GRID: LEFT DASHBOARD CONTENT | RIGHT SIDEBAR */}
                <div className="release-dashboard-layout-grid">
                    
                    {/* LEFT MAIN AREA */}
                    <div className="release-dashboard-main-content">
                        
                        {/* KPI SUMMARY ROW */}
                        <div className="kpi-summary-grid">
                            <ReleaseHealthScore 
                                score={kpiMetrics.successRateVal || 100} 
                                stabilityIndex={kpiMetrics.successRateVal > 95 ? 98 : 88} 
                            />

                            <div className="kpi-cards-wrapper">
                                {/* 1. TOTAL TEST RUNS */}
                                <div className="kpi-card">
                                    <div className="kpi-card-header">
                                        <span className="kpi-title">TOTAL TEST RUNS</span>
                                        <div className="kpi-icon-box blue">
                                            <PlayCircle size={16} />
                                        </div>
                                    </div>
                                    <div className="kpi-val">{kpiMetrics.totalTestRuns}</div>
                                </div>

                                {/* 2. AVG HITS */}
                                <div className="kpi-card">
                                    <div className="kpi-card-header">
                                        <span className="kpi-title">AVG HITS</span>
                                        <div className="kpi-icon-box purple">
                                            <Activity size={16} />
                                        </div>
                                    </div>
                                    <div className="kpi-val">{kpiMetrics.avgHits}</div>
                                </div>

                                {/* 3. SUCCESS RATE */}
                                <div className="kpi-card">
                                    <div className="kpi-card-header">
                                        <span className="kpi-title">SUCCESS RATE</span>
                                        <div className="kpi-icon-box green">
                                            <CheckCircle2 size={16} />
                                        </div>
                                    </div>
                                    <div className="kpi-val green">{kpiMetrics.successRate}</div>
                                </div>

                                {/* 4. TOTAL HITS */}
                                <div className="kpi-card">
                                    <div className="kpi-card-header">
                                        <span className="kpi-title">TOTAL HITS</span>
                                        <div className="kpi-icon-box indigo">
                                            <BarChart3 size={16} />
                                        </div>
                                    </div>
                                    <div className="kpi-val">{kpiMetrics.totalHits}</div>
                                </div>

                                {/* 5. PEAK TPS */}
                                <div className="kpi-card">
                                    <div className="kpi-card-header">
                                        <span className="kpi-title">PEAK TPS</span>
                                        <div className="kpi-icon-box orange">
                                            <Zap size={16} />
                                        </div>
                                    </div>
                                    <div className="kpi-val">{kpiMetrics.peakTps}</div>
                                </div>

                                {/* 6. ACTIVE VU */}
                                <div className="kpi-card">
                                    <div className="kpi-card-header">
                                        <span className="kpi-title">ACTIVE VU</span>
                                        <div className="kpi-icon-box cyan">
                                            <Users size={16} />
                                        </div>
                                    </div>
                                    <div className="kpi-val">{kpiMetrics.activeUsers}</div>
                                </div>

                                {/* 7. ERROR COUNT */}
                                <div className="kpi-card">
                                    <div className="kpi-card-header">
                                        <span className="kpi-title">ERROR COUNT</span>
                                        <div className="kpi-icon-box red">
                                            <AlertOctagon size={16} />
                                        </div>
                                    </div>
                                    <div className="kpi-val red">{kpiMetrics.errorCount}</div>
                                </div>

                                {/* 8. AVG DURATION */}
                                <div className="kpi-card">
                                    <div className="kpi-card-header">
                                        <span className="kpi-title">AVG DURATION</span>
                                        <div className="kpi-icon-box teal">
                                            <Clock size={16} />
                                        </div>
                                    </div>
                                    <div className="kpi-val">{kpiMetrics.avgDuration}</div>
                                </div>
                            </div>
                        </div>

                        {/* GRAPHS GRID (2 BY 2) */}
                        <div className="release-dashboard-graph-contents">
                            <div className="graph-contents">
                                <ReleaseDashboardGraph  
                                    GraphTitle="Avg Response Time by Transaction" 
                                    series={avgRespTimeByTransData.series} 
                                    categories={avgRespTimeByTransData.categories}
                                    yAxis={avgRespTimeByTransData.yAxis} 
                                    width={avgRespTimeByTransData.width}
                                    type="line" 
                                    showLegends={true}
                                    xAxisTitle={X_AXIS_TYPE.TRANSACTION}
                                    gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
                                />
                            </div>
                            <div className="graph-contents">
                                <ReleaseDashboardGraph 
                                    GraphTitle="90% Response Time by Transaction" 
                                    series={nintyPercentRespByTransData.series} 
                                    categories={nintyPercentRespByTransData.categories}
                                    yAxis={nintyPercentRespByTransData.yAxis} 
                                    width={nintyPercentRespByTransData.width}
                                    xAxisTitle={X_AXIS_TYPE.TRANSACTION}
                                    type="line" 
                                    gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
                                />
                            </div>
                            <div className="graph-contents">
                                <ReleaseDashboardGraph 
                                    GraphTitle="Throughput Transactions By Pass" 
                                    series={thrptByTransData?.series} 
                                    categories={thrptByTransData.categories}
                                    yAxis={thrptByTransData.yAxis} 
                                    width={thrptByTransData.width}  
                                    xAxisTitle={X_AXIS_TYPE.TRANSACTION}       
                                    type="bar" 
                                    gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
                                />
                            </div>
                            <div className="graph-contents">
                                <ReleaseDashboardGraph 
                                    GraphTitle="Throughput Transactions By Fail" 
                                    series={errorByTransData?.series} 
                                    categories={errorByTransData.categories}
                                    yAxis={errorByTransData.yAxis} 
                                    width={errorByTransData.width}  
                                    xAxisTitle={X_AXIS_TYPE.TRANSACTION} 
                                    type="bar" 
                                    gridTop={45} gridLeft={70} gridRight={10} gridBottom={100} xAxisNameGap={90}
                                />
                            </div>
                        </div>

                        {/* TABLE & HEATMAP SIDE BY SIDE ROW */}
                        <div className="summary-and-heatmap-row">
                            <div className="release-dashboard-table-contents">
                                <ReleaseDashboardTable 
                                    columns={RELEASE_DASHBOARD_TABLE_COLUMNS(navigateToSummary)}
                                    dataSource={releaseSummaryData?.map(row => ({
                                        ...row,
                                        avgHits: (row.avgHits)?.toFixed(2),
                                        totalTransaction: ((row.pass || 0) + (row.fail || 0)),
                                        testDuration: getTotalTimeInMin(row?.startTime, row?.endTime), 
                                    }))}
                                    scroll={{ x: 800, y: 260 }}
                                />
                            </div>
                            
                            <div className="heatmap-container-box">
                                <LatencyHeatmap />
                            </div>
                        </div>

                        {/* DYNAMIC ANOMALY DETECTION DRIVEN BY REAL SUMMARY DATA */}
                        <AutonomousAnomalyDetection summaryData={releaseSummaryData} />

                    </div>

                    {/* RIGHT ACTIVE INSIGHTS SIDEBAR */}
                    <div className="ai-active-insights-sidebar">
                        <div className="sidebar-title-bar">
                            <h3>ACTIVE INSIGHTS</h3>
                            <Badge count={`${dynamicAiInsights.alerts.length} Critical`} className="critical-badge" />
                        </div>

                        {isAiAnalyzing ? (
                            <div className="ai-loading-box">
                                <Spin size="small" />
                                <span>AI Evaluating Telemetry...</span>
                            </div>
                        ) : (
                            <>
                                {dynamicAiInsights.alerts.length > 0 && (
                                    <div className="insights-block">
                                        <span className="block-label red">ATTENTION REQUIRED</span>
                                        {dynamicAiInsights.alerts.map((item) => (
                                            <div className="insight-card high-risk-card" key={item.id}>
                                                <span className="risk-tag red-tag">{item.risk}</span>
                                                <h4>{item.title}</h4>
                                                <p>{item.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div className="insights-block">
                                    <span className="block-label">OBSERVATIONS</span>
                                    {dynamicAiInsights.observations.length === 0 ? (
                                        <div className="no-obs-text">All parameters stable. No risk alerts generated.</div>
                                    ) : (
                                        dynamicAiInsights.observations.map((item) => (
                                            <div className="insight-card" key={item.id}>
                                                <span className="risk-tag yellow-tag">{item.risk}</span>
                                                <h4>{item.title}</h4>
                                                <p>{item.desc}</p>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ReleaseDashboardContents;