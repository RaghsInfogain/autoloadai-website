// 'use client'

// import { message, Table } from 'antd';
// import './script.css'; // Apni CSS file import karo
// import { getColumns } from '@/constants/TableColumns';
// import { useEffect, useState } from 'react';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getProjectId } from '@/lib/auth';
// import axios from 'axios';
// import UploadScript from './upload-scripts/upload-scripts';

// export default function ScriptsDashboards() {
//   const [recentScript, setRecentScript] = useState<any[]>([]);
//   const [recentScriptSpinner, setRecentScriptSpinner] = useState(false);
//   const [scriptTableBack, setScriptTableBAck] = useState<any[]>([]);
//   const columns = getColumns();


//   useEffect(() => {

//   const handleProjectChange = () => {
//     getRecentScript();
//   };

//   window.addEventListener("projectChanged", handleProjectChange);

//   // initial load
//   getRecentScript();

//   return () => {
//     window.removeEventListener("projectChanged", handleProjectChange);
//   };

// }, []);

//    const getRecentScript = () => {
//     setRecentScriptSpinner(true)
//     const url = END_POINTS.ALL_SCRIPT_API;
//     const projectId = getProjectId()
//     const params = { projectId: projectId };
//     axios
//       .get(url, { params: params })
//       .then((res) => {
//         const data = res.data as any[];
//         setRecentScriptSpinner(false)
//         setScriptTableBAck(data)
//         setRecentScript(data);
//       })
//       .catch((error) => {
//         console.error("Error fetching recent scenarios:", error);
//         setRecentScriptSpinner(false)
//         setScriptTableBAck([])
//         setRecentScript([]);

//       });
//   };
// const onCreateUploadSuccess = (res:any) => {
//     message.success({ content: res.data });
//     getRecentScript();
//   };
//   return (
//     <div className="table-wrapper-dark">
//       <h2 className="table-title">Recent Scripts</h2>
//       <UploadScript onSuccess={onCreateUploadSuccess} />
//       <Table
//       scroll={{ y: 400 }}
//       loading={recentScriptSpinner}
//       dataSource={recentScript}
//         columns={columns}  
//         pagination={false} // Image mein pagination nahi thi
//         className="antd-custom-table"
//         rowKey={(record) => record.scriptId || record.id || Math.random()}
//       />
//     </div>
//   );
// }

// 'use client';

// import React, { useEffect, useState, ChangeEvent } from "react";
// import axios from "axios";
// import moment from "moment";
// import { useRouter } from "next/navigation"; // ✅ Fixed Next.js router import
// import { Button, Input, Popconfirm, Spin, Tooltip, message, Pagination } from "antd";
// import {
//   DeleteOutlined,
//   DownloadOutlined,
//   EyeOutlined,
//   SearchOutlined,
//   FilterOutlined,
//   SwapOutlined,
//   AppstoreOutlined,
//   UnorderedListOutlined,
//   CodeOutlined,
// } from "@ant-design/icons";

// import './script.css';
// import { SCRIPT_CREATION_TYPE, TABLE_ACTION_TYPE, TABLE_NAME } from "@/constants/constant";
// import { END_POINTS } from "@/constants/EndPoints";
// import { getProjectId } from "@/lib/auth";

// // Type Interfaces
// interface ScriptData {
//   id: string | number;
//   name?: string;
//   prejectName?: string;
//   testFileName?: string;
//   createdAt?: string;
//   lastExecutedAt?: string;
//   scriptType?: string;
//   [key: string]: any;
// }

// interface ScenarioData {
//   deleted: boolean;
//   scripts: string;
//   [key: string]: any;
// }

// // Declarations
// declare const containsValue: (source: any, target: any) => boolean;
// declare const scriptViewid: { id: any };
// declare const routes: { scriptEdit: string; scriptView: string; liveMonitoringDashboard?: string; summaryAnalysis?: string };

// const RecentScript: React.FC = () => {
//   const [recentScenario, setRecentScenario] = useState<ScenarioData[]>([]);
//   const [recentScript, setRecentScript] = useState<ScriptData[]>([]);
//   const [scriptTableBackUp, setScriptTableBackUp] = useState<ScriptData[]>([]);
//   const [recentScriptSpinner, setRecentScriptSpinner] = useState<boolean>(false);
//   const [deleteSpinner, setDeleteSpinner] = useState<{ [key: string]: boolean }>({});
  
//   // Pagination State
//   const [currentPage, setCurrentPage] = useState<number>(1);
//   const pageSize = 8;

//   const router = useRouter(); // ✅ Fixed: Using Next.js Router

//   const onSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const val = e.target.value;
//     if (val) {
//       const filteredData = scriptTableBackUp?.filter((row) => {
//         return (
//           containsValue(row.prejectName, val) ||
//           containsValue(row.id, val) ||
//           containsValue(row.name, val) ||
//           containsValue(row.testFileName, val)
//         );
//       });
//       setRecentScript(filteredData);
//     } else {
//       setRecentScript(scriptTableBackUp);
//     }
//     setCurrentPage(1);
//   };

//   useEffect(() => {
//     getRecentScript();
//     getRecentScenario();
//   }, []);

