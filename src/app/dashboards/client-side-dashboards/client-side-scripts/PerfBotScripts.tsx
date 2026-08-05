// import React, { useEffect, useState, ChangeEvent } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import moment from 'moment';
// import { 
//   Button, 
//   Input, 
//   message, 
//   Popconfirm, 
//   Spin, 
//   Switch, 
//   Tooltip,
//   Badge
// } from 'antd';
// import { 
//   DeleteOutlined, 
//   EyeOutlined, 
//   RightOutlined, 
//   SnippetsOutlined,
//   SearchOutlined,
//   CompassOutlined,
//   ApartmentOutlined
// } from '@ant-design/icons';

// // import ClientSideTableCard from '../performance-bot-common/performance-bot-common-table';
// // import ProgramBreadcrumb from '../../common-project-dropdown/program-dropdown-breadcrumb/program-dropdown-breadcrumb';
// // import { END_POINTS } from '../../../utilities/EndPoint';
// // import { routes } from '../../../utilities/constants';
// // import { getProjectId } from '../../../utilities/common-utility';
// // import { 
// //   PERF_BOT_PAGE_NAV_SCRIPT_TABLE_COLUMNS, 
// //   PERF_BOT_SCRIPT_TABLE_COLUMNS 
// // } from './perf-bot-scripts-common-constants';

// import './perf-bot-scripts.css';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getProjectId } from '@/lib/auth';
// import { routes } from '@/constants/constant';

// // Interface Definitions
// interface ScriptItem {
//   id: string;
//   isDeleted?: boolean;
//   createdAt?: string;
//   updatedAt?: string;
//   [key: string]: any;
// }

// interface ActionProps {
//   row: ScriptItem;
// }

// interface DeleteConfirmationProps {
//   tableType: 'UI Flow Scripts' | 'Page Nav Script';
//   row: ScriptItem;
// }

// export const PerfBotScripts: React.FC = () => {
//   const [perfBotAllScript, setPerfBotAllScript] = useState<ScriptItem[]>();
//   const [scriptOriginalData, setScriptOriginalData] = useState<ScriptItem[]>();
//   const [pageNavAllScript, setPageNavAllScript] = useState<ScriptItem[]>();
//   const [pageNavOriginalData, setPageNavOriginalData] = useState<ScriptItem[]>();
  
//   const [isPageNav, setIsPageNav] = useState<boolean>(false);
//   const [deleteUiFlowSpinner, setDeleteUiFlowSpinner] = useState<Record<string, boolean>>({});
//   const [deletePageNavSpinner, setDeletePageNavSpinner] = useState<Record<string, boolean>>({});
//   const [searchQuery, setSearchQuery] = useState<string>('');

//   const navigate = useNavigate();
//   const projectId = getProjectId();

//   useEffect(() => {
//     if (projectId) {
//       getAllScripts();
//       getPageNavAllScripts();
//     }
//   }, [projectId]);

//   const onProjectChange = () => {
//     getAllScripts();
//     getPageNavAllScripts();
//   };

//   const getAllScripts = () => {
//     const currentProjectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_SCRIPT_GET_API;
    
//     axios.get(`${url}/${currentProjectId}`)
//       .then((res) => {
//         const filterData = res?.data?.data?.filter((item: ScriptItem) => item.isDeleted !== true);
//         setPerfBotAllScript(filterData);
//         setScriptOriginalData(filterData);
//       })
//       .catch(() => {
//         setPerfBotAllScript([]);
//         setScriptOriginalData([]);
//       });
//   };

//   const getPageNavAllScripts = () => {
//     const currentProjectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_GET_API;
    
//     axios.get(`${url}/${currentProjectId}`)
//       .then((res) => {
//         const filterData = res?.data?.data?.filter((item: ScriptItem) => item.isDeleted !== true);
//         setPageNavAllScript(filterData);
//         setPageNavOriginalData(filterData);
//       })
//       .catch(() => {
//         setPageNavAllScript([]);
//         setPageNavOriginalData([]);
//       });
//   };

//   const handleToggleChange = (checked: boolean) => {
//     setIsPageNav(checked);
//     setSearchQuery('');
//   };

//   const deleteUiFlowScript = (id: string) => {
//     setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: true }));

//     const url = END_POINTS.PERF_BOT_SCRIPT_DELETE_API;
//     axios.delete(`${url}/${id}`)
//       .then(() => onSuccessUiFlowDelete(id))
//       .catch(() => onFailureUiFlowDelete(id));
//   };

//   const onSuccessUiFlowDelete = (id: string) => {
//     getAllScripts();
//     message.success({ content: "Successfully deleted UI Flow Script" });

//     const url = END_POINTS.PERF_BOT_UI_FLOW_DELETE_API;
//     axios.delete(`${url}/${id}`)
//       .then(() => {
//         setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: false }));
//       })
//       .catch((error) => {
//         console.error("Error deleting UI flow:", error);
//         setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: false }));
//         message.error({ content: "Failed to delete related UI flow dependencies" });
//       });
//   };

//   const onFailureUiFlowDelete = (id: string) => {
//     setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: false }));
//     message.error({ content: "Failed to delete script" });
//   };

//   const deletePageNavScript = (id: string) => {
//     setDeletePageNavSpinner((prev) => ({ ...prev, [id]: true }));

