// import React, { useEffect, useRef, useState } from "react";
// import {
//   Alert,
//   Button,
//   Card,
//   Empty,
//   Modal,
//   Popconfirm,
//   Progress,
//   Space,
//   Spin,
//   Table,
//   Tag,
//   Typography,
//   message,
// } from "antd";

// import type { ColumnsType } from "antd/es/table";

// import {
//   DeleteOutlined,
//   DownloadOutlined,
//   EyeOutlined,
//   FileTextOutlined,
//   ReloadOutlined,
//   ThunderboltOutlined,
// } from "@ant-design/icons";

// import TargetValuesModal from "../ai-analysis-reports-common/target-values-modal";

// import {
//   deleteRun,
//   generateRunReport,
//   getReportProgress,
//   getRunReport,
//   listRuns,
//   ReportProgress,
//   RunInfo,
//   RunTargets,
// } from "../../../../../constants/analyzer-constant";

// import "./jmeter-analysis report.css";

// const { Title, Text } = Typography;

// interface ProgressState {
//   runId: string;
//   stage: "analyzing" | "generating" | "completed";
//   message: string;
//   progress?: ReportProgress;
// }

// const statusColorMap: Record<string, string> = {
//   generated: "success",
//   generating: "processing",
//   analyzing: "processing",
//   pending: "default",
//   error: "error",
// };

// const formatBytes = (bytes: number) => {
//   return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
// };

// const formatDate = (dateString: string) => {
//   const date = new Date(dateString);

//   const now = new Date();

//   const diffMs = now.getTime() - date.getTime();

//   const diffMins = Math.floor(diffMs / 60000);

//   const diffHours = Math.floor(diffMs / 3600000);

//   const diffDays = Math.floor(diffMs / 86400000);

//   if (diffMins < 1) return "Just now";

//   if (diffMins < 60) {
//     return `${diffMins} minute${
//       diffMins > 1 ? "s" : ""
//     } ago`;
//   }

//   if (diffHours < 24) {
//     return `${diffHours} hour${
//       diffHours > 1 ? "s" : ""
//     } ago`;
//   }

//   if (diffDays < 7) {
//     return `${diffDays} day${
//       diffDays > 1 ? "s" : ""
//     } ago`;
//   }

//   return date.toLocaleDateString("en-US", {
//     month: "short",
//     day: "numeric",
//     year:
//       date.getFullYear() !== now.getFullYear()
//         ? "numeric"
//         : undefined,
//   });
// };

// // const StatusTag: React.FC<{
// //   status: string;
// // }> = ({ status }) => {
// //   return (
// //     <Tag color={statusColorMap[status] || "default"}>
// //       {status.toUpperCase()}
// //     </Tag>
// //   );
// // };

// const StatusTag: React.FC<{
//   status: string;
// }> = ({ status }) => {
//   const normalized =
//     status?.toLowerCase() || "default";

//   return (
//     <Tag
//       className={`status-tag status-${normalized}`}
//     >
//       <span className="status-dot" />
//       {status.toUpperCase()}
//     </Tag>
//   );
// };

// const JMeterPage: React.FC = () => {
//   const [runs, setRuns] = useState<RunInfo[]>([]);

//   const [loading, setLoading] = useState(true);

//   const [progress, setProgress] =
//     useState<ProgressState | null>(null);

//   const [modalOpen, setModalOpen] = useState(false);

//   const [modalUrl, setModalUrl] = useState<string | null>(
//     null
//   );

//   const [modalTitle, setModalTitle] = useState("");

//   const [targetModalOpen, setTargetModalOpen] =
//     useState(false);

//   const [targetModalRun, setTargetModalRun] =
//     useState<RunInfo | null>(null);

//   const [targetModalRegenerate, setTargetModalRegenerate] =
//     useState(false);

//   const progressPollInterval =
//     useRef<NodeJS.Timeout | null>(null);

//   useEffect(() => {
//     loadRuns();

//     return () => {
//       if (progressPollInterval.current) {
//         clearInterval(progressPollInterval.current);
//       }
//     };
//   }, []);

//   const loadRuns = async () => {
//     setLoading(true);

//     try {
//       const result = await listRuns();

//       const jmeterRuns = result.runs.filter((run) =>
//         run.categories.includes("jmeter")
//       );

//       setRuns(jmeterRuns);
//     } catch (error) {
//       console.error(error);

//       message.error("Failed to load test runs");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const openTargetModal = (
//     run: RunInfo,
//     regenerate: boolean
//   ) => {
//     setTargetModalRun(run);

//     setTargetModalRegenerate(regenerate);

//     setTargetModalOpen(true);
//   };

//   const handleTargetsConfirmed = async (
//     _targets: RunTargets
//   ) => {
//     if (!targetModalRun) return;

//     await doGenerateReport(
//       targetModalRun,
//       targetModalRegenerate
//     );

//     setTargetModalRun(null);
//   };

//   const doGenerateReport = async (
//     run: RunInfo,
//     regenerate = false
//   ) => {
//     try {
//       setProgress({
//         runId: run.run_id,
//         stage: regenerate
//           ? "generating"
//           : "analyzing",
//         message: regenerate
//           ? "Regenerating reports..."
//           : "Analyzing reports...",
//       });

//       if (!regenerate) {
//         setRuns((prev) =>
//           prev.map((r) =>
//             r.run_id === run.run_id
//               ? {
//                   ...r,
//                   report_status: "analyzing",
//                 }
//               : r
//           )
//         );
//       }

//       const pollProgress = async () => {
//         try {
//           const progressData =
//             await getReportProgress(run.run_id);

//           if (
//             progressData &&
//             progressData.status === "in_progress"
//           ) {
//             setProgress({
//               runId: run.run_id,
//               stage:
//                 progressData.current_task ===
//                 "html_generation"
//                   ? "generating"
//                   : "analyzing",
//               message:
//                 progressData.message || "Processing...",
//               progress: progressData,
//             });
//           } else if (
//             progressData &&
//             progressData.status === "completed"
//           ) {
//             setProgress({
//               runId: run.run_id,
//               stage: "completed",
//               message:
//                 "Report generation completed successfully",
//               progress: progressData,
//             });

//             if (progressPollInterval.current) {
//               clearInterval(progressPollInterval.current);
//             }

//             loadRuns();

//             setTimeout(() => {
//               setProgress(null);
//             }, 3000);
//           } else if (
//             progressData &&
//             progressData.status === "failed"
//           ) {
//             setProgress({
//               runId: run.run_id,
//               stage: "completed",
//               message:
//                 progressData.message ||
//                 "Report generation failed",
//               progress: progressData,
//             });

//             if (progressPollInterval.current) {
//               clearInterval(progressPollInterval.current);
//             }

//             loadRuns();
//           }
//         } catch (error) {
//           console.error(error);
//         }
//       };

//       if (progressPollInterval.current) {
//         clearInterval(progressPollInterval.current);
//       }

//       progressPollInterval.current = setInterval(
//         pollProgress,
//         2000
//       );

//       await generateRunReport(
//         run.run_id,
//         regenerate,
//         run.total_size,
//         run.total_records
//       );

//       await pollProgress();
//     } catch (error: any) {
//       console.error(error);

//       message.error(
//         error?.response?.data?.detail ||
//           "Failed to generate report"
//       );

//       if (progressPollInterval.current) {
//         clearInterval(progressPollInterval.current);
//       }

//       setProgress(null);

//       loadRuns();
//     }
//   };

//   const handleViewReport = async (
//     run: RunInfo,
//     type: "html" | "pdf" | "ppt"
//   ) => {
//     try {
//       const report = await getRunReport(
//         run.run_id,
//         type
//       );

//       if (type === "html" && typeof report === "string") {
//         const blob = new Blob([report], {
//           type: "text/html",
//         });

//         const url = URL.createObjectURL(blob);

//         window.open(
//           url,
//           "_blank",
//           "noopener,noreferrer"
//         );

//         setTimeout(() => {
//           URL.revokeObjectURL(url);
//         }, 1000);

//         return;
//       }

//       const blob = new Blob([report as Blob], {
//         type:
//           type === "pdf"
//             ? "application/pdf"
//             : "application/vnd.openxmlformats-officedocument.presentationml.presentation",
//       });

//       const url = URL.createObjectURL(blob);

//       setModalTitle(
//         `${run.run_id}_report.${
//           type === "pdf" ? "pdf" : "pptx"
//         }`
//       );

//       setModalUrl(url);

//       setModalOpen(true);
//     } catch (error: any) {
//       console.error(error);

//       message.error(
//         error?.response?.data?.detail ||
//           "Failed to load report"
//       );
//     }
//   };

//   const handleDownloadHtml = async (
//     run: RunInfo
//   ) => {
//     try {
//       const report = await getRunReport(
//         run.run_id,
//         "html"
//       );

//       if (typeof report !== "string") return;

//       const blob = new Blob([report], {
//         type: "text/html",
//       });

//       const url = URL.createObjectURL(blob);

//       const link = document.createElement("a");

//       link.href = url;

//       link.download = `${run.run_id}_report.html`;

//       link.click();

//       URL.revokeObjectURL(url);
//     } catch (error: any) {
//       console.error(error);

//       message.error(
//         error?.response?.data?.detail ||
//           "Failed to download report"
//       );
//     }
//   };

//   const handleDeleteRun = async (
//     runId: string
//   ) => {
//     try {
//       await deleteRun(runId);

//       message.success(
//         "Run deleted successfully"
//       );

//       loadRuns();
//     } catch (error: any) {
//       console.error(error);

//       message.error(
//         error?.response?.data?.detail ||
//           "Failed to delete run"
//       );
//     }
//   };

//   const closeModal = () => {
//     if (modalUrl) {
//       URL.revokeObjectURL(modalUrl);
//     }

//     setModalOpen(false);

//     setModalUrl(null);

//     setModalTitle("");
//   };