//   const getRecentScript = () => {
//     setRecentScriptSpinner(true);
//     const url = END_POINTS.ALL_SCRIPT_API;
//     const projectId = getProjectId();
//     const params = { projectId: projectId };
//     axios
//       .get(url, { params })
//       .then((res) => {
//         setRecentScriptSpinner(false);
//         setScriptTableBackUp(res.data || []);
//         setRecentScript(res.data || []);
//       })
//       .catch((error) => {
//         console.error("Error fetching recent scripts:", error);
//         setRecentScriptSpinner(false);
//         setScriptTableBackUp([]);
//         setRecentScript([]);
//       });
//   };

//   const getRecentScenario = () => {
//     const projectId = getProjectId();
//     const url = `${END_POINTS.SCENARIO_GET_ALL_API}/${projectId}`;
//     axios
//       .get(url)
//       .then((res) => {
//         const filteredData = res.data?.data?.filter((item: ScenarioData) => item.deleted === false);
//         setRecentScenario(filteredData || []);
//       })
//       .catch(() => {
//         setRecentScenario([]);
//       });
//   };

//   const deleteScript = (row: ScriptData) => {
//     setDeleteSpinner((prevState) => ({ ...prevState, [row.id]: true }));
//     const url = END_POINTS.DELETE_SCRIPT_API;
//     const params = { id: row.id };
//     axios
//       .get(url, { params })
//       .then(() => onSuccess(row))
//       .catch(() => onFailure(row));
//   };

//   const onSuccess = (row: ScriptData) => {
//     setDeleteSpinner((prevState) => ({ ...prevState, [row.id]: false }));
//     getRecentScript();
//     message.success({ content: "Successfully Deleted" });
//   };

//   const onFailure = (row: ScriptData) => {
//     setDeleteSpinner((prevState) => ({ ...prevState, [row.id]: false }));
//     message.error({ content: "Not Able To Delete Recent Script" });
//   };

//   const tableActionHandler = (tableType: string, actionType: string, row: ScriptData) => {
//     if (tableType === TABLE_NAME.RECENTSCRIPT) {
//       switch (actionType) {
//         case TABLE_ACTION_TYPE.VIEW:
//           scriptViewid.id = row?.id;
//           if (row.scriptType === SCRIPT_CREATION_TYPE.RECORDED) {
//             router.push(routes.scriptEdit); // ✅ Fixed: Next.js navigation
//           } else {
//             router.push(routes.scriptView); // ✅ Fixed: Next.js navigation
//           }
//           break;
//         case TABLE_ACTION_TYPE.DOWNLOAD:
//           message.info("Script download started...", 1);
//           window.open(END_POINTS.DOWNLOAD_SCRIPT_API + "?id=" + row.id, "_blank");
//           break;
//         case TABLE_ACTION_TYPE.DELETE:
//           deleteScript(row);
//           break;
//         default:
//           break;
//       }
//     }
//   };

//   const handleDeleteConfirm = (row: ScriptData) => {
//     const isAssociatedWithScenario = recentScenario.some((scenario) => {
//       try {
//         const parsedScripts = JSON.parse(scenario.scripts);
//         return parsedScripts.some((script: any) => script.scriptName === row.id);
//       } catch {
//         return false;
//       }
//     });

//     if (isAssociatedWithScenario) {
//       message.error("This script is associated with a scenario and cannot be deleted.");
//       return;
//     }

//     tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.DELETE, row);
//   };

//   // Pagination calculation
//   const paginatedData = recentScript.slice((currentPage - 1) * pageSize, currentPage * pageSize);

//   return (
//     <div className="dark-repository-container">
//       {/* Header Section */}
//       <div className="repo-header">
//         <div>
//           <h1 className="repo-title">Script Repository</h1>
//           <p className="repo-subtitle">
//             Centralized management for JMX automation and performance test scripts.
//           </p>
//         </div>
//         <div className="repo-header-actions">
//           <Button className="btn-dark-secondary" icon={<DownloadOutlined />}>
//             Download All
//           </Button>
//         </div>
//       </div>

//       {/* Control Bar */}
//       <div className="control-bar">
//         <div className="search-box">
//           <Input
//             prefix={<SearchOutlined className="search-icon" />}
//             placeholder="Search by ID, name, or filename..."
//             onChange={onSearchChange}
//             variant="borderless"
//           />
//         </div>
//         <div className="control-filters">
//           <Button className="btn-filter" icon={<FilterOutlined />}>
//             Filters
//           </Button>
//           <Button className="btn-filter" icon={<SwapOutlined rotate={90} />}>
//             Sort
//           </Button>
//           <div className="view-toggle">
//             <Button className="toggle-btn active" icon={<AppstoreOutlined />} />
//             <Button className="toggle-btn" icon={<UnorderedListOutlined />} />
//           </div>
//         </div>
//       </div>

//       {/* Main Grid Content */}
//       <Spin spinning={recentScriptSpinner}>
//         <div className="card-grid">
//           {paginatedData.map((item) => (
//             <div className="script-card" key={item.id}>
//               {/* Card Header */}
//               <div className="card-top">
//                 <div className="code-icon-wrapper">
//                   <CodeOutlined className="code-icon" />
//                 </div>
//                 <div className="title-section">
//                   <h3 className="script-name" title={item.name || `Script_${item.id}`}>
//                     {item.name || `JPetStore_${item.id}`}
//                   </h3>
//                   <p className="file-name" title={item.testFileName}>
//                     {item.testFileName || `${item.id}-script.jmx`}
//                   </p>
//                   <span className="id-badge">ID: {item.id}</span>
//                 </div>
//               </div>