//     const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_TESTCASE_DELETE_API;
//     axios.delete(`${url}/${id}`)
//       .then(() => {
//         const secondUrl = END_POINTS.PERF_BOT_PAGE_NAV_DELETE_SCRIPT_API;
//         axios.delete(`${secondUrl}/${id}`)
//           .then(() => {
//             message.success({ content: "Successfully deleted Page Nav Script" });
//           })
//           .catch((error) => {
//             console.error("Error deleting Page Nav Script dependency:", error);
//             message.error({ content: "Failed to delete related dependencies" });
//           })
//           .finally(() => {
//             setDeletePageNavSpinner((prev) => ({ ...prev, [id]: false }));
//             getPageNavAllScripts();
//           });
//       })
//       .catch(() => {
//         setDeletePageNavSpinner((prev) => ({ ...prev, [id]: false }));
//         message.error({ content: "Failed to delete Page Nav Script" });
//       });
//   };

//   const tableActionHandler = (
//     tableType: 'UI Flow Scripts' | 'Page Nav Script', 
//     actionType: string, 
//     row: ScriptItem
//   ) => {
//     if (tableType === "UI Flow Scripts") {
//       switch (actionType) {
//         case "FLOWVIEW":
//         //   navigate(routes.prefCreateSCript.replace(":id", row?.id).replace(':type', "FLOWVIEW"));
//           break;
//         case "DELETE":
//           deleteUiFlowScript(row.id);
//           break;
//         case "CLONE":
//         //   navigate(routes.prefCreateSCript.replace(":id", row?.id).replace(':type', "FLOWCLONE"));
//           break;
//       }
//     } else if (tableType === "Page Nav Script") {
//       switch (actionType) {
//         case "NAVVIEW":
//         //   navigate(routes.prefCreateSCript.replace(":id", row?.id).replace(':type', "NAVVIEW"));
//           break;
//         case "NAVCLONE":
//         //   navigate(routes.prefCreateSCript.replace(":id", row?.id).replace(':type', "NAVCLONE"));
//           break;
//         case "DELETE":
//           deletePageNavScript(row.id);
//           break;
//       }
//     }
//   };

//   const DeleteUiFlowConfirmation: React.FC<DeleteConfirmationProps> = ({ tableType, row }) => (
//     <Popconfirm
//       title={`Delete ${tableType}`}
//       description="Are you sure you want to permanently delete this script?"
//       okText="Yes, Delete"
//       cancelText="Cancel"
//       okButtonProps={{ danger: true }}
//       onConfirm={() => tableActionHandler(tableType, "DELETE", row)}
//     >
//       <Tooltip title={`Delete ${tableType}`}>
//         <Spin spinning={deleteUiFlowSpinner[row.id] || false}>
//           <Button className="action-btn btn-delete" type="primary" danger icon={<DeleteOutlined />} />
//         </Spin>
//       </Tooltip>
//     </Popconfirm>
//   );

//   const DeletePageNavConfirmation: React.FC<DeleteConfirmationProps> = ({ tableType, row }) => (
//     <Popconfirm
//       title={`Delete ${tableType}`}
//       description="Are you sure you want to permanently delete this script?"
//       okText="Yes, Delete"
//       cancelText="Cancel"
//       okButtonProps={{ danger: true }}
//       onConfirm={() => tableActionHandler(tableType, "DELETE", row)}
//     >
//       <Tooltip title={`Delete ${tableType}`}>
//         <Spin spinning={deletePageNavSpinner[row.id] || false}>
//           <Button className="action-btn btn-delete" type="primary" danger icon={<DeleteOutlined />} />
//         </Spin>
//       </Tooltip>
//     </Popconfirm>
//   );

//   const UIFlowScriptAction: React.FC<ActionProps> = ({ row }) => (
//     <div className="action-button-group">
//       <Tooltip title="View Scenario">
//         <Button 
//           className="action-btn btn-view" 
//           type="primary" 
//           icon={<EyeOutlined />} 
//           onClick={() => tableActionHandler("UI Flow Scripts", "FLOWVIEW", row)} 
//         />
//       </Tooltip>
//       <DeleteUiFlowConfirmation tableType="UI Flow Scripts" row={row} />
//       <Tooltip title="Clone Script">
//         <Button 
//           className="action-btn btn-clone" 
//           icon={<SnippetsOutlined />} 
//           onClick={() => tableActionHandler("UI Flow Scripts", "CLONE", row)} 
//         />
//       </Tooltip>
//     </div>
//   );

//   const PageNavScriptAction: React.FC<ActionProps> = ({ row }) => (
//     <div className="action-button-group">
//       <Tooltip title="View Scenario">
//         <Button 
//           className="action-btn btn-view" 
//           type="primary" 
//           icon={<EyeOutlined />} 
//           onClick={() => tableActionHandler("Page Nav Script", "NAVVIEW", row)} 
//         />
//       </Tooltip>
//       <DeletePageNavConfirmation tableType="Page Nav Script" row={row} />
//       <Tooltip title="Clone Script">
//         <Button 
//           className="action-btn btn-clone" 
//           icon={<SnippetsOutlined />} 
//           onClick={() => tableActionHandler("Page Nav Script", "NAVCLONE", row)} 
//         />
//       </Tooltip>
//     </div>
//   );

//   const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.toLowerCase();
//     setSearchQuery(value);

//     const sourceData = isPageNav ? pageNavOriginalData : scriptOriginalData;
//     const filteredData = sourceData?.filter((item) =>
//       Object.values(item).some((val) => String(val).toLowerCase().includes(value))
//     );

//     if (isPageNav) {
//       setPageNavAllScript(filteredData);
//     } else {
//       setPerfBotAllScript(filteredData);
//     }
//   };

//   const reSetData = () => {
//     if (isPageNav) {
//       setPageNavAllScript(pageNavOriginalData);
//     } else {
//       setPerfBotAllScript(scriptOriginalData);
//     }
//   };

//   return (
//     <div className="scripts-container">
//       {/* Header Section */}
//       <div className="script-container-header">
//         <div className="script-header-title">
//           <h1 className="header-main-text">All Performance Scripts</h1>
//         </div>

//         {/* Right Search & Controls */}
//         <div className="perf-scripts-controls">
//           <div className="switch-toggle-pill">
//             <span className={`toggle-label ${!isPageNav ? 'active' : ''}`}>
//               <ApartmentOutlined /> UI Flow
//             </span>
//             <Switch 
//               checked={isPageNav} 
//               onChange={handleToggleChange} 
//               className="custom-switch"
//             />
//             <span className={`toggle-label ${isPageNav ? 'active' : ''}`}>
//               <CompassOutlined /> Page Nav
//             </span>
//           </div>

//           <div className="search-input-wrapper">
//             <Input
//               value={searchQuery}
//               prefix={<SearchOutlined className="search-icon" />}
//               placeholder="Search scripts by name or ID..."
//               onChange={handleSearch}
//               onPressEnter={reSetData}
//               allowClear
//               className="custom-search-input"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Main Table Content Body */}
//       <div className="script-contents-body">
//         {!isPageNav ? (
//           <div className="table-card-wrapper">
//             <div className="table-card-header">
//               <h3>UI Flow Scripts</h3>
//               <Badge 
//                 count={perfBotAllScript?.length || 0} 
//                 overflowCount={999} 
//                 showZero 
//                 className="script-count-badge" 
//               />
//             </div>
//             <ClientSideTableCard
//               title=""
//               scroll={{ y: "calc(100vh - 280px)" }}
//               columns={PERF_BOT_SCRIPT_TABLE_COLUMNS}
//               dataSource={perfBotAllScript?.map((row) => ({
//                 ...row,
//                 createdAt: row?.createdAt ? moment(row?.createdAt).format('YYYY-MM-DD HH:mm:ss') : "-",
//                 updatedAt: row?.updatedAt ? moment(row?.updatedAt).format('YYYY-MM-DD HH:mm:ss') : "-",
//                 tableAction: <UIFlowScriptAction row={row} />
//               }))}
//             />
//           </div>
//         ) : (
//           <div className="table-card-wrapper">
//             <div className="table-card-header">
//               <h3>Page Navigation Scripts</h3>
//               <Badge 
//                 count={pageNavAllScript?.length || 0} 
//                 overflowCount={999} 
//                 showZero 
//                 className="script-count-badge" 
//               />
//             </div>
//             <ClientSideTableCard
//               title=""
//               scroll={{ y: "calc(100vh - 280px)" }}
//               columns={PERF_BOT_PAGE_NAV_SCRIPT_TABLE_COLUMNS}
//               dataSource={pageNavAllScript?.map((row) => ({
//                 ...row,
//                 createdAt: row?.createdAt ? moment(row?.createdAt).format('YYYY-MM-DD HH:mm:ss') : "-",
//                 updatedAt: row?.updatedAt ? moment(row?.updatedAt).format('YYYY-MM-DD HH:mm:ss') : "-",
//                 action: <PageNavScriptAction row={row} />
//               }))}
//             />
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PerfBotScripts;


// import React, { useEffect, useState, ChangeEvent } from 'react';
// // import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import moment from 'moment';
// import { 
//   Button, 
//   Input, 
//   message, 
//   Popconfirm, 
//   Spin, 
//   Switch, 
//   Tooltip,
//   Badge,
//   Table
// } from 'antd';
// import { 
//   DeleteOutlined, 
//   EyeOutlined, 
//   SnippetsOutlined,
//   SearchOutlined,
//   CompassOutlined,
//   ApartmentOutlined
// } from '@ant-design/icons';

// import './perf-bot-scripts.css';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getProjectId } from '@/lib/auth';
// import { routes } from '@/constants/constant';
// import { 
//   PERF_BOT_PAGE_NAV_SCRIPT_TABLE_COLUMNS, 
//   PERF_BOT_SCRIPT_TABLE_COLUMNS 
// } from './perf-bot-scripts-common-constants';
// import { useRouter } from 'next/navigation';
// import { ROUTES } from '@/lib/routes';
// import PerfBotExecute from '../client-side-dashboard-common/client-script-execute/client-script-execute';

// // Interface Definitions
// interface ScriptItem {
//   id: any;
//   isDeleted?: boolean;
//   createdAt?: string;
//   updatedAt?: string;
//   [key: string]: any;
// }

// interface ActionProps {
//   row: ScriptItem;
// }

// interface DeleteConfirmationProps {
//   tableType: 'UI Flow Scripts' | 'Page Nav Script';
//   row: ScriptItem;
// }

// export const PerfBotScripts: React.FC = () => {
//   const [perfBotAllScript, setPerfBotAllScript] = useState<ScriptItem[]>();
//   const [scriptOriginalData, setScriptOriginalData] = useState<ScriptItem[]>();
//   const [pageNavAllScript, setPageNavAllScript] = useState<ScriptItem[]>();
//   const [pageNavOriginalData, setPageNavOriginalData] = useState<ScriptItem[]>();
  
//   const [loading, setLoading] = useState<boolean>(false);
//   const [isPageNav, setIsPageNav] = useState<boolean>(false);
//   const [deleteUiFlowSpinner, setDeleteUiFlowSpinner] = useState<Record<string, boolean>>({});
//   const [deletePageNavSpinner, setDeletePageNavSpinner] = useState<Record<string, boolean>>({});
//   const [searchQuery, setSearchQuery] = useState<string>('');

//   const projectId = getProjectId();

//   useEffect(() => {
//     if (projectId) {
//       getAllScripts();
//       getPageNavAllScripts();
//     }
//   }, [projectId]);

//   const getAllScripts = () => {
//     setLoading(true);
//     const currentProjectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_SCRIPT_GET_API;
    
//     axios.get(`${url}/${currentProjectId}`)
//       .then((res) => {
//         const filterData = res?.data?.data?.filter((item: ScriptItem) => item.isDeleted !== true);
//         setPerfBotAllScript(filterData);
//         setScriptOriginalData(filterData);
//       })
//       .catch(() => {
//         setPerfBotAllScript([]);
//         setScriptOriginalData([]);
//       })
//       .finally(() => setLoading(false));
//   };

//   const getPageNavAllScripts = () => {
//     setLoading(true);
//     const currentProjectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_GET_API;
    
//     axios.get(`${url}/${currentProjectId}`)
//       .then((res) => {
//         const filterData = res?.data?.data?.filter((item: ScriptItem) => item.isDeleted !== true);
//         setPageNavAllScript(filterData);
//         setPageNavOriginalData(filterData);
//       })
//       .catch(() => {
//         setPageNavAllScript([]);
//         setPageNavOriginalData([]);
//       })
//       .finally(() => setLoading(false));
//   };

//   const handleToggleChange = (checked: boolean) => {
//     setIsPageNav(checked);
//     setSearchQuery('');
//   };

//   const deleteUiFlowScript = (id: string) => {
//     setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: true }));

//     const url = END_POINTS.PERF_BOT_SCRIPT_DELETE_API;
//     axios.delete(`${url}/${id}`)
//       .then(() => onSuccessUiFlowDelete(id))
//       .catch(() => onFailureUiFlowDelete(id));
//   };

//   const onSuccessUiFlowDelete = (id: string) => {
//     getAllScripts();
//     message.success({ content: "Successfully deleted UI Flow Script" });

//     const url = END_POINTS.PERF_BOT_UI_FLOW_DELETE_API;
//     axios.delete(`${url}/${id}`)
//       .then(() => {
//         setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: false }));
//       })
//       .catch((error) => {
//         console.error("Error deleting UI flow:", error);
//         setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: false }));
//         message.error({ content: "Failed to delete related UI flow dependencies" });
//       });
//   };

//   const onFailureUiFlowDelete = (id: string) => {
//     setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: false }));
//     message.error({ content: "Failed to delete script" });
//   };

//   const deletePageNavScript = (id: string) => {
//     setDeletePageNavSpinner((prev) => ({ ...prev, [id]: true }));

//     const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_TESTCASE_DELETE_API;
//     axios.delete(`${url}/${id}`)
//       .then(() => {
//         const secondUrl = END_POINTS.PERF_BOT_PAGE_NAV_DELETE_SCRIPT_API;
//         axios.delete(`${secondUrl}/${id}`)
//           .then(() => {
//             message.success({ content: "Successfully deleted Page Nav Script" });
//           })
//           .catch((error) => {
//             console.error("Error deleting Page Nav Script dependency:", error);
//             message.error({ content: "Failed to delete related dependencies" });
//           })
//           .finally(() => {
//             setDeletePageNavSpinner((prev) => ({ ...prev, [id]: false }));
//             getPageNavAllScripts();
//           });
//       })
//       .catch(() => {
//         setDeletePageNavSpinner((prev) => ({ ...prev, [id]: false }));
//         message.error({ content: "Failed to delete Page Nav Script" });
//       });
//   };

// //   const tableActionHandler = (
// //     tableType: 'UI Flow Scripts' | 'Page Nav Script', 
// //     actionType: string, 
// //     row: ScriptItem
// //   ) => {
// //     if (tableType === "UI Flow Scripts") {
// //       switch (actionType) {
// //         case "FLOWVIEW":
// //           // navigate(routes.prefCreateSCript.replace(":id", row?.id).replace(':type', "FLOWVIEW"));
// //           break;
// //         case "DELETE":
// //           deleteUiFlowScript(row.id);
// //           break;
// //         case "CLONE":
// //           // navigate(routes.prefCreateSCript.replace(":id", row?.id).replace(':type', "FLOWCLONE"));
// //           break;
// //       }
// //     } else if (tableType === "Page Nav Script") {
// //       switch (actionType) {
// //         case "NAVVIEW":
// //           // navigate(routes.prefCreateSCript.replace(":id", row?.id).replace(':type', "NAVVIEW"));
// //           break;
// //         case "NAVCLONE":
// //           // navigate(routes.prefCreateSCript.replace(":id", row?.id).replace(':type', "NAVCLONE"));
// //           break;
// //         case "DELETE":
// //           deletePageNavScript(row.id);
// //           break;
// //       }
// //     }
// //   };

// const router = useRouter();

//   // 2. Updated tableActionHandler
//   const tableActionHandler = (
//     tableType: 'UI Flow Scripts' | 'Page Nav Script', 
//     actionType: string, 
//     row: ScriptItem
//   ) => {
//     if (tableType === "UI Flow Scripts") {
//       switch (actionType) {
//         case "FLOWVIEW":
//           router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS_VIEW}?id=${row.id}&type=FLOWVIEW`);
//           break;
//         case "DELETE":
//           deleteUiFlowScript(row.id);
//           break;
//         case "CLONE":
//           router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS_VIEW}?id=${row.id}&type=FLOWCLONE`);
//           break;
//       }
//     } else if (tableType === "Page Nav Script") {
//       switch (actionType) {
//         case "NAVVIEW":
//           router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS_VIEW}?id=${row.id}&type=NAVVIEW`);
//           break;
//         case "NAVCLONE":
//           router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS_VIEW}?id=${row.id}&type=NAVCLONE`);
//           break;
//         case "DELETE":
//           deletePageNavScript(row.id);
//           break;
//       }
//     }
//   };

//   const DeleteUiFlowConfirmation: React.FC<DeleteConfirmationProps> = ({ tableType, row }) => (
//     <Popconfirm
//       title={`Delete ${tableType}`}
//       description="Are you sure you want to permanently delete this script?"
//       okText="Yes, Delete"
//       cancelText="Cancel"
//       okButtonProps={{ danger: true }}
//       onConfirm={() => tableActionHandler(tableType, "DELETE", row)}
//     >
//       <Tooltip title={`Delete ${tableType}`}>
//         <Spin spinning={deleteUiFlowSpinner[row.id] || false}>
//           <Button className="action-btn btn-delete" type="primary" danger icon={<DeleteOutlined />} />
//         </Spin>
//       </Tooltip>
//     </Popconfirm>
//   );

//   const DeletePageNavConfirmation: React.FC<DeleteConfirmationProps> = ({ tableType, row }) => (
//     <Popconfirm
//       title={`Delete ${tableType}`}
//       description="Are you sure you want to permanently delete this script?"
//       okText="Yes, Delete"
//       cancelText="Cancel"
//       okButtonProps={{ danger: true }}
//       onConfirm={() => tableActionHandler(tableType, "DELETE", row)}
//     >
//       <Tooltip title={`Delete ${tableType}`}>
//         <Spin spinning={deletePageNavSpinner[row.id] || false}>
//           <Button className="action-btn btn-delete" type="primary" danger icon={<DeleteOutlined />} />
//         </Spin>
//       </Tooltip>
//     </Popconfirm>
//   );

// //   const UIFlowScriptAction: React.FC<ActionProps> = ({ row }) => (
// //     <div className="action-button-group">
// //         <PerfBotExecute row={row} />
// //       <Tooltip title="View Scenario">
// //         <Button 
// //           className="action-btn btn-view" 
// //           type="primary" 
// //           icon={<EyeOutlined />} 
// //           onClick={() => tableActionHandler("UI Flow Scripts", "FLOWVIEW", row)} 
// //         />
// //       </Tooltip>
// //       <DeleteUiFlowConfirmation tableType="UI Flow Scripts" row={row} />
// //       <Tooltip title="Clone Script">
// //         <Button 
// //           className="action-btn btn-clone" 
// //           icon={<SnippetsOutlined />} 
// //           onClick={() => tableActionHandler("UI Flow Scripts", "CLONE", row)} 
// //         />
// //       </Tooltip>
// //     </div>
// //   );

// //   const PageNavScriptAction: React.FC<ActionProps> = ({ row }) => (
// //     <div className="action-button-group">
// //         <PerfBotExecute row={row} />
// //       <Tooltip title="View Scenario">
// //         <Button 
// //           className="action-btn btn-view" 
// //           type="primary" 
// //           icon={<EyeOutlined />} 
// //           onClick={() => tableActionHandler("Page Nav Script", "NAVVIEW", row)} 
// //         />
// //       </Tooltip>
// //       <DeletePageNavConfirmation tableType="Page Nav Script" row={row} />
// //       <Tooltip title="Clone Script">
// //         <Button 
// //           className="action-btn btn-clone" 
// //           icon={<SnippetsOutlined />} 
// //           onClick={() => tableActionHandler("Page Nav Script", "NAVCLONE", row)} 
// //         />
// //       </Tooltip>
// //     </div>
// //   );

// // 1. Updated UI Flow Action Wrapper
//   const UIFlowScriptAction: React.FC<ActionProps> = ({ row }) => {
//     // Explicitly add scriptType as "UI_FLOW" (or your backend expected enum/string)
//     const rowWithScriptType = { ...row, scriptType: row.scriptType || "UI_FLOW" };

//     return (
//       <div className="action-button-group">
//         <PerfBotExecute row={rowWithScriptType} />
//         <Tooltip title="View Scenario">
//           <Button 
//             className="action-btn btn-view" 
//             type="primary" 
//             icon={<EyeOutlined />} 
//             onClick={() => tableActionHandler("UI Flow Scripts", "FLOWVIEW", row)} 
//           />
//         </Tooltip>
//         <DeleteUiFlowConfirmation tableType="UI Flow Scripts" row={row} />
//         <Tooltip title="Clone Script">
//           <Button 
//             className="action-btn btn-clone" 
//             icon={<SnippetsOutlined />} 
//             onClick={() => tableActionHandler("UI Flow Scripts", "CLONE", row)} 
//           />
//         </Tooltip>
//       </div>
//     );
//   };

//   // 2. Updated Page Nav Action Wrapper
//   const PageNavScriptAction: React.FC<ActionProps> = ({ row }) => {
//     // Explicitly add scriptType as "PAGE_NAV"
//     const rowWithScriptType = { ...row, scriptType: row.scriptType || "PAGE_NAV" };

//     return (
//       <div className="action-button-group">
//         <PerfBotExecute row={rowWithScriptType} />
//         <Tooltip title="View Scenario">
//           <Button 
//             className="action-btn btn-view" 
//             type="primary" 
//             icon={<EyeOutlined />} 
//             onClick={() => tableActionHandler("Page Nav Script", "NAVVIEW", row)} 
//           />
//         </Tooltip>
//         <DeletePageNavConfirmation tableType="Page Nav Script" row={row} />
//         <Tooltip title="Clone Script">
//           <Button 
//             className="action-btn btn-clone" 
//             icon={<SnippetsOutlined />} 
//             onClick={() => tableActionHandler("Page Nav Script", "NAVCLONE", row)} 
//           />
//         </Tooltip>
//       </div>
//     );
//   };

//   const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.toLowerCase();
//     setSearchQuery(value);

//     const sourceData = isPageNav ? pageNavOriginalData : scriptOriginalData;
//     const filteredData = sourceData?.filter((item) =>
//       Object.values(item).some((val) => String(val).toLowerCase().includes(value))
//     );

//     if (isPageNav) {
//       setPageNavAllScript(filteredData);
//     } else {
//       setPerfBotAllScript(filteredData);
//     }
//   };

//   const reSetData = () => {
//     if (isPageNav) {
//       setPageNavAllScript(pageNavOriginalData);
//     } else {
//       setPerfBotAllScript(scriptOriginalData);
//     }
//   };

//   return (
//     <div className="scripts-container">
//       {/* Header Section */}
//       <div className="script-container-header">
//         <div className="script-header-title">
//           <h1 className="header-main-text">All Performance Scripts</h1>
//         </div>

//         {/* Right Search & Controls */}
//         <div className="perf-scripts-controls">
//           <div className="switch-toggle-pill">
//             <span className={`toggle-label ${!isPageNav ? 'active' : ''}`}>
//               <ApartmentOutlined /> UI Flow
//             </span>
//             <Switch 
//               checked={isPageNav} 
//               onChange={handleToggleChange} 
//               className="custom-switch"
//             />
//             <span className={`toggle-label ${isPageNav ? 'active' : ''}`}>
//               <CompassOutlined /> Page Nav
//             </span>
//           </div>

//           <div className="search-input-wrapper">
//             <Input
//               value={searchQuery}
//               prefix={<SearchOutlined className="search-icon" />}
//               placeholder="Search scripts by name or ID..."
//               onChange={handleSearch}
//               onPressEnter={reSetData}
//               allowClear
//               className="custom-search-input"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Direct Ant Design Table Implementation */}
//       <div className="script-contents-body">
//         <div className="table-card-wrapper">
//           <div className="table-card-header">
//             <h3>{isPageNav ? "Page Navigation Scripts" : "UI Flow Scripts"}</h3>
//             <Badge 
//               count={isPageNav ? (pageNavAllScript?.length || 0) : (perfBotAllScript?.length || 0)} 
//               overflowCount={999} 
//               showZero 
//               className="script-count-badge" 
//             />
//           </div>

//           <Table
//             rowKey="id"
//             loading={loading}
//             scroll={{ y: "calc(100vh - 280px)" }}
//             columns={(isPageNav ? PERF_BOT_PAGE_NAV_SCRIPT_TABLE_COLUMNS : PERF_BOT_SCRIPT_TABLE_COLUMNS) as any}
//             dataSource={(isPageNav ? pageNavAllScript : perfBotAllScript)?.map((row) => ({
//               ...row,
//               createdAt: row?.createdAt ? moment(row?.createdAt).format('YYYY-MM-DD HH:mm:ss') : "-",
//               updatedAt: row?.updatedAt ? moment(row?.updatedAt).format('YYYY-MM-DD HH:mm:ss') : "-",
//               tableAction: <UIFlowScriptAction row={row} />,
//               action: <PageNavScriptAction row={row} />
//             }))}
//             pagination={{
//               defaultPageSize: 10,
//               showSizeChanger: true,
//               pageSizeOptions: ['10', '20', '50', '100'],
//               showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} scripts`
//             }}
//             className="custom-antd-table"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PerfBotScripts;

import React, { useEffect, useState, ChangeEvent } from 'react';
import axios from 'axios';
import moment from 'moment';
import { 
  Button, 
  Input, 
  message, 
  Popconfirm, 
  Spin, 
  Switch, 
  Tooltip,
  Badge,
  Table
} from 'antd';
import { 
  DeleteOutlined, 
  EyeOutlined, 
  SnippetsOutlined,
  SearchOutlined,
  CompassOutlined,
  ApartmentOutlined
} from '@ant-design/icons';

import './perf-bot-scripts.css';
import { END_POINTS } from '@/constants/EndPoints';
import { getProjectId } from '@/lib/auth';
import { 
  PERF_BOT_PAGE_NAV_SCRIPT_TABLE_COLUMNS, 
  PERF_BOT_SCRIPT_TABLE_COLUMNS 
} from './perf-bot-scripts-common-constants';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/routes';
import PerfBotExecute from '../client-side-dashboard-common/client-script-execute/client-script-execute';

// Interface Definitions
interface ScriptItem {
  id: any;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

interface ActionProps {
  row: ScriptItem;
}

interface DeleteConfirmationProps {
  tableType: 'UI Flow Scripts' | 'Page Nav Script';
  row: ScriptItem;
}

export const PerfBotScripts: React.FC = () => {
  const [perfBotAllScript, setPerfBotAllScript] = useState<ScriptItem[]>();
  const [scriptOriginalData, setScriptOriginalData] = useState<ScriptItem[]>();
  const [pageNavAllScript, setPageNavAllScript] = useState<ScriptItem[]>();
  const [pageNavOriginalData, setPageNavOriginalData] = useState<ScriptItem[]>();
  
  const [loading, setLoading] = useState<boolean>(false);
  const [isPageNav, setIsPageNav] = useState<boolean>(false);
  const [deleteUiFlowSpinner, setDeleteUiFlowSpinner] = useState<Record<string, boolean>>({});
  const [deletePageNavSpinner, setDeletePageNavSpinner] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Project ID ko local state me trace karenge
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);

  const router = useRouter();

  // Helper API Callers (jo explicit projectId parameter accept karte hain)
  const getAllScripts = (pId: string) => {
    setLoading(true);
    const url = END_POINTS.PERF_BOT_SCRIPT_GET_API;
    
    axios.get(`${url}/${pId}`)
      .then((res) => {
        const filterData = res?.data?.data?.filter((item: ScriptItem) => item.isDeleted !== true);
        setPerfBotAllScript(filterData);
        setScriptOriginalData(filterData);
      })
      .catch(() => {
        setPerfBotAllScript([]);
        setScriptOriginalData([]);
      })
      .finally(() => setLoading(false));
  };

  const getPageNavAllScripts = (pId: string) => {
    setLoading(true);
    const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_GET_API;
    
    axios.get(`${url}/${pId}`)
      .then((res) => {
        const filterData = res?.data?.data?.filter((item: ScriptItem) => item.isDeleted !== true);
        setPageNavAllScript(filterData);
        setPageNavOriginalData(filterData);
      })
      .catch(() => {
        setPageNavAllScript([]);
        setPageNavOriginalData([]);
      })
      .finally(() => setLoading(false));
  };

  const fetchAllProjectData = (pId: string) => {
    getAllScripts(pId);
    getPageNavAllScripts(pId);
  };

  // Har 500ms par check hoga ki project change hua ya nahi
  useEffect(() => {
    const initialId = getProjectId();
    if (initialId) {
      setCurrentProjectId(initialId);
      fetchAllProjectData(initialId);
    }

    const intervalId = setInterval(() => {
      const latestId = getProjectId();

      setCurrentProjectId((prevId) => {
        if (latestId && latestId !== prevId) {
          // Project ID change hone par automatic APIs fire hongi
          fetchAllProjectData(latestId);
          return latestId;
        }
        return prevId;
      });
    }, 500);

    return () => clearInterval(intervalId);
  }, []);

  const handleToggleChange = (checked: boolean) => {
    setIsPageNav(checked);
    setSearchQuery('');
  };

  const deleteUiFlowScript = (id: string) => {
    setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: true }));

    const url = END_POINTS.PERF_BOT_SCRIPT_DELETE_API;
    axios.delete(`${url}/${id}`)
      .then(() => onSuccessUiFlowDelete(id))
      .catch(() => onFailureUiFlowDelete(id));
  };

  const onSuccessUiFlowDelete = (id: string) => {
    if (currentProjectId) getAllScripts(currentProjectId);
    message.success({ content: "Successfully deleted UI Flow Script" });

    const url = END_POINTS.PERF_BOT_UI_FLOW_DELETE_API;
    axios.delete(`${url}/${id}`)
      .then(() => {
        setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: false }));
      })
      .catch((error) => {
        console.error("Error deleting UI flow:", error);
        setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: false }));
        message.error({ content: "Failed to delete related UI flow dependencies" });
      });
  };

  const onFailureUiFlowDelete = (id: string) => {
    setDeleteUiFlowSpinner((prev) => ({ ...prev, [id]: false }));
    message.error({ content: "Failed to delete script" });
  };

  const deletePageNavScript = (id: string) => {
    setDeletePageNavSpinner((prev) => ({ ...prev, [id]: true }));

    const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_TESTCASE_DELETE_API;
    axios.delete(`${url}/${id}`)
      .then(() => {
        const secondUrl = END_POINTS.PERF_BOT_PAGE_NAV_DELETE_SCRIPT_API;
        axios.delete(`${secondUrl}/${id}`)
          .then(() => {
            message.success({ content: "Successfully deleted Page Nav Script" });
          })
          .catch((error) => {
            console.error("Error deleting Page Nav Script dependency:", error);
            message.error({ content: "Failed to delete related dependencies" });
          })
          .finally(() => {
            setDeletePageNavSpinner((prev) => ({ ...prev, [id]: false }));
            if (currentProjectId) getPageNavAllScripts(currentProjectId);
          });
      })
      .catch(() => {
        setDeletePageNavSpinner((prev) => ({ ...prev, [id]: false }));
        message.error({ content: "Failed to delete Page Nav Script" });
      });
  };

  const tableActionHandler = (
    tableType: 'UI Flow Scripts' | 'Page Nav Script', 
    actionType: string, 
    row: ScriptItem
  ) => {
    if (tableType === "UI Flow Scripts") {
      switch (actionType) {
        case "FLOWVIEW":
          router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS_VIEW}?id=${row.id}&type=FLOWVIEW`);
          break;
        case "DELETE":
          deleteUiFlowScript(row.id);
          break;
        case "CLONE":
          router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS_VIEW}?id=${row.id}&type=FLOWCLONE`);
          break;
      }
    } else if (tableType === "Page Nav Script") {
      switch (actionType) {
        case "NAVVIEW":
          router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS_VIEW}?id=${row.id}&type=NAVVIEW`);
          break;
        case "NAVCLONE":
          router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS_VIEW}?id=${row.id}&type=NAVCLONE`);
          break;
        case "DELETE":
          deletePageNavScript(row.id);
          break;
      }
    }
  };

  const DeleteUiFlowConfirmation: React.FC<DeleteConfirmationProps> = ({ tableType, row }) => (
    <Popconfirm
      title={`Delete ${tableType}`}
      description="Are you sure you want to permanently delete this script?"
      okText="Yes, Delete"
      cancelText="Cancel"
      okButtonProps={{ danger: true }}
      onConfirm={() => tableActionHandler(tableType, "DELETE", row)}
    >
      <Tooltip title={`Delete ${tableType}`}>
        <Spin spinning={deleteUiFlowSpinner[row.id] || false}>
          <Button className="action-btn btn-delete" type="primary" danger icon={<DeleteOutlined />} />
        </Spin>
      </Tooltip>
    </Popconfirm>
  );

  const DeletePageNavConfirmation: React.FC<DeleteConfirmationProps> = ({ tableType, row }) => (
    <Popconfirm
      title={`Delete ${tableType}`}
      description="Are you sure you want to permanently delete this script?"
      okText="Yes, Delete"
      cancelText="Cancel"
      okButtonProps={{ danger: true }}
      onConfirm={() => tableActionHandler(tableType, "DELETE", row)}
    >
      <Tooltip title={`Delete ${tableType}`}>
        <Spin spinning={deletePageNavSpinner[row.id] || false}>
          <Button className="action-btn btn-delete" type="primary" danger icon={<DeleteOutlined />} />
        </Spin>
      </Tooltip>
    </Popconfirm>
  );

  const UIFlowScriptAction: React.FC<ActionProps> = ({ row }) => {
    const rowWithScriptType = { ...row, scriptType: row.scriptType || "UI_FLOW" };

    return (
      <div className="action-button-group">
        <PerfBotExecute row={rowWithScriptType} />
        <Tooltip title="View Scenario">
          <Button 
            className="action-btn btn-view" 
            type="primary" 
            icon={<EyeOutlined />} 
            onClick={() => tableActionHandler("UI Flow Scripts", "FLOWVIEW", row)} 
          />
        </Tooltip>
        <DeleteUiFlowConfirmation tableType="UI Flow Scripts" row={row} />
        <Tooltip title="Clone Script">
          <Button 
            className="action-btn btn-clone" 
            icon={<SnippetsOutlined />} 
            onClick={() => tableActionHandler("UI Flow Scripts", "CLONE", row)} 
          />
        </Tooltip>
      </div>
    );
  };

  const PageNavScriptAction: React.FC<ActionProps> = ({ row }) => {
    const rowWithScriptType = { ...row, scriptType: row.scriptType || "PAGE_NAV" };

    return (
      <div className="action-button-group">
        <PerfBotExecute row={rowWithScriptType} />
        <Tooltip title="View Scenario">
          <Button 
            className="action-btn btn-view" 
            type="primary" 
            icon={<EyeOutlined />} 
            onClick={() => tableActionHandler("Page Nav Script", "NAVVIEW", row)} 
          />
        </Tooltip>
        <DeletePageNavConfirmation tableType="Page Nav Script" row={row} />
        <Tooltip title="Clone Script">
          <Button 
            className="action-btn btn-clone" 
            icon={<SnippetsOutlined />} 
            onClick={() => tableActionHandler("Page Nav Script", "NAVCLONE", row)} 
          />
        </Tooltip>
      </div>
    );
  };

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();
    setSearchQuery(value);

    const sourceData = isPageNav ? pageNavOriginalData : scriptOriginalData;
    const filteredData = sourceData?.filter((item) =>
      Object.values(item).some((val) => String(val).toLowerCase().includes(value))
    );

    if (isPageNav) {
      setPageNavAllScript(filteredData);
    } else {
      setPerfBotAllScript(filteredData);
    }
  };

  const reSetData = () => {
    if (isPageNav) {
      setPageNavAllScript(pageNavOriginalData);
    } else {
      setPerfBotAllScript(scriptOriginalData);
    }
  };

  return (
    <div className="scripts-container">
      {/* Header Section */}
      <div className="script-container-header">
        <div className="script-header-title">
          <h1 className="header-main-text">All Performance Scripts</h1>
        </div>

        {/* Right Search & Controls */}
        <div className="perf-scripts-controls">
          <div className="switch-toggle-pill">
            <span className={`toggle-label ${!isPageNav ? 'active' : ''}`}>
              <ApartmentOutlined /> UI Flow
            </span>
            <Switch 
              checked={isPageNav} 
              onChange={handleToggleChange} 
              className="custom-switch"
            />
            <span className={`toggle-label ${isPageNav ? 'active' : ''}`}>
              <CompassOutlined /> Page Nav
            </span>
          </div>

          <div className="search-input-wrapper">
            <Input
              value={searchQuery}
              prefix={<SearchOutlined className="search-icon" />}
              placeholder="Search scripts by name or ID..."
              onChange={handleSearch}
              onPressEnter={reSetData}
              allowClear
              className="custom-search-input"
            />
          </div>
        </div>
      </div>

      {/* Direct Ant Design Table Implementation */}
      <div className="script-contents-body">
        <div className="table-card-wrapper">
          <div className="table-card-header">
            <h3>{isPageNav ? "Page Navigation Scripts" : "UI Flow Scripts"}</h3>
            <Badge 
              count={isPageNav ? (pageNavAllScript?.length || 0) : (perfBotAllScript?.length || 0)} 
              overflowCount={999} 
              showZero 
              className="script-count-badge" 
            />
          </div>

          <Table
            rowKey="id"
            loading={loading}
            scroll={{ y: "calc(100vh - 280px)" }}
            columns={(isPageNav ? PERF_BOT_PAGE_NAV_SCRIPT_TABLE_COLUMNS : PERF_BOT_SCRIPT_TABLE_COLUMNS) as any}
            dataSource={(isPageNav ? pageNavAllScript : perfBotAllScript)?.map((row) => ({
              ...row,
              createdAt: row?.createdAt ? moment(row?.createdAt).format('YYYY-MM-DD HH:mm:ss') : "-",
              updatedAt: row?.updatedAt ? moment(row?.updatedAt).format('YYYY-MM-DD HH:mm:ss') : "-",
              tableAction: <UIFlowScriptAction row={row} />,
              action: <PageNavScriptAction row={row} />
            }))}
            pagination={{
              defaultPageSize: 10,
              showSizeChanger: true,
              pageSizeOptions: ['10', '20', '50', '100'],
              showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} scripts`
            }}
            className="custom-antd-table"
          />
        </div>
      </div>
    </div>
  );
};

export default PerfBotScripts;