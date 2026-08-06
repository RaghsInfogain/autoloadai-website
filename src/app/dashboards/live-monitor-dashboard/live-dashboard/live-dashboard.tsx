// import React from 'react';

// // import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// // Mock Data for the graph
// const data = [
//   { time: '30:00', avg: 400, p90: 600, p95: 750, p99: 900 },
//   { time: '30:10', avg: 420, p90: 580, p95: 700, p99: 850 },
//   { time: '30:20', avg: 450, p90: 620, p95: 800, p99: 950 },
//   { time: '30:30', avg: 390, p90: 550, p95: 680, p99: 880 },
//   { time: '30:40', avg: 410, p90: 590, p95: 720, p99: 910 },
// ];

// const LiveDashboard = () => {
//   return (
//     <div className="dashboard-container">
//       {/* LEFT SIDEBAR */}
//       <div className="side-panel">
//         <div className="console-card">
//           <h3 className="card-title">Active Tests</h3>
//           <div className="test-item">
//             <div style={{display: 'flex', justifyContent: 'space-between'}}>
//               <span>Peak Load Test</span>
//               <span className="status-running">● Running</span>
//             </div>
//             <div className="custom-progress"><div className="progress-fill" style={{width: '67%'}}></div></div>
//             <p style={{fontSize: '11px', color: '#8b949e', marginTop: '5px'}}>Progress: 67%</p>
//           </div>
//         </div>

//         <div className="console-card">
//           <h3 className="card-title">Queued Tests</h3>
//           <div style={{color: '#8b949e', fontSize: '13px'}}>
//             <div style={{padding: '10px 0', borderBottom: '1px solid #2d333b'}}>Stress Test - Payment</div>
//             <div style={{padding: '10px 0'}}>Spike Test - Flash Sale</div>
//           </div>
//         </div>
//       </div>

//       {/* MAIN CONTENT */}
//       <div className="main-content">
//         {/* PEAK LOAD TEST HEADER */}
//         <div className="console-card">
//           <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
//             <div>
//               <h2 style={{margin: 0}}>Peak Load Test - E-Commerce</h2>
//               <p style={{color: '#8b949e', margin: 0}}>Holiday Peak Traffic</p>
//             </div>
//             <div className="stat-label">Elapsed: 40m 0s</div>
//           </div>

//           <div className="stats-grid">
//             <div className="stat-item">
//               <div className="stat-value">1.2K</div>
//               <div className="stat-label">Active Users</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-value">3.8K</div>
//               <div className="stat-label">Throughput (TPS)</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-value" style={{color: '#22c55e'}}>245 ms</div>
//               <div className="stat-label">Avg Response</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-value" style={{color: '#ef4444'}}>0.12%</div>
//               <div className="stat-label">Error Rate</div>
//             </div>
//           </div>
//         </div>

//         {/* GRAPHS SECTION */}
//         <div className="chart-row">
//           <div className="console-card">
//             <h3 className="card-title">Response Time (ms)</h3>
//             <div style={{ height: 250 }}>
//               {/* <ResponsiveContainer width="100%" height="100%">
//                 <LineChart data={data}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#2d333b" vertical={false} />
//                   <XAxis dataKey="time" stroke="#8b949e" fontSize={10} />
//                   <YAxis stroke="#8b949e" fontSize={10} />
//                   <Tooltip contentStyle={{backgroundColor: '#1a1d23', border: 'none'}} />
//                   <Line type="monotone" dataKey="avg" stroke="#22c55e" dot={false} strokeWidth={2} />
//                   <Line type="monotone" dataKey="p99" stroke="#ef4444" dot={false} strokeWidth={2} />
//                 </LineChart>
//               </ResponsiveContainer> */}
//             </div>
//           </div>

//           <div className="console-card">
//             <h3 className="card-title">Throughput & Load</h3>
//             <div style={{ height: 250 }}>
//               {/* <ResponsiveContainer width="100%" height="100%">
//                 <LineChart data={data}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#2d333b" vertical={false} />
//                   <XAxis dataKey="time" stroke="#8b949e" fontSize={10} />
//                   <YAxis stroke="#8b949e" fontSize={10} />
//                   <Line type="monotone" dataKey="p90" stroke="#3b82f6" dot={false} strokeWidth={2} />
//                 </LineChart>
//               </ResponsiveContainer> */}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LiveDashboard;
// "use client";

// import { useState, useEffect } from 'react';
// import './live-dashboard.css';
// import LiveStatsGrid from '../live-common-item/live-stats-grid';
// import ExecutionProgressBar from '../../dashboardCommon/progress-bar';
// import { Pause, Square } from 'lucide-react';

// const LiveDashboard = () => {
//   // 1. Saare Running Tests ka Data (Array of Objects)
//   const [runningTests, setRunningTests] = useState([
//     {
//       id: "test-1",
//       name: "Peak Load - E-Commerce",
//       scenario: "Holiday Peak Traffic",
//       activeUsers: 1200,
//       throughput: 3.8,
//       avgResponse: 245,
//       errorRate: 0.12,
//       progress: 67,
//       elapsed: "40m 0s"
//     },
//     {
//       id: "test-2",
//       name: "Soak Test - Backend",
//       scenario: "Database Stress",
//       activeUsers: 500,
//       throughput: 1.2,
//       avgResponse: 110,
//       errorRate: 0.05,
//       progress: 33,
//       elapsed: "15m 20s"
//     },
//     {
//       id: "test-3",
//       name: "API Spike Test",
//       scenario: "Login Endpoint",
//       activeUsers: 2500,
//       throughput: 8.5,
//       avgResponse: 850,
//       errorRate: 2.4,
//       progress: 85,
//       elapsed: "05m 10s"
//     }
//   ]);

//   // 2. State to track which test is currently selected
//   const [selectedTestId, setSelectedTestId] = useState(runningTests[0].id);

//   // 3. Find the currently active test object
//   const activeTestData = runningTests.find(t => t.id === selectedTestId) || runningTests[0];

//   // 4. Data Simulation (Numbers ko real-time hilane ke liye)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setRunningTests(prevTests => 
//         prevTests.map(test => ({
//           ...test,
//           activeUsers: test.activeUsers + Math.floor(Math.random() * 6 - 3),
//           throughput: parseFloat((test.throughput + (Math.random() * 0.1 - 0.05)).toFixed(1)),
//           progress: test.progress < 100 ? test.progress + 0.05 : 100
//         }))
//       );
//     }, 2000);
//     return () => clearInterval(interval);
//   }, []);
// const activeTestData1 = {
//   name: "Stress Test - Checkout API",
//   scenario: "Heavy Load Scenario",
//   elapsed: "00:12:45",
//   users: "1.2K",
//   throughput: "3.8K",
//   avgResponse: "245",
//   p95: "580",
//   errorRate: "0.12%"
// };
//   return (
// //     <div className="dashboard-container">

// //       {/* LEFT SIDEBAR */}
// //       <div className="side-panel">

// //         <div className="console-card">
// //   <h3 className="card-title">Active Tests ({runningTests.length})</h3>
// //   <div className="active-tests-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

// //     {runningTests.map((test) => (
// //       <div 
// //         key={test.id}
// //         onClick={() => setSelectedTestId(test.id)} 
// //         className={`test-item ${selectedTestId === test.id ? 'active-tab' : ''}`}
// //         style={{
// //           cursor: 'pointer',
// //           padding: '8px', // Padding thodi badha di image jaisa look dene ke liye
// //           borderRadius: '12px',
// //           background: selectedTestId === test.id ? '#1f2937' : '#0d1117',
// //           border: `1px solid ${selectedTestId === test.id ? '#3b82f6' : '#2d333b'}`,
// //           transition: '0.3s',
// //           marginBottom: '4px'
// //         }}
// //       >
// //         {/* Row 1: Title and Running Status */}
// //         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
// //           <span style={{ fontSize: '15px', fontWeight: 600, color: '#fff' }}>{test.name}</span>
// //           <span style={{ 
// //             color: '#22c55e', 
// //             background: 'rgba(34, 197, 94, 0.1)', 
// //             padding: '4px 10px', 
// //             borderRadius: '20px', 
// //             fontSize: '11px',
// //             fontWeight: 500 
// //           }}>
// //             <span className="blinking-dot">●</span>
// //              Running
// //           </span>
// //         </div>

// //         {/* Row 2: VUsers and TPS Data (New Addition as per Image) */}
// //         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', color: '#8b949e', fontSize: '13px' }}>
// //           <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
// //              <span>👥</span> <span>{test.activeUsers}</span>
// //           </div>
// //           <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
// //              <span>⚡</span> <span>{test.throughput}K TPS</span>
// //           </div>
// //         </div>

// //         {/* Row 3: Progress Label and Percentage */}
// //         <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#484f58', marginBottom: '6px' }}>
// //           <span>Progress</span>
// //           <span style={{ color: '#fff', fontWeight: 500 }}>{test.progress.toFixed(0)}%</span>
// //         </div>

// //         {/* Row 4: Progress Bar */}
// //         <div className="custom-progress" style={{ background: '#2d333b', height: '6px', borderRadius: '4px', overflow: 'hidden' }}>
// //           <div className="progress-fill" style={{ 
// //             width: `${test.progress}%`, 
// //             height: '100%', 
// //             background: 'linear-gradient(90deg, #8b5cf6, #3b82f6)', // Purple to Blue gradient
// //             transition: 'width 0.5s ease' 
// //           }}></div>
// //         </div>

// //       </div>
// //     ))}

// //   </div>
// // </div>

// //         <div className="console-card">
// //           <h3 className="card-title">Queued Tests</h3>
// //           <div style={{ color: '#8b949e', fontSize: '12px' }}>
// //             <div className="queued-item">Stress Test - Payment Gateway</div>
// //             <div className="queued-item">Spike Test - Flash Sale</div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* MAIN CONTENT (Ye data selected test ke hisab se change hoga) */}
// //       <div className="main-content">
// //         <div className="console-card">
// //           <div className="execution-header">
// //       {/* Left Section: Name and Running Status */}
// //       <div className="header-left">
// //         <h1 className="test-title">{activeTestData.name}</h1>
// //         <div className="badge badge-running">
// //           <span className="blinking-dot">●</span>
// //           Running
// //         </div>
// //       </div>

// //       {/* Right Section: Live Badge and Controls */}
// //       <div className="header-right">
// //         <div className="badge badge-live">
// //           <span className="blinking-dot">●</span>
// //           Live
// //         </div>

// //         <div style={{ width: '1px', height: '20px', background: '#30363d', margin: '0 8px' }} />

// //         <button className="action-btn" title="Pause">
// //           <Pause size={18} fill="currentColor" />
// //         </button>

// //         <button className="action-btn btn-stop" title="Stop">
// //           <Square size={18} fill="currentColor" />
// //         </button>
// //       </div>
// //     </div>
// //         <LiveStatsGrid data={activeTestData} />
// //         <ExecutionProgressBar elapsedSeconds={180} totalSeconds={300} />
// // </div>
// //         {/* GRAPHS (Dynamic text for now) */}
// //         <div className="chart-row">
// //           <div className="console-card">
// //             <h3 className="card-title">Real-time Metrics for {activeTestData.name}</h3>
// //             <div className="empty-graph-placeholder">
// //                <span className="empty-text">Monitoring {activeTestData.activeUsers} users...</span>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //     </div>

//   <div className="dashboard-container">

//     {/* LEFT SIDEBAR */}
//     <div className="side-panel">

//       {/* Active Tests */}
//       <div className="console-card">
//         <h3 className="card-title">Active Tests ({runningTests.length})</h3>

//         <div className="active-tests-list">
//           {runningTests.map((test) => (
//             <div
//               key={test.id}
//               onClick={() => setSelectedTestId(test.id)}
//               className={`test-item ${selectedTestId === test.id ? "active-tab" : ""}`}
//             >
//               <div className="test-row header-row">
//                 <span className="test-name" title={test.name}>{test.name}</span>

//                 <span className="running-badge">
//                   <span className="blinking-dot">●</span>
//                   Running
//                 </span>
//               </div>

//               <div className="test-row metrics-row">
//                 <div className="metric-box">
//                   👥 <span>{test.activeUsers}</span>
//                 </div>
//                 <div className="metric-box">
//                   ⚡ <span>{test.throughput}K TPS</span>
//                 </div>
//               </div>