//               {/* Card Metadata */}
//               <div className="card-body">
//                 <div className="meta-row">
//                   <span className="meta-label">Created:</span>
//                   <span className="meta-value">
//                     {item.createdAt ? moment(item.createdAt).format("YYYY-MM-DD") : "N/A"}
//                   </span>
//                 </div>
//                 <div className="meta-row">
//                   <span className="meta-label">Last Exec:</span>
//                   <span className="meta-value highlight">
//                     {item.lastExecutedAt
//                       ? moment(item.lastExecutedAt).format("YYYY-MM-DD HH:mm:ss")
//                       : "Never"}
//                   </span>
//                 </div>
//               </div>

//               {/* Card Footer Actions */}
//               <div className="card-actions">
//                 <Tooltip title="View Script">
//                   <Button
//                     type="text"
//                     className="action-btn eye"
//                     icon={<EyeOutlined />}
//                     onClick={() => tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.VIEW, item)}
//                   />
//                 </Tooltip>

//                 <Tooltip title="Download Script">
//                   <Button
//                     type="text"
//                     className="action-btn download"
//                     icon={<DownloadOutlined />}
//                     onClick={() => tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.DOWNLOAD, item)}
//                   />
//                 </Tooltip>

//                 <Popconfirm
//                   title="Delete Script"
//                   description="Are you sure you want to delete this script?"
//                   onConfirm={() => handleDeleteConfirm(item)}
//                   okText="Yes"
//                   cancelText="No"
//                 >
//                   <Tooltip title="Delete Script">
//                     <Spin spinning={deleteSpinner[item.id] || false} size="small">
//                       <Button
//                         type="text"
//                         className="action-btn delete"
//                         icon={<DeleteOutlined />}
//                       />
//                     </Spin>
//                   </Tooltip>
//                 </Popconfirm>
//               </div>
//             </div>
//           ))}
//         </div>
//       </Spin>

//       {/* Footer Pagination Bar */}
//       <div className="repo-footer">
//         <div className="showing-text">
//           Showing <strong>{paginatedData.length}</strong> of <strong>{recentScript.length}</strong> scripts
//         </div>
//         <Pagination
//           current={currentPage}
//           pageSize={pageSize}
//           total={recentScript.length}
//           onChange={(page) => setCurrentPage(page)}
//           showSizeChanger={false}
//           className="dark-pagination"
//         />
//       </div>
//     </div>
//   );
// };

// // export default RecentScript;
// 'use client';

// import React, { useEffect, useState, ChangeEvent } from "react";
// import axios from "axios";
// import moment from "moment";
// import { useRouter } from "next/navigation";
// import { Button, Input, Popconfirm, Spin, Tooltip, message, Pagination, Dropdown } from "antd";
// import type { MenuProps } from "antd";
// import {
//   DeleteOutlined,
//   DownloadOutlined,
//   EyeOutlined,
//   SearchOutlined,
//   FilterOutlined,
//   SwapOutlined,
//   AppstoreOutlined,
//   UnorderedListOutlined,
//   CodeOutlined,
// } from "@ant-design/icons";

// import './script.css';
// import { SCRIPT_CREATION_TYPE, TABLE_ACTION_TYPE, TABLE_NAME } from "@/constants/constant";
// import { END_POINTS } from "@/constants/EndPoints";
// import { getProjectId } from "@/lib/auth";
// import UploadScript from "./upload-scripts/upload-scripts";
// import ExecuteScript from "./execute-scripts/execute-scripts";

// interface ScriptData {
//   id: string | number;
//   name?: string;
//   prejectName?: string;
//   testFileName?: string;
//   createdAt?: string;
//   lastExecutedAt?: string;
//   scriptType?: string;
//   [key: string]: any;
// }

// interface ScenarioData {
//   deleted: boolean;
//   scripts: string;
//   [key: string]: any;
// }

// declare const scriptViewid: { id: any };
// declare const routes: { scriptEdit: string; scriptView: string; liveMonitoringDashboard?: string; summaryAnalysis?: string };

// const RecentScript: React.FC = () => {
//   const [recentScenario, setRecentScenario] = useState<ScenarioData[]>([]);
//   const [recentScript, setRecentScript] = useState<ScriptData[]>([]);
//   const [scriptTableBackUp, setScriptTableBackUp] = useState<ScriptData[]>([]);
//   const [recentScriptSpinner, setRecentScriptSpinner] = useState<boolean>(false);
//   const [deleteSpinner, setDeleteSpinner] = useState<{ [key: string]: boolean }>({});
  
//   // Controls States
//   const [searchTerm, setSearchTerm] = useState<string>("");
//   const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
//   const [sortKey, setSortKey] = useState<'name' | 'date' | 'id'>('date');
//   const [filterType, setFilterType] = useState<string>('ALL');

//   // Pagination State
//   const [currentPage, setCurrentPage] = useState<number>(1);
//   const pageSize = 8;

//   const router = useRouter();

//   useEffect(() => {
//     getRecentScript();
//     getRecentScenario();
//   }, []);

//   // Search, Filter & Sort Combined Function
//   useEffect(() => {
//     let result = [...scriptTableBackUp];

//     // 1. Search Logic
//     if (searchTerm.trim() !== "") {
//       const lowerSearch = searchTerm.toLowerCase();
//       result = result.filter((row) => {
//         const idStr = String(row.id || "").toLowerCase();
//         const nameStr = String(row.name || "").toLowerCase();
//         const fileStr = String(row.testFileName || "").toLowerCase();
//         const projStr = String(row.prejectName || "").toLowerCase();
        
//         return idStr.includes(lowerSearch) || 
//                nameStr.includes(lowerSearch) || 
//                fileStr.includes(lowerSearch) || 
//                projStr.includes(lowerSearch);
//       });
//     }

//     // 2. Filter Logic
//     if (filterType !== 'ALL') {
//       result = result.filter(item => item.scriptType === filterType);
//     }

//     // 3. Sort Logic
//     result.sort((a, b) => {
//       if (sortKey === 'name') {
//         return (a.name || '').localeCompare(b.name || '');
//       } else if (sortKey === 'id') {
//         return Number(a.id) - Number(b.id);
//       } else {
//         // Date sort
//         const dateA = new Date(a.createdAt || 0).getTime();
//         const dateB = new Date(b.createdAt || 0).getTime();
//         return dateB - dateA;
//       }
//     });

//     setRecentScript(result);
//     setCurrentPage(1);
//   }, [searchTerm, sortKey, filterType, scriptTableBackUp]);

//   const onSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
//     setSearchTerm(e.target.value);
//   };

//   const getRecentScript = () => {
//     setRecentScriptSpinner(true);
//     const url = END_POINTS.ALL_SCRIPT_API;
//     const projectId = getProjectId();
//     const params = { projectId: projectId };
//     axios
//       .get(url, { params })
//       .then((res) => {
//         setRecentScriptSpinner(false);
//         setScriptTableBackUp(res.data || []);
//         setRecentScript(res.data || []);
//       })
//       .catch((error) => {
//         console.error("Error fetching recent scripts:", error);
//         setRecentScriptSpinner(false);
//         setScriptTableBackUp([]);
//         setRecentScript([]);
//       });
//   };

//   const getRecentScenario = () => {
//     const projectId = getProjectId();
//     const url = `${END_POINTS.SCENARIO_GET_ALL_API}/${projectId}`;
//     axios
//       .get(url)
//       .then((res) => {
//         const filteredData = res.data?.data?.filter((item: ScenarioData) => item.deleted === false);
//         setRecentScenario(filteredData || []);
//       })
//       .catch(() => {
//         setRecentScenario([]);
//       });
//   };

//   const deleteScript = (row: ScriptData) => {
//     setDeleteSpinner((prevState) => ({ ...prevState, [row.id]: true }));
//     const url = END_POINTS.DELETE_SCRIPT_API;
//     const params = { id: row.id };
//     axios
//       .get(url, { params })
//       .then(() => {
//         setDeleteSpinner((prevState) => ({ ...prevState, [row.id]: false }));
//         getRecentScript();
//         message.success({ content: "Successfully Deleted" });
//       })
//       .catch(() => {
//         setDeleteSpinner((prevState) => ({ ...prevState, [row.id]: false }));
//         message.error({ content: "Not Able To Delete Recent Script" });
//       });
//   };

//   const tableActionHandler = (tableType: string, actionType: string, row: ScriptData) => {
//     if (tableType === TABLE_NAME.RECENTSCRIPT) {
//       switch (actionType) {
//         case TABLE_ACTION_TYPE.VIEW:
//           scriptViewid.id = row?.id;
//           if (row.scriptType === SCRIPT_CREATION_TYPE.RECORDED) {
//             router.push(routes.scriptEdit);
//           } else {
//             router.push(routes.scriptView);
//           }
//           break;
//         case TABLE_ACTION_TYPE.DOWNLOAD:
//           message.info("Script download started...", 1);
//           window.open(END_POINTS.DOWNLOAD_SCRIPT_API + "?id=" + row.id, "_blank");
//           break;
//         case TABLE_ACTION_TYPE.DELETE:
//           deleteScript(row);
//           break;
//         default:
//           break;
//       }
//     }
//   };

//   const handleDeleteConfirm = (row: ScriptData) => {
//     const isAssociatedWithScenario = recentScenario.some((scenario) => {
//       try {
//         const parsedScripts = JSON.parse(scenario.scripts);
//         return parsedScripts.some((script: any) => script.scriptName === row.id);
//       } catch {
//         return false;
//       }
//     });

//     if (isAssociatedWithScenario) {
//       message.error("This script is associated with a scenario and cannot be deleted.");
//       return;
//     }

//     tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.DELETE, row);
//   };

//   // Dropdown Menus for Filter and Sort
//   const filterMenuItems: MenuProps['items'] = [
//     { key: 'ALL', label: 'All Scripts' },
//     { key: SCRIPT_CREATION_TYPE.RECORDED, label: 'Recorded' },
//     { key: SCRIPT_CREATION_TYPE.UPLOADED, label: 'Uploaded' },
//   ];

//   const sortMenuItems: MenuProps['items'] = [
//     { key: 'date', label: 'Latest Created' },
//     { key: 'name', label: 'Name (A-Z)' },
//     { key: 'id', label: 'Script ID' },
//   ];

//   const onCreateUploadSuccess = (res: any) => {
//     message.success({ content: res.data });
//     getRecentScript();
//   };

//   // Pagination
//   const paginatedData = recentScript.slice((currentPage - 1) * pageSize, currentPage * pageSize);

//   return (
//     <div className="dark-repository-container">
//       {/* Header Section */}
//       <div className="repo-header">
//         <div>
//           <h1 className="repo-title">Script Repository</h1>
//           <p className="repo-subtitle">
//             Centralized management for JMX automation and performance test scripts.
//           </p>
//         </div>
//         <div className="repo-header-actions">
//           <Button className="btn-dark-secondary" icon={<DownloadOutlined />}>
//             Download All
//           </Button>
//           <UploadScript onSuccess={onCreateUploadSuccess} />
//         </div>
//       </div>

//       {/* Control Bar */}
//       <div className="control-bar">
//         <div className="search-box">
//           <Input
//             prefix={<SearchOutlined className="search-icon" />}
//             placeholder="Search by ID, name, or filename..."
//             value={searchTerm}
//             onChange={onSearchChange}
//             variant="borderless"
//           />
//         </div>
//         <div className="control-filters">
//           <Dropdown 
//             menu={{ items: filterMenuItems, onClick: (e) => setFilterType(e.key) }} 
//             trigger={['click']}
//           >
//             <Button className="btn-filter" icon={<FilterOutlined />}>
//               Filter: {filterType}
//             </Button>
//           </Dropdown>

//           <Dropdown 
//             menu={{ items: sortMenuItems, onClick: (e) => setSortKey(e.key as any) }} 
//             trigger={['click']}
//           >
//             <Button className="btn-filter" icon={<SwapOutlined rotate={90} />}>
//               Sort By
//             </Button>
//           </Dropdown>

//           <div className="view-toggle">
//             <Button 
//               className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`} 
//               icon={<AppstoreOutlined />} 
//               onClick={() => setViewMode('grid')}
//             />
//             <Button 
//               className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`} 
//               icon={<UnorderedListOutlined />} 
//               onClick={() => setViewMode('list')}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Main Grid/List Content */}
//       <Spin spinning={recentScriptSpinner}>
//         <div className={viewMode === 'grid' ? "card-grid" : "card-list"}>
//           {paginatedData.map((item) => (
//             <div className="script-card" key={item.id}>
//               {/* Card Top */}
//               <div className="card-top">
//                 <div className="code-icon-wrapper">
//                   <CodeOutlined className="code-icon" />
//                 </div>
//                 <div className="title-section">
//                   <h3 className="script-name" title={item.name || `Script_${item.id}`}>
//                     {item.name || `JPetStore_${item.id}`}
//                   </h3>
//                   <p className="file-name" title={item.testFileName}>
//                     {item.testFileName || `${item.id}-script.jmx`}
//                   </p>
//                   <span className="id-badge">ID: {item.id}</span>
//                 </div>
//               </div>

//               {/* Card Body */}
//               <div className="card-body">
//                 <div className="meta-row">
//                   <span className="meta-label">Created:</span>
//                   <span className="meta-value">
//                     {item.createdAt ? moment(item.createdAt).format("YYYY-MM-DD") : "N/A"}
//                   </span>
//                 </div>
//                 <div className="meta-row">
//                   <span className="meta-label">Last Exec:</span>
//                   <span className="meta-value highlight">
//                     {item.lastExecutedAt
//                       ? moment(item.lastExecutedAt).format("YYYY-MM-DD HH:mm:ss")
//                       : "Never"}
//                   </span>
//                 </div>
//               </div>

//               {/* Actions */}
//               <div className="card-actions">
//                 {/* Fixed ExecuteScript Row prop */}
//                 <ExecuteScript
//                   row={item}
//                   tableActionHandler={tableActionHandler}
//                 />

//                 <Tooltip title="View Script">
//                   <Button
//                     type="text"
//                     className="action-btn eye"
//                     icon={<EyeOutlined />}
//                     onClick={() => tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.VIEW, item)}
//                   />
//                 </Tooltip>

//                 <Tooltip title="Download Script">
//                   <Button
//                     type="text"
//                     className="action-btn download"
//                     icon={<DownloadOutlined />}
//                     onClick={() => tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.DOWNLOAD, item)}
//                   />
//                 </Tooltip>

//                 <Popconfirm
//                   title="Delete Script"
//                   description="Are you sure you want to delete this script?"
//                   onConfirm={() => handleDeleteConfirm(item)}
//                   okText="Yes"
//                   cancelText="No"
//                 >
//                   <Tooltip title="Delete Script">
//                     <Spin spinning={deleteSpinner[item.id] || false} size="small">
//                       <Button
//                         type="text"
//                         className="action-btn delete"
//                         icon={<DeleteOutlined />}
//                       />
//                     </Spin>
//                   </Tooltip>
//                 </Popconfirm>
//               </div>
//             </div>
//           ))}
//         </div>
//       </Spin>

//       {/* Footer Pagination Bar */}
//       <div className="repo-footer">
//         <div className="showing-text">
//           Showing <strong>{paginatedData.length}</strong> of <strong>{recentScript.length}</strong> scripts
//         </div>
//         <Pagination
//           current={currentPage}
//           pageSize={pageSize}
//           total={recentScript.length}
//           onChange={(page) => setCurrentPage(page)}
//           showSizeChanger={false}
//           className="dark-pagination"
//         />
//       </div>
//     </div>
//   );
// };

// export default RecentScript;

'use client';

import React, { useEffect, useState, ChangeEvent } from "react";
import axios from "axios";
import moment from "moment";
import { useRouter } from "next/navigation";
import { Button, Input, Popconfirm, Spin, Tooltip, message, Pagination, Dropdown, Table } from "antd";
import type { MenuProps, TableColumnsType,  } from "antd";
import {
  DeleteOutlined,
  DownloadOutlined,
  EyeOutlined,
  SearchOutlined,
  FilterOutlined,
  SwapOutlined,
  AppstoreOutlined,
  UnorderedListOutlined,
  CodeOutlined,
} from "@ant-design/icons";

import './script.css';
import { SCRIPT_CREATION_TYPE, TABLE_ACTION_TYPE, TABLE_NAME } from "@/constants/constant";
import { END_POINTS } from "@/constants/EndPoints";
import { getProjectId } from "@/lib/auth";
import UploadScript from "./upload-scripts/upload-scripts";
import ExecuteScript from "./execute-scripts/execute-scripts";
import UiLiveDashboardContainer from "../client-side-dashboards/ui-live-dashboard/live-dashboard/client-live-dashboard";
import PerfBotScripts from "../client-side-dashboards/client-side-scripts/PerfBotScripts";
import { useUIStore } from "@/store";
import CreateScript from "./create-script/create-script";

interface ScriptData {
  id: string | number;
  name?: string;
  prejectName?: string;
  testFileName?: string;
  createdAt?: string;
  lastExecutedAt?: string;
  scriptType?: string;
  [key: string]: any;
}

interface ScenarioData {
  deleted: boolean;
  scripts: string;
  [key: string]: any;
}

declare const scriptViewid: { id: any };
declare const routes: { scriptEdit: string; scriptView: string; liveMonitoringDashboard?: string; summaryAnalysis?: string };

const RecentScript: React.FC = () => {
  const [recentScenario, setRecentScenario] = useState<ScenarioData[]>([]);
  const [recentScript, setRecentScript] = useState<ScriptData[]>([]);
  const [scriptTableBackUp, setScriptTableBackUp] = useState<ScriptData[]>([]);
  const [recentScriptSpinner, setRecentScriptSpinner] = useState<boolean>(false);
  const [deleteSpinner, setDeleteSpinner] = useState<{ [key: string]: boolean }>({});
  
  // Controls States
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [sortKey, setSortKey] = useState<'name' | 'date' | 'id'>('date');
  const [filterType, setFilterType] = useState<string>('ALL');

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 8;

  const router = useRouter();

  useEffect(() => {
    getRecentScript();
    getRecentScenario();
  }, []);

  // Search, Filter & Sort Combined Function
  useEffect(() => {
    let result = [...scriptTableBackUp];

    if (searchTerm.trim() !== "") {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter((row) => {
        const idStr = String(row.id || "").toLowerCase();
        const nameStr = String(row.name || "").toLowerCase();
        const fileStr = String(row.testFileName || "").toLowerCase();
        const projStr = String(row.prejectName || "").toLowerCase();
        
        return idStr.includes(lowerSearch) || 
               nameStr.includes(lowerSearch) || 
               fileStr.includes(lowerSearch) || 
               projStr.includes(lowerSearch);
      });
    }

    if (filterType !== 'ALL') {
      result = result.filter(item => item.scriptType === filterType);
    }

    result.sort((a, b) => {
      if (sortKey === 'name') {
        return (a.name || '').localeCompare(b.name || '');
      } else if (sortKey === 'id') {
        return Number(a.id) - Number(b.id);
      } else {
        const dateA = new Date(a.createdAt || 0).getTime();
        const dateB = new Date(b.createdAt || 0).getTime();
        return dateB - dateA;
      }
    });

    setRecentScript(result);
    setCurrentPage(1);
  }, [searchTerm, sortKey, filterType, scriptTableBackUp]);

  const onSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const getRecentScript = () => {
    setRecentScriptSpinner(true);
    const url = END_POINTS.ALL_SCRIPT_API;
    const projectId = getProjectId();
    const params = { projectId: projectId };
    axios
      .get(url, { params })
      .then((res) => {
        setRecentScriptSpinner(false);
        setScriptTableBackUp(res.data || []);
        setRecentScript(res.data || []);
      })
      .catch((error) => {
        console.error("Error fetching recent scripts:", error);
        setRecentScriptSpinner(false);
        setScriptTableBackUp([]);
        setRecentScript([]);
      });
  };

  const getRecentScenario = () => {
    const projectId = getProjectId();
    const url = `${END_POINTS.SCENARIO_GET_ALL_API}/${projectId}`;
    axios
      .get(url)
      .then((res) => {
        const filteredData = res.data?.data?.filter((item: ScenarioData) => item.deleted === false);
        setRecentScenario(filteredData || []);
      })
      .catch(() => {
        setRecentScenario([]);
      });
  };

  const deleteScript = (row: ScriptData) => {
    setDeleteSpinner((prevState) => ({ ...prevState, [row.id]: true }));
    const url = END_POINTS.DELETE_SCRIPT_API;
    const params = { id: row.id };
    axios
      .get(url, { params })
      .then(() => {
        setDeleteSpinner((prevState) => ({ ...prevState, [row.id]: false }));
        getRecentScript();
        message.success({ content: "Successfully Deleted" });
      })
      .catch(() => {
        setDeleteSpinner((prevState) => ({ ...prevState, [row.id]: false }));
        message.error({ content: "Not Able To Delete Recent Script" });
      });
  };

  const tableActionHandler = (tableType: string, actionType: string, row: ScriptData) => {
    if (tableType === TABLE_NAME.RECENTSCRIPT) {
      switch (actionType) {
        case TABLE_ACTION_TYPE.VIEW:
          scriptViewid.id = row?.id;
          if (row.scriptType === SCRIPT_CREATION_TYPE.RECORDED) {
            router.push(routes.scriptEdit);
          } else {
            router.push(routes.scriptView);
          }
          break;
        case TABLE_ACTION_TYPE.DOWNLOAD:
          message.info("Script download started...", 1);
          window.open(END_POINTS.DOWNLOAD_SCRIPT_API + "?id=" + row.id, "_blank");
          break;
        case TABLE_ACTION_TYPE.DELETE:
          deleteScript(row);
          break;
        default:
          break;
      }
    }
  };

  const handleDeleteConfirm = (row: ScriptData) => {
    const isAssociatedWithScenario = recentScenario.some((scenario) => {
      try {
        const parsedScripts = JSON.parse(scenario.scripts);
        return parsedScripts.some((script: any) => script.scriptName === row.id);
      } catch {
        return false;
      }
    });

    if (isAssociatedWithScenario) {
      message.error("This script is associated with a scenario and cannot be deleted.");
      return;
    }

    tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.DELETE, row);
  };

  const filterMenuItems: MenuProps['items'] = [
    { key: 'ALL', label: 'All Scripts' },
    { key: SCRIPT_CREATION_TYPE.RECORDED, label: 'Recorded' },
    { key: SCRIPT_CREATION_TYPE.UPLOADED, label: 'Uploaded' },
  ];

  const sortMenuItems: MenuProps['items'] = [
    { key: 'date', label: 'Latest Created' },
    { key: 'name', label: 'Name (A-Z)' },
    { key: 'id', label: 'Script ID' },
  ];

  const onCreateUploadSuccess = (res: any) => {
    message.success({ content: res.data });
    getRecentScript();
  };

  const paginatedData = recentScript.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Tabular List Columns
  const tableColumns: TableColumnsType<ScriptData> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      render: (id:any) => <span className="id-badge">ID: {id}</span>,
    },
    {
      title: 'Script Name',
      dataIndex: 'name',
      key: 'name',
      render: (text:any, record:any) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CodeOutlined className="code-icon" style={{ color: 'var(--db-accent)' }} />
          <div>
            <div style={{ fontWeight: 600, color: 'var(--db-text-main)' }}>
              {text || `JPetStore_${record.id}`}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--db-text-muted)' }}>
              {record.testFileName || `${record.id}-script.jmx`}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'scriptType',
      key: 'scriptType',
      width: 120,
      render: (type:any) => (
        <span className="dist-badge">
          {type || 'N/A'}
        </span>
      ),
    },
    {
      title: 'Created Date',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 140,
      render: (date:any) => (date ? moment(date).format("YYYY-MM-DD") : "N/A"),
    },
    {
      title: 'Last Execution',
      dataIndex: 'lastExecutedAt',
      key: 'lastExecutedAt',
      width: 170,
      render: (date:any) => (
        <span className="highlight">
          {date ? moment(date).format("YYYY-MM-DD HH:mm") : "Never"}
        </span>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 200,
      align: 'right',
      render: (_:any, record:any) => (
        <div className="card-actions" style={{ justifyContent: 'flex-end', borderTop: 'none', padding: 0 }}>
          <ExecuteScript
            row={record}
            tableActionHandler={tableActionHandler}
          />
          <Tooltip title="View Script">
            <Button
              type="text"
              className="action-btn eye"
              icon={<EyeOutlined />}
              onClick={() => tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.VIEW, record)}
            />
          </Tooltip>
          <Tooltip title="Download Script">
            <Button
              type="text"
              className="action-btn download"
              icon={<DownloadOutlined />}
              onClick={() => tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.DOWNLOAD, record)}
            />
          </Tooltip>
          <Popconfirm
            title="Delete Script"
            description="Are you sure you want to delete this script?"
            onConfirm={() => handleDeleteConfirm(record)}
            okText="Yes"
            cancelText="No"
          >
            <Tooltip title="Delete Script">
              <Spin spinning={deleteSpinner[record.id] || false} size="small">
                <Button
                  type="text"
                  className="action-btn delete"
                  icon={<DeleteOutlined />}
                />
              </Spin>
            </Tooltip>
          </Popconfirm>
        </div>
      ),
    },
  ];
const { dashboardType } = useUIStore();

  return (
    <>
    {dashboardType === 'server' ? (
    <div className="dark-repository-container">
      {/* Header Section */}
      <div className="repo-header">
        <div>
          <h1 className="repo-title">Script Repository</h1>
          <p className="repo-subtitle">
            Centralized management for JMX automation and performance test scripts.
          </p>
        </div>
        <div className="repo-header-actions">
          <Button className="btn-dark-secondary" icon={<DownloadOutlined />}>
            Download All
          </Button>
          <UploadScript onSuccess={onCreateUploadSuccess} />
          <CreateScript onSuccess={onCreateUploadSuccess}/>
        </div>
      </div>

      {/* Control Bar */}
      <div className="control-bar">
        <div className="search-box">
          <Input
            prefix={<SearchOutlined className="search-icon" />}
            placeholder="Search by ID, name, or filename..."
            value={searchTerm}
            onChange={onSearchChange}
            variant="borderless"
          />
        </div>
        <div className="control-filters">
          <Dropdown 
            menu={{ items: filterMenuItems, onClick: (e) => setFilterType(e.key) }} 
            trigger={['click']}
          >
            <Button className="btn-filter" icon={<FilterOutlined />}>
              Filter: {filterType}
            </Button>
          </Dropdown>

          <Dropdown 
            menu={{ items: sortMenuItems, onClick: (e) => setSortKey(e.key as any) }} 
            trigger={['click']}
          >
            <Button className="btn-filter" icon={<SwapOutlined rotate={90} />}>
              Sort By
            </Button>
          </Dropdown>

          <div className="view-toggle">
            <Button 
              className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`} 
              icon={<AppstoreOutlined />} 
              onClick={() => setViewMode('grid')}
            />
            <Button 
              className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`} 
              icon={<UnorderedListOutlined />} 
              onClick={() => setViewMode('list')}
            />
          </div>
        </div>
      </div>

      {/* Main Grid or Tabular List View */}
      <Spin spinning={recentScriptSpinner}>
        {viewMode === 'grid' ? (
          <div className="card-grid">
            {paginatedData.map((item) => (
              <div className="script-card" key={item.id}>
                {/* Card Top */}
                <div className="card-top">
                  <div className="code-icon-wrapper">
                    <CodeOutlined className="code-icon" />
                  </div>
                  <div className="title-section">
                    <h3 className="script-name" title={item.name || `Script_${item.id}`}>
                      {item.name || `JPetStore_${item.id}`}
                    </h3>
                    <p className="file-name" title={item.testFileName}>
                      {item.testFileName || `${item.id}-script.jmx`}
                    </p>
                    <span className="id-badge">ID: {item.id}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="card-body">
                  <div className="meta-row">
                    <span className="meta-label">Created:</span>
                    <span className="meta-value">
                      {item.createdAt ? moment(item.createdAt).format("YYYY-MM-DD") : "N/A"}
                    </span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Last Exec:</span>
                    <span className="meta-value highlight">
                      {item.lastExecutedAt
                        ? moment(item.lastExecutedAt).format("YYYY-MM-DD HH:mm:ss")
                        : "Never"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="card-actions">
                  <ExecuteScript
                    row={item}
                    tableActionHandler={tableActionHandler}
                  />

                  <Tooltip title="View Script">
                    <Button
                      type="text"
                      className="action-btn eye"
                      icon={<EyeOutlined />}
                      onClick={() => tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.VIEW, item)}
                    />
                  </Tooltip>

                  <Tooltip title="Download Script">
                    <Button
                      type="text"
                      className="action-btn download"
                      icon={<DownloadOutlined />}
                      onClick={() => tableActionHandler(TABLE_NAME.RECENTSCRIPT, TABLE_ACTION_TYPE.DOWNLOAD, item)}
                    />
                  </Tooltip>

                  <Popconfirm
                    title="Delete Script"
                    description="Are you sure you want to delete this script?"
                    onConfirm={() => handleDeleteConfirm(item)}
                    okText="Yes"
                    cancelText="No"
                  >
                    <Tooltip title="Delete Script">
                      <Spin spinning={deleteSpinner[item.id] || false} size="small">
                        <Button
                          type="text"
                          className="action-btn delete"
                          icon={<DeleteOutlined />}
                        />
                      </Spin>
                    </Tooltip>
                  </Popconfirm>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Tabular List Layout */
          <div className="script-table-wrapper" style={{ marginTop: '16px' }}>
            <Table
              columns={tableColumns}
              dataSource={paginatedData}
              rowKey="id"
              pagination={false}
              size="small"
            />
          </div>
        )}
      </Spin>

      {/* Footer Pagination Bar */}
      <div className="repo-footer">
        <div className="showing-text">
          Showing <strong>{paginatedData.length}</strong> of <strong>{recentScript.length}</strong> scripts
        </div>
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={recentScript.length}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
          className="dark-pagination"
        />
      </div>
      {/* <UiLiveDashboardContainer/> */}
    </div>
  ):(
    <PerfBotScripts/>
    )
  };
  </>
  );
};

export default RecentScript;