//   const expandedRowRender = (run: RunInfo) => {
//     const fileColumns: ColumnsType<any> = [
//       {
//         title: "Filename",
//         dataIndex: "filename",
//         key: "filename",
//       },
//       {
//         title: "Category",
//         dataIndex: "category",
//         key: "category",
//         render: (value: string) => (
//           <Tag>{value}</Tag>
//         ),
//       },
//       {
//         title: "Size",
//         dataIndex: "file_size",
//         key: "file_size",
//         render: (value: number) =>
//           `${(value / 1024).toFixed(2)} KB`,
//       },
//       {
//         title: "Records",
//         dataIndex: "record_count",
//         key: "record_count",
//         render: (value: number) =>
//           value.toLocaleString(),
//       },
//       {
//         title: "Status",
//         dataIndex: "report_status",
//         key: "report_status",
//         render: (status: string) => (
//           <StatusTag status={status} />
//         ),
//       },
//     ];

//     return (
//       <Table
//         rowKey="file_id"
//         columns={fileColumns}
//         dataSource={run.files}
//         pagination={false}
//         size="small"
//       />
//     );
//   };

//   const columns: ColumnsType<RunInfo> = [
//     {
//       title: "Run ID",
//       dataIndex: "run_id",
//       key: "run_id",
//       width: 220,
//       render: (value: string) => (
//         <Space>
//           <FileTextOutlined />

//           <Text strong>{value}</Text>
//         </Space>
//       ),
//     },

//     {
//       title: "Base URL",
//       dataIndex: "base_url",
//       key: "base_url",
//       ellipsis: true,
//       render: (value: string) => value || "—",
//     },

//     {
//       title: "Files",
//       dataIndex: "file_count",
//       key: "file_count",
//       width: 100,
//     },

//     {
//       title: "Samples",
//       dataIndex: "total_records",
//       key: "total_records",
//       width: 150,
//       render: (value: number) =>
//         value.toLocaleString(),
//     },

//     {
//       title: "Size",
//       dataIndex: "total_size",
//       key: "total_size",
//       width: 140,
//       render: (value: number) =>
//         formatBytes(value),
//     },

//     {
//       title: "Uploaded",
//       dataIndex: "uploaded_at",
//       key: "uploaded_at",
//       width: 180,
//       render: (value: string) =>
//         formatDate(value),
//     },

//     {
//       title: "Status",
//       dataIndex: "report_status",
//       key: "report_status",
//       width: 150,
//       render: (status: string) => (
//         <StatusTag status={status} />
//       ),
//     },

//     {
//       title: "Actions",
//       key: "actions",
//       width: 320,

//       render: (_, run) => (
//         <Space wrap>
//           {run.report_status === "generated" ? (
//             <>
//               <Button
//                 icon={<EyeOutlined />}
//                 onClick={() =>
//                   handleViewReport(run, "html")
//                 }
//               >
//                 View
//               </Button>

//               <Button
//                 icon={<DownloadOutlined />}
//                 onClick={() =>
//                   handleDownloadHtml(run)
//                 }
//               >
//                 Download
//               </Button>

//               <Button
//                 icon={<ReloadOutlined />}
//                 onClick={() =>
//                   openTargetModal(run, true)
//                 }
//               >
//                 Regenerate
//               </Button>
//             </>
//           ) : (
//             <Button
//               type="primary"
//               icon={<ThunderboltOutlined />}
//               disabled={
//                 run.report_status ===
//                   "analyzing" ||
//                 run.report_status ===
//                   "generating"
//               }
//               onClick={() =>
//                 openTargetModal(run, false)
//               }
//             >
//               Generate
//             </Button>
//           )}

//           <Popconfirm
//             title="Delete Run"
//             description="Are you sure you want to delete this run?"
//             okText="Delete"
//             cancelText="Cancel"
//             onConfirm={() =>
//               handleDeleteRun(run.run_id)
//             }
//           >
//             <Button
//               danger
//               icon={<DeleteOutlined />}
//             >
//               Delete
//             </Button>
//           </Popconfirm>
//         </Space>
//       ),
//     },
//   ];

// //   return (
// //     <div
// //       style={{
// //         padding: 24,
// //         background: "#f5f7fb",
// //         minHeight: "100vh",
// //       }}
// //     >
// //       <Space
// //         direction="vertical"
// //         size={24}
// //         style={{ width: "100%" }}
// //       >
// //         {/* HEADER */}

// //         <Card>
// //           <div
// //             style={{
// //               display: "flex",
// //               justifyContent:
// //                 "space-between",
// //               alignItems: "center",
// //               flexWrap: "wrap",
// //               gap: 16,
// //             }}
// //           >
// //             <div>
// //               <Title
// //                 level={2}
// //                 style={{ margin: 0 }}
// //               >
// //                 JMeter Test Results
// //               </Title>

// //               <Text type="secondary">
// //                 Manage and generate JMeter
// //                 reports
// //               </Text>
// //             </div>
// //           </div>
// //         </Card>

// //         {/* PROGRESS */}

// //         {progress && (
// //           <Alert
// //             showIcon
// //             type={
// //               progress.stage === "completed"
// //                 ? "success"
// //                 : "info"
// //             }
// //             message={progress.message}
// //             description={
// //               progress.progress
// //                 ?.overall_progress !==
// //               undefined ? (
// //                 <Progress
// //                   percent={
// //                     progress.progress
// //                       .overall_progress
// //                   }
// //                 />
// //               ) : null
// //             }
// //           />
// //         )}

// //         {/* TABLE */}

// //         <Card>
// //           <div
// //             style={{
// //               marginBottom: 20,
// //             }}
// //           >
// //             <Title
// //               level={4}
// //               style={{ margin: 0 }}
// //             >
// //               Recent Test Runs
// //             </Title>
// //           </div>

// //           {loading ? (
// //             <div
// //               style={{
// //                 display: "flex",
// //                 justifyContent:
// //                   "center",
// //                 padding: "60px 0",
// //               }}
// //             >
// //               <Spin size="large" />
// //             </div>
// //           ) : runs.length === 0 ? (
// //             <Empty
// //               description="No JMeter test runs found"
// //               image={Empty.PRESENTED_IMAGE_SIMPLE}
// //             />
// //           ) : (
// //             <Table
// //               rowKey="run_id"
// //               columns={columns}
// //               dataSource={runs}
// //               expandable={{
// //                 expandedRowRender,
// //               }}
// //               pagination={{
// //                 pageSize: 10,
// //                 showSizeChanger: true,
// //               }}
// //               scroll={{ x: 1400 }}
// //               bordered
// //               sticky
// //             />
// //           )}
// //         </Card>
// //       </Space>

// //       {/* TARGET MODAL */}

// //       <TargetValuesModal
// //         isOpen={targetModalOpen}
// //         runId={targetModalRun?.run_id ?? ""}
// //         runLabel={targetModalRun?.run_id}
// //         onClose={() => {
// //           setTargetModalOpen(false);

// //           setTargetModalRun(null);
// //         }}
// //         onConfirm={handleTargetsConfirmed}
// //       />

// //       {/* REPORT MODAL */}

// //       <Modal
// //         open={modalOpen}
// //         title={modalTitle}
// //         footer={null}
// //         onCancel={closeModal}
// //         width="90%"
// //         style={{ top: 20 }}
// //         destroyOnClose
// //       >
// //         {modalUrl && (
// //           <iframe
// //             src={modalUrl}
// //             title={modalTitle}
// //             style={{
// //               width: "100%",
// //               height: "80vh",
// //               border: "none",
// //             }}
// //           />
// //         )}
// //       </Modal>
// //     </div>
// //   );

// return (
//   <div className="jmeter-page">
//     <Space
//       direction="vertical"
//       size={24}
//       style={{ width: "100%" }}
//     >
//       {/* HEADER */}

//       <Card className="jmeter-header-card">
//         <div className="jmeter-header">
//           <div>
//             <Title
//               level={2}
//               className="jmeter-title"
//             >
//               JMeter Test Results
//             </Title>

//             <Text className="jmeter-subtitle">
//               Manage and generate JMeter reports
//             </Text>
//           </div>

//           <div className="jmeter-header-badge">
//             <ThunderboltOutlined />
//             <span>{runs.length} Runs</span>
//           </div>
//         </div>
//       </Card>

//       {/* PROGRESS */}

//       {progress && (
//         <Alert
//           className="jmeter-progress-alert"
//           showIcon
//           type={
//             progress.stage === "completed"
//               ? "success"
//               : "info"
//           }
//           message={progress.message}
//           description={
//             progress.progress
//               ?.overall_progress !==
//             undefined ? (
//               <Progress
//                 percent={
//                   progress.progress
//                     .overall_progress
//                 }
//                 strokeColor="var(--db-accent)"
//               />
//             ) : null
//           }
//         />
//       )}

//       {/* TABLE */}

//       <Card className="jmeter-table-card">
//         <div className="jmeter-table-header">
//           <div>
//             <Title
//               level={4}
//               className="jmeter-section-title"
//             >
//               Recent Test Runs
//             </Title>

//             <Text className="jmeter-section-subtitle">
//               Uploaded JMeter executions and
//               reports
//             </Text>
//           </div>
//         </div>

//         {loading ? (
//           <div className="jmeter-loader">
//             <Spin size="large" />
//           </div>
//         ) : runs.length === 0 ? (
//           <div className="jmeter-empty">
//             <Empty
//               description="No JMeter test runs found"
//               image={Empty.PRESENTED_IMAGE_SIMPLE}
//             />
//           </div>
//         ) : (
//           <Table
//             className="jmeter-table"
//             rowKey="run_id"
//             columns={columns}
//             dataSource={runs}
//             expandable={{
//               expandedRowRender,
//             }}
//             pagination={{
//               pageSize: 10,
//               showSizeChanger: true,
//             }}
//             scroll={{ x: 1400 }}
//             bordered
//             sticky
//           />
//         )}
//       </Card>
//     </Space>

//     {/* TARGET MODAL */}

//     <TargetValuesModal
//       isOpen={targetModalOpen}
//       runId={targetModalRun?.run_id ?? ""}
//       runLabel={targetModalRun?.run_id}
//       onClose={() => {
//         setTargetModalOpen(false);