//               <div className="test-row progress-row">
//                 <span>Progress</span>
//                 <span className="progress-text">
//                   {test.progress.toFixed(0)}%
//                 </span>
//               </div>

//               <div className="custom-progress">
//                 <div
//                   className="progress-fill"
//                   style={{ width: `${test.progress}%` }}
//                 />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Queued Tests */}
//       <div className="console-card">
//         <h3 className="card-title">Queued Tests</h3>

//         <div className="queued-list">
//           <div className="queued-item">Stress Test - Payment Gateway</div>
//           <div className="queued-item">Spike Test - Flash Sale</div>
//         </div>
//       </div>
//     </div>

//     {/* MAIN CONTENT */}
//     <div className="main-content">

//       <div className="console-card">
//         <div className="execution-header">

//           <div className="header-left">
//             <h1 className="test-title">
//               {activeTestData?.name || "No Test Selected"}
//             </h1>

//             <div className="badge badge-running">
//               <span className="blinking-dot">●</span>
//               Running
//             </div>
//           </div>

//           <div className="header-right">
//             <div className="badge badge-live">
//               <span className="blinking-dot">●</span>
//               Live
//             </div>

//             <div className="divider" />

//             <button className="action-btn">
//               <Pause size={18} />
//             </button>

//             <button className="action-btn btn-stop">
//               <Square size={18} />
//             </button>
//           </div>
//         </div>

//         <LiveStatsGrid data={activeTestData} />
//         <ExecutionProgressBar elapsedSeconds={180} totalSeconds={300} />
//       </div>

//       {/* Graph */}
//       <div className="chart-row">
//         <div className="console-card">
//           <h3 className="card-title">
//             Real-time Metrics for {activeTestData?.name || "-"}
//           </h3>

//           <div className="empty-graph">
//             Monitoring {activeTestData?.activeUsers || 0} users...
//           </div>
//         </div>
//       </div>

//     </div>
//   </div>
//   );
// };

// export default LiveDashboard;

// "use client";

// import { useEffect, useRef, useState } from "react";
// import "./live-dashboard.css";
// import LiveStatsGrid from "../live-common-item/live-stats-grid";
// import ExecutionProgressBar from "../../dashboardCommon/progress-bar";
// import { Pause, Square } from "lucide-react";
// import { useSearchParams, useRouter } from "next/navigation";
// import axios from "axios";
// import moment from "moment";
// import { getProjectId } from "@/lib/auth";
// import { END_POINTS } from "@/constants/EndPoints";
// import { GraphCard } from "../../dashboardCommon/graph-card";
// import LiveMonitorGraphsLayout from "../live-common-item/live-monitor-graphs/live-graphs";
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from "@/constants/graph-utils";
// import { reportStore } from "@/constants/constant";
// // import { END_POINTS } from "@/utilities/EndPoint";
// // import { getProjectId } from "@/utilities/common-utility";

// // -------- TYPES --------
// interface RunItem {
//   runId: string;
//   name: string;
//   startTime: number;
//   status: string;
// }

// type GraphData = {
//   series: any[];
//   categories: any[];
//   width?: number [] ;
//   yAxis: any[];
// };

// // type RunOption = {
// //   runId: string;
// //   name?: string;
// // };
// type LoadingState = {
//   error: boolean;
//   transaction: boolean;
//   serverNetwork: boolean;
//   avgResponse: boolean;
//   hits: boolean;
//   passFail: boolean;
// };



// type SummaryType = any;
// type ErrorDescType = any;

// const LiveDashboard = () => {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   // const runIdFromUrl = searchParams.get("runId");
//   const storedRunId = sessionStorage.getItem("activeRunId");

//   const [runningTests, setRunningTests] = useState<RunItem[]>([]);
//   const [selectedRunId, setSelectedRunId] = useState<string | null>(null);

//   const [liveSummary, setLiveSummary] = useState<any>({});
//   const [liveStartTime, setLiveStartTime] = useState<string>("");
//   const [liveDurationTime, setLiveDurationTime] = useState<number>(0);
//   const [loading, setLoading] = useState<LoadingState>({
//   error: false,
//   transaction: false,
//   serverNetwork: false,
//   avgResponse: false,
//   hits: false,
//   passFail: false,
// });
//   const [hitsPerSecondOverTime, setHitsPerSecondOverTime] = useState<GraphData>({
//   series: [],
//   categories: [],
//   yAxis: [],
// });
// const [passVSFail, setPassVsFail] = useState<GraphData>({
//   series: [],
//   categories: [],
//   yAxis: [],
// });
// const [errorPerSecond, setErrorPerSecond] = useState<GraphData>({
//   series: [],
//   categories: [],
//   yAxis: [],
// });

// const [transactionPerSecond, setTransactionPerSecond] = useState<GraphData>({
//   series: [],
//   categories: [],
//   yAxis: [],
// });

// const [serverVsNetworkAnalysis, setServerVsNetworkAnalysis] = useState<GraphData>({
//   series: [],
//   categories: [],
//   yAxis: [],
// });

// const [averageTransactionResponseTime, setAverageTransactionResponseTime] =
//   useState<GraphData>({
//     series: [],
//     categories: [],
//     yAxis: [],
//   });
// // const [runId, setRunId] = useState<string | null>(null);
//   // const projectId = getProjectId();
//   const [projectId, setProjectId] = useState(getProjectId());
//   // const duration = Number(sessionStorage.getItem("duration")) || 300;
//   const getDurationByRunId = (runId: string) => {
//     const data = JSON.parse(sessionStorage.getItem("runDurations") || "{}");
//     return data[runId] || 300; // fallback
//   };

// useEffect(() => {
//   const handleProjectChange = () => {
//     setProjectId(getProjectId());
//   };

//   window.addEventListener("projectChanged", handleProjectChange);

//   return () => {
//     window.removeEventListener("projectChanged", handleProjectChange);
//   };
// }, []);
// useEffect(() => {
//   if (!selectedRunId || !projectId) {
//     console.log("🚫 API BLOCKED - runId missing");
//     return;
//   }

//   const fetchAll = async () => {
//     await fetchLiveData();

//     if (selectedGraphsRef.current.length > 0) {
//       await loadGraphData(selectedGraphsRef.current);
//     }
//   };

//   fetchAll(); // initial

//   const interval = setInterval(fetchAll, 30000);

//   return () => clearInterval(interval);
// }, [selectedRunId, projectId]);

// useEffect(() => {
//   if (!projectId) return;

//   const init = async () => {
//     // 🔥 reset first
//     setSelectedRunId(null);

//     setHitsPerSecondOverTime({ series: [], categories: [], yAxis: [] });
//     setPassVsFail({ series: [], categories: [], yAxis: [] });
//     setErrorPerSecond({ series: [], categories: [], yAxis: [] });
//     setTransactionPerSecond({ series: [], categories: [], yAxis: [] });
//     setServerVsNetworkAnalysis({ series: [], categories: [], yAxis: [] });
//     setAverageTransactionResponseTime({ series: [], categories: [], yAxis: [] });

//     selectedGraphsRef.current = [];

//     console.log("🔥 Project changed → reset everything");

//     // 🔥 then fetch runs
//     const running = await getRecentResult();

//     if (running.length > 0) {
//       setSelectedRunId(running[0].runId);
//     } else {
//       setSelectedRunId(null);
//     }
//   };

//   init();
// }, [projectId]);

// // useEffect(() => {
// //   if (!projectId) return;

// //   const init = async () => {
// //     const running = await getRecentResult();

// //     // if (running.length > 0) {
// //     //   setSelectedRunId(running[0].runId);
// //     // }
// //     if (running.length > 0) {
// //       setSelectedRunId(running[0].runId); // ✅ only this
// //     } else {
// //       setSelectedRunId(null); // ✅ only when empty
// //     }
// //   };

// //   init();
// // }, [projectId]);

// // useEffect(() => {
// //   if (!projectId) return;

// //   setHitsPerSecondOverTime({ series: [], categories: [], yAxis: [] });
// //   setPassVsFail({ series: [], categories: [], yAxis: [] });
// //   setErrorPerSecond({ series: [], categories: [], yAxis: [] });
// //   setTransactionPerSecond({ series: [], categories: [], yAxis: [] });
// //   setServerVsNetworkAnalysis({ series: [], categories: [], yAxis: [] });
// //   setAverageTransactionResponseTime({ series: [], categories: [], yAxis: [] });

// //   selectedGraphsRef.current = [];

// //   console.log("🔥 Project changed → reset everything");

// // }, [projectId]);

// // useEffect(() => {
// //   const handleProjectChange = () => {
// //     const newProjectId = getProjectId();
// //     setProjectId(newProjectId);
// //   };

// //   window.addEventListener("projectChanged", handleProjectChange);

// //   return () => {
// //     window.removeEventListener("projectChanged", handleProjectChange);
// //   };
// // }, []);
//   // useEffect(() => {
//   //   if (!selectedRunId) return;

//   //   fetchLiveData();

//   //   const interval = setInterval(fetchLiveData, 30000);
//   //   return () => clearInterval(interval);

//   // }, [selectedRunId]);

// //   useEffect(() => {
// //   if (!selectedRunId || !projectId) return;

// //   fetchLiveData();

// //   const interval = setInterval(fetchLiveData, 30000);
// //   return () => clearInterval(interval);

// // }, [selectedRunId, projectId]);

//   // useEffect(() => {
//   //   const init = async () => {
//   //     const running = await getRecentResult();

//   //     // 🔥 FIX 1: URL se direct select (fast)
//   //     if (storedRunId) {
//   //       setSelectedRunId(storedRunId);
//   //     }

//   //     // 🔥 FIX 2: Validate after API
//   //     if (storedRunId) {
//   //       const exists = running.find((r) => r.runId === storedRunId);

//   //       if (exists) {
//   //         setSelectedRunId(storedRunId);
//   //       } else if (running.length > 0) {
//   //         setSelectedRunId(running[0].runId);
//   //       }
//   //     }
//   //   };

//   //   init();
//   // }, []); // 👈 ONLY ON LOAD
// //   useEffect(() => {
// //   if (!projectId) return;

// //   const init = async () => {
// //     const running = await getRecentResult();

// //     if (storedRunId) {
// //       const exists = running.find((r) => r.runId === storedRunId);

// //       if (exists) {
// //         setSelectedRunId(storedRunId);
// //       } else if (running.length > 0) {
// //         setSelectedRunId(running[0].runId);
// //       }
// //     } else if (running.length > 0) {
// //       setSelectedRunId(running[0].runId);
// //     }
// //   };

// //   init();
// // }, [projectId]); // 🔥 IMPORTANT

//   const getRecentResult = async () => {
//     try {
//       const res = await axios.get(END_POINTS.RECENT_RESULT_API, {
//         params: { projectId }
//       });

//       const running: RunItem[] = res.data
//         .filter((r: any) => r.status?.toUpperCase() === "IN_PROGRESS")
//         .map((r: any) => ({
//           runId: r.runId,
//           name: r.testName,
//           startTime: new Date(r.startTime).getTime(),
//           status: r.status
//         }));

//       setRunningTests(running);

//       return running; // 🔥 IMPORTANT (useEffect me use hoga)
//     } catch {
//       setRunningTests([]);
//       return [];
//     }
//   };
//   const fetchLiveData = async () => {
//     if (!selectedRunId) return;

//     try {
//       const [liveRes, testRes] = await Promise.all([
//         axios.get(END_POINTS.LIVE_SUMMARY_API, {
//           params: { runId: selectedRunId, projectId }
//         }),
//         axios.get(END_POINTS.TEST_SUMMARY_API, {
//           params: { runId: selectedRunId, projectId }
//         })
//       ]);

//       // Live Summary
//       setLiveSummary(liveRes.data);

//       // Test Summary
//       if (testRes?.data?.status?.toLowerCase() === "completed" && selectedRunId) {
//          reportStore.setRunId(selectedRunId);
//         router.push("/dashboards/summary-reports");
//         return;
//       }

//       const diff =
//         Date.now() - new Date(testRes.data.startTime).getTime();

//       setLiveDurationTime(Math.floor(diff / 1000));

//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // ---------------- ELAPSED ----------------
//   const getElapsedSeconds = () => {
//     return liveDurationTime;
//   };
// //------- apis data --------//
// const getHitsPerSecondOverTime = async () => {
//   try {
//     setLoading(prev => ({ ...prev, hits: true }));

//     const res = await axios.get(END_POINTS.HITSPER_SECOND_OVER_TIME_API, {
//       params: { runId:selectedRunId, projectId:projectId},
//     });

//     const data = getGraphDataWithoutTable(
//       X_AXIS_TYPE.DATE,
//       res.data,
//       "#Hit per Second"
//     );

//     setHitsPerSecondOverTime(data);

//   } catch (err) {
//     console.error(err);
//   } finally {
//     setLoading(prev => ({ ...prev, hits: false }));
//   }
// };
// const getPassVsFail = async () => {
//   try {
//     setLoading(prev => ({ ...prev, passFail: true }));

//     const res = await axios.get(END_POINTS.PASS_VS_FAIL_API, {
//       params: { runId: selectedRunId, projectId: projectId },
//     });

//     const data = getGraphDataWithoutTable(
//       X_AXIS_TYPE.DATE,
//       res.data,
//       "#Count"
//     );

//     setPassVsFail(data);

//   } catch (err) {
//     console.error(err);
//   } finally {
//     setLoading(prev => ({ ...prev, passFail: false }));
//   }
// };
// const getErrorPerSecond = async () => {
//   try {
//     setLoading(prev => ({ ...prev, error: true }));

//     const res = await axios.get(END_POINTS.ERROR_PER_SECOND_API, {
//       params: { runId: selectedRunId, projectId: projectId },
//     });

//     const data = getGraphDataWithoutTable(
//       X_AXIS_TYPE.DATE,
//       res.data,
//       "#count of Error"
//     );

//     setErrorPerSecond(data);

//   } catch (err) {
//     console.error(err);
//   } finally {
//     setLoading(prev => ({ ...prev, error: false }));
//   }
// };
// const getTransactionPerSecond = async () => {
//   try {
//     setLoading(prev => ({ ...prev, transaction: true }));

//     const res = await axios.get(END_POINTS.TRANSACTION_PER_SECOND_API, {
//       params: { runId: selectedRunId, projectId: projectId },
//     });

//     const data = getGraphDataWithoutTable(
//       X_AXIS_TYPE.DATE,
//       res.data,
//       "#count of Transaction"
//     );

//     setTransactionPerSecond(data);

//   } catch (err) {
//     console.error(err);
//   } finally {
//     setLoading(prev => ({ ...prev, transaction: false }));
//   }
// };
// const getServerVsNetworkAnalysis = async () => {
//   try {
//     setLoading(prev => ({ ...prev, serverNetwork: true }));

//     const res = await axios.get(END_POINTS.SEREVER_VS_NETWORK_ANALYSIS_API, {
//       params: { runId: selectedRunId, projectId: projectId },
//     });

//     const data = getGraphDataWithoutTable(
//       X_AXIS_TYPE.DATE,
//       res.data,
//       "#Time (sec)"
//     );

//     setServerVsNetworkAnalysis(data);

//   } catch (err) {
//     console.error(err);
//   } finally {
//     setLoading(prev => ({ ...prev, serverNetwork: false }));
//   }
// };
// const getAverageTransactionResponseTime = async () => {
//   try {
//     setLoading(prev => ({ ...prev, avgResponse: true }));

//     const res = await axios.get(END_POINTS.AVERAGE_TRANSACTION_RESPONSE_TIME_API, {
//       params: { runId: selectedRunId, projectId: projectId },
//     });

//     const data = getGraphDataWithoutTable(
//       X_AXIS_TYPE.DATE,
//       res.data,
//       "#Time (sec)"
//     );

//     setAverageTransactionResponseTime(data);

//   } catch (err) {
//     console.error(err);
//   } finally {
//     setLoading(prev => ({ ...prev, avgResponse: false }));
//   }
// };
// const selectedGraphsRef = useRef<string[]>([]);

// const setSelectedGraphsGlobal = (keys: string[]) => {
//   selectedGraphsRef.current = keys;
//   loadGraphData(keys); // first load
// };
// // useEffect(() => {
// //   if (!selectedRunId) return;

// //   const interval = setInterval(() => {
// //     if (selectedGraphsRef.current.length > 0) {
// //       loadGraphData(selectedGraphsRef.current);
// //     }
// //   }, 30000);

// //   return () => clearInterval(interval);
// // }, [selectedRunId]);
// // useEffect(() => {
// //   if (!selectedRunId || !projectId) return;

// //   const interval = setInterval(() => {
// //     if (selectedGraphsRef.current.length > 0) {
// //       loadGraphData(selectedGraphsRef.current);
// //     }
// //   }, 30000);

// //   return () => clearInterval(interval);
// // }, [selectedRunId, projectId]);

// const loadGraphData = async (keys: string[]) => {
//   try {
//     await Promise.all(
//       keys.map((key) => {
//         switch (key) {
//           case "hitsPerSecondOverTime":
//             return getHitsPerSecondOverTime();
//           case "passVSFail":
//             return getPassVsFail();
//           case "errorPerSecond":
//             return getErrorPerSecond();
//           case "transactionPerSecond":
//             return getTransactionPerSecond();
//           case "serverVsNetworkAnalysis":
//             return getServerVsNetworkAnalysis();
//           case "averageTransactionResponseTime":
//             return getAverageTransactionResponseTime();
//           default:
//             return Promise.resolve();
//         }
//       })
//     );
//   } catch (err) {
//     console.error("Graph API error:", err);
//   }
// };

//   // ---------------- ACTIVE TEST ----------------
//   const activeTest = runningTests.find(
//     (t) => t.runId === selectedRunId
//   );
//   //   const calculateProgress = (startTime: number, totalDuration : number) => {
//   //   const elapsed = (Date.now() - startTime) / 1000;
//   //   const progress = (elapsed / totalDuration) * 100;

//   //   return Math.min(progress, 100);
//   // };
//   const calculateProgress = (startTime: number, runId: string) => {
//     const duration = getDurationByRunId(runId);

//     const elapsed = (Date.now() - startTime) / 1000;
//     const progress = (elapsed / duration) * 100;

//     return Math.min(progress, 100);
//   };
//   return (
//     <div className="dashboard-container">

//       {/* LEFT PANEL */}
//       <div className="side-panel">

//         <div className="console-card">
//           <h3 className="card-title">
//             Active Tests ({runningTests.length})
//           </h3>

//           <div className="active-tests-list">
//             {runningTests.map((test) => (
//               //               <div
//               //                 key={test.runId}
//               //                 onClick={() => {
//               //                   setSelectedRunId(test.runId);
//               //                   // router.push(`/live-dashboard?runId=${test.runId}`);
//               //                 }}
//               //                 className={`test-item ${
//               //                   selectedRunId === test.runId ? "active-tab" : ""
//               //                 }`}
//               //               >
//               //                 <div className="test-row header-row">
//               //                   <span className="test-name">{test.name}</span>

//               //                   <span className="running-badge">
//               //                     ● Running
//               //                   </span>
//               //                 </div>

//               //                 <div className="test-row metrics-row">
//               //                   <div className="metric-box">
//               //                     👥 {liveSummary?.activeUser || 0}
//               //                   </div>
//               //                   <div className="metric-box">
//               //                     ⚡ {liveSummary?.avgThroughput || 0}
//               //                   </div>
//               //                   <div className="test-row progress-row">
//               //   <span>Progress</span>
//               //   <span className="progress-text">
//               //     {calculateProgress(test.startTime).toFixed(0)}%
//               //   </span>
//               // </div>

//               // <div className="custom-progress">
//               //   <div
//               //     className="progress-fill"
//               //     style={{ width: `${calculateProgress(test.startTime)}%` }}
//               //   />
//               // </div>
//               //                 </div>
//               //               </div>
//               <div
//                 key={test.runId}
//                 onClick={() => setSelectedRunId(test.runId)}
//                 className={`test-item ${selectedRunId === test.runId ? "active-tab" : ""
//                   }`}
//               >

//                 {/* HEADER */}
//                 <div className="test-row header-row">
//                   <span className="test-name">{test.name}</span>

//                   <span className="running-badge">
//                     ● Running
//                   </span>
//                 </div>

//                 {/* METRICS */}
//                 <div className="test-row metrics-row">
//                   <div className="metric-box">
//                     👥 {liveSummary?.activeUser || 0}
//                   </div>
//                   <div className="metric-box">
//                     ⚡ {liveSummary?.avgThroughput || 0}
//                   </div>
//                 </div>

//                 {/* ✅ PROGRESS (ALWAYS OUTSIDE metrics-row) */}
//                 <div className="test-row progress-row">
//                   <span>Progress</span>
//                   <span className="progress-text">
//                     {calculateProgress(test.startTime, test.runId).toFixed(0)}%
//                   </span>
//                 </div>

//                 <div className="custom-progress">
//                   <div
//                     className="progress-fill"
//                     style={{ width: `${calculateProgress(test.startTime, test.runId).toFixed(0)}%` }}
//                   />
//                 </div>

//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* MAIN */}
//       <div className="main-content">

//         <div className="console-card">
//           {/* <div className="execution-header">

//             <div>
//               <h1 className="test-title">
//                 {activeTest?.name || "No Test"}
//               </h1>
//               <div className="badge badge-running">Running</div>
//             </div>

//             <div className="header-right">
//               <button className="action-btn">
//                 <Pause size={18} />
//               </button>
//               <button className="action-btn btn-stop">
//                 <Square size={18} />
//               </button>
//             </div>
//           </div> */}
//           <div className="execution-header">

//             {/* LEFT */}
//             <div className="header-left">
//               <h1 className="test-title">
//                 {activeTest?.name || "No Test Selected"}
//               </h1>

//               <div className="badge badge-running">
//                 <span className="blinking-dot">●</span>
//                 Running
//               </div>
//             </div>

//             {/* RIGHT */}
//             <div className="header-right">

//               <div className="badge badge-live">
//                 <span className="blinking-dot">●</span>
//                 Live
//               </div>

//               <div className="divider" />

//               <button className="action-btn" title="Pause">
//                 <Pause size={18} />
//               </button>

//               <button className="action-btn btn-stop" title="Stop">
//                 <Square size={18} />
//               </button>

//             </div>

//           </div>

//           <LiveStatsGrid
//             data={{
//               activeUsers: liveSummary?.activeUser,
//               throughput: liveSummary?.totalThroughput,
//               avgResponse: liveSummary?.totalHits,
//               errorRate: liveSummary?.error
//             }}
//           />

//           <ExecutionProgressBar
//             elapsedSeconds={getElapsedSeconds()}
//             totalSeconds={
//               selectedRunId ? getDurationByRunId(selectedRunId) : 300
//             }
//           />
//         </div>

//         {/* GRAPH */}
//         <div className="chart-row">
//           <div className="console-card">
//             {/* <LiveMonitorGraphsLayout  hitsPerSecondOverTime={hitsPerSecondOverTime} hitsPerSecSpinner={hitsPerSecSpinner}
//             passVSFail={passVSFail} passFailSpinner={passFailSpinner}
//             errorPerSecond={errorPerSecond} errorsSpinner={errorsSpinner}
//             transactionPerSecond={transactionPerSecond} transactionSpinner={transactionSpinner}
//             serverVsNetworkAnalysis={serverVsNetworkAnalysis} serverVsNetworkSpinner={serverVsNetworkSpinner}
//             averageTransactionResponseTime={averageTransactionResponseTime} averageTransactionSpinner={averageTransactionSpinner}
//             /> */}
//              {/* <LiveMonitorGraphsLayout
//       errorPerSecond={errorPerSecond}
//       transactionPerSecond={transactionPerSecond}
//       passVSFail={passVSFail}
//       serverVsNetworkAnalysis={serverVsNetworkAnalysis}
//       averageTransactionResponseTime={averageTransactionResponseTime}
//     /> */}
//     <LiveMonitorGraphsLayout
//   hitsPerSecondOverTime={hitsPerSecondOverTime}  // ❗ missing tha
//   passVSFail={passVSFail}
//   errorPerSecond={errorPerSecond}
//   transactionPerSecond={transactionPerSecond}
//   serverVsNetworkAnalysis={serverVsNetworkAnalysis}
//   averageTransactionResponseTime={averageTransactionResponseTime}
//   loadGraphData={loadGraphData}   // 🔥 FIX
// />
//             {/* Monitoring {liveSummary?.activeUser || 0} users... */}
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default LiveDashboard;

// "use client";

// import {
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";

// import "./live-dashboard.css";

// import LiveStatsGrid from "../live-common-item/live-stats-grid";
// import ExecutionProgressBar from "../../dashboardCommon/progress-bar";

// import { Pause, Square } from "lucide-react";

// import { useSearchParams, useRouter } from "next/navigation";

// import axios from "axios";

// import moment from "moment";

// import { getProjectId } from "@/lib/auth";

// import { END_POINTS } from "@/constants/EndPoints";

// import LiveMonitorGraphsLayout from "../live-common-item/live-monitor-graphs/live-graphs";

// import {
//   getGraphDataWithoutTable,
//   X_AXIS_TYPE,
// } from "@/constants/graph-utils";

// import { reportStore } from "@/constants/constant";
// import { message } from "antd";

// /* =========================
//    TYPES
// ========================= */

// interface RunItem {
//   runId: string;
//   name: string;
//   startTime: number;
//   status: string;
// }

// type GraphData = {
//   series: any[];
//   categories: any[];
//   width?: number[];
//   yAxis: any[];
// };

// type LoadingState = {
//   error: boolean;
//   transaction: boolean;
//   serverNetwork: boolean;
//   avgResponse: boolean;
//   hits: boolean;
//   passFail: boolean;
// };

// /* =========================
//    COMPONENT
// ========================= */

// const LiveDashboard = () => {

//   const router = useRouter();

//   const searchParams = useSearchParams();

//   const storedRunId =
//     sessionStorage.getItem("activeRunId");

//   /* =========================
//      STATES
//   ========================= */

//   const [runningTests, setRunningTests] =
//     useState<RunItem[]>([]);

//   const [selectedRunId, setSelectedRunId] =
//     useState<string | null>(null);

//   const [liveSummary, setLiveSummary] =
//     useState<any>({});

//   const [liveDurationTime, setLiveDurationTime] =
//     useState<number>(0);

//   const [projectId, setProjectId] =
//     useState(getProjectId());

//   const [loading, setLoading] =
//     useState<LoadingState>({
//       error: false,
//       transaction: false,
//       serverNetwork: false,
//       avgResponse: false,
//       hits: false,
//       passFail: false,
//     });

//   const [hitsPerSecondOverTime,
//     setHitsPerSecondOverTime] =
//     useState<GraphData>({
//       series: [],
//       categories: [],
//       yAxis: [],
//     });

//   const [passVSFail,
//     setPassVsFail] =
//     useState<GraphData>({
//       series: [],
//       categories: [],
//       yAxis: [],
//     });

//   const [errorPerSecond,
//     setErrorPerSecond] =
//     useState<GraphData>({
//       series: [],
//       categories: [],
//       yAxis: [],
//     });

//   const [transactionPerSecond,
//     setTransactionPerSecond] =
//     useState<GraphData>({
//       series: [],
//       categories: [],
//       yAxis: [],
//     });

//   const [serverVsNetworkAnalysis,
//     setServerVsNetworkAnalysis] =
//     useState<GraphData>({
//       series: [],
//       categories: [],
//       yAxis: [],
//     });

//   const [averageTransactionResponseTime,
//     setAverageTransactionResponseTime] =
//     useState<GraphData>({
//       series: [],
//       categories: [],
//       yAxis: [],
//     });

//   /* =========================
//      REFS
//   ========================= */

//   const isInitialLoad = useRef(true);

//   const selectedGraphsRef =
//     useRef<string[]>([]);

//   /* =========================
//      HELPERS
//   ========================= */

//   const getDurationByRunId = (
//     runId: string
//   ) => {

//     const data = JSON.parse(
//       sessionStorage.getItem("runDurations") || "{}"
//     );

//     return data[runId] || 300;
//   };

//   const getElapsedSeconds = () => {
//     return liveDurationTime;
//   };

//   const calculateProgress = (
//     startTime: number,
//     runId: string
//   ) => {

//     const duration =
//       getDurationByRunId(runId);

//     const elapsed =
//       (Date.now() - startTime) / 1000;

//     const progress =
//       (elapsed / duration) * 100;

//     return Math.min(progress, 100);
//   };

//   /* =========================
//      MERGE GRAPH DATA
//   ========================= */

//   const mergeGraphData = (
//     prev: any,
//     incoming: any,
//     firstLoad: boolean
//   ) => {

//     if (
//       firstLoad ||
//       !prev?.series?.length
//     ) {
//       return incoming;
//     }

//     const mergedSeries =
//       incoming.series.map(
//         (newSeries: any, index: number) => {

//           const oldData =
//             prev.series[index]?.data || [];

//           const incomingData =
//             newSeries.data || [];

//           const merged = [
//             ...oldData,
//             ...incomingData
//           ];

//           const unique = merged.filter(
//             (
//               item: any,
//               idx: number,
//               self: any[]
//             ) =>
//               idx ===
//               self.findIndex(
//                 (t) => t.x === item.x
//               )
//           );

//           return {
//             ...newSeries,
//             data: unique
//           };
//         }
//       );

//     return {
//       ...incoming,
//       series: mergedSeries
//     };
//   };

//   /* =========================
//      PROJECT CHANGE LISTENER
//   ========================= */

//   useEffect(() => {

//     const handleProjectChange = () => {
//       setProjectId(getProjectId());
//     };

//     window.addEventListener(
//       "projectChanged",
//       handleProjectChange
//     );

//     return () => {
//       window.removeEventListener(
//         "projectChanged",
//         handleProjectChange
//       );
//     };

//   }, []);

//   /* =========================
//      PROJECT CHANGE RESET
//   ========================= */

//   useEffect(() => {

//     if (!projectId) return;

//     const init = async () => {

//       isInitialLoad.current = true;

//       setSelectedRunId(null);

//       setHitsPerSecondOverTime({
//         series: [],
//         categories: [],
//         yAxis: [],
//       });

//       setPassVsFail({
//         series: [],
//         categories: [],
//         yAxis: [],
//       });

//       setErrorPerSecond({
//         series: [],
//         categories: [],
//         yAxis: [],
//       });

//       setTransactionPerSecond({
//         series: [],
//         categories: [],
//         yAxis: [],
//       });

//       setServerVsNetworkAnalysis({
//         series: [],
//         categories: [],
//         yAxis: [],
//       });

//       setAverageTransactionResponseTime({
//         series: [],
//         categories: [],
//         yAxis: [],
//       });

//       selectedGraphsRef.current = [];

//       const running =
//         await getRecentResult();

//       if (running.length > 0) {
//         setSelectedRunId(
//           running[0].runId
//         );
//       } else {
//         setSelectedRunId(null);
//       }
//     };

//     init();

//   }, [projectId]);

//   /* =========================
//      POLLING
//   ========================= */

//   useEffect(() => {

//     if (
//       !selectedRunId ||
//       !projectId
//     ) {
//       return;
//     }

//     let isMounted = true;

//     const fetchAll = async () => {

//       try {

//         await fetchLiveData();

//         if (
//           selectedGraphsRef.current.length > 0
//         ) {

//           await loadGraphData(
//             selectedGraphsRef.current,
//             isInitialLoad.current
//           );
//         }

//         if (isMounted) {
//           isInitialLoad.current = false;
//         }

//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchAll();

//     const interval =
//       setInterval(fetchAll, 30000);

//     return () => {

//       isMounted = false;

//       clearInterval(interval);
//     };

//   }, [
//     selectedRunId,
//     projectId
//   ]);

//   /* =========================
//      RECENT RESULTS
//   ========================= */

//   const getRecentResult =
//     async () => {

//       try {

//         const res =
//           await axios.get(
//             END_POINTS.RECENT_RESULT_API,
//             {
//               params: { projectId }
//             }
//           );

//         const running: RunItem[] =
//           res.data
//             .filter(
//               (r: any) =>
//                 r.status?.toUpperCase() ===
//                 "IN_PROGRESS"
//             )
//             .map((r: any) => ({
//               runId: r.runId,
//               name: r.testName,
//               startTime:
//                 new Date(
//                   r.startTime
//                 ).getTime(),
//               status: r.status
//             }));

//         setRunningTests(running);

//         return running;

//       } catch {

//         setRunningTests([]);

//         return [];
//       }
//     };

//   /* =========================
//      LIVE SUMMARY
//   ========================= */

//   const fetchLiveData =
//     useCallback(async () => {

//       if (!selectedRunId) return;

//       try {

//         const [
//           liveRes,
//           testRes
//         ] = await Promise.all([

//           axios.get(
//             END_POINTS.LIVE_SUMMARY_API,
//             {
//               params: {
//                 runId: selectedRunId,
//                 projectId
//               }
//             }
//           ),

//           axios.get(
//             END_POINTS.TEST_SUMMARY_API,
//             {
//               params: {
//                 runId: selectedRunId,
//                 projectId
//               }
//             }
//           )
//         ]);

//         setLiveSummary(liveRes.data);

//         if (
//           testRes?.data?.status
//             ?.toLowerCase() ===
//           "completed"
//         ) {
//  try {
//     // Existing API
//     await axios.post(
//       `${END_POINTS.PERFORMANCE_LIVE_DASHBOARD_EXPORT_AND_UPLOAD}/${selectedRunId}`
//     );

//     // Wait a little if analyzer needs time to save data
//     await new Promise((resolve) =>
//       setTimeout(resolve, 3000)
//     );

//     // Generate report
//     await axios.post(
//       `http://localhost:8000/api/runs/${selectedRunId}/generate-report?regenerate=false`
//     );

//     message.success(
//       "Report generation started successfully"
//     );
//   } catch (error) {
//     console.error(error);

//     message.error(
//       "Upload completed but report generation failed"
//     );
//   }
//           reportStore.setRunId(
//             selectedRunId
//           );

//           router.push(
//             "/dashboards/summary-reports"
//           );

//           return;
//         }

//         const diff =
//           Date.now() -
//           new Date(
//             testRes.data.startTime
//           ).getTime();

//         setLiveDurationTime(
//           Math.floor(diff / 1000)
//         );

//       } catch (err) {

//         console.error(err);
//       }

//     }, [
//       selectedRunId,
//       projectId
//     ]);

//   /* =========================
//      GRAPH APIS
//   ========================= */

//   const getHitsPerSecondOverTime =
//     async (
//       showLoader = false
//     ) => {

//       try {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             hits: true
//           }));
//         }

//         const res =
//           await axios.get(
//             END_POINTS.HITSPER_SECOND_OVER_TIME_API,
//             {
//               params: {
//                 runId: selectedRunId,
//                 projectId
//               }
//             }
//           );

//         const data =
//           getGraphDataWithoutTable(
//             X_AXIS_TYPE.DATE,
//             res.data,
//             "#Hit per Second"
//           );

//         setHitsPerSecondOverTime(
//           prev =>
//             mergeGraphData(
//               prev,
//               data,
//               showLoader
//             )
//         );

//       } catch (err) {

//         console.error(err);

//       } finally {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             hits: false
//           }));
//         }
//       }
//     };

//   const getPassVsFail =
//     async (
//       showLoader = false
//     ) => {

//       try {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             passFail: true
//           }));
//         }

//         const res =
//           await axios.get(
//             END_POINTS.PASS_VS_FAIL_API,
//             {
//               params: {
//                 runId: selectedRunId,
//                 projectId
//               }
//             }
//           );

//         const data =
//           getGraphDataWithoutTable(
//             X_AXIS_TYPE.DATE,
//             res.data,
//             "#Count"
//           );

//         setPassVsFail(prev =>
//           mergeGraphData(
//             prev,
//             data,
//             showLoader
//           )
//         );

//       } catch (err) {

//         console.error(err);

//       } finally {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             passFail: false
//           }));
//         }
//       }
//     };

//   const getErrorPerSecond =
//     async (
//       showLoader = false
//     ) => {

//       try {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             error: true
//           }));
//         }

//         const res =
//           await axios.get(
//             END_POINTS.ERROR_PER_SECOND_API,
//             {
//               params: {
//                 runId: selectedRunId,
//                 projectId
//               }
//             }
//           );

//         const data =
//           getGraphDataWithoutTable(
//             X_AXIS_TYPE.DATE,
//             res.data,
//             "#count of Error"
//           );

//         setErrorPerSecond(prev =>
//           mergeGraphData(
//             prev,
//             data,
//             showLoader
//           )
//         );

//       } catch (err) {

//         console.error(err);

//       } finally {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             error: false
//           }));
//         }
//       }
//     };

//   const getTransactionPerSecond =
//     async (
//       showLoader = false
//     ) => {

//       try {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             transaction: true
//           }));
//         }

//         const res =
//           await axios.get(
//             END_POINTS.TRANSACTION_PER_SECOND_API,
//             {
//               params: {
//                 runId: selectedRunId,
//                 projectId
//               }
//             }
//           );

//         const data =
//           getGraphDataWithoutTable(
//             X_AXIS_TYPE.DATE,
//             res.data,
//             "#count of Transaction"
//           );

//         setTransactionPerSecond(prev =>
//           mergeGraphData(
//             prev,
//             data,
//             showLoader
//           )
//         );

//       } catch (err) {

//         console.error(err);

//       } finally {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             transaction: false
//           }));
//         }
//       }
//     };

//   const getServerVsNetworkAnalysis =
//     async (
//       showLoader = false
//     ) => {

//       try {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             serverNetwork: true
//           }));
//         }

//         const res =
//           await axios.get(
//             END_POINTS.SEREVER_VS_NETWORK_ANALYSIS_API,
//             {
//               params: {
//                 runId: selectedRunId,
//                 projectId
//               }
//             }
//           );

//         const data =
//           getGraphDataWithoutTable(
//             X_AXIS_TYPE.DATE,
//             res.data,
//             "#Time (sec)"
//           );

//         setServerVsNetworkAnalysis(
//           prev =>
//             mergeGraphData(
//               prev,
//               data,
//               showLoader
//             )
//         );

//       } catch (err) {

//         console.error(err);

//       } finally {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             serverNetwork: false
//           }));
//         }
//       }
//     };

//   const getAverageTransactionResponseTime =
//     async (
//       showLoader = false
//     ) => {

//       try {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             avgResponse: true
//           }));
//         }

//         const res =
//           await axios.get(
//             END_POINTS.AVERAGE_TRANSACTION_RESPONSE_TIME_API,
//             {
//               params: {
//                 runId: selectedRunId,
//                 projectId
//               }
//             }
//           );

//         const data =
//           getGraphDataWithoutTable(
//             X_AXIS_TYPE.DATE,
//             res.data,
//             "#Time (sec)"
//           );

//         setAverageTransactionResponseTime(
//           prev =>
//             mergeGraphData(
//               prev,
//               data,
//               showLoader
//             )
//         );

//       } catch (err) {

//         console.error(err);

//       } finally {

//         if (showLoader) {
//           setLoading(prev => ({
//             ...prev,
//             avgResponse: false
//           }));
//         }
//       }
//     };

//   /* =========================
//      LOAD GRAPH DATA
//   ========================= */

//   const loadGraphData =
//     useCallback(async (
//       keys: string[],
//       showLoader = false
//     ) => {

//       try {

//         await Promise.all(

//           keys.map((key) => {

//             switch (key) {

//               case "hitsPerSecondOverTime":
//                 return getHitsPerSecondOverTime(
//                   showLoader
//                 );

//               case "passVSFail":
//                 return getPassVsFail(
//                   showLoader
//                 );

//               case "errorPerSecond":
//                 return getErrorPerSecond(
//                   showLoader
//                 );

//               case "transactionPerSecond":
//                 return getTransactionPerSecond(
//                   showLoader
//                 );

//               case "serverVsNetworkAnalysis":
//                 return getServerVsNetworkAnalysis(
//                   showLoader
//                 );

//               case "averageTransactionResponseTime":
//                 return getAverageTransactionResponseTime(
//                   showLoader
//                 );

//               default:
//                 return Promise.resolve();
//             }
//           })
//         );

//       } catch (err) {

//         console.error(
//           "Graph API error:",
//           err
//         );
//       }

//     }, [
//       selectedRunId,
//       projectId
//     ]);

//   /* =========================
//      GRAPH SELECT
//   ========================= */

//   const setSelectedGraphsGlobal = (
//     keys: string[]
//   ) => {

//     selectedGraphsRef.current =
//       keys;

//     loadGraphData(keys, true);
//   };

//   /* =========================
//      ACTIVE TEST
//   ========================= */

//   const activeTest =
//     runningTests.find(
//       (t) =>
//         t.runId === selectedRunId
//     );

//   /* =========================
//      UI
//   ========================= */

//   return (
//     <div className="dashboard-container">

//       <div className="side-panel">

//         <div className="console-card">

//           <h3 className="card-title">
//             Active Tests (
//             {runningTests.length}
//             )
//           </h3>

//           <div className="active-tests-list">

//             {runningTests.map((test) => (

//               <div
//                 key={test.runId}
//                 onClick={() =>
//                   setSelectedRunId(
//                     test.runId
//                   )
//                 }
//                 className={`test-item ${
//                   selectedRunId === test.runId
//                     ? "active-tab"
//                     : ""
//                 }`}
//               >

//                 <div className="test-row header-row">

//                   <span className="test-name">
//                     {test.name}
//                   </span>

//                   <span className="running-badge">
//                     ● Running
//                   </span>

//                 </div>

//                 <div className="test-row metrics-row">

//                   <div className="metric-box">
//                     👥 {
//                       liveSummary?.activeUser || 0
//                     }
//                   </div>

//                   <div className="metric-box">
//                     ⚡ {
//                       liveSummary?.avgThroughput || 0
//                     }
//                   </div>

//                 </div>

//                 <div className="test-row progress-row">

//                   <span>
//                     Progress
//                   </span>

//                   <span className="progress-text">

//                     {calculateProgress(
//                       test.startTime,
//                       test.runId
//                     ).toFixed(0)}%

//                   </span>

//                 </div>

//                 <div className="custom-progress">

//                   <div
//                     className="progress-fill"
//                     style={{
//                       width: `${calculateProgress(
//                         test.startTime,
//                         test.runId
//                       ).toFixed(0)}%`
//                     }}
//                   />

//                 </div>

//               </div>
//             ))}

//           </div>

//         </div>

//       </div>

//       <div className="main-content">

//         <div className="console-card">

//           <div className="execution-header">

//             <div className="header-left">

//               <h1 className="test-title">

//                 {
//                   activeTest?.name ||
//                   "No Test Selected"
//                 }

//               </h1>

//               <div className="badge badge-running">

//                 <span className="blinking-dot">
//                   ●
//                 </span>

//                 Running

//               </div>

//             </div>

//             <div className="header-right">

//               <div className="badge badge-live">

//                 <span className="blinking-dot">
//                   ●
//                 </span>

//                 Live

//               </div>

//               <div className="divider" />

//               <button
//                 className="action-btn"
//                 title="Pause"
//               >
//                 <Pause size={18} />
//               </button>

//               <button
//                 className="action-btn btn-stop"
//                 title="Stop"
//               >
//                 <Square size={18} />
//               </button>

//             </div>

//           </div>

//           <LiveStatsGrid
//             data={{
//               activeUsers:
//                 liveSummary?.activeUser,

//               throughput:
//                 liveSummary?.totalThroughput,

//               avgResponse:
//                 liveSummary?.totalHits,

//               errorRate:
//                 liveSummary?.error
//             }}
//           />

//           <ExecutionProgressBar
//             elapsedSeconds={
//               getElapsedSeconds()
//             }
//             totalSeconds={
//               selectedRunId
//                 ? getDurationByRunId(
//                     selectedRunId
//                   )
//                 : 300
//             }
//           />

//         </div>

//         <div className="chart-row">

//           <div className="console-card">

//             {/* <LiveMonitorGraphsLayout
//               hitsPerSecondOverTime={
//                 hitsPerSecondOverTime
//               }
//               passVSFail={
//                 passVSFail
//               }
//               errorPerSecond={
//                 errorPerSecond
//               }
//               transactionPerSecond={
//                 transactionPerSecond
//               }
//               serverVsNetworkAnalysis={
//                 serverVsNetworkAnalysis
//               }
//               averageTransactionResponseTime={
//                 averageTransactionResponseTime
//               }
//               loadGraphData={
//                 loadGraphData
//               }
//             /> */}
//             <LiveMonitorGraphsLayout
//   hitsPerSecondOverTime={
//     hitsPerSecondOverTime
//   }
//   passVSFail={
//     passVSFail
//   }
//   errorPerSecond={
//     errorPerSecond
//   }
//   transactionPerSecond={
//     transactionPerSecond
//   }
//   serverVsNetworkAnalysis={
//     serverVsNetworkAnalysis
//   }
//   averageTransactionResponseTime={
//     averageTransactionResponseTime
//   }
//   loadGraphData={
//     loadGraphData
//   }
//   setSelectedGraphsGlobal={
//     setSelectedGraphsGlobal
//   }
// />

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default LiveDashboard;

// "use client";

// import { useCallback, useEffect, useRef, useState } from "react";
// import "./live-dashboard.css";
// import LiveStatsGrid from "../live-common-item/live-stats-grid";
// import ExecutionProgressBar from "../../dashboardCommon/progress-bar";
// import { Pause, Square } from "lucide-react";
// import { useSearchParams, useRouter } from "next/navigation";
// import axios from "axios";
// import { getProjectId } from "@/lib/auth";
// import { END_POINTS } from "@/constants/EndPoints";
// import LiveMonitorGraphsLayout from "../live-common-item/live-monitor-graphs/live-graphs";
// import { getGraphDataWithoutTable, X_AXIS_TYPE } from "@/constants/graph-utils";
// import { reportStore } from "@/constants/constant";
// import { message } from "antd";
// import SummaryReportsCard from "../../summary-reports/summary-reports-common/summary-cards/summary-report-cards";

// /* =========================
//    TYPES & INTERFACES
// ========================= */
// interface RunItem {
//   runId: string;
//   name: string;
//   startTime: number;
//   status: string;
// }

// type GraphData = {
//   series: any[];
//   categories: any[];
//   width?: number[];
//   yAxis: any[];
// };

// type LoadingState = {
//   error: boolean;
//   transaction: boolean;
//   serverNetwork: boolean;
//   avgResponse: boolean;
//   hits: boolean;
//   passFail: boolean;
// };

// const LiveDashboard = () => {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   /* =========================
//      STATES
//   ========================= */
//   const [runningTests, setRunningTests] = useState<RunItem[]>([]);
//   const [selectedRunId, setSelectedRunId] = useState<string | null>(null);
//   const [liveSummary, setLiveSummary] = useState<any>({});
//   const [liveDurationTime, setLiveDurationTime] = useState<number>(0);
//   const [projectId, setProjectId] = useState(getProjectId());
//   const [isCardLoading, setIsCardLoading] = useState<boolean>(false);

//   const [loading, setLoading] = useState<LoadingState>({
//     error: false,
//     transaction: false,
//     serverNetwork: false,
//     avgResponse: false,
//     hits: false,
//     passFail: false,
//   });

//   // Consolidated Single State for Graph Data to prevent multiple disjoint setStates
//   const [graphs, setGraphs] = useState<{
//     hitsPerSecondOverTime: GraphData;
//     passVSFail: GraphData;
//     errorPerSecond: GraphData;
//     transactionPerSecond: GraphData;
//     serverVsNetworkAnalysis: GraphData;
//     averageTransactionResponseTime: GraphData;
//   }>({
//     hitsPerSecondOverTime: { series: [], categories: [], yAxis: [] },
//     passVSFail: { series: [], categories: [], yAxis: [] },
//     errorPerSecond: { series: [], categories: [], yAxis: [] },
//     transactionPerSecond: { series: [], categories: [], yAxis: [] },
//     serverVsNetworkAnalysis: { series: [], categories: [], yAxis: [] },
//     averageTransactionResponseTime: { series: [], categories: [], yAxis: [] },
//   });

//   /* =========================
//      REFS
//   ========================= */
//   const isInitialLoad = useRef(true);
//   const selectedGraphsRef = useRef<string[]>([]);
//   const abortControllerRef = useRef<AbortController | null>(null);

//   /* =========================
//      O(N) OPTIMIZED MERGE FUNCTION
//   ========================= */
//   const mergeGraphData = useCallback((prev: any, incoming: any, firstLoad: boolean) => {
//     if (firstLoad || !prev?.series?.length) {
//       return incoming;
//     }

//     const mergedSeries = incoming.series.map((newSeries: any, index: number) => {
//       const oldData = prev.series[index]?.data || [];
//       const incomingData = newSeries.data || [];

//       // O(N) Complexity map lookup instead of O(N^2) findIndex
//       const uniqueDataMap = new Map();
//       oldData.forEach((item: any) => uniqueDataMap.set(item.x, item));
//       incomingData.forEach((item: any) => uniqueDataMap.set(item.x, item)); // Latest data over-writes old data

//       return {
//         ...newSeries,
//         data: Array.from(uniqueDataMap.values()),
//       };
//     });

//     return { ...incoming, series: mergedSeries };
//   }, []);

//   /* =========================
//      HELPERS
//   ========================= */
//   const getDurationByRunId = (runId: string) => {
//     const data = JSON.parse(sessionStorage.getItem("runDurations") || "{}");
//     return data[runId] || 300;
//   };

//   const calculateProgress = (startTime: number, runId: string) => {
//     const duration = getDurationByRunId(runId);
//     const elapsed = (Date.now() - startTime) / 1000;
//     return Math.min((elapsed / duration) * 100, 100);
//   };

//   /* =========================
//      PROJECT CHANGE HANDLER
//   ========================= */
//   useEffect(() => {
//     const handleProjectChange = () => setProjectId(getProjectId());
//     window.addEventListener("projectChanged", handleProjectChange);
//     return () => window.removeEventListener("projectChanged", handleProjectChange);
//   }, []);

//   useEffect(() => {
//     if (!projectId) return;

//     const init = async () => {
//       isInitialLoad.current = true;
//       setSelectedRunId(null);
//       setGraphs({
//         hitsPerSecondOverTime: { series: [], categories: [], yAxis: [] },
//         passVSFail: { series: [], categories: [], yAxis: [] },
//         errorPerSecond: { series: [], categories: [], yAxis: [] },
//         transactionPerSecond: { series: [], categories: [], yAxis: [] },
//         serverVsNetworkAnalysis: { series: [], categories: [], yAxis: [] },
//         averageTransactionResponseTime: { series: [], categories: [], yAxis: [] },
//       });
//       selectedGraphsRef.current = [];

//       const running = await getRecentResult();
//       if (running.length > 0) {
//         setSelectedRunId(running[0].runId);
//       }
//     };

//     init();
//   }, [projectId]);

//   /* =========================
//      POLLING & ABORT CONTROL
//   ========================= */
//   useEffect(() => {
//     if (!selectedRunId || !projectId) return;

//     let isMounted = true;

//     const fetchAll = async () => {
//       // Cancel previous pending requests if they are taking more than 30 seconds
//       if (abortControllerRef.current) {
//         abortControllerRef.current.abort();
//       }
//       abortControllerRef.current = new AbortController();

//       try {
//         await fetchLiveData(abortControllerRef.current.signal);
//         if (selectedGraphsRef.current.length > 0) {
//           await loadGraphData(selectedGraphsRef.current, isInitialLoad.current, abortControllerRef.current.signal);
//         }
//         if (isMounted) {
//           isInitialLoad.current = false;
//         }
//       } catch (err: any) {
//         if (err.name !== 'CanceledError') {
//           console.error(err);
//         }
//       }
//     };

//     fetchAll();
//     const interval = setInterval(fetchAll, 30000);

//     return () => {
//       isMounted = false;
//       clearInterval(interval);
//       if (abortControllerRef.current) {
//         abortControllerRef.current.abort();
//       }
//     };
//   }, [selectedRunId, projectId]);

//   /* =========================
//      API CALLS
//   ========================= */
//   const getRecentResult = async () => {
//     try {
//       const res = await axios.get(END_POINTS.RECENT_RESULT_API, { params: { projectId } });
//       const running: RunItem[] = res.data
//         .filter((r: any) => r.status?.toUpperCase() === "IN_PROGRESS")
//         .map((r: any) => ({
//           runId: r.runId,
//           name: r.testName,
//           startTime: new Date(r.startTime).getTime(),
//           status: r.status,
//         }));
//       setRunningTests(running);
//       return running;
//     } catch {
//       setRunningTests([]);
//       return [];
//     }
//   };

//   const fetchLiveData = useCallback(async (signal?: AbortSignal) => {
//     if (!selectedRunId) return;
//     try {
//       const [liveRes, testRes] = await Promise.all([
//         axios.get(END_POINTS.LIVE_SUMMARY_API, { params: { runId: selectedRunId, projectId }, signal }),
//         axios.get(END_POINTS.TEST_SUMMARY_API, { params: { runId: selectedRunId, projectId }, signal }),
//       ]);

//       setLiveSummary(liveRes.data);

//       if (testRes?.data?.status?.toLowerCase() === "completed") {
//         try {
//           await axios.post(`${END_POINTS.PERFORMANCE_LIVE_DASHBOARD_EXPORT_AND_UPLOAD}/${selectedRunId}`);
//           await new Promise((resolve) => setTimeout(resolve, 3000));
//           await axios.post(`http://localhost:8000/api/runs/${selectedRunId}/generate-report?regenerate=false`);
//           message.success("Report generation started successfully");
//         } catch (error) {
//           console.error(error);
//           message.error("Upload completed but report generation failed");
//         }
//         reportStore.setRunId(selectedRunId);
//         router.push("/dashboards/summary-reports");
//         return;
//       }

//       const diff = Date.now() - new Date(testRes.data.startTime).getTime();
//       setLiveDurationTime(Math.floor(diff / 1000));
//     } catch (err) {
//       console.error(err);
//     }
//   }, [selectedRunId, projectId, router]);

//   /* =========================
//      OPTIMIZED GRAPH CHUNKING
//   ========================= */
//   const fetchSingleGraph = async (key: string, apiEndpoint: string, label: string, showLoader: boolean, signal?: AbortSignal) => {
//     const loadingKey = key === "hitsPerSecondOverTime" ? "hits" : key === "passVSFail" ? "passFail" : key === "errorPerSecond" ? "error" : key === "transactionPerSecond" ? "transaction" : key === "serverVsNetworkAnalysis" ? "serverNetwork" : "avgResponse";

//     try {
//       if (showLoader) setLoading(prev => ({ ...prev, [loadingKey]: true }));

//       const res = await axios.get(apiEndpoint, { params: { runId: selectedRunId, projectId }, signal });
//       const formattedData = getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, label);

//       setGraphs(prev => ({
//         ...prev,
//         [key]: mergeGraphData(prev[key as keyof typeof prev], formattedData, showLoader)
//       }));
//     } catch (err) {
//       console.error(`Error loading ${key}:`, err);
//     } finally {
//       if (showLoader) setLoading(prev => ({ ...prev, [loadingKey]: false }));
//     }
//   };

//   const loadGraphData = useCallback(async (keys: string[], showLoader = false, signal?: AbortSignal) => {
//     const graphMetaMap: Record<string, { url: string; label: string }> = {
//       hitsPerSecondOverTime: { url: END_POINTS.HITSPER_SECOND_OVER_TIME_API, label: "#Hit per Second" },
//       passVSFail: { url: END_POINTS.PASS_VS_FAIL_API, label: "#Count" },
//       errorPerSecond: { url: END_POINTS.ERROR_PER_SECOND_API, label: "#count of Error" },
//       transactionPerSecond: { url: END_POINTS.TRANSACTION_PER_SECOND_API, label: "#count of Transaction" },
//       serverVsNetworkAnalysis: { url: END_POINTS.SEREVER_VS_NETWORK_ANALYSIS_API, label: "#Time (sec)" },
//       averageTransactionResponseTime: { url: END_POINTS.AVERAGE_TRANSACTION_RESPONSE_TIME_API, label: "#Time (sec)" },
//     };

//     // Sequential/Chuncked execution to avoid backend choke
//     for (const key of keys) {
//       if (graphMetaMap[key]) {
//         await fetchSingleGraph(key, graphMetaMap[key].url, graphMetaMap[key].label, showLoader, signal);
//       }
//     }
//   }, [selectedRunId, projectId, mergeGraphData]);

//   const setSelectedGraphsGlobal = (keys: string[]) => {
//     selectedGraphsRef.current = keys;
//     loadGraphData(keys, true);
//   };

//   const activeTest = runningTests.find((t) => t.runId === selectedRunId);

//   return (
//     <div className="dashboard-container">
//       {/* SIDE PANEL */}
//       <div className="side-panel">
//         <div className="console-card">
//           <h3 className="card-title">Active Tests ({runningTests.length})</h3>
//           <div className="active-tests-list">
//             {runningTests.map((test) => (
//               <div
//                 key={test.runId}
//                 onClick={() => setSelectedRunId(test.runId)}
//                 className={`test-item ${selectedRunId === test.runId ? "active-tab" : ""}`}
//               >
//                 <div className="test-row header-row">
//                   <span className="test-name">{test.name}</span>
//                   <span className="running-badge">● Running</span>
//                 </div>
//                 <div className="test-row metrics-row">
//                   <div className="metric-box">👥 {liveSummary?.activeUser || 0}</div>
//                   <div className="metric-box">⚡ {liveSummary?.avgThroughput || 0}</div>
//                 </div>
//                 <div className="test-row progress-row">
//                   <span>Progress</span>
//                   <span className="progress-text">{calculateProgress(test.startTime, test.runId).toFixed(0)}%</span>
//                 </div>
//                 <div className="custom-progress">
//                   <div className="progress-fill" style={{ width: `${calculateProgress(test.startTime, test.runId).toFixed(0)}%` }} />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* MAIN CONTENT */}
//       <div className="main-content">
//         <div className="console-card">
//           <div className="execution-header">
//             <div className="header-left">
//               <h1 className="test-title">{activeTest?.name || "No Test Selected"}</h1>
//               <div className="badge badge-running"><span className="blinking-dot">●</span>Running</div>
//             </div>
//             <div className="header-right">
//               <div className="badge badge-live"><span className="blinking-dot">●</span>Live</div>
//               <div className="divider" />
//               <button className="action-btn" title="Pause"><Pause size={18} /></button>
//               <button className="action-btn btn-stop" title="Stop"><Square size={18} /></button>
//             </div>
//           </div>

//           {/* <LiveStatsGrid
//             data={{
//               activeUsers: liveSummary?.activeUser,
//               throughput: liveSummary?.totalThroughput,
//               avgResponse: liveSummary?.totalHits,
//               errorRate: liveSummary?.error,
//             }}
//           /> */}
//           <div style={{ display: "flex", gap: "12px", justifyContent: "space-between", margin: "20px 0" }}>

//             {/* Card 1: Active Users */}
//             <SummaryReportsCard
//               title="Active Users"
//               subtitle="Current concurrent users"
//               mainValue={liveSummary?.activeUser ?? 0}
//               iconName="Users"
//               statusText="Active"
//               percentage={100} // Mock ya custom logic criteria lagana chahein toh laga sakte hain
//               color="#1890ff"
//               bgColor="#ffffff"
//               chartData={[20, 40, 35, 50, 70, 60, 90]} // Mock mini graph flow data array
//               spinning={isCardLoading}
//             />

//             {/* Card 2: Throughput */}
//             <SummaryReportsCard
//               title="Throughput"
//               subtitle="Data transfer rate"
//               mainValue={`${liveSummary?.totalThroughput ?? 0} req/sec`}
//               iconName="Zap"
//               statusText="Optimal"
//               percentage={85}
//               color="#52c41a"
//               bgColor="#ffffff"
//               chartData={[40, 45, 55, 60, 48, 70, 85]}
//               spinning={isCardLoading}
//             />

//             {/* Card 3: Total Hits */}
//             <SummaryReportsCard
//               title="Total Hits"
//               subtitle="Accumulated request load"
//               mainValue={liveSummary?.totalHits ?? 0}
//               iconName="Activity"
//               statusText="Monitoring"
//               percentage={70}
//               color="#722ed1"
//               bgColor="#ffffff"
//               chartData={[30, 40, 45, 50, 55, 65, 70]}
//               spinning={isCardLoading}
//             />

//             {/* Card 4: Error Rate */}
//             <SummaryReportsCard
//               title="Error Rate"
//               subtitle="Failed vs Total requests"
//               mainValue={`${liveSummary?.error ?? 0}%`}
//               iconName="AlertCircle"
//               statusText={Number(liveSummary?.error ?? 0) > 5 ? "Critical" : "Healthy"}
//               percentage={Number(liveSummary?.error ?? 0)}
//               color={Number(liveSummary?.error ?? 0) > 5 ? "#ff4d4f" : "#faad14"}
//               bgColor="#ffffff"
//               chartData={[5, 10, 4, 8, 2, 1, Number(liveSummary?.error ?? 0)]}
//               spinning={isCardLoading}
//             />
//           </div>

//           <ExecutionProgressBar
//             elapsedSeconds={liveDurationTime}
//             totalSeconds={selectedRunId ? getDurationByRunId(selectedRunId) : 300}
//           />
//         </div>

//         <div className="chart-row">
//           <div className="console-card">
//             <LiveMonitorGraphsLayout
//               hitsPerSecondOverTime={graphs.hitsPerSecondOverTime}
//               passVSFail={graphs.passVSFail}
//               errorPerSecond={graphs.errorPerSecond}
//               transactionPerSecond={graphs.transactionPerSecond}
//               serverVsNetworkAnalysis={graphs.serverVsNetworkAnalysis}
//               averageTransactionResponseTime={graphs.averageTransactionResponseTime}
//               loadGraphData={loadGraphData}
//               setSelectedGraphsGlobal={setSelectedGraphsGlobal}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LiveDashboard;
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./live-dashboard.css";
import ExecutionProgressBar from "../../dashboardCommon/progress-bar";
import { Pause, Square } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";
import { getProjectId } from "@/lib/auth";
import { END_POINTS } from "@/constants/EndPoints";
import LiveMonitorGraphsLayout from "../live-common-item/live-monitor-graphs/live-graphs";
import { getGraphDataWithoutTable, X_AXIS_TYPE } from "@/constants/graph-utils";
import { reportStore } from "@/constants/constant";
import { message } from "antd";
import SummaryReportsCard from "../../summary-reports/summary-reports-common/summary-cards/summary-report-cards";
import TwoLiveMonitorGraphsLayout from "../live-common-item/live-monitor-graphs/live-graph-layout";
import { useUIStore } from "@/store";
import UiLiveDashboardContainer from "../../client-side-dashboards/ui-live-dashboard/live-dashboard/client-live-dashboard";

// Naye designed card ko import kiya

/* =========================================================
   ✅ FORMATTERS (Component ke bahar, top par rakhein)
   ========================================================= */

// K / M / B formatter
const formatNumber = (value: number | string): string => {
  const num = Number(value);
  if (isNaN(num)) return "0";

  if (num >= 1_000_000_000) {
    return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
  }
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return num.toString();
};

// Throughput formatter (Bytes → KB → MB → GB)
const formatThroughput = (value: number | string): string => {
  const val = Number(value);
  if (isNaN(val) || val === 0) return "0 B";

  const KB = 1024;
  const MB = KB * 1024;
  const GB = MB * 1024;

  if (val >= GB) {
    return (val / GB).toFixed(2).replace(/\.0$/, "") + " GB";
  }
  if (val >= MB) {
    return (val / MB).toFixed(2).replace(/\.0$/, "") + " MB";
  }
  if (val >= KB) {
    return (val / KB).toFixed(2).replace(/\.0$/, "") + " KB";
  }
  return val + " B";
};

/* =========================
   TYPES & INTERFACES
========================= */
interface RunItem {
  runId: string;
  name: string;
  startTime: number;
  status: string;
}

type GraphData = {
  series: any[];
  categories: any[];
  width?: number[];
  yAxis: any[];
};

type LoadingState = {
  error: boolean;
  transaction: boolean;
  serverNetwork: boolean;
  avgResponse: boolean;
  hits: boolean;
  passFail: boolean;
};

/* =========================
   MAIN COMPONENT
========================= */
const LiveDashboard = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  /* =========================
     STATES
  ========================= */
  const [runningTests, setRunningTests] = useState<RunItem[]>([]);
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null);
  const [liveSummary, setLiveSummary] = useState<any>({});
  const [liveDurationTime, setLiveDurationTime] = useState<number>(0);
  const [projectId, setProjectId] = useState(getProjectId());
  const [isCardLoading, setIsCardLoading] = useState<boolean>(false);

  const [loading, setLoading] = useState<LoadingState>({
    error: false,
    transaction: false,
    serverNetwork: false,
    avgResponse: false,
    hits: false,
    passFail: false,
  });

  const [graphs, setGraphs] = useState<{
    hitsPerSecondOverTime: GraphData;
    passVSFail: GraphData;
    errorPerSecond: GraphData;
    transactionPerSecond: GraphData;
    serverVsNetworkAnalysis: GraphData;
    averageTransactionResponseTime: GraphData;
    averageTransactionResponseTimeVsVusers: GraphData;
    passFailVsVusers: GraphData;
  }>({
    hitsPerSecondOverTime: { series: [], categories: [], yAxis: [] },
    passVSFail: { series: [], categories: [], yAxis: [] },
    errorPerSecond: { series: [], categories: [], yAxis: [] },
    transactionPerSecond: { series: [], categories: [], yAxis: [] },
    serverVsNetworkAnalysis: { series: [], categories: [], yAxis: [] },
    averageTransactionResponseTime: { series: [], categories: [], yAxis: [] },
    averageTransactionResponseTimeVsVusers: { series: [], categories: [], yAxis: [] },
        passFailVsVusers: { series: [], categories: [], yAxis: [] },
  });

  /* =========================
     REFS
  ========================= */
  const isInitialLoad = useRef(true);
  const selectedGraphsRef = useRef<string[]>([]);
  const abortControllerRef = useRef<AbortController | null>(null);
  const durationsRef = useRef<Record<string, number>>({});

  /* =========================
     O(N) OPTIMIZED MERGE FUNCTION
  ========================= */
  const mergeGraphData = useCallback((prev: any, incoming: any, firstLoad: boolean) => {
    if (firstLoad || !prev?.series?.length) {
      return incoming;
    }

    const mergedSeries = incoming.series.map((newSeries: any, index: number) => {
      const oldData = prev.series[index]?.data || [];
      const incomingData = newSeries.data || [];

      const uniqueDataMap = new Map();
      oldData.forEach((item: any) => uniqueDataMap.set(item.x, item));
      incomingData.forEach((item: any) => uniqueDataMap.set(item.x, item));

      return {
        ...newSeries,
        data: Array.from(uniqueDataMap.values()),
      };
    });

    return { ...incoming, series: mergedSeries };
  }, []);

  /* =========================
     HELPERS
  ========================= */
  useEffect(() => {
    try {
      durationsRef.current = JSON.parse(sessionStorage.getItem("runDurations") || "{}");
    } catch (e) {
      durationsRef.current = {};
    }
  }, [projectId]);

  const getDurationByRunId = (runId: string) => {
    return durationsRef.current[runId] || 300;
  };

  const calculateProgress = (startTime: number, runId: string) => {
    const duration = getDurationByRunId(runId);
    const elapsed = (Date.now() - startTime) / 1000;
    return Math.min((elapsed / duration) * 100, 100);
  };

  /* =========================
     PROJECT CHANGE HANDLER
  ========================= */
  useEffect(() => {
    const handleProjectChange = () => setProjectId(getProjectId());
    window.addEventListener("projectChanged", handleProjectChange);
    return () => window.removeEventListener("projectChanged", handleProjectChange);
  }, []);

  useEffect(() => {
    if (!projectId) return;

    const init = async () => {
      isInitialLoad.current = true;
      setSelectedRunId(null);
      setLiveSummary({});
      setGraphs({
        hitsPerSecondOverTime: { series: [], categories: [], yAxis: [] },
        passVSFail: { series: [], categories: [], yAxis: [] },
        errorPerSecond: { series: [], categories: [], yAxis: [] },
        transactionPerSecond: { series: [], categories: [], yAxis: [] },
        serverVsNetworkAnalysis: { series: [], categories: [], yAxis: [] },
        averageTransactionResponseTime: { series: [], categories: [], yAxis: [] },
        averageTransactionResponseTimeVsVusers: { series: [], categories: [], yAxis: [] },
        passFailVsVusers: { series: [], categories: [], yAxis: [] },
      });
      selectedGraphsRef.current = [];

      const running = await getRecentResult();
      if (running.length > 0) {
        setSelectedRunId(running[0].runId);
      }
    };

    init();
  }, [projectId]);

  /* =========================
     POLLING & ABORT CONTROL
  ========================= */
  useEffect(() => {
    if (!selectedRunId || !projectId) return;

    let isMounted = true;

    const fetchAll = async () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      try {
        await fetchLiveData(abortControllerRef.current.signal);
        if (selectedGraphsRef.current.length > 0) {
          await loadGraphData(selectedGraphsRef.current, isInitialLoad.current, abortControllerRef.current.signal);
        }
        if (isMounted) {
          isInitialLoad.current = false;
        }
      } catch (err: any) {
        if (err.name !== 'CanceledError') {
          console.error(err);
        }
      }
    };

    fetchAll();
    const interval = setInterval(fetchAll, 30000);

    return () => {
      isMounted = false;
      clearInterval(interval);
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [selectedRunId, projectId]);

  /* =========================
     API CALLS
  ========================= */
  const getRecentResult = async () => {
    try {
      const res = await axios.get(END_POINTS.RECENT_RESULT_API, { params: { projectId } });
      const running: RunItem[] = res.data
        .filter((r: any) => r.status?.toUpperCase() === "IN_PROGRESS")
        .map((r: any) => ({
          runId: r.runId,
          name: r.testName,
          startTime: new Date(r.startTime).getTime(),
          status: r.status,
        }));
      setRunningTests(running);
      return running;
    } catch {
      setRunningTests([]);
      return [];
    }
  };

  const fetchLiveData = useCallback(async (signal?: AbortSignal) => {
    if (!selectedRunId) return;
    try {
      axios.get(END_POINTS.LIVE_SUMMARY_API, { params: { runId: selectedRunId, projectId }, signal })
        .then(res => {
          setLiveSummary(res.data);
          setIsCardLoading(false);
        })
        .catch(err => {
          console.error(err);
          setIsCardLoading(false);
        });
/// live two graph api
        axios
  .get(END_POINTS.LIVE_AVERAGE_RESPONSE_VS_USERS_API, {
    params: { runId: selectedRunId, projectId },
    signal,
  })
  .then((res) => {
    const formattedData = getGraphDataWithoutTable(
      X_AXIS_TYPE.DATE,
      res.data,
      "#Time (sec)"
    );

    setGraphs((prev) => ({
      ...prev,
      averageTransactionResponseTimeVsVusers: formattedData,
    }));
  })
  .catch((err) => console.error(err));

axios
  .get(END_POINTS.LIVE_PASS_FAIL_VS_VUSERS_API, {
    params: { runId: selectedRunId, projectId },
    signal,
  })
  .then((res) => {
    const formattedData = getGraphDataWithoutTable(
      X_AXIS_TYPE.DATE,
      res.data,
      "#Count"
    );

    setGraphs((prev) => ({
      ...prev,
      passFailVsVusers: formattedData,
    }));
  })
  .catch((err) => console.error(err));

      const testRes = await axios.get(END_POINTS.TEST_SUMMARY_API, { params: { runId: selectedRunId, projectId }, signal });

      if (testRes?.data?.status?.toLowerCase() === "completed") {
        // try {
        //   await axios.post(`${END_POINTS.PERFORMANCE_LIVE_DASHBOARD_EXPORT_AND_UPLOAD}/${selectedRunId}`);
        //   await new Promise((resolve) => setTimeout(resolve, 3000));
        //   await axios.post(`http://localhost:8000/api/runs/${selectedRunId}/generate-report?regenerate=false`);
        //   message.success("Report generation started successfully");
        // } catch (error) {
        //   console.error(error);
        //   message.error("Upload completed but report generation failed");
        // }
        try {
          await new Promise((resolve) => setTimeout(resolve, 3000));

          await axios.post(
            // "http://127.0.0.1:8000/api/reports/generate-from-db",
            `${END_POINTS.REPORT_ANALYZER_GENERATE}`,
            {
              run_id: selectedRunId,
              source: "autometer",
              response_format: "html",
            }
          );

          message.success("Report generation started successfully");
        } catch (error) {
          console.error(error);
          message.error("Report generation failed");
        }
        reportStore.setRunId(selectedRunId);
        router.push("/dashboards/summary-reports");
        return;
      }

      const diff = Date.now() - new Date(testRes.data.startTime).getTime();
      setLiveDurationTime(Math.floor(diff / 1000));
    } catch (err) {
      console.error(err);
    }
  }, [selectedRunId, projectId, router]);

  /* =========================
     GRAPH CHUNKING
  ========================= */
  const fetchSingleGraph = async (key: string, apiEndpoint: string, label: string, showLoader: boolean, signal?: AbortSignal) => {
    const loadingKey = key === "hitsPerSecondOverTime" ? "hits" : key === "passVSFail" ? "passFail" : key === "errorPerSecond" ? "error" : key === "transactionPerSecond" ? "transaction" : key === "serverVsNetworkAnalysis" ? "serverNetwork" : "avgResponse";

    try {
      if (showLoader) setLoading(prev => ({ ...prev, [loadingKey]: true }));

      const res = await axios.get(apiEndpoint, { params: { runId: selectedRunId, projectId }, signal });
      const formattedData = getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, label);

      setGraphs(prev => ({
        ...prev,
        [key]: mergeGraphData(prev[key as keyof typeof prev], formattedData, showLoader)
      }));
    } catch (err) {
      console.error(`Error loading ${key}:`, err);
    } finally {
      if (showLoader) setLoading(prev => ({ ...prev, [loadingKey]: false }));
    }
  };

  const loadGraphData = useCallback(async (keys: string[], showLoader = false, signal?: AbortSignal) => {
    const graphMetaMap: Record<string, { url: string; label: string }> = {
      hitsPerSecondOverTime: { url: END_POINTS.HITSPER_SECOND_OVER_TIME_API, label: "#Hit per Second" },
      passVSFail: { url: END_POINTS.PASS_VS_FAIL_API, label: "#Count" },
      errorPerSecond: { url: END_POINTS.ERROR_PER_SECOND_API, label: "#count of Error" },
      transactionPerSecond: { url: END_POINTS.TRANSACTION_PER_SECOND_API, label: "#count of Transaction" },
      serverVsNetworkAnalysis: { url: END_POINTS.SEREVER_VS_NETWORK_ANALYSIS_API, label: "#Time (sec)" },
      averageTransactionResponseTime: { url: END_POINTS.AVERAGE_TRANSACTION_RESPONSE_TIME_API, label: "#Time (sec)" },
    };

    for (const key of keys) {
      if (graphMetaMap[key]) {
        await fetchSingleGraph(key, graphMetaMap[key].url, graphMetaMap[key].label, showLoader, signal);
      }
    }
  }, [selectedRunId, projectId, mergeGraphData]);

  const setSelectedGraphsGlobal = (keys: string[]) => {
    selectedGraphsRef.current = keys;
    loadGraphData(keys, true);
  };

  const activeTest = runningTests.find((t) => t.runId === selectedRunId);

  const handleRunSelect = (runId: string) => {
    setIsCardLoading(true);
    setLiveSummary({});
    setSelectedRunId(runId);
  };
// useEffect(() => {
//   document.body.style.overflow = "hidden";

//   return () => {
//     document.body.style.overflow = "";
//   };
// }, []);
  const { dashboardType } = useUIStore();

  const targetCategory = dashboardType === 'client' ? 'ui_performance' : 'jmeter';

  return (
    <>
    {dashboardType === 'server' ? (
    
    <div className="dashboard-container">
      {/* SIDE PANEL */}
      <div className="side-panel">
        <div className="console-card">
          <h3 className="card-title">Active Tests ({runningTests.length})</h3>
          <div className="active-tests-list">
            {runningTests.map((test) => (
              <div
                key={test.runId}
                onClick={() => handleRunSelect(test.runId)}
                className={`test-item ${selectedRunId === test.runId ? "active-tab" : ""}`}
              >
                <div className="test-row header-row">
                  <span className="test-name">{test.name}</span>
                  <span className="running-badge">● Running</span>
                </div>
                <div className="test-row metrics-row">
                  <div className="metric-box">👥 {formatNumber(liveSummary?.activeUser || 0)}</div>
                  <div className="metric-box">⚡ {formatThroughput(liveSummary?.avgThroughput || 0)}</div>
                </div>
                <div className="test-row progress-row">
                  <span>Progress</span>
                  <span className="progress-text">{calculateProgress(test.startTime, test.runId).toFixed(0)}%</span>
                </div>
                <div className="custom-progress">
                  <div className="progress-fill" style={{ width: `${calculateProgress(test.startTime, test.runId).toFixed(0)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <div className="console-card">
          <div className="execution-header">
            <div className="header-left">
              <h1 className="test-title">{activeTest?.name || "No Test Selected"}</h1>
              <div className="badge badge-running"><span className="blinking-dot">●</span>Running</div>
            </div>
            <div className="header-right">
              <div className="badge badge-live"><span className="blinking-dot">●</span>Live</div>
              <div className="divider" />
              <button className="action-btn" title="Pause"><Pause size={18} /></button>
              <button className="action-btn btn-stop" title="Stop"><Square size={18} /></button>
            </div>
          </div>

          {/* =========================================================
              ✅ INDIVIDUAL PASTEL CARD LAYOUT WITH FORMATTERS
             ========================================================= */}
          <div style={{ display: "flex", gap: "5px", }}>

            {/* Card 1: Active Users */}
            <SummaryReportsCard
              width="25%"
              title="Active Users"
              subtitle="Current concurrent users"
              mainValue={formatNumber(liveSummary?.activeUser ?? 0)}
              iconName="Users"
              statusText="Active"
              percentage={100}
              color="#1890ff"
              bgColor="#e6f7ff"
              chartData={[20, 40, 35, 50, 70, 60, 90]}
              spinning={isCardLoading}
            />

            {/* Card 2: Throughput */}
            <SummaryReportsCard
              width="25%"
              title="Throughput"
              subtitle="Data transfer rate"
              mainValue={formatThroughput(liveSummary?.totalThroughput ?? 0) + "/s"}
              iconName="Zap"
              statusText="Optimal"
              percentage={85}
              color="#16a34a"
              bgColor="#f0fdf4"
              chartData={[40, 45, 55, 60, 48, 70, 85]}
              spinning={isCardLoading}
            />

            {/* Card 3: Total Hits */}
            <SummaryReportsCard
              width="25%"
              title="Total Hits"
              subtitle="Accumulated request load"
              mainValue={formatNumber(liveSummary?.totalHits ?? 0)}
              iconName="Activity"
              statusText="Monitoring"
              percentage={70}
              color="#722ed1"
              bgColor="#f9f0ff"
              chartData={[30, 40, 45, 50, 55, 65, 70]}
              spinning={isCardLoading}
            />

            {/* Card 4: Error Rate */}
            {/* ✅ CARD 4 REPLACED: NEW INTEGRITY & SUCCESS RATE WITH MICRO BREAKDOWN */}
            {(() => {
              // 1. Exact dynamic data parsing from your JSON object
              const passCount = Number(liveSummary?.pass ?? 0);     // 891
              const failCount = Number(liveSummary?.fail ?? 0);     // 29
              const errorCount = Number(liveSummary?.error ?? 0);   // 279

              // 2. Sirf un requests ka total jinka status mil chuka hai
              const evaluatedRequests = passCount + failCount + errorCount;

              // Formula: (Pass / Evaluated Total) * 100
              const successPct = evaluatedRequests === 0
                ? 100
                : Math.max(0, Math.min(100, (passCount / evaluatedRequests) * 100));

              const successRateFormatted = successPct.toFixed(2).replace(/\.00$/, "");

              // 3. Dynamic Status Logic: Agar errors ya fails hain toh Critical flip hoga
              const isStable = successPct >= 95 && errorCount === 0 && failCount === 0;
              const cardColor = isStable ? "#528a2c" : "#ef4444";
              const cardBg = isStable ? "#eef5e9" : "#fff5f5";

              return (
                <SummaryReportsCard
                  width="25%"
                  title="INTEGRITY"
                  subtitle="Success Rate"
                  mainValue={`${successRateFormatted}%`}
                  secondaryValue={
                    <div style={{
                      fontSize: '14px',
                      display: 'flex',
                      gap: '5px',
                      marginTop: '4px',
                      // minWidth: '120px' // Breakdown area ko safe structural width dene ke liye
                    }}>
                      {/* Pass Row */}
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#528a2c', fontWeight: 600 }}>● Pass:</span>
                        <span>{formatNumber(passCount)}</span>
                      </div>

                      {/* Fail Row */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: '#bf8233', fontWeight: 600 }}>● Fail:</span>
                        <span>{formatNumber(failCount)}</span>
                      </div>

                      {/* Error Row (Clickable) */}
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          cursor: 'pointer',
                          borderBottom: '1px dotted #ef444466',
                          paddingBottom: '2px'
                        }}
                        onClick={(e) => {
                          e.stopPropagation(); // Card selection toggle event block karne ke liye
                          console.log("Open Error Modal for run:", selectedRunId);
                          // Yahan aap apna Modal state open karne ka logic toggle kar sakte ho (e.g., setIsErrorModalOpen(true))
                        }}
                        title="Click to view error details"
                      >
                        <span style={{ color: '#ef4444', fontWeight: 600 }}>● Error:</span>
                        <span>{formatNumber(errorCount)}</span>
                      </div>
                    </div>
                  }
                  iconName="ShieldCheck"
                  statusText={isStable ? "Stable" : "Critical"}
                  percentage={Math.round(successPct)}
                  color={cardColor}
                  bgColor={cardBg}
                  chartData={[90, 95, 99, 100, 98, 99, Math.round(successPct)]}
                  onValueClick={() => {
                    console.log("Open Overall Modal for run:", selectedRunId);
                    // Yahan aapka Main Summary modal logic aayega
                  }}
                  spinning={isCardLoading}
                />
              );
            })()}
            {/* <SummaryReportsCard
              title="Error Rate"
              subtitle="Failed vs Total requests"
              mainValue={`${Number(liveSummary?.error ?? 0).toFixed(2).replace(/\.00$/, "")}%`}
              iconName="AlertCircle"
              statusText={Number(liveSummary?.error ?? 0) > 1 ? "Critical" : "Healthy"}
              percentage={Math.min(Number(liveSummary?.error ?? 0) * 10, 100)}
              color={Number(liveSummary?.error ?? 0) > 1 ? "#ef4444" : "#eab308"}
              bgColor={Number(liveSummary?.error ?? 0) > 1 ? "#fef2f2" : "#fefce8"}
              chartData={[5, 10, 4, 8, 2, 1, Math.floor(Number(liveSummary?.error ?? 0))]}
              spinning={isCardLoading}
            /> */}
          </div>

          <ExecutionProgressBar
            elapsedSeconds={liveDurationTime}
            totalSeconds={selectedRunId ? getDurationByRunId(selectedRunId) : 300}
          />
        </div>

        <div className="chart-row">
          <div className="console-card">
            <LiveMonitorGraphsLayout
              hitsPerSecondOverTime={graphs.hitsPerSecondOverTime}
              passVSFail={graphs.passVSFail}
              errorPerSecond={graphs.errorPerSecond}
              transactionPerSecond={graphs.transactionPerSecond}
              serverVsNetworkAnalysis={graphs.serverVsNetworkAnalysis}
              averageTransactionResponseTime={graphs.averageTransactionResponseTime}
              loadGraphData={loadGraphData}
              setSelectedGraphsGlobal={setSelectedGraphsGlobal}
            />
          </div>
        </div>
        <TwoLiveMonitorGraphsLayout
    passVSFail={graphs.passFailVsVusers}
    averageTransactionResponseTime={graphs.averageTransactionResponseTimeVsVusers}
/>
      </div>
    </div>
    
    ):
    // (<UiLiveDashboardContainer/>)}
    (
    <div className="ui-dashboard-page">
      <UiLiveDashboardContainer />
    </div>
    )
    }
    </>

  );
};

export default LiveDashboard;