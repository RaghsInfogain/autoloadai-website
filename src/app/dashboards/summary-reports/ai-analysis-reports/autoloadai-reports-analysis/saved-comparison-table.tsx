// import React from "react";
// import {
//   Table,
//   Button,
//   Tag,
//   Space,
//   message,
//   Popconfirm,
//   Tooltip,
// } from "antd";
// import {
//   EyeOutlined,
//   DownloadOutlined,
//   ReloadOutlined,
//   DeleteOutlined,
// } from "@ant-design/icons";
// import "./saved-comparison-table.css";

// interface SavedReport {
//   comparison_report_id: string;
//   generated_at: string;
//   name_a: string;
//   run_id_a: string;
//   name_b: string;
//   run_id_b: string;
//   source_type: string;
//   verdict: string;
//   traffic_signal: string;
//   file_size: number;
// }

// interface Props {
//   savedReports: SavedReport[];
//   loading: boolean;
//   refreshReports: () => void;
// }

// const SavedComparisonTable = ({
//   savedReports,
//   loading,
//   refreshReports,
// }: Props) => {

//   const formatDate = (dateString: string) => {
//     if (!dateString) return "-";
//     return new Date(dateString).toLocaleString("en-IN", {
//       timeZone: "Asia/Kolkata",
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const getSignalColor = (signal: string) => {
//     switch (signal?.toLowerCase()) {
//       case "green":
//         return "green";
//       case "yellow":
//       case "amber":
//         return "orange";
//       case "red":
//         return "red";
//       default:
//         return "default";
//     }
//   };

//   const handleViewSaved = async (comparisonId: string) => {
//     try {
//       const response = await fetch(`http://127.0.0.1:8000/api/jmeter/comparison-reports/${comparisonId}/html`);
//       const html = await response.text();
//       const blob = new Blob([html], { type: "text/html" });
//       const url = URL.createObjectURL(blob);
//       window.open(url, "_blank");
//     } catch (error) {
//       console.error(error);
//       message.error("Failed to open report");
//     }
//   };

//   const handleDownloadSaved = async (comparisonId: string) => {
//     try {
//       const response = await fetch(`http://127.0.0.1:8000/api/jmeter/comparison-reports/${comparisonId}/download`);
//       const blob = await response.blob();
//       const url = URL.createObjectURL(blob);
//       const link = document.createElement("a");
//       link.href = url;
//       link.download = `${comparisonId}.html`;
//       link.click();
//       URL.revokeObjectURL(url);
//     } catch (error) {
//       console.error(error);
//       message.error("Download failed");
//     }
//   };

//   const handleRegenerate = async (comparisonId: string) => {
//     try {
//       await fetch(`http://127.0.0.1:8000/api/jmeter/comparison-reports/${comparisonId}/regenerate`, {
//         method: "POST",
//       });
//       message.success("Regeneration started");
//       refreshReports();
//     } catch (error) {
//       console.error(error);
//       message.error("Regenerate failed");
//     }
//   };

//   const handleDeleteSaved = async (comparisonId: string) => {
//     try {
//       await fetch(`http://127.0.0.1:8000/api/jmeter/comparison-reports/${comparisonId}`, {
//         method: "DELETE",
//       });
//       message.success("Deleted successfully");
//       refreshReports();
//     } catch (error) {
//       console.error(error);
//       message.error("Delete failed");
//     }
//   };

//   const columns = [
//     {
//       title: "Created",
//       dataIndex: "generated_at",
//       key: "generated_at",
//       render: (value: string) => formatDate(value),
//     },
//     {
//       title: "Baseline (A)",
//       key: "baseline",
//       render: (_: any, r: SavedReport) => (
//         <div>
//           <div className="cell-title-highlight">{r.name_a}</div>
//           <div className="cell-sub-muted">{r.run_id_a}</div>
//         </div>
//       ),
//     },
//     {
//       title: "Candidate (B)",
//       key: "candidate",
//       render: (_: any, r: SavedReport) => (
//         <div>
//           <div className="cell-title-highlight">{r.name_b}</div>
//           <div className="cell-sub-muted">{r.run_id_b}</div>
//         </div>
//       ),
//     },
//     {
//       title: "Source",
//       dataIndex: "source_type",
//       key: "source_type",
//       render: (val: string) => <Tag color="blue">{val}</Tag>
//     },
//     {
//       title: "Verdict",
//       dataIndex: "verdict",
//       key: "verdict",
//       render: (value: string) => value || "—",
//     },
//     {
//       title: "Signal",
//       dataIndex: "traffic_signal",
//       key: "traffic_signal",
//       render: (value: string) => (
//         <Tag color={getSignalColor(value)}>
//           {value ? value.toUpperCase() : "GREEN"}
//         </Tag>
//       ),
//     },
//     {
//       title: "Size",
//       dataIndex: "file_size",
//       key: "file_size",
//       render: (value: number) => value ? `${(value / 1024).toFixed(1)} KB` : "—",
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       width: 240,
//       render: (_: any, r: SavedReport) => (
//         <Space
//           size={8}
//           style={{
//             padding: "6px 10px",
//             background: "#0D0F14",
//             border: "1px solid #1E2330",
//             borderRadius: "14px",
//           }}
//         >
//           <Tooltip title="View HTML">
//             <Button
//               type="text"
//               icon={<EyeOutlined />}
//               onClick={() => handleViewSaved(r.comparison_report_id)}
//               className="compare-action-btn"
//             />
//           </Tooltip>

//           <Tooltip title="Download Report">
//             <Button
//               type="text"
//               icon={<DownloadOutlined />}
//               onClick={() => handleDownloadSaved(r.comparison_report_id)}
//               className="compare-action-btn"
//             />
//           </Tooltip>

//           <Tooltip title="Regenerate Report">
//             <Button
//               type="text"
//               icon={<ReloadOutlined />}
//               onClick={() => handleRegenerate(r.comparison_report_id)}
//               className="compare-action-btn"
//             />
//           </Tooltip>

//           <Popconfirm
//             title="Delete report?"
//             onConfirm={() => handleDeleteSaved(r.comparison_report_id)}
//             okText="Yes"
//             cancelText="No"
//           >
//             <Tooltip title="Delete Report">
//               <Button
//                 danger
//                 type="text"
//                 icon={<DeleteOutlined />}
//                 className="compare-action-btn delete-btn"
//               />
//             </Tooltip>
//           </Popconfirm>
//         </Space>
//       ),
//     }
//   ];

//   return (
//     <Table
//       className="saved-comparison-dark-table"
//       bordered
//       loading={loading}
//       rowKey="comparison_report_id"
//       columns={columns}
//       dataSource={savedReports}
//       pagination={{ pageSize: 6 }}
//       scroll={{ x: 1200 }}
//     />
//   );
// };

// export default SavedComparisonTable;

import React from "react";
import {
  Table,
  Button,
  Tag,
  Space,
  message,
  Popconfirm,
  Tooltip,
} from "antd";
import {
  EyeOutlined,
  DownloadOutlined,
  ReloadOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import "./saved-comparison-table.css";

interface SavedReport {
  comparison_report_id: string;
  generated_at: string;
  name_a: string;
  run_id_a: string;
  name_b: string;
  run_id_b: string;
  source_type: string;
  verdict: string;
  traffic_signal: string;
  file_size: number;
}

interface Props {
  savedReports: SavedReport[];
  loading: boolean;
  refreshReports: () => void;
}

const SavedComparisonTable = ({
  savedReports,
  loading,
  refreshReports,
}: Props) => {

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getSignalColor = (signal: string) => {
    switch (signal?.toLowerCase()) {
      case "green":
        return "green";
      case "yellow":
      case "amber":
        return "orange";
      case "red":
        return "red";
      default:
        return "default";
    }
  };

  const handleViewSaved = async (comparisonId: string) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/jmeter/comparison-reports/${comparisonId}/html`);
      const html = await response.text();
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank");
    } catch (error) {
      console.error(error);
      message.error("Failed to open report");
    }
  };

  const handleDownloadSaved = async (comparisonId: string) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/jmeter/comparison-reports/${comparisonId}/download`);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${comparisonId}.html`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      message.error("Download failed");
    }
  };

  const handleRegenerate = async (comparisonId: string) => {
    try {
      await fetch(`http://127.0.0.1:8000/api/jmeter/comparison-reports/${comparisonId}/regenerate`, {
        method: "POST",
      });
      message.success("Regeneration started");
      refreshReports();
    } catch (error) {
      console.error(error);
      message.error("Regenerate failed");
    }
  };

  const handleDeleteSaved = async (comparisonId: string) => {
    try {
      await fetch(`http://127.0.0.1:8000/api/jmeter/comparison-reports/${comparisonId}`, {
        method: "DELETE",
      });
      message.success("Deleted successfully");
      refreshReports();
    } catch (error) {
      console.error(error);
      message.error("Delete failed");
    }
  };

  const columns = [
    {
      title: "Created",
      dataIndex: "generated_at",
      key: "generated_at",
      render: (value: string) => formatDate(value),
    },
    {
      title: "Baseline (A)",
      key: "baseline",
      render: (_: any, r: SavedReport) => (
        <div>
          <div className="cell-title-highlight">{r.name_a}</div>
          <div className="cell-sub-muted">{r.run_id_a}</div>
        </div>
      ),
    },
    {
      title: "Candidate (B)",
      key: "candidate",
      render: (_: any, r: SavedReport) => (
        <div>
          <div className="cell-title-highlight">{r.name_b}</div>
          <div className="cell-sub-muted">{r.run_id_b}</div>
        </div>
      ),
    },
    {
      title: "Source",
      dataIndex: "source_type",
      key: "source_type",
      render: (val: string) => <Tag color="blue">{val}</Tag>
    },
    {
      title: "Verdict",
      dataIndex: "verdict",
      key: "verdict",
      render: (value: string) => value || "—",
    },
    {
      title: "Signal",
      dataIndex: "traffic_signal",
      key: "traffic_signal",
      render: (value: string) => (
        <Tag color={getSignalColor(value)}>
          {value ? value.toUpperCase() : "GREEN"}
        </Tag>
      ),
    },
    {
      title: "Size",
      dataIndex: "file_size",
      key: "file_size",
      render: (value: number) => value ? `${(value / 1024).toFixed(1)} KB` : "—",
    },
    {
      title: "Actions",
      key: "actions",
      width: 240,
      render: (_: any, r: SavedReport) => (
        <Space
          size={8}
          style={{
            padding: "6px 10px",
            background: "#0D0F14",
            border: "1px solid #1E2330",
            borderRadius: "14px",
          }}
        >
          <Tooltip title="View HTML">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => handleViewSaved(r.comparison_report_id)}
              className="compare-action-btn view-btn" // Added view-btn class
            />
          </Tooltip>

          <Tooltip title="Download Report">
            <Button
              type="text"
              icon={<DownloadOutlined />}
              onClick={() => handleDownloadSaved(r.comparison_report_id)}
              className="compare-action-btn download-btn" // Added download-btn class
            />
          </Tooltip>

          <Tooltip title="Regenerate Report">
            <Button
              type="text"
              icon={<ReloadOutlined />}
              onClick={() => handleRegenerate(r.comparison_report_id)}
              className="compare-action-btn regenerate-btn" // Added regenerate-btn class
            />
          </Tooltip>

          <Popconfirm
            title="Delete report?"
            onConfirm={() => handleDeleteSaved(r.comparison_report_id)}
            okText="Yes"
            cancelText="No"
          >
            <Tooltip title="Delete Report">
              <Button
                danger
                type="text"
                icon={<DeleteOutlined />}
                className="compare-action-btn delete-btn" // Added delete-btn class
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    }
  ];

  return (
    <Table
      className="saved-comparison-dark-table"
      bordered
      loading={loading}
      rowKey="comparison_report_id"
      columns={columns}
      dataSource={savedReports}
      pagination={{ pageSize: 6 }}
      scroll={{ x: 1200 }}
    />
  );
};

export default SavedComparisonTable;