//         setTargetModalRun(null);
//       }}
//       onConfirm={handleTargetsConfirmed}
//     />

//     {/* REPORT MODAL */}

//     <Modal
//       open={modalOpen}
//       title={modalTitle}
//       footer={null}
//       onCancel={closeModal}
//       width="90%"
//       style={{ top: 20 }}
//       destroyOnClose
//       className="jmeter-report-modal"
//     >
//       {modalUrl && (
//         <iframe
//           src={modalUrl}
//           title={modalTitle}
//           style={{
//             width: "100%",
//             height: "80vh",
//             border: "none",
//             borderRadius: "14px",
//           }}
//         />
//       )}
//     </Modal>
//   </div>
// );

// };

// export default JMeterPage;


// import React, { useState, useEffect, useRef } from 'react';
// import FileUpload from '../ai-analysis-reports-common/file-upload';
// import TargetValuesModal from '../ai-analysis-reports-common/target-values-modal';
// import {
//   listRuns,
//   RunInfo,
//   generateRunReport,
//   getRunReport,
//   deleteRun,
//   UploadedFile,
//   getReportProgress,
//   ReportProgress,
//   RunTargets,
// } from '../../../../../constants/analyzer-constant';
// import './JMeterPage.css';

// interface ProgressState {
//   runId: string;
//   stage: 'analyzing' | 'generating' | 'completed';
//   message: string;
//   progress?: ReportProgress;
// }

// interface ModalContent {
//   type: 'html' | 'pdf' | 'ppt';
//   content?: string;
//   url?: string;
//   filename: string;
// }

// const JMeterPage: React.FC = () => {
//   const [runs, setRuns] = useState<RunInfo[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [progress, setProgress] = useState<ProgressState | null>(null);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState<ModalContent | null>(null);
//   const [expandedRuns, setExpandedRuns] = useState<Set<string>>(new Set());
//   const [targetModalOpen, setTargetModalOpen] = useState(false);
//   const [targetModalRun, setTargetModalRun] = useState<RunInfo | null>(null);
//   const [targetModalRegenerate, setTargetModalRegenerate] = useState(false);
//   const progressPollInterval = useRef<NodeJS.Timeout | null>(null);

//   useEffect(() => {
//     loadRuns();
    
//     return () => {
//       if (progressPollInterval.current) {
//         clearInterval(progressPollInterval.current);
//       }
//     };
//   }, []);

//   const loadRuns = async () => {
//     setLoading(true);
//     try {
//       const result = await listRuns();
//       // Filter only JMeter runs
//       const jmeterRuns = result.runs.filter(run => run.categories.includes('jmeter'));
//       setRuns(jmeterRuns);
//     } catch (error) {
//       console.error('Failed to load runs:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleFilesUploaded = (_files: UploadedFile[]) => {
//     loadRuns();
//   };

//   const toggleExpand = (runId: string) => {
//     setExpandedRuns(prev => {
//       const next = new Set(prev);
//       if (next.has(runId)) {
//         next.delete(runId);
//       } else {
//         next.add(runId);
//       }
//       return next;
//     });
//   };

//   const openTargetModal = (run: RunInfo, regenerate: boolean) => {
//     setTargetModalRun(run);
//     setTargetModalRegenerate(regenerate);
//     setTargetModalOpen(true);
//   };

//   const handleTargetsConfirmed = async (_targets: RunTargets) => {
//     if (!targetModalRun) return;
//     await doGenerateReport(targetModalRun, targetModalRegenerate);
//     setTargetModalRun(null);
//   };

//   const doGenerateReport = async (run: RunInfo, regenerate: boolean = false) => {
//     try {
//       if (!regenerate) {
//         setProgress({
//           runId: run.run_id,
//           stage: 'analyzing',
//           message: 'Report Analysis is in Progress...'
//         });

//         setRuns(runs =>
//           runs.map(r =>
//             r.run_id === run.run_id
//               ? { ...r, report_status: 'analyzing' }
//               : r
//           )
//         );
//       } else {
//         setProgress({
//           runId: run.run_id,
//           stage: 'generating',
//           message: 'Regenerating reports with latest engine...'
//         });
//       }

//       const pollProgress = async () => {
//         try {
//           const progressData = await getReportProgress(run.run_id);
//           if (progressData && progressData.status === 'in_progress') {
//             setProgress({
//               runId: run.run_id,
//               stage: progressData.current_task === 'html_generation' ? 'generating' : 'analyzing',
//               message: progressData.message || 'Processing...',
//               progress: progressData
//             });
//           } else if (progressData && progressData.status === 'completed') {
//             setProgress({
//               runId: run.run_id,
//               stage: 'completed',
//               message: 'Report generation completed!',
//               progress: progressData
//             });
//             clearInterval(progressPollInterval.current!);
//             loadRuns();
//           } else if (progressData && progressData.status === 'failed') {
//             setProgress({
//               runId: run.run_id,
//               stage: 'completed',
//               message: `Error: ${progressData.message || 'Report generation failed'}`,
//               progress: progressData
//             });
//             clearInterval(progressPollInterval.current!);
//             loadRuns();
//           }
//         } catch (error) {
//           console.error('Error polling progress:', error);
//         }
//       };

//       if (progressPollInterval.current) {
//         clearInterval(progressPollInterval.current);
//       }
//       progressPollInterval.current = setInterval(pollProgress, 2000);

//       await generateRunReport(run.run_id, regenerate, run.total_size, run.total_records);
//       await pollProgress();
//     } catch (error: any) {
//       console.error('Error generating report:', error);
//       alert(`Failed to generate report: ${error.response?.data?.detail || error.message}`);
//       setProgress(null);
//       if (progressPollInterval.current) {
//         clearInterval(progressPollInterval.current);
//       }
//       loadRuns();
//     }
//   };

//   const handleDownloadHtml = async (run: RunInfo) => {
//     try {
//       const report = await getRunReport(run.run_id, 'html');
//       if (typeof report !== 'string') return;
//       const blob = new Blob([report], { type: 'text/html' });
//       const url = URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
//       link.download = `${run.run_id}_report.html`;
//       link.click();
//       URL.revokeObjectURL(url);
//     } catch (error: any) {
//       console.error('Failed to download HTML report:', error);
//       alert(`Failed to download HTML report: ${error.response?.data?.detail || error.message}`);
//     }
//   };

//   const handleViewReport = async (run: RunInfo, type: 'html' | 'pdf' | 'ppt') => {
//     try {
//       const report = await getRunReport(run.run_id, type);
//       if (type === 'html' && typeof report === 'string') {
//         const blob = new Blob([report], { type: 'text/html' });
//         const url = URL.createObjectURL(blob);
//         window.open(url, '_blank', 'noopener,noreferrer');
//         setTimeout(() => URL.revokeObjectURL(url), 1000);
//         return;
//       } else if (type === 'pdf' || type === 'ppt') {
//         const blob = new Blob([report as Blob], { type: type === 'pdf' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
//         const url = URL.createObjectURL(blob);
//         setModalContent({
//           type,
//           url,
//           filename: `${run.run_id}_report.${type === 'pdf' ? 'pdf' : 'pptx'}`
//         });
//         setModalOpen(true);
//       }
//     } catch (error: any) {
//       console.error('Error loading report:', error);
//       alert(`Failed to load report: ${error.response?.data?.detail || error.message}`);
//     }
//   };

//   const handleDeleteRun = async (runId: string) => {
//     if (!window.confirm('Are you sure you want to delete this run and all its files?')) {
//       return;
//     }

//     try {
//       await deleteRun(runId);
//       loadRuns();
//     } catch (error: any) {
//       console.error('Error deleting run:', error);
//       alert(`Failed to delete run: ${error.response?.data?.detail || error.message}`);
//     }
//   };

//   const closeModal = () => {
//     setModalOpen(false);
//     if (modalContent?.url) {
//       URL.revokeObjectURL(modalContent.url);
//     }
//     setModalContent(null);
//   };

//   const getStatusBadge = (status: string) => {
//     const statusConfig: Record<string, { label: string; class: string }> = {
//       'generated': { label: 'Generated', class: 'status-success' },
//       'generating': { label: 'Generating', class: 'status-processing' },
//       'analyzing': { label: 'Analyzing', class: 'status-processing' },
//       'error': { label: 'Error', class: 'status-error' },
//       'pending': { label: 'Pending', class: 'status-pending' }
//     };
//     return statusConfig[status] || { label: status, class: 'status-pending' };
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffMs = now.getTime() - date.getTime();
//     const diffMins = Math.floor(diffMs / 60000);
//     const diffHours = Math.floor(diffMs / 3600000);
//     const diffDays = Math.floor(diffMs / 86400000);

//     if (diffMins < 1) return 'Just now';
//     if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
//     if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
//     if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
//     return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined });
//   };

//   const filteredRuns = runs;

//   if (loading) {
//     return (
//       <div className="jmeter-page">
//         <div className="loading-container">
//           <div className="spinner"></div>
//           <p>Loading test runs...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="jmeter-page">
//       {/* Main Content */}
//       <div className="page-content-wrapper">
//         {/* Page Header */}
//         <div className="page-header">
//           <div className="header-content">
//             <h1>JMeter Test Results</h1>
//           </div>
//         </div>
//         {/* Main Content Area */}
//         <div className="page-main-content">
//           {/* Upload Section — title + drop zone on one row */}
//           <div className="content-section jmeter-upload-section">
//             <div className="upload-inline-row">
//               <h2 className="upload-inline-title">Upload Test Results</h2>
//               <div className="upload-inline-body">
//                 <FileUpload
//                   onFilesUploaded={handleFilesUploaded}
//                   defaultCategory="jmeter"
//                   compact
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Progress Indicator */}
//           {progress && (
//             <div className="progress-banner">
//               <div className="progress-content">
//                 <span className="progress-icon">
//                   {progress.stage === 'analyzing' && '🔍'}
//                   {progress.stage === 'generating' && '⚙️'}
//                   {progress.stage === 'completed' && '✅'}
//                 </span>
//                 <div className="progress-text">
//                   <strong>{progress.message}</strong>
//                   {progress.progress && progress.progress.overall_progress !== undefined && (
//                     <span className="progress-percent"> - {progress.progress.overall_progress}%</span>
//                   )}
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Test Runs Table */}
//           <div className="content-section">
//             <div className="section-header">
//               <h2>Recent Test Runs</h2>
//             </div>

//             {filteredRuns.length === 0 ? (
//               <div className="empty-state">
//                 <div className="empty-icon">📊</div>
//                 <h3>No test runs found</h3>
//                 <p>Upload JMeter JTL or CSV files to get started</p>
//               </div>
//             ) : (
//               <div className="table-container">
//                 <table className="runs-table">
//                   <thead>
//                     <tr>
//                       <th>Run ID</th>
//                       <th>Base URL</th>
//                       <th>Files</th>
//                       <th>Samples</th>
//                       <th>Size</th>
//                       <th>Uploaded</th>
//                       <th>Status</th>
//                       <th>Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {filteredRuns.map(run => {
//                       const statusBadge = getStatusBadge(run.report_status);
//                       return (
//                         <tr key={run.run_id} className={expandedRuns.has(run.run_id) ? 'expanded' : ''}>
//                           <td className="run-id-cell">
//                             <div className="run-id-inner">
//                               <button
//                                 type="button"
//                                 className="expand-toggle"
//                                 onClick={() => toggleExpand(run.run_id)}
//                                 aria-expanded={expandedRuns.has(run.run_id)}
//                               >
//                                 {expandedRuns.has(run.run_id) ? '▼' : '▶'}
//                               </button>
//                               <span className="run-id">{run.run_id}</span>
//                             </div>
//                           </td>
//                           <td className="base-url-cell" title={run.base_url || undefined}>
//                             {run.base_url || '—'}
//                           </td>
//                           <td>{run.file_count}</td>
//                           <td>{run.total_records.toLocaleString()}</td>
//                           <td>{(run.total_size / 1024 / 1024).toFixed(2)} MB</td>
//                           <td>{formatDate(run.uploaded_at)}</td>
//                           <td>
//                             <span className={`status-badge ${statusBadge.class}`}>
//                               {statusBadge.label}
//                             </span>
//                           </td>
//                           <td>
//                             <div className="action-buttons">
//                               {run.report_status === 'generated' ? (
//                                 <>
//                                   <button 
//                                     onClick={() => handleViewReport(run, 'html')}
//                                     className="btn-link"
//                                     title="View HTML Report in new tab"
//                                   >
//                                     HTML
//                                   </button>
//                                   <button 
//                                     onClick={() => handleDownloadHtml(run)}
//                                     className="btn-link"
//                                     title="Download HTML Report"
//                                   >
//                                     Download
//                                   </button>
//                                   <button 
//                                     onClick={() => openTargetModal(run, true)}
//                                     className="btn-link"
//                                     title="Regenerate Report"
//                                   >
//                                     Regenerate
//                                   </button>
//                                 </>
//                               ) : (
//                                 <button
//                                   onClick={() => openTargetModal(run, false)}
//                                   disabled={run.report_status === 'analyzing' || run.report_status === 'generating'}
//                                   className="btn-link btn-primary-link"
//                                   title="Generate Report"
//                                 >
//                                   Generate
//                                 </button>
//                               )}
//                               <button 
//                                 onClick={() => handleDeleteRun(run.run_id)}
//                                 className="btn-link btn-danger-link"
//                                 title="Delete Run"
//                               >
//                                 Delete
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       );
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             )}

//             {/* Expanded File Details */}
//             {filteredRuns.map(run => 
//               expandedRuns.has(run.run_id) && (
//                 <div key={`details-${run.run_id}`} className="expanded-details">
//                   <div className="details-header">
//                     <h3>Files in Run: {run.run_id}</h3>
//                   </div>
//                   <table className="files-table">
//                     <thead>
//                       <tr>
//                         <th>Filename</th>
//                         <th>Category</th>
//                         <th>Size</th>
//                         <th>Records</th>
//                         <th>Status</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {run.files.map(file => (
//                         <tr key={file.file_id}>
//                           <td className="file-name">{file.filename}</td>
//                           <td><span className="category-tag">{file.category}</span></td>
//                           <td>{(file.file_size / 1024).toFixed(2)} KB</td>
//                           <td>{file.record_count.toLocaleString()}</td>
//                           <td>
//                             <span className={`status-badge ${getStatusBadge(file.report_status).class}`}>
//                               {getStatusBadge(file.report_status).label}
//                             </span>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Target Values Modal */}
//       <TargetValuesModal
//         isOpen={targetModalOpen}
//         runId={targetModalRun?.run_id ?? ''}
//         runLabel={targetModalRun?.run_id}
//         onClose={() => { setTargetModalOpen(false); setTargetModalRun(null); }}
//         onConfirm={handleTargetsConfirmed}
//       />

//       {/* Modal */}
//       {modalOpen && modalContent && (
//         <div className="modal-overlay" onClick={closeModal}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <div className="modal-header">
//               <h3>{modalContent.filename}</h3>
//               <button onClick={closeModal} className="modal-close">×</button>
//             </div>
//             <div className="modal-body">
//               {modalContent.type === 'html' && modalContent.content && (
//                 <iframe
//                   srcDoc={modalContent.content}
//                   style={{ width: '100%', height: '80vh', border: 'none' }}
//                   title={modalContent.filename}
//                 />
//               )}
//               {(modalContent.type === 'pdf' || modalContent.type === 'ppt') && modalContent.url && (
//                 <iframe
//                   src={modalContent.url}
//                   style={{ width: '100%', height: '80vh', border: 'none' }}
//                   title={modalContent.filename}
//                 />
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default JMeterPage;


// import React, { useState, useEffect, useRef } from "react";
// import {
//   Alert,
//   Button,
//   Card,
//   Empty,
//   Modal,
//   Popconfirm,
//   Progress,
//   Space,
//   Spin,
//   Table,
//   Tag,
//   Typography,
//   message,
//   Tooltip,
//   Input,
// } from "antd";

// import type { ColumnsType } from "antd/es/table";

// import {
//   DeleteOutlined,
//   DownloadOutlined,
//   EyeOutlined,
//   FileTextOutlined,
//   ReloadOutlined,
//   ThunderboltOutlined,
//   InboxOutlined,
//   PlayCircleOutlined,
//   BarChartOutlined,
// } from "@ant-design/icons";

// import FileUpload from "../ai-analysis-reports-common/file-upload";
// import TargetValuesModal from "../ai-analysis-reports-common/target-values-modal";

// import {
//   listRuns,
//   RunInfo,
//   generateRunReport,
//   getRunReport,
//   deleteRun,
//   UploadedFile,
//   getReportProgress,
//   ReportProgress,
//   RunTargets,
//   regenerateReportFromDB,
// } from "../../../../../constants/analyzer-constant";

// import "./autoloadai-analysis-reports.css";
// import { reportStore } from "@/constants/constant";
// import { useRouter } from "next/navigation";
// import { AnyARecord } from "dns";
// import SavedComparisonTable from "./saved-comparison-table";
// import { useUIStore } from "@/store";

// const { Title, Text } = Typography;

// interface ProgressState {
//   runId: string;
//   stage: "analyzing" | "generating" | "completed";
//   message: string;
//   progress?: ReportProgress;
// }

// interface ModalContent {
//   type: "html" | "pdf" | "ppt";
//   content?: string;
//   url?: string;
//   filename: string;
// }

// const statusColorMap: Record<string, string> = {
//   generated: "success",
//   generating: "processing",
//   analyzing: "processing",
//   pending: "default",
//   error: "error",
// };

// const formatBytes = (bytes: number) => {
//   return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
// };

// const formatDate = (dateString: string) => {
//   const date = new Date(dateString);

//   const now = new Date();

//   const diffMs = now.getTime() - date.getTime();

//   const diffMins = Math.floor(diffMs / 60000);

//   const diffHours = Math.floor(diffMs / 3600000);

//   const diffDays = Math.floor(diffMs / 86400000);

//   if (diffMins < 1) return "Just now";

//   if (diffMins < 60) {
//     return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`;
//   }

//   if (diffHours < 24) {
//     return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
//   }

//   if (diffDays < 7) {
//     return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
//   }

//   return date.toLocaleDateString("en-US", {
//     month: "short",
//     day: "numeric",
//     year:
//       date.getFullYear() !== now.getFullYear()
//         ? "numeric"
//         : undefined,
//   });
// };

// const StatusTag: React.FC<{
//   status: string;
// }> = ({ status }) => {
//   const normalized =
//     status?.toLowerCase() || "default";

//   return (
//     <Tag className={`status-tag status-${normalized}`}>
//       <span className="status-dot" />
//       {status.toUpperCase()}
//     </Tag>
//   );
// };

// const JMeterPage: React.FC = () => {
//   const [runs, setRuns] = useState<RunInfo[]>([]);

//   const [loading, setLoading] = useState(true);

//   const [progress, setProgress] =
//     useState<ProgressState | null>(null);

//   const [modalOpen, setModalOpen] = useState(false);

//   const [modalContent, setModalContent] =
//     useState<ModalContent | null>(null);

//   const [targetModalOpen, setTargetModalOpen] =
//     useState(false);

//   const [targetModalRun, setTargetModalRun] =
//     useState<RunInfo | null>(null);

//   const [targetModalRegenerate, setTargetModalRegenerate] =
//     useState(false);

//   const progressPollInterval =
//     useRef<NodeJS.Timeout | null>(null);

//   const [selectedRuns, setSelectedRuns] =
//   useState<RunInfo[]>([]);

// const [compareModalOpen, setCompareModalOpen] =
//   useState(false);

// const [nameA, setNameA] = useState("Test A (Baseline)");

// const [nameB, setNameB] = useState("Test B");
// const [
//   savedReports,
//   setSavedReports,
// ] = useState([]);
// const { dashboardType } = useUIStore();
// const [
//   loadingSaved,
//   setLoadingSaved,
// ] = useState(false);

// const loadSavedReports =
//   async () => {
//     try {

//       setLoadingSaved(true);

//       const response =
//         await fetch(
//           "https://autoloadai.com:8087/api/jmeter/comparison-reports"
//         );

//       const data =
//         await response.json();

//       setSavedReports(
//         Array.isArray(data)
//           ? data
//           : data.reports || []
//       );

//     } catch (error) {

//       console.log(error);

//     } finally {

//       setLoadingSaved(false);

//     }
//   };

// useEffect(() => {

//   loadSavedReports();

// }, []);

// useEffect(() => {
//     loadRuns();
//   }, [dashboardType]);
//   useEffect(() => {
//     // loadRuns();

//     return () => {
//       if (progressPollInterval.current) {
//         clearInterval(progressPollInterval.current);
//       }
//     };
//   }, []);

//   const loadRuns = async () => {
//     setLoading(true);

//     try {
//       const result = await listRuns();

//       const targetCategory = dashboardType === 'client' ? 'ui_performance' : 'jmeter';

//       const filteredRuns = result.runs.filter((run) =>
//         run.categories.includes(targetCategory)
//       );

//       setRuns(filteredRuns);
//       // const jmeterRuns = result.runs.filter((run) =>
//       //   run.categories.includes("jmeter")
//       // );

//       // setRuns(jmeterRuns);
//     } catch (error) {
//       console.error(error);

//       message.error("Failed to load test runs");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleFilesUploaded = (
//     _files: UploadedFile[]
//   ) => {
//     message.success("Files uploaded successfully");

//     loadRuns();
//   };

//   const openTargetModal = (
//     run: RunInfo,
//     regenerate: boolean
//   ) => {

//     console.log("OPEN MODAL regenerate =", regenerate);

//     setTargetModalRun(run);

//     setTargetModalRegenerate(regenerate);

//     setTargetModalOpen(true);
//   };

//   const handleTargetsConfirmed = async (
//     _targets: RunTargets
//   ) => {
//      console.log("CONFIRM regenerate =", targetModalRegenerate);
//     if (!targetModalRun) return;

//     await doGenerateReport(
//       targetModalRun,
//       targetModalRegenerate
//     );

//     setTargetModalRun(null);
//   };

//   const doGenerateReport = async (
//     run: RunInfo,
//     regenerate = false
//   ) => {
//     console.log("DO GENERATE regenerate =", regenerate);
//     try {
//       setProgress({
//         runId: run.run_id,
//         stage: regenerate
//           ? "generating"
//           : "analyzing",
//         message: regenerate
//           ? "Regenerating reports..."
//           : "Analyzing reports...",
//       });

//       if (!regenerate) {
//         setRuns((prev) =>
//           prev.map((r) =>
//             r.run_id === run.run_id
//               ? {
//                   ...r,
//                   report_status: "analyzing",
//                 }
//               : r
//           )
//         );
//       }

//       const pollProgress = async () => {
//         try {
//           const progressData =
//             await getReportProgress(run.run_id);

//           if (
//             progressData &&
//             progressData.status === "in_progress"
//           ) {
//             setProgress({
//               runId: run.run_id,
//               stage:
//                 progressData.current_task ===
//                 "html_generation"
//                   ? "generating"
//                   : "analyzing",
//               message:
//                 progressData.message || "Processing...",
//               progress: progressData,
//             });
//           } else if (
//             progressData &&
//             progressData.status === "completed"
//           ) {
//             setProgress({
//               runId: run.run_id,
//               stage: "completed",
//               message:
//                 "Report generation completed successfully",
//               progress: progressData,
//             });

//             if (progressPollInterval.current) {
//               clearInterval(progressPollInterval.current);
//             }

//             loadRuns();

//             setTimeout(() => {
//               setProgress(null);
//             }, 3000);
//           } else if (
//             progressData &&
//             progressData.status === "failed"
//           ) {
//             setProgress({
//               runId: run.run_id,
//               stage: "completed",
//               message:
//                 progressData.message ||
//                 "Report generation failed",
//               progress: progressData,
//             });

//             if (progressPollInterval.current) {
//               clearInterval(progressPollInterval.current);
//             }

//             loadRuns();
//           }
//         } catch (error) {
//           console.error(error);
//         }
//       };

//       if (progressPollInterval.current) {
//         clearInterval(progressPollInterval.current);
//       }

//       progressPollInterval.current = setInterval(
//         pollProgress,
//         2000
//       );

//       // await generateRunReport(
//       //   run.run_id,
//       //   regenerate,
//       //   run.total_size,
//       //   run.total_records
//       // );
//       const reportType = dashboardType === 'client' ? 'bot' : 'autometer';
//       if (regenerate) {
//  console.log("Calling NEW API");
//   await regenerateReportFromDB(
//     run.run_id,
//     reportType,
//     "html"
//   );
// } else {

//      console.log("Calling OLD API");
//   await generateRunReport(
//     run.run_id,
//     regenerate,
//     run.total_size,
//     run.total_records
//   );
// }

//       await pollProgress();
//     } catch (error: any) {
//       console.error(error);

//       message.error(
//         error?.response?.data?.detail ||
//           "Failed to generate report"
//       );

//       if (progressPollInterval.current) {
//         clearInterval(progressPollInterval.current);
//       }

//       setProgress(null);

//       loadRuns();
//     }
//   };

//   const handleViewReport = async (
//     run: RunInfo,
//     type: "html" | "pdf" | "ppt"
//   ) => {
//     try {
//       const report = await getRunReport(
//         run.run_id,
//         type
//       );

//       if (type === "html" && typeof report === "string") {
//         const blob = new Blob([report], {
//           type: "text/html",
//         });

//         const url = URL.createObjectURL(blob);

//         window.open(
//           url,
//           "_blank",
//           "noopener,noreferrer"
//         );

//         setTimeout(() => {
//           URL.revokeObjectURL(url);
//         }, 1000);

//         return;
//       }

//       const blob = new Blob([report as Blob], {
//         type:
//           type === "pdf"
//             ? "application/pdf"
//             : "application/vnd.openxmlformats-officedocument.presentationml.presentation",
//       });

//       const url = URL.createObjectURL(blob);

//       setModalContent({
//         type,
//         url,
//         filename: `${run.run_id}_report.${
//           type === "pdf" ? "pdf" : "pptx"
//         }`,
//       });

//       setModalOpen(true);
//     } catch (error: any) {
//       console.error(error);

//       message.error(
//         error?.response?.data?.detail ||
//           "Failed to load report"
//       );
//     }
//   };

//   const handleDownloadHtml = async (
//     run: RunInfo
//   ) => {
//     try {
//       const report = await getRunReport(
//         run.run_id,
//         "html"
//       );

//       if (typeof report !== "string") return;

//       const blob = new Blob([report], {
//         type: "text/html",
//       });

//       const url = URL.createObjectURL(blob);

//       const link = document.createElement("a");

//       link.href = url;

//       link.download = `${run.run_id}_report.html`;

//       link.click();

//       URL.revokeObjectURL(url);
//     } catch (error: any) {
//       console.error(error);

//       message.error(
//         error?.response?.data?.detail ||
//           "Failed to download report"
//       );
//     }
//   };

//   const handleDeleteRun = async (
//     runId: string
//   ) => {
//     try {
//       await deleteRun(runId);

//       message.success(
//         "Run deleted successfully"
//       );

//       loadRuns();
//     } catch (error: any) {
//       console.error(error);

//       message.error(
//         error?.response?.data?.detail ||
//           "Failed to delete run"
//       );
//     }
//   };

//   const closeModal = () => {
//     setModalOpen(false);

//     if (modalContent?.url) {
//       URL.revokeObjectURL(modalContent.url);
//     }

//     setModalContent(null);
//   };

//   const expandedRowRender = (run: RunInfo) => {
//     const fileColumns: ColumnsType<any> = [
//       {
//         title: "Filename",
//         dataIndex: "filename",
//         key: "filename",
//       },
//       {
//         title: "Category",
//         dataIndex: "category",
//         key: "category",
//         render: (value: string) => (
//           <Tag color="blue">{value}</Tag>
//         ),
//       },
//       {
//         title: "Size",
//         dataIndex: "file_size",
//         key: "file_size",
//         render: (value: number) =>
//           `${(value / 1024).toFixed(2)} KB`,
//       },
//       {
//         title: "Records",
//         dataIndex: "record_count",
//         key: "record_count",
//         render: (value: number) =>
//           value.toLocaleString(),
//       },
//       {
//         title: "Status",
//         dataIndex: "report_status",
//         key: "report_status",
//         render: (status: string) => (
//           <StatusTag status={status} />
//         ),
//       },
//     ];

//     return (
//       <Table
//         rowKey="file_id"
//         columns={fileColumns}
//         dataSource={run.files}
//         pagination={false}
//         size="small"
//         className="nested-table"
//       />
//     );
//   };
//   const router = useRouter();
// const handleSummaryReport = (run: RunInfo) => {
//   reportStore.setRunId(run.run_id);

//   router.push("/dashboards/summary-reports");
// };

// const handleCompareRuns = async () => {
//   if (selectedRuns.length !== 2) {
//     message.error(
//       "Please select 2 runs"
//     );
//     return;
//   }

//   try {
//     const formData = new FormData();

//     // ✅ BODY DATA
//     formData.append(
//       "run_id_a",
//       selectedRuns[0].run_id
//     );

//     formData.append(
//       "run_id_b",
//       selectedRuns[1].run_id
//     );

//     formData.append(
//       "name_a",
//       nameA
//     );

//     formData.append(
//       "name_b",
//       nameB
//     );

//     const response = await fetch(
//       "https://autoloadai.com:8087/api/jmeter/compare-ab?response_format=json&persist=true",
//       {
//         method: "POST",

//         // ❌ DON'T ADD CONTENT-TYPE
//         // browser automatically set karega

//         body: formData,
//       }
//     );

//     if (!response.ok) {
//       throw new Error(
//         "Compare API failed"
//       );
//     }

//     const data =
//       await response.json();

//     console.log(
//       "COMPARE SUCCESS",
//       data
//     );

//     message.success(
//       "Comparison completed"
//     );

//     // ✅ TABLE REFRESH
//     await loadSavedReports();

//     // ✅ RESET
//     setCompareModalOpen(false);

//     setSelectedRuns([]);

//     setNameA("");

//     setNameB("");
//   } catch (error) {
//     console.error(error);

//     message.error(
//       "Failed to compare runs"
//     );
//   }
// };

// // ADD THIS ABOVE RETURN (before if(loading))
// const columns = [
//   {
//     title: 'Run ID',
//     dataIndex: 'run_id',
//     key: 'run_id',
//     render: (_: any, run: RunInfo) => (
//       <span className="run-id">{run.run_id}</span>
//     ),
//   },
//   {
//     title: 'Base URL',
//     dataIndex: 'base_url',
//     key: 'base_url',
//     ellipsis: true,
//     render: (value: string) => value || '—',
//   },
//   // {
//   //   title: 'Files',
//   //   dataIndex: 'file_count',
//   //   key: 'file_count',
//   //   width: 100,
//   // },
//   {
//     title: 'Samples',
//     dataIndex: 'total_records',
//     key: 'total_records',
//     render: (value: number) => value.toLocaleString(),
//   },
//   {
//     title: 'Size',
//     dataIndex: 'total_size',
//     key: 'total_size',
//     render: (value: number) =>
//       `${(value / 1024 / 1024).toFixed(2)} MB`,
//   },
//   {
//     title: 'Generated At',
//     dataIndex: 'uploaded_at',
//     key: 'uploaded_at',
//     render: (value: string) => formatIST(value),
//   },
//   {
//       title: "Status",
//       dataIndex: "report_status",
//       key: "report_status",
//       width: 160,
//       render: (status: string) => (
//         <StatusTag status={status} />
//       ),
//     },
//   {
//     title: 'Actions',
//     key: 'actions',
//     width: 300,
//     render: (_: any, run: RunInfo) => (
//   <Space
//     size={8}
//     style={{
//       padding: "6px 10px",
//       background: "#0D0F14",
//       border: "1px solid #1E2330",
//       borderRadius: "14px",
//     }}
//   >
//     {run.report_status === 'generated' ? (
//       <>
//         <Tooltip title="View HTML Report">
//           <Button
//             type="text"
//             icon={<EyeOutlined />}
//             onClick={() =>
//               handleViewReport(run, 'html')
//             }
//             className="action-btn view-btn"
//           />
//         </Tooltip>

//         <Tooltip title="View Summary">
//   <Button
//     type="text"
//     icon={<BarChartOutlined />}
//     onClick={() => handleSummaryReport(run)}
//     className="action-btn summary-btn"
//   />
// </Tooltip>

//         <Tooltip title="Download HTML Report">
//           <Button
//             type="text"
//             icon={<DownloadOutlined />}
//             onClick={() =>
//               handleDownloadHtml(run)
//             }
//             className="action-btn download-btn"
//           />
//         </Tooltip>

//         <Tooltip title="Regenerate Report">
//           <Button
//             type="text"
//             icon={<ReloadOutlined />}
//             onClick={() =>
//               openTargetModal(run, true)
//             }
//             className="action-btn regenerate-btn"
//           />
//         </Tooltip>
//       </>
//     ) : (
//       <Tooltip title="Generate Report">
//         <Button
//           type="text"
//           icon={<PlayCircleOutlined />}
//           onClick={() =>
//             openTargetModal(run, true)
//           }
//           disabled={
//             run.report_status ===
//               "analyzing" ||
//             run.report_status ===
//               "generating"
//           }
//           className="action-btn generate-btn"
//         />
//       </Tooltip>
//     )}

//     <Tooltip title="Delete Run">
//       <Button
//         danger
//         type="text"
//         icon={<DeleteOutlined />}
//         onClick={() =>
//           handleDeleteRun(run.run_id)
//         }
//         className="action-btn delete-btn"
//       />
//     </Tooltip>
//   </Space>
// )
//   },
// ];

//   return (
//     <div className="jmeter-page">
//       <Space
//         direction="vertical"
//         size={24}
//         style={{ width: "100%" }}
//       >
//         {/* HEADER */}
// <div className="jmeter-header-wrapper" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}> 
//         <Card className="jmeter-header-card">
//   <div className="jmeter-header">
//     <div className="jmeter-left">
//       <Title level={2} className="jmeter-title">
//         Autoload Test Results
//       </Title>

//       <Text className="jmeter-subtitle">
//         Manage and generate JMeter reports
//       </Text>
//     </div>

//     <div className="jmeter-stats">
//       <div className="stat-item">
//         <span className="stat-label">
//           Total Runs
//         </span>
//         <div className="auto-stats-data-section" style={{ display: "flex", alignItems: "center"}}>
//         <h2>{runs.length}</h2>
//           <span className="dot total-dot"></span>
//           </div>
//          <span className="stat-label-footer">+4 this week</span>
//       </div>

//       <div className="stat-divider" />

//       <div className="stat-item">
//         <span className="stat-label">
//           Generated
//         </span>
//         <div className="auto-stats-data-section" style={{ display: "flex", alignItems: "center"}}>
//         <h2>
//           {
//             runs.filter(
//               (r) =>
//                 r.report_status ===
//                 "generated"
//             ).length
//           }
//         </h2>
//        <span className="dot generated-dot"></span>
//        </div>
//         <span className="stat-label-footer">
//   {runs.length > 0
//     ? `${Math.round(
//         (runs.filter(
//           (r) =>
//             r.report_status === "generated"
//         ).length /
//           runs.length) *
//           100
//       )}%`
//     : "0%"}
// </span>
//       </div>

//       <div className="stat-divider" />

//       <div className="stat-item">
//         <span className="stat-label">
//           Pending
//         </span>
//         <div className="auto-stats-data-section" style={{display: "flex", alignItems: "center"}}>
//         <h2>
//           {
//             runs.filter(
//               (r) =>
//                 r.report_status ===
//                 "pending"
//             ).length
//           }
//         </h2>
//        <span className="dot pending-dot"></span>
//        </div>
//         <span className="stat-label-footer">In Queue</span>
//       </div>
//     </div>

//     <div className="jmeter-header-badge">
//       <ThunderboltOutlined />
//       <span>{runs.length} Runs</span>
//     </div>
//   </div>
// </Card>

// </div>
//         {/* PROGRESS */}

//         {progress && (
//           <Alert
//             className="jmeter-progress-alert"
//             showIcon
//             type={
//               progress.stage === "completed"
//                 ? "success"
//                 : "info"
//             }
//             message={progress.message}
//             description={
//               progress.progress
//                 ?.overall_progress !==
//               undefined ? (
//                 <Progress
//                   percent={
//                     progress.progress
//                       .overall_progress
//                   }
//                   strokeColor="#1677ff"
//                 />
//               ) : null
//             }
//           />
//         )}

//         {/* TABLE */}

//         <Card className="jmeter-table-card">
//           <div className="jmeter-table-header">
//             <div>
//               <Title
//                 level={4}
//                 className="jmeter-section-title"
//               >
//                 Recent Test Runs
//               </Title>

//               <Text className="jmeter-section-subtitle">
//                 Uploaded executions and
//                 generated reports
//               </Text>
//             </div>
//           </div>

//           {loading ? (
//             <div className="jmeter-loader">
//               <Spin size="large" />
//             </div>
//           ) : runs.length === 0 ? (
//             <div className="jmeter-empty">
//               <Empty
//                 description="No JMeter test runs found"
//                 image={
//                   Empty.PRESENTED_IMAGE_SIMPLE
//                 }
//               />
//             </div>
//           ) : (
//             <Table
//               className="jmeter-table"
//               rowKey="run_id"
//               columns={columns}
//               dataSource={runs}
//               rowSelection={{
//   type: "checkbox",

//   onChange: (
//     selectedRowKeys,
//     selectedRows
//   ) => {
//     if (selectedRows.length > 2) {
//       message.warning(
//         "Only 2 runs can be selected"
//       );
//       return;
//     }

//     setSelectedRuns(
//       selectedRows as RunInfo[]
//     );

//     // auto open modal when 2 selected
//     if (selectedRows.length === 2) {
//       setCompareModalOpen(true);
//     }
//   },
// }}
//               expandable={{
//                 expandedRowRender,
//               }}
//               // scroll={{ x: 1300 }}
//               pagination={{pageSize: 6}}
//                scroll={{y: "calc(100vh - 410px)"}}
//               bordered
//               sticky
//             />
//           )}
//          <div>

//     <h2 style={{ marginTop: "24px", marginBottom: "8px", fontSize: "18px", fontWeight: 500 , color: "#fff"}}>
//      Comparison Reports
//     </h2>
//     <p style={{ marginBottom: "5px", color: "#aaa" }}>
//       View and manage previously saved comparison reports.
//     </p>

//     <SavedComparisonTable
//   savedReports={savedReports}
//   loading={loadingSaved}
//   refreshReports={loadSavedReports}
// />

//   </div>
//         </Card>
//       </Space>

//       {/* TARGET MODAL */}

//       <TargetValuesModal
//       mode="run"
//         isOpen={targetModalOpen}
//         runId={targetModalRun?.run_id ?? ""}
//         runLabel={targetModalRun?.run_id}
//         onClose={() => {
//           setTargetModalOpen(false);

//           setTargetModalRun(null);
//         }}
//         onConfirm={handleTargetsConfirmed}
//       />

//       {/* REPORT MODAL */}

//       <Modal
//         open={modalOpen}
//         title={modalContent?.filename}
//         footer={null}
//         onCancel={closeModal}
//         width="92%"
//         style={{ top: 20 }}
//         destroyOnClose
//         className="jmeter-report-modal"
//       >
//         {modalContent?.url && (
//           <iframe
//             src={modalContent.url}
//             title={modalContent.filename}
//             style={{
//               width: "100%",
//               height: "80vh",
//               border: "none",
//               borderRadius: "14px",
//             }}
//           />
//         )}
//       </Modal>

//       {/* COMPARE MODAL */}
//       <Modal
//   open={compareModalOpen}
//   title="Compare A/B Runs"
//   onCancel={() =>
//     setCompareModalOpen(false)
//   }
//   onOk={handleCompareRuns}
//   okText="Compare"
// >
//   <div
//     style={{
//       display: "flex",
//       flexDirection: "column",
//       gap: 16,
//     }}
//   >
//     <div>
//       <p>
//         Run A:{" "}
//         {
//           selectedRuns[0]
//             ?.run_id
//         }
//       </p>

//       <Input
//         placeholder="Enter Name A"
//         value={nameA}
//         onChange={(e) =>
//           setNameA(
//             e.target.value
//           )
//         }
//       />
//     </div>

//     <div>
//       <p>
//         Run B:{" "}
//         {
//           selectedRuns[1]
//             ?.run_id
//         }
//       </p>

//       <Input
//         placeholder="Enter Name B"
//         value={nameB}
//         onChange={(e) =>
//           setNameB(
//             e.target.value
//           )
//         }
//       />
//     </div>
//   </div>
// </Modal>
//     </div>
//   );
// };
// export const formatIST = (date:any) => {
//   if (!date) return "-";

//   return new Date(date).toLocaleString("en-IN", {
//     timeZone: "Asia/Kolkata",
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//     second: "2-digit"
//   });
// };
// export default JMeterPage;


import React, { useState, useEffect, useRef } from "react";
import {
  Alert,
  Button,
  Card,
  Empty,
  Modal,
  Progress,
  Space,
  Spin,
  Table,
  Tag,
  Typography,
  message,
  Tooltip,
  Input,
} from "antd";

import type { ColumnsType } from "antd/es/table";

import {
  DeleteOutlined,
  DownloadOutlined,
  EyeOutlined,
  ReloadOutlined,
  ThunderboltOutlined,
  PlayCircleOutlined,
  BarChartOutlined,
} from "@ant-design/icons";

import TargetValuesModal from "../ai-analysis-reports-common/target-values-modal";

import {
  listRuns,
  RunInfo,
  generateRunReport,
  getRunReport,
  deleteRun,
  getReportProgress,
  ReportProgress,
  RunTargets,
  regenerateReportFromDB,
} from "../../../../../constants/analyzer-constant";

import "./autoloadai-analysis-reports.css";
import { reportStore } from "@/constants/constant";
import { useRouter } from "next/navigation";
import SavedComparisonTable from "./saved-comparison-table";
import { useUIStore } from "@/store";

const { Title, Text } = Typography;

interface ProgressState {
  runId: string;
  stage: "analyzing" | "generating" | "completed";
  message: string;
  progress?: ReportProgress;
}

interface ModalContent {
  type: "html" | "pdf" | "ppt";
  content?: string;
  url?: string;
  filename: string;
}

const StatusTag: React.FC<{ status: string }> = ({ status }) => {
  const normalized = status?.toLowerCase() || "default";

  return (
    <Tag className={`status-tag status-${normalized}`}>
      <span className="status-dot" />
      {status.toUpperCase()}
    </Tag>
  );
};

const JMeterPage: React.FC = () => {
  const [runs, setRuns] = useState<RunInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<ModalContent | null>(null);
  const [targetModalOpen, setTargetModalOpen] = useState(false);
  const [targetModalRun, setTargetModalRun] = useState<RunInfo | null>(null);
  const [targetModalRegenerate, setTargetModalRegenerate] = useState(false);

  const progressPollInterval = useRef<NodeJS.Timeout | null>(null);

  const [selectedRuns, setSelectedRuns] = useState<RunInfo[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [nameA, setNameA] = useState("Test A (Baseline)");
  const [nameB, setNameB] = useState("Test B");

  const [savedReports, setSavedReports] = useState([]);
  const { dashboardType } = useUIStore();
  const [loadingSaved, setLoadingSaved] = useState(false);

  const loadSavedReports = async () => {
    try {
      setLoadingSaved(true);
      const response = await fetch(
        "https://autoloadai.com:8087/api/jmeter/comparison-reports"
      );
      const data = await response.json();
      setSavedReports(Array.isArray(data) ? data : data.reports || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingSaved(false);
    }
  };

  useEffect(() => {
    loadSavedReports();
  }, []);

  useEffect(() => {
    loadRuns();
  }, [dashboardType]);

  useEffect(() => {
    return () => {
      if (progressPollInterval.current) {
        clearInterval(progressPollInterval.current);
      }
    };
  }, []);

  const loadRuns = async () => {
    setLoading(true);
    try {
      const result = await listRuns();
      const targetCategory =
        dashboardType === "client" ? "ui_performance" : "jmeter";
      const filteredRuns = result.runs.filter((run) =>
        run.categories.includes(targetCategory)
      );
      setRuns(filteredRuns);
    } catch (error) {
      console.error(error);
      message.error("Failed to load test runs");
    } finally {
      setLoading(false);
    }
  };

  const openTargetModal = (run: RunInfo, regenerate: boolean) => {
    setTargetModalRun(run);
    setTargetModalRegenerate(regenerate);
    setTargetModalOpen(true);
  };

  const handleTargetsConfirmed = async (_targets: RunTargets) => {
    if (!targetModalRun) return;

    await doGenerateReport(targetModalRun, targetModalRegenerate);
    setTargetModalRun(null);
  };

  const doGenerateReport = async (run: RunInfo, regenerate = false) => {
    try {
      setProgress({
        runId: run.run_id,
        stage: regenerate ? "generating" : "analyzing",
        message: regenerate
          ? "Regenerating reports..."
          : "Analyzing reports...",
      });

      if (!regenerate) {
        setRuns((prev) =>
          prev.map((r) =>
            r.run_id === run.run_id
              ? {
                  ...r,
                  report_status: "analyzing",
                }
              : r
          )
        );
      }

      const pollProgress = async () => {
        try {
          const progressData = await getReportProgress(run.run_id);

          if (progressData && progressData.status === "in_progress") {
            setProgress({
              runId: run.run_id,
              stage:
                progressData.current_task === "html_generation"
                  ? "generating"
                  : "analyzing",
              message: progressData.message || "Processing...",
              progress: progressData,
            });
          } else if (progressData && progressData.status === "completed") {
            setProgress({
              runId: run.run_id,
              stage: "completed",
              message: "Report generation completed successfully",
              progress: progressData,
            });

            if (progressPollInterval.current) {
              clearInterval(progressPollInterval.current);
            }

            loadRuns();

            setTimeout(() => {
              setProgress(null);
            }, 3000);
          } else if (progressData && progressData.status === "failed") {
            setProgress({
              runId: run.run_id,
              stage: "completed",
              message: progressData.message || "Report generation failed",
              progress: progressData,
            });

            if (progressPollInterval.current) {
              clearInterval(progressPollInterval.current);
            }
          }
        } catch (error) {
          console.error(error);
        }
      };

      if (progressPollInterval.current) {
        clearInterval(progressPollInterval.current);
      }

      progressPollInterval.current = setInterval(pollProgress, 2000);

      const reportType = dashboardType === "client" ? "bot" : "autometer";
      if (regenerate) {
        await regenerateReportFromDB(run.run_id, reportType, "html");
      } else {
        await generateRunReport(
          run.run_id,
          regenerate,
          run.total_size,
          run.total_records
        );
      }

      await pollProgress();
    } catch (error: any) {
      console.error(error);
      message.error(
        error?.response?.data?.detail || "Failed to generate report"
      );

      if (progressPollInterval.current) {
        clearInterval(progressPollInterval.current);
      }

      setProgress(null);
      loadRuns();
    }
  };

  const handleViewReport = async (
    run: RunInfo,
    type: "html" | "pdf" | "ppt"
  ) => {
    try {
      const report = await getRunReport(run.run_id, type);

      if (type === "html" && typeof report === "string") {
        const blob = new Blob([report], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank", "noopener,noreferrer");
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        return;
      }

      const blob = new Blob([report as Blob], {
        type:
          type === "pdf"
            ? "application/pdf"
            : "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      });

      const url = URL.createObjectURL(blob);

      setModalContent({
        type,
        url,
        filename: `${run.run_id}_report.${type === "pdf" ? "pdf" : "pptx"}`,
      });

      setModalOpen(true);
    } catch (error: any) {
      console.error(error);
      message.error(error?.response?.data?.detail || "Failed to load report");
    }
  };

  const handleDownloadHtml = async (run: RunInfo) => {
    try {
      const report = await getRunReport(run.run_id, "html");
      if (typeof report !== "string") return;

      const blob = new Blob([report], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${run.run_id}_report.html`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error: any) {
      console.error(error);
      message.error(
        error?.response?.data?.detail || "Failed to download report"
      );
    }
  };

  const handleDeleteRun = async (runId: string) => {
    try {
      await deleteRun(runId);
      message.success("Run deleted successfully");
      loadRuns();
    } catch (error: any) {
      console.error(error);
      message.error(error?.response?.data?.detail || "Failed to delete run");
    }
  };

  const closeModal = () => {
    setModalOpen(false);
    if (modalContent?.url) {
      URL.revokeObjectURL(modalContent.url);
    }
    setModalContent(null);
  };

  const expandedRowRender = (run: RunInfo) => {
    const fileColumns: ColumnsType<any> = [
      {
        title: "Filename",
        dataIndex: "filename",
        key: "filename",
      },
      {
        title: "Category",
        dataIndex: "category",
        key: "category",
        render: (value: string) => <Tag color="blue">{value}</Tag>,
      },
      {
        title: "Size",
        dataIndex: "file_size",
        key: "file_size",
        render: (value: number) => `${(value / 1024).toFixed(2)} KB`,
      },
      {
        title: "Records",
        dataIndex: "record_count",
        key: "record_count",
        render: (value: number) => value.toLocaleString(),
      },
      {
        title: "Status",
        dataIndex: "report_status",
        key: "report_status",
        render: (status: string) => <StatusTag status={status} />,
      },
    ];

    return (
      <Table
        rowKey="file_id"
        columns={fileColumns}
        dataSource={run.files}
        pagination={false}
        size="small"
        className="nested-table"
      />
    );
  };

  const router = useRouter();
  const handleSummaryReport = (run: RunInfo) => {
    reportStore.setRunId(run.run_id);
    router.push("/dashboards/summary-reports");
  };

  const handleCompareRuns = async () => {
    if (selectedRuns.length !== 2) {
      message.error("Please select 2 runs");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("run_id_a", selectedRuns[0].run_id);
      formData.append("run_id_b", selectedRuns[1].run_id);
      formData.append("name_a", nameA);
      formData.append("name_b", nameB);

      const response = await fetch(
        "https://autoloadai.com:8087/api/jmeter/compare-ab?response_format=json&persist=true",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Compare API failed");
      }

      message.success("Comparison completed");

      await loadSavedReports();
      setCompareModalOpen(false);
      setSelectedRuns([]);
      setNameA("Test A (Baseline)");
      setNameB("Test B");
    } catch (error) {
      console.error(error);
      message.error("Failed to compare runs");
    }
  };

  const columns = [
    {
      title: "Run ID",
      dataIndex: "run_id",
      key: "run_id",
      render: (_: any, run: RunInfo) => (
        <span className="run-id font-medium">{run.run_id}</span>
      ),
    },
    {
      title: "Base URL",
      dataIndex: "base_url",
      key: "base_url",
      ellipsis: true,
      render: (value: string) => value || "—",
    },
    {
      title: "Samples",
      dataIndex: "total_records",
      key: "total_records",
      render: (value: number) => value.toLocaleString(),
    },
    {
      title: "Size",
      dataIndex: "total_size",
      key: "total_size",
      render: (value: number) => `${(value / 1024 / 1024).toFixed(2)} MB`,
    },
    {
      title: "Generated At",
      dataIndex: "uploaded_at",
      key: "uploaded_at",
      render: (value: string) => formatIST(value),
    },
    {
      title: "Status",
      dataIndex: "report_status",
      key: "report_status",
      width: 120,
      render: (status: string) => <StatusTag status={status} />,
    },
    {
      title: "Actions",
      key: "actions",
      width: 210,
      render: (_: any, run: RunInfo) => (
        <Space size={4} className="action-buttons-group">
          {run.report_status === "generated" ? (
            <>
              <Tooltip title="View HTML Report">
                <Button
                  type="text"
                  size="small"
                  icon={<EyeOutlined />}
                  onClick={() => handleViewReport(run, "html")}
                  className="action-btn view-btn"
                />
              </Tooltip>

              <Tooltip title="View Summary">
                <Button
                  type="text"
                  size="small"
                  icon={<BarChartOutlined />}
                  onClick={() => handleSummaryReport(run)}
                  className="action-btn summary-btn"
                />
              </Tooltip>

              <Tooltip title="Download HTML Report">
                <Button
                  type="text"
                  size="small"
                  icon={<DownloadOutlined />}
                  onClick={() => handleDownloadHtml(run)}
                  className="action-btn download-btn"
                />
              </Tooltip>

              <Tooltip title="Regenerate Report">
                <Button
                  type="text"
                  size="small"
                  icon={<ReloadOutlined />}
                  onClick={() => openTargetModal(run, true)}
                  className="action-btn regenerate-btn"
                />
              </Tooltip>
            </>
          ) : (
            <Tooltip title="Generate Report">
              <Button
                type="text"
                size="small"
                icon={<PlayCircleOutlined />}
                onClick={() => openTargetModal(run, true)}
                disabled={
                  run.report_status === "analyzing" ||
                  run.report_status === "generating"
                }
                className="action-btn generate-btn"
              />
            </Tooltip>
          )}

          <Tooltip title="Delete Run">
            <Button
              danger
              type="text"
              size="small"
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteRun(run.run_id)}
              className="action-btn delete-btn"
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div className="jmeter-page">
      <Space direction="vertical" size={10} className="jmeter-full-width">
        {/* GLASSMORPHISM GRADIENT HEADER */}
        <div className="jmeter-header-wrapper">
          <Card className="jmeter-header-card">
            <div className="jmeter-header">
              <div className="jmeter-left">
                <Title level={4} className="jmeter-title">
                  Autoload Test Results
                </Title>
                <Text className="jmeter-subtitle">
                  Manage and generate performance execution reports
                </Text>
              </div>

              {/* COMPACT STATS */}
              <div className="jmeter-stats">
                <div className="stat-item">
                  <span className="stat-label">Total Runs</span>
                  <div className="auto-stats-data-section">
                    <h3 className="stat-number">{runs.length}</h3>
                    <span className="dot total-dot" />
                  </div>
                </div>

                <div className="stat-divider" />

                <div className="stat-item">
                  <span className="stat-label">Generated</span>
                  <div className="auto-stats-data-section">
                    <h3 className="stat-number">
                      {
                        runs.filter((r) => r.report_status === "generated")
                          .length
                      }
                    </h3>
                    <span className="dot generated-dot" />
                  </div>
                </div>

                <div className="stat-divider" />

                <div className="stat-item">
                  <span className="stat-label">Pending</span>
                  <div className="auto-stats-data-section">
                    <h3 className="stat-number">
                      {
                        runs.filter((r) => r.report_status === "pending")
                          .length
                      }
                    </h3>
                    <span className="dot pending-dot" />
                  </div>
                </div>
              </div>

              <div className="jmeter-header-badge">
                <ThunderboltOutlined className="badge-icon-pulse" />
                <span>{runs.length} Runs</span>
              </div>
            </div>
          </Card>
        </div>

        {/* PROGRESS ALERT */}
        {progress && (
          <Alert
            className="jmeter-progress-alert"
            showIcon
            type={progress.stage === "completed" ? "success" : "info"}
            message={progress.message}
            description={
              progress.progress?.overall_progress !== undefined ? (
                <Progress
                  percent={progress.progress.overall_progress}
                  strokeColor="var(--db-accent, #1677ff)"
                  size="small"
                />
              ) : null
            }
          />
        )}

        {/* COMPACT BOTH-TABLE CONTAINER CARD */}
        <Card className="jmeter-table-card">
          {/* TABLE 1: RECENT RUNS */}
          <div className="jmeter-table-header">
            <div>
              <Title level={5} className="jmeter-section-title">
                Recent Test Runs
              </Title>
            </div>
          </div>

          {loading ? (
            <div className="jmeter-loader">
              <Spin size="small" />
            </div>
          ) : runs.length === 0 ? (
            <div className="jmeter-empty">
              <Empty
                description="No JMeter test runs found"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            </div>
          ) : (
            <Table
              className="jmeter-table"
              rowKey="run_id"
              columns={columns}
              dataSource={runs}
              size="small"
              rowSelection={{
                type: "checkbox",
                columnWidth: 36,
                onChange: (_selectedRowKeys, selectedRows) => {
                  if (selectedRows.length > 2) {
                    message.warning("Only 2 runs can be selected");
                    return;
                  }
                  setSelectedRuns(selectedRows as RunInfo[]);
                  if (selectedRows.length === 2) {
                    setCompareModalOpen(true);
                  }
                },
              }}
              expandable={{
                expandedRowRender,
                columnWidth: 36,
                expandRowByClick: false,
              }}
              pagination={{
                pageSize: 3,
                size: "small",
                showSizeChanger: false,
              }}
              scroll={{ y: 160 }}
              bordered={false}
            />
          )}

          {/* TABLE 2: SAVED COMPARISON REPORTS */}
          <div className="comparison-reports-section">
            <div className="jmeter-table-header">
              <Title level={5} className="comparison-section-title">
                Comparison Reports
              </Title>
            </div>

            <SavedComparisonTable
              savedReports={savedReports}
              loading={loadingSaved}
              refreshReports={loadSavedReports}
            />
          </div>
        </Card>
      </Space>

      {/* TARGET MODAL */}
      <TargetValuesModal
        mode="run"
        isOpen={targetModalOpen}
        runId={targetModalRun?.run_id ?? ""}
        runLabel={targetModalRun?.run_id}
        onClose={() => {
          setTargetModalOpen(false);
          setTargetModalRun(null);
        }}
        onConfirm={handleTargetsConfirmed}
      />

      {/* REPORT PREVIEW MODAL */}
      <Modal
        open={modalOpen}
        title={modalContent?.filename}
        footer={null}
        onCancel={closeModal}
        width="92%"
        style={{ top: 20 }}
        destroyOnClose
        className="jmeter-report-modal"
      >
        {modalContent?.url && (
          <iframe
            src={modalContent.url}
            title={modalContent.filename}
            className="report-modal-iframe"
          />
        )}
      </Modal>

      {/* COMPARE MODAL */}
      <Modal
        open={compareModalOpen}
        title="Compare A/B Runs"
        onCancel={() => setCompareModalOpen(false)}
        onOk={handleCompareRuns}
        okText="Compare"
      >
        <div className="compare-modal-content">
          <div>
            <p className="compare-modal-label">
              Run A: {selectedRuns[0]?.run_id}
            </p>
            <Input
              placeholder="Enter Name A"
              value={nameA}
              onChange={(e) => setNameA(e.target.value)}
            />
          </div>
          <div>
            <p className="compare-modal-label">
              Run B: {selectedRuns[1]?.run_id}
            </p>
            <Input
              placeholder="Enter Name B"
              value={nameB}
              onChange={(e) => setNameB(e.target.value)}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export const formatIST = (date: any) => {
  if (!date) return "-";
  return new Date(date).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

export default JMeterPage;