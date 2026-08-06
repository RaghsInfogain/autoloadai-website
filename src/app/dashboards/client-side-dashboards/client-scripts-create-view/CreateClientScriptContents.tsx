// import React, { useEffect, useState, ChangeEvent } from 'react';
// import axios from 'axios';
// import { 
//   Button, 
//   Input, 
//   message, 
//   Select, 
//   Table, 
//   Tooltip, 
//   Tag, 
//   Badge,
//   Card
// } from 'antd';
// import { 
// //   FileOutlined, 
//   PlayCircleOutlined, 
//   ReloadOutlined, 
//   SaveOutlined, 
//   PlusOutlined, 
//   CheckCircleOutlined,
//   ThunderboltOutlined,
//   BlockOutlined,
//   CodeOutlined
// } from '@ant-design/icons';

// import './create-client-script-contents.css';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getProjectId } from '@/lib/auth';
// import { routes } from '@/constants/constant';
// import { PAGE_NAV_CREATE_SCRIPT_TABLE_COLUMN, UI_FLOW_CREAT_SCRIPT_TABLE_COLUMN } from './create-script-table-data-constants';
// import { ROUTES } from '@/lib/routes';
// import { useParams, useRouter, useSearchParams } from 'next/navigation';

// // Import Column Configurations
// // import { 
// //   PAGE_NAV_CREATE_SCRIPT_TABLE_COLUMN, 
// //   UI_FLOW_CREAT_SCRIPT_TABLE_COLUMN 
// // } from '../create-script-common-constants/create-script-table-data-constants';

// // Interfaces
// export interface ScriptStepRow {
//   key?:any | number | string;
//   id?: any;
//   step?: string | number;
//   testCaseName?: string;
//   testCasesName?: string;
//   action?: string;
//   textToSet?: string;
//   elementToWait?: string;
//   elementIdentifier?: string;
//   selector?: string;
//   locator?: string;
//   parameter?: string | number;
//   request?: string;
//   objectName?: string;
//   scriptId?: string;
//   projectId?: any;
//   frameSelector?: string;
//   timeout?: number;
//   deleted?: boolean;
//   pagePathUrl?: string;
//   elementSelector?: string;
//   timerValue?: string | number;
//   createdAt?: string;
//   [key: string]: any;
// }

// export const CreateScriptContents: React.FC = () => {
//   const params = useParams<{ id?: string; type?: string }>();
//   // const navigate = useNavigate();
// const router = useRouter();
//   const [selectedValue, setSelectedValue] = useState<'static' | 'scripted' | undefined>();
//   const [uiFlowId, setUIFlowId] = useState<string | undefined>();
//   const [uiFLowType, setUiFLowType] = useState<string | undefined>();
  
//   const [scriptViewDataSource, setScriptViewDataSource] = useState<ScriptStepRow[]>([]);
//   const [pageNavDataSource, setPageNavDataSource] = useState<ScriptStepRow[]>([]);
  
//   const [name, setTestName] = useState<string>('');
//   const [flowCreatedAt, setCreatedAt] = useState<string | undefined>();
//   const [loading, setLoading] = useState<boolean>(false);

//   // Selected step state for the "Step Interaction Details" section
//   const [selectedRowIndex, setSelectedRowIndex] = useState<number>(0);
//   const searchParams = useSearchParams();

//   // URL Query Params Read Karo
//  const id = searchParams.get('id');
//   const type = searchParams.get('type');

//   // useEffect(() => {
//   //   setUIFlowId(params.id);
//   //   setUiFLowType(params.type);
//   // }, [params.id, params.type]);

//   // useEffect(() => {
//   //   if (uiFlowId && (params.type === "FLOWVIEW" || params.type === "FLOWCLONE")) {
//   //     getUiFlowScriptById();
//   //     getScriptData();
//   //   } else if (uiFlowId && (params.type === "NAVVIEW" || params.type === "NAVCLONE")) {
//   //     getPageNavScriptById();
//   //     getNavScriptData();
//   //   }
//   // }, [uiFlowId, params.type]);

//   // useEffect(() => {
//   //   if (params.type === "FLOWVIEW" || params.type === "FLOWCLONE") {
//   //     setSelectedValue("scripted");
//   //   } else if (params.type === "NAVVIEW" || params.type === "NAVCLONE") {
//   //     setSelectedValue("static");
//   //   } else {
//   //     setSelectedValue("scripted"); // Defaulting to UI Flow
//   //   }
//   // }, [params.type]);

//   useEffect(() => {
//     // 1. Set ID and Type States
//     setUIFlowId(id || undefined);
//     setUiFLowType(type || undefined);

//     // 2. Tab Selection State Update
//     if (type === "NAVVIEW" || type === "NAVCLONE") {
//       setSelectedValue("static");
//     } else {
//       setSelectedValue("scripted");
//     }

//     // 3. API Calls
//     if (id) {
//       if (type === "FLOWVIEW" || type === "FLOWCLONE") {
//         getUiFlowScriptById();
//         getScriptData();
//       } else if (type === "NAVVIEW" || type === "NAVCLONE") {
//         getPageNavScriptById();
//         getNavScriptData();
//       }
//     }
//   }, [id, type]);

//   // Data Handlers
//   const handleChange = (dataIndex: string, key: string | number, value: any) => {
//     const newData = [...scriptViewDataSource];
//     const index = newData.findIndex((item) => item.id === key || item.key === key); 
//     if (index > -1) {
//       newData[index][dataIndex] = value;
//       setScriptViewDataSource(newData);
//     }
//   };

//   const pageNavHandleChange = (dataIndex: string, key: string | number, value: any) => {
//     const newNavData = [...pageNavDataSource];
//     const index = newNavData.findIndex((item) => item.key === key || item.id === key);
//     if (index > -1) {
//       newNavData[index] = {
//         ...newNavData[index],
//         [dataIndex]: value,
//       };
//       setPageNavDataSource(newNavData);
//     }
//   };

//   const handleUpdateRow = async (record: ScriptStepRow) => {
//     const projectId = getProjectId();
//     const updateApiUrl = "http://localhost:8084/api/cdp/update-step";

//     const payload = {
//       id: record.id,
//       testCaseName: record.testCaseName,
//       scriptId: record.scriptId,
//       projectId: projectId,
//       step: record.step,
//       objectName: record.objectName,
//       action: record.action,
//       selector: record.selector || "",
//       frameSelector: record.frameSelector || "",
//       locator: record.locator || "NA",
//       request: record.request || "",
//       parameter: record.parameter !== null ? String(record.parameter) : "",
//       elementToWait: record.elementToWait || "NA",
//       elementIdentifier: record.elementIdentifier || "NA",
//       timeout: 0,
//       deleted: record.deleted || false,
//     };

//     try {
//       const response = await axios.put(updateApiUrl, payload);
//       if (response.status === 200) {
//         message.success({ content: `Step ID: ${record.id} Updated Successfully!` });
//         getUiFlowScriptById();
//       } else {
//         message.error({ content: `Failed to update step: ${response.statusText}` });
//       }
//     } catch (error: any) {
//       console.error("Error updating step:", error);
//       message.error({ content: `Network or Server Error: ${error.message}` });
//     }
//   };

//   const handleUpdateAllScripts = async () => {
//     if (scriptViewDataSource.length === 0) {
//       message.info('No steps available to update.');
//       return;
//     }

//     try {
//       const response = await fetch('https://autoloadai.com:8083/api/cdp/update-all', {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(scriptViewDataSource),
//       });

//       if (response.ok) {
//         message.success('All steps updated successfully!');
//         getUiFlowScriptById();
//       } else {
//         const errorBody = await response.json();
//         message.error(`Failed to update scripts: ${errorBody.message || response.statusText}`);
//       }
//     } catch (error) {
//       console.error('Network or unexpected error during update:', error);
//       message.error('An unexpected error occurred. Please try again.');
//     }
//   };

//   const handleAddRow = () => {
//     const newRowKey = scriptViewDataSource.length > 0 
//       ? Math.max(...scriptViewDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newData: ScriptStepRow = {
//       key: newRowKey,
//       step: scriptViewDataSource.length + 1,
//       testCaseName: name,
//       action: "Click",
//       textToSet: '',
//       elementToWait: 'XPath',
//       elementIdentifier: "",
//       selector: "//button[@class='btn']",
//       locator: "XPATH",
//       parameter: "",
//       request: "",
//       objectName: "New_Object",
//       scriptId: uiFlowId,
//       projectId: getProjectId(),
//       frameSelector: "",
//       timeout: 3000,
//       deleted: false
//     };
//     setScriptViewDataSource([...scriptViewDataSource, newData]);
//   };

//   const handleAddRowLine = (index: number) => {
//     const newRowKey = scriptViewDataSource.length > 0 
//       ? Math.max(...scriptViewDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newRow: ScriptStepRow = {
//       key: newRowKey,
//       step: index + 2,
//       testCaseName: name,
//       action: "Click",
//       textToSet: '',
//       elementToWait: '',
//       elementIdentifier: "",
//       selector: "",
//       locator: "XPATH",
//       parameter: "",
//       request: "",
//       objectName: "",
//       scriptId: uiFlowId,
//       projectId: getProjectId(),
//       frameSelector: "",
//       timeout: 0,
//       deleted: false
//     };

//     const updatedData = [...scriptViewDataSource];
//     updatedData.splice(index + 1, 0, newRow);
//     setScriptViewDataSource(updatedData);
//   };

//   const handlePageNavAddRow = () => {
//     const newRowKey = pageNavDataSource.length > 0 
//       ? Math.max(...pageNavDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newNavData: ScriptStepRow = {
//       key: newRowKey,
//       testCasesName: name,
//       elementIdentifier: "",
//       timerValue: "1000",
//       pagePathUrl: "/dashboard",
//       elementSelector: "",
//       projectId: getProjectId(),
//     };
//     setPageNavDataSource([...pageNavDataSource, newNavData]);
//   };

//   const handleNAVAddRowLine = (index: number) => {
//     const newRowKey = pageNavDataSource.length > 0 
//       ? Math.max(...pageNavDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newRow: ScriptStepRow = {
//       key: newRowKey,
//       testCasesName: name,
//       pagePathUrl: "",
//       elementIdentifier: "",
//       elementSelector: "",
//       timerValue: "",
//       projectId: getProjectId(),
//     };

//     const updatedData = [...pageNavDataSource];
//     updatedData.splice(index + 1, 0, newRow);
//     setPageNavDataSource(updatedData);
//   };

//   const handleRemoveRow = (index: number) => {
//     const updatedData = [...scriptViewDataSource];
//     updatedData.splice(index, 1);
//     setScriptViewDataSource(updatedData);
//   };

//   const handleNAVRemoveRow = (index: number) => {
//     const updatedData = [...pageNavDataSource];
//     updatedData.splice(index, 1);
//     setPageNavDataSource(updatedData);
//   };

//   // API Call Helpers
//   const getUiFlowScriptById = () => {
//     setLoading(true);
//     const projectId = getProjectId();
//     const url = END_POINTS.GET_ALL__PERF_BOT_SCRIPT_API;
//     axios.get(`${url}/${projectId}/${uiFlowId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           const dataWithKeys = res.data.data.map((item: ScriptStepRow, idx: number) => ({
//             ...item,
//             key: item.id || idx + 1
//           }));
//           setScriptViewDataSource(dataWithKeys);
//         } else {
//           setScriptViewDataSource([]);
//         }
//       })
//       .catch(() => setScriptViewDataSource([]))
//       .finally(() => setLoading(false));
//   };

//   const getPageNavScriptById = () => {
//     setLoading(true);
//     const projectId = getProjectId();
//     const url = END_POINTS.GET_PERF_BOT_PGE_NAV_API;
//     axios.get(`${url}/${projectId}/${uiFlowId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           const dataWithKeys = res.data.data.map((item: ScriptStepRow, idx: number) => ({
//             ...item,
//             key: item.id || idx + 1
//           }));
//           setPageNavDataSource(dataWithKeys);
//         } else {
//           setPageNavDataSource([]);
//         }
//       })
//       .catch(() => setPageNavDataSource([]))
//       .finally(() => setLoading(false));
//   };

//   const getScriptData = () => {
//     const projectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_SCRIPT_GET_API;
//     axios.get(`${url}/${projectId}/${uiFlowId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           setTestName(res.data.data.name);
//           setCreatedAt(res.data.data.createdAt);
//         }
//       });
//   };

//   const getNavScriptData = () => {
//     const projectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_GET_API;
//     axios.get(`${url}/${projectId}/${uiFlowId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           setTestName(res.data.data.name);
//           setCreatedAt(res.data.data.createdAt);
//         }
//       });
//   };

//   const saveUiFLowScript = () => {
//     const projectId = getProjectId();
//     const saveTestCaseUrl = END_POINTS.PERF_BOT_SCRIPT_SAVE_API;

//     const testCase = scriptViewDataSource.map((row) => ({
//       testCaseName: row?.testCaseName,
//       elementIdentifier: row?.elementIdentifier,
//       parameter: row?.parameter,
//       request: row?.request,
//       objectName: row?.objectName,
//       textToStep: row?.textToStep,
//       selector: row?.selector,
//       locator: row?.locator,
//       elementToWait: row?.elementToWait,
//       step: row?.step,
//       action: row?.action,
//       projectId: projectId,
//       id: row?.id, 
//       scriptId: row?.scriptId,
//       createdAt: row?.createdAt,
//       deleted: row?.deleted
//     }));

//     let saveBody: any = {
//       name: name,
//       testCases: testCase,
//       projectId: projectId
//     };

//     if (uiFLowType === "FLOWVIEW") {
//       saveBody = {
//         ...saveBody,
//         id: uiFlowId,
//         createdAt: flowCreatedAt,
//       };
//     } else if (uiFLowType === "FLOWCLONE") {
//       saveBody = {
//         ...saveBody,
//         createdAt: flowCreatedAt
//       };
//     }

//     axios.post(saveTestCaseUrl, saveBody)
//       .then(() => {
//         message.success({ content: "Script saved successfully!" });
//         router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS}`);
//       })
//       .catch(() => {
//         message.error({ content: "Failed to save script." });
//       });
//   };

//   const savePageNav = () => {
//     const projectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_SAVE_API;

//     const testCase = pageNavDataSource.map((row) => ({
//       projectId: projectId,
//       testCasesName: row?.testCasesName,
//       elementIdentifier: row?.elementIdentifier,
//       elementSelector: row?.elementSelector,
//       pagePathUrl: row.pagePathUrl,
//       timerValue: row.timerValue,
//       id: row?.id,
//       createdAt: row?.createdAt,
//       deleted: row?.deleted
//     }));

//     let saveNavBody: any = {
//       name: name,
//       testCases: testCase,
//       projectId: projectId
//     };

//     if (uiFLowType === "NAVVIEW") {
//       saveNavBody = {
//         ...saveNavBody,
//         id: uiFlowId,
//         createdAt: flowCreatedAt,
//       };
//     } else if (uiFLowType === "NAVCLONE") {
//       saveNavBody = { ...saveNavBody, createdAt: flowCreatedAt };
//     }

//     axios.post(url, saveNavBody)
//       .then(() => {
//         message.success({ content: "PageNav Script saved successfully!" });
//         router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS}`);
//       })
//       .catch(() => {
//         message.error({ content: "Failed to save script." });
//       });
//   };

//   // Helper getters for UI details
//   const activeStep = scriptViewDataSource[selectedRowIndex] || {};

//   return (
//     <div className="script-editor-workspace">
      
//       {/* 1. Header Toolbar Section */}
//       <div className="editor-top-bar">
//         <div className="script-title-wrapper">
//           <div className="icon-badge">
//             <CodeOutlined  className="script-icon" />
//           </div>
//           <div className="script-meta-info">
//             <div className="title-row">
//               <h2>{name || "Untitled_Performance_Script"}</h2>
//               <Tag className="flow-id-tag">{uiFlowId ? `ID: ${uiFlowId}` : "NEW_SCRIPT"}</Tag>
//             </div>
//             <p className="last-modified-text">
//               Last modified: {flowCreatedAt ? new Date(flowCreatedAt).toLocaleDateString() : 'Just now'} • Created by Workspace User
//             </p>
//           </div>
//         </div>

//         <div className="editor-actions">
//           <Button icon={<PlayCircleOutlined />} className="btn-secondary-action">
//             Run Local Test
//           </Button>
//           <Button icon={<ReloadOutlined />} className="btn-secondary-action" onClick={() => window.location.reload()}>
//             Reset
//           </Button>
//           {uiFLowType === "FLOWVIEW" ? (
//             <Button type="primary" icon={<SaveOutlined />} onClick={handleUpdateAllScripts} className="btn-primary-action">
//               Update Script
//             </Button>
//           ) : selectedValue === "static" ? (
//             <Button type="primary" icon={<SaveOutlined />} onClick={savePageNav} className="btn-primary-action">
//               Save Test
//             </Button>
//           ) : (
//             <Button type="primary" icon={<SaveOutlined />} onClick={saveUiFLowScript} className="btn-primary-action">
//               Save Test
//             </Button>
//           )}
//         </div>
//       </div>

//       {/* 2. Script Configuration Filter Bar */}
//       <div className="script-config-card">
//         <div className="config-grid">
//           <div className="input-group">
//             <label>SCRIPT NAME</label>
//             <Input 
//               value={name} 
//               placeholder="e.g. Genesis_G80_Configuration_Flow" 
//               onChange={(e) => setTestName(e.target.value)}
//               disabled={uiFLowType === "FLOWVIEW" || uiFLowType === "NAVVIEW"}
//             />
//           </div>

//           <div className="input-group">
//             <label>IDENTIFIER</label>
//             <Input value={uiFlowId || "UI_FLOW_TEST_001"} readOnly className="readonly-input" />
//           </div>

//           <div className="input-group">
//             <label>FLOW TYPE</label>
//             <Select
//               value={selectedValue}
//               onChange={(val) => setSelectedValue(val)}
//               options={[
//                 { value: 'scripted', label: 'UI FLOW' },
//                 { value: 'static', label: 'PAGE NAV' },
//               ]}
//               className="custom-select"
//             />
//           </div>

//           <div className="config-action-btn">
//             <Tooltip title="Add Step to Script">
//               <Button 
//                 type="primary" 
//                 icon={<PlusOutlined />} 
//                 onClick={selectedValue === 'static' ? handlePageNavAddRow : handleAddRow}
//                 className="add-square-btn"
//               />
//             </Tooltip>
//           </div>
//         </div>
//       </div>

//       {/* 3. Main Steps Table Container */}
//       <div className="steps-table-card">
//         <Table
//           loading={loading}
//           rowKey={(record) => record.id || record.key || Math.random()}
//           dataSource={selectedValue === 'static' ? pageNavDataSource : scriptViewDataSource}
//           columns={
//             selectedValue === 'static'
//               ? PAGE_NAV_CREATE_SCRIPT_TABLE_COLUMN({ 
//                   pageNavHandleChange, 
//                   handleNAVAddRowLine, 
//                   handleNAVRemoveRow 
//                 })
//               : UI_FLOW_CREAT_SCRIPT_TABLE_COLUMN({ 
//                   handleChange, 
//                   handleAddRowLine, 
//                   handleRemoveRow, 
//                   handleUpdateRow 
//                 })
//           }
//           pagination={false}
//           scroll={{ x: 1100, y: "calc(100vh - 460px)" }}
//           onRow={(_, index) => ({
//             onClick: () => index !== undefined && setSelectedRowIndex(index),
//           })}
//           rowClassName={(_, index) => (index === selectedRowIndex ? "selected-table-row" : "")}
//           className="editor-modern-table"
//         />

//         {/* Table Footer Toolbar */}
//         <div className="table-footer-bar">
//           <Button 
//             type="dashed" 
//             icon={<PlusOutlined />} 
//             onClick={selectedValue === 'static' ? handlePageNavAddRow : handleAddRow}
//             className="btn-add-step"
//           >
//             Add New Step
//           </Button>

//           <div className="table-footer-stats">
//             <span className="status-indicator">
//               <CheckCircleOutlined className="success-icon" /> All locators validated
//             </span>
//             <span className="divider">|</span>
//             <span className="total-count">
//               Total Steps: {selectedValue === 'static' ? pageNavDataSource.length : scriptViewDataSource.length}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* 4. Bottom Grid: Interaction Details & Insights */}
//       <div className="interaction-insights-grid">
        
//         {/* Step Interaction Card */}
//         <div className="interaction-details-card">
//           <div className="card-header-title">
//             <BlockOutlined className="header-icon" />
//             <span>Step Interaction Details</span>
//           </div>

//           <div className="card-form-grid">
//             <div className="input-group">
//               <label>Element To Wait For</label>
//               <Select 
//                 value={activeStep.elementToWait || "XPath"} 
//                 onChange={(val) => handleChange('elementToWait', activeStep.key || activeStep.id, val)}
//                 options={[
//                   { value: 'XPath', label: 'XPath' },
//                   { value: 'CSS', label: 'CSS Selector' },
//                   { value: 'ID', label: 'Element ID' },
//                 ]} 
//               />
//             </div>

//             <div className="input-group">
//               <label>Action Condition</label>
//               <Select 
//                 defaultValue="Is Visible" 
//                 options={[
//                   { value: 'Is Visible', label: 'Is Visible' },
//                   { value: 'Is Clickable', label: 'Is Clickable' },
//                   { value: 'Is Present', label: 'Is Present' },
//                 ]} 
//               />
//             </div>

//             <div className="input-group">
//               <label>Wait Timeout (ms)</label>
//               <Input 
//                 value={activeStep.timeout || 30000} 
//                 onChange={(e) => handleChange('timeout', activeStep.key || activeStep.id, e.target.value)}
//               />
//             </div>

//             <div className="input-group">
//               <label>Custom Identifier</label>
//               <Input 
//                 value={activeStep.selector || "//button[@id='submit']"} 
//                 onChange={(e) => handleChange('selector', activeStep.key || activeStep.id, e.target.value)}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Performance Insights Dark Card */}
//         <div className="insights-dark-card">
//           <div className="insights-header">
//             <ThunderboltOutlined className="thunder-icon" />
//             <span>Performance Insights</span>
//           </div>
          
//           <p className="insights-description">
//             This script contains {scriptViewDataSource.length} steps. Consider using 'WaitFor' instead of fixed 'ThinkTime' to improve execution efficiency.
//           </p>

//           <div className="duration-progress-section">
//             <div className="duration-label">
//               <span>ESTIMATED DURATION</span>
//               <span className="time-val">4.2s</span>
//             </div>
//             <div className="progress-track">
//               <div className="progress-bar-fill" style={{ width: '65%' }}></div>
//             </div>
//           </div>
//         </div>

//       </div>

//     </div>
//   );
// };

// export default CreateScriptContents;

// 'use client';

// import React, { useEffect, useState, useCallback, Suspense } from 'react';
// import axios from 'axios';
// import { 
//   Button, 
//   Input, 
//   message, 
//   Select, 
//   Table, 
//   Tooltip, 
//   Tag, 
//   Spin
// } from 'antd';
// import { 
//   PlayCircleOutlined, 
//   ReloadOutlined, 
//   SaveOutlined, 
//   PlusOutlined, 
//   CheckCircleOutlined,
//   ThunderboltOutlined,
//   BlockOutlined,
//   CodeOutlined
// } from '@ant-design/icons';

// import './create-client-script-contents.css';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getProjectId } from '@/lib/auth';
// import { PAGE_NAV_CREATE_SCRIPT_TABLE_COLUMN, UI_FLOW_CREAT_SCRIPT_TABLE_COLUMN } from './create-script-table-data-constants';
// import { ROUTES } from '@/lib/routes';
// import { useRouter, useSearchParams } from 'next/navigation';

// export interface ScriptStepRow {
//   key?: any | number | string;
//   id?: any;
//   step?: string | number;
//   testCaseName?: string;
//   testCasesName?: string;
//   action?: string;
//   textToSet?: string;
//   elementToWait?: string;
//   elementIdentifier?: string;
//   selector?: string;
//   locator?: string;
//   parameter?: string | number;
//   request?: string;
//   objectName?: string;
//   scriptId?: string;
//   projectId?: any;
//   frameSelector?: string;
//   timeout?: number;
//   deleted?: boolean;
//   pagePathUrl?: string;
//   elementSelector?: string;
//   timerValue?: string | number;
//   createdAt?: string;
//   [key: string]: any;
// }

// function ScriptEditorInner() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   // URL Params direct fetch
//   const urlId = searchParams.get('id');
//   const urlType = searchParams.get('type');

//   const [selectedValue, setSelectedValue] = useState<'static' | 'scripted'>('scripted');
//   const [uiFlowId, setUIFlowId] = useState<string | undefined>(urlId || undefined);
//   const [uiFLowType, setUiFLowType] = useState<string | undefined>(urlType || undefined);
  
//   const [scriptViewDataSource, setScriptViewDataSource] = useState<ScriptStepRow[]>([]);
//   const [pageNavDataSource, setPageNavDataSource] = useState<ScriptStepRow[]>([]);
  
//   const [name, setTestName] = useState<string>('');
//   const [flowCreatedAt, setCreatedAt] = useState<string | undefined>();
//   const [loading, setLoading] = useState<boolean>(false);

//   const [selectedRowIndex, setSelectedRowIndex] = useState<number>(0);

//   // API Call Helpers with direct params passing to ensure clean state
//   const getUiFlowScriptById = useCallback((targetId: string) => {
//     setLoading(true);
//     const projectId = getProjectId();
//     const url = END_POINTS.GET_ALL__PERF_BOT_SCRIPT_API;
//     axios.get(`${url}/${projectId}/${targetId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           const dataWithKeys = res.data.data.map((item: ScriptStepRow, idx: number) => ({
//             ...item,
//             key: item.id || idx + 1
//           }));
//           setScriptViewDataSource(dataWithKeys);
//         } else {
//           setScriptViewDataSource([]);
//         }
//       })
//       .catch((err) => {
//         console.error("Error loading UI Flow Steps:", err);
//         setScriptViewDataSource([]);
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const getPageNavScriptById = useCallback((targetId: string) => {
//     setLoading(true);
//     const projectId = getProjectId();
//     const url = END_POINTS.GET_PERF_BOT_PGE_NAV_API;
//     axios.get(`${url}/${projectId}/${targetId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           const dataWithKeys = res.data.data.map((item: ScriptStepRow, idx: number) => ({
//             ...item,
//             key: item.id || idx + 1
//           }));
//           setPageNavDataSource(dataWithKeys);
//         } else {
//           setPageNavDataSource([]);
//         }
//       })
//       .catch((err) => {
//         console.error("Error loading Page Nav Steps:", err);
//         setPageNavDataSource([]);
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const getScriptData = useCallback((targetId: string) => {
//     const projectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_SCRIPT_GET_API;
//     axios.get(`${url}/${projectId}/${targetId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           setTestName(res.data.data.name || '');
//           setCreatedAt(res.data.data.createdAt);
//         }
//       })
//       .catch((err) => console.error("Error loading Flow Script Metadata:", err));
//   }, []);

//   const getNavScriptData = useCallback((targetId: string) => {
//     const projectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_GET_API;
//     axios.get(`${url}/${projectId}/${targetId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           setTestName(res.data.data.name || '');
//           setCreatedAt(res.data.data.createdAt);
//         }
//       })
//       .catch((err) => console.error("Error loading Nav Script Metadata:", err));
//   }, []);

//   // Sync state and fire APIs as soon as URL Search Params are available
//   useEffect(() => {
//     if (!urlId) return;

//     setUIFlowId(urlId);
//     setUiFLowType(urlType || undefined);

//     if (urlType === "NAVVIEW" || urlType === "NAVCLONE") {
//       setSelectedValue("static");
//       getPageNavScriptById(urlId);
//       getNavScriptData(urlId);
//     } else {
//       setSelectedValue("scripted");
//       getUiFlowScriptById(urlId);
//       getScriptData(urlId);
//     }
//   }, [urlId, urlType, getPageNavScriptById, getNavScriptData, getUiFlowScriptById, getScriptData]);

//   // Data Handlers
//   const handleChange = (dataIndex: string, key: string | number, value: any) => {
//     const newData = [...scriptViewDataSource];
//     const index = newData.findIndex((item) => item.id === key || item.key === key); 
//     if (index > -1) {
//       newData[index][dataIndex] = value;
//       setScriptViewDataSource(newData);
//     }
//   };

//   const pageNavHandleChange = (dataIndex: string, key: string | number, value: any) => {
//     const newNavData = [...pageNavDataSource];
//     const index = newNavData.findIndex((item) => item.key === key || item.id === key);
//     if (index > -1) {
//       newNavData[index] = {
//         ...newNavData[index],
//         [dataIndex]: value,
//       };
//       setPageNavDataSource(newNavData);
//     }
//   };

//   const handleUpdateRow = async (record: ScriptStepRow) => {
//     const projectId = getProjectId();
//     const updateApiUrl = "http://localhost:8084/api/cdp/update-step";

//     const payload = {
//       id: record.id,
//       testCaseName: record.testCaseName,
//       scriptId: record.scriptId,
//       projectId: projectId,
//       step: record.step,
//       objectName: record.objectName,
//       action: record.action,
//       selector: record.selector || "",
//       frameSelector: record.frameSelector || "",
//       locator: record.locator || "NA",
//       request: record.request || "",
//       parameter: record.parameter !== null ? String(record.parameter) : "",
//       elementToWait: record.elementToWait || "NA",
//       elementIdentifier: record.elementIdentifier || "NA",
//       timeout: 0,
//       deleted: record.deleted || false,
//     };

//     try {
//       const response = await axios.put(updateApiUrl, payload);
//       if (response.status === 200) {
//         message.success({ content: `Step ID: ${record.id} Updated Successfully!` });
//         if (uiFlowId) getUiFlowScriptById(uiFlowId);
//       } else {
//         message.error({ content: `Failed to update step: ${response.statusText}` });
//       }
//     } catch (error: any) {
//       console.error("Error updating step:", error);
//       message.error({ content: `Network or Server Error: ${error.message}` });
//     }
//   };

//   const handleUpdateAllScripts = async () => {
//     if (scriptViewDataSource.length === 0) {
//       message.info('No steps available to update.');
//       return;
//     }

//     try {
//       const response = await fetch('https://autoloadai.com:8083/api/cdp/update-all', {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(scriptViewDataSource),
//       });

//       if (response.ok) {
//         message.success('All steps updated successfully!');
//         if (uiFlowId) getUiFlowScriptById(uiFlowId);
//       } else {
//         const errorBody = await response.json();
//         message.error(`Failed to update scripts: ${errorBody.message || response.statusText}`);
//       }
//     } catch (error) {
//       console.error('Network or unexpected error during update:', error);
//       message.error('An unexpected error occurred. Please try again.');
//     }
//   };

//   const handleAddRow = () => {
//     const newRowKey = scriptViewDataSource.length > 0 
//       ? Math.max(...scriptViewDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newData: ScriptStepRow = {
//       key: newRowKey,
//       step: scriptViewDataSource.length + 1,
//       testCaseName: name,
//       action: "Click",
//       textToSet: '',
//       elementToWait: 'XPath',
//       elementIdentifier: "",
//       selector: "//button[@class='btn']",
//       locator: "XPATH",
//       parameter: "",
//       request: "",
//       objectName: "New_Object",
//       scriptId: uiFlowId,
//       projectId: getProjectId(),
//       frameSelector: "",
//       timeout: 3000,
//       deleted: false
//     };
//     setScriptViewDataSource([...scriptViewDataSource, newData]);
//   };

//   const handleAddRowLine = (index: number) => {
//     const newRowKey = scriptViewDataSource.length > 0 
//       ? Math.max(...scriptViewDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newRow: ScriptStepRow = {
//       key: newRowKey,
//       step: index + 2,
//       testCaseName: name,
//       action: "Click",
//       textToSet: '',
//       elementToWait: '',
//       elementIdentifier: "",
//       selector: "",
//       locator: "XPATH",
//       parameter: "",
//       request: "",
//       objectName: "",
//       scriptId: uiFlowId,
//       projectId: getProjectId(),
//       frameSelector: "",
//       timeout: 0,
//       deleted: false
//     };

//     const updatedData = [...scriptViewDataSource];
//     updatedData.splice(index + 1, 0, newRow);
//     setScriptViewDataSource(updatedData);
//   };

//   const handlePageNavAddRow = () => {
//     const newRowKey = pageNavDataSource.length > 0 
//       ? Math.max(...pageNavDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newNavData: ScriptStepRow = {
//       key: newRowKey,
//       testCasesName: name,
//       elementIdentifier: "",
//       timerValue: "1000",
//       pagePathUrl: "/dashboard",
//       elementSelector: "",
//       projectId: getProjectId(),
//     };
//     setPageNavDataSource([...pageNavDataSource, newNavData]);
//   };

//   const handleNAVAddRowLine = (index: number) => {
//     const newRowKey = pageNavDataSource.length > 0 
//       ? Math.max(...pageNavDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newRow: ScriptStepRow = {
//       key: newRowKey,
//       testCasesName: name,
//       pagePathUrl: "",
//       elementIdentifier: "",
//       elementSelector: "",
//       timerValue: "",
//       projectId: getProjectId(),
//     };

//     const updatedData = [...pageNavDataSource];
//     updatedData.splice(index + 1, 0, newRow);
//     setPageNavDataSource(updatedData);
//   };

//   const handleRemoveRow = (index: number) => {
//     const updatedData = [...scriptViewDataSource];
//     updatedData.splice(index, 1);
//     setScriptViewDataSource(updatedData);
//   };

//   const handleNAVRemoveRow = (index: number) => {
//     const updatedData = [...pageNavDataSource];
//     updatedData.splice(index, 1);
//     setPageNavDataSource(updatedData);
//   };

//   const saveUiFLowScript = () => {
//     const projectId = getProjectId();
//     const saveTestCaseUrl = END_POINTS.PERF_BOT_SCRIPT_SAVE_API;

//     const testCase = scriptViewDataSource.map((row) => ({
//       testCaseName: row?.testCaseName,
//       elementIdentifier: row?.elementIdentifier,
//       parameter: row?.parameter,
//       request: row?.request,
//       objectName: row?.objectName,
//       textToStep: row?.textToStep,
//       selector: row?.selector,
//       locator: row?.locator,
//       elementToWait: row?.elementToWait,
//       step: row?.step,
//       action: row?.action,
//       projectId: projectId,
//       id: row?.id, 
//       scriptId: row?.scriptId,
//       createdAt: row?.createdAt,
//       deleted: row?.deleted
//     }));

//     let saveBody: any = {
//       name: name,
//       testCases: testCase,
//       projectId: projectId
//     };

//     if (uiFLowType === "FLOWVIEW") {
//       saveBody = {
//         ...saveBody,
//         id: uiFlowId,
//         createdAt: flowCreatedAt,
//       };
//     } else if (uiFLowType === "FLOWCLONE") {
//       saveBody = {
//         ...saveBody,
//         createdAt: flowCreatedAt
//       };
//     }

//     axios.post(saveTestCaseUrl, saveBody)
//       .then(() => {
//         message.success({ content: "Script saved successfully!" });
//         router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS}`);
//       })
//       .catch(() => {
//         message.error({ content: "Failed to save script." });
//       });
//   };

//   const savePageNav = () => {
//     const projectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_SAVE_API;

//     const testCase = pageNavDataSource.map((row) => ({
//       projectId: projectId,
//       testCasesName: row?.testCasesName,
//       elementIdentifier: row?.elementIdentifier,
//       elementSelector: row?.elementSelector,
//       pagePathUrl: row.pagePathUrl,
//       timerValue: row.timerValue,
//       id: row?.id,
//       createdAt: row?.createdAt,
//       deleted: row?.deleted
//     }));

//     let saveNavBody: any = {
//       name: name,
//       testCases: testCase,
//       projectId: projectId
//     };

//     if (uiFLowType === "NAVVIEW") {
//       saveNavBody = {
//         ...saveNavBody,
//         id: uiFlowId,
//         createdAt: flowCreatedAt,
//       };
//     } else if (uiFLowType === "NAVCLONE") {
//       saveNavBody = { ...saveNavBody, createdAt: flowCreatedAt };
//     }

//     axios.post(url, saveNavBody)
//       .then(() => {
//         message.success({ content: "PageNav Script saved successfully!" });
//         router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS}`);
//       })
//       .catch(() => {
//         message.error({ content: "Failed to save script." });
//       });
//   };

//   const activeStep = scriptViewDataSource[selectedRowIndex] || {};

//   return (
//     <div className="script-editor-workspace">
//       {/* 1. Header Toolbar Section */}
//       <div className="editor-top-bar">
//         <div className="script-title-wrapper">
//           <div className="icon-badge">
//             <CodeOutlined className="script-icon" />
//           </div>
//           <div className="script-meta-info">
//             <div className="title-row">
//               <h2>{name || "Untitled_Performance_Script"}</h2>
//               <Tag className="flow-id-tag">{uiFlowId ? `ID: ${uiFlowId}` : "NEW_SCRIPT"}</Tag>
//             </div>
//             <p className="last-modified-text">
//               Last modified: {flowCreatedAt ? new Date(flowCreatedAt).toLocaleDateString() : 'Just now'} • Created by Workspace User
//             </p>
//           </div>
//         </div>

//         <div className="editor-actions">
//           <Button icon={<PlayCircleOutlined />} className="btn-secondary-action">
//             Run Local Test
//           </Button>
//           <Button icon={<ReloadOutlined />} className="btn-secondary-action" onClick={() => window.location.reload()}>
//             Reset
//           </Button>
//           {uiFLowType === "FLOWVIEW" ? (
//             <Button type="primary" icon={<SaveOutlined />} onClick={handleUpdateAllScripts} className="btn-primary-action">
//               Update Script
//             </Button>
//           ) : selectedValue === "static" ? (
//             <Button type="primary" icon={<SaveOutlined />} onClick={savePageNav} className="btn-primary-action">
//               Save Test
//             </Button>
//           ) : (
//             <Button type="primary" icon={<SaveOutlined />} onClick={saveUiFLowScript} className="btn-primary-action">
//               Save Test
//             </Button>
//           )}
//         </div>
//       </div>

//       {/* 2. Script Configuration Filter Bar */}
//       <div className="script-config-card">
//         <div className="config-grid">
//           <div className="input-group">
//             <label>SCRIPT NAME</label>
//             <Input 
//               value={name} 
//               placeholder="e.g. Genesis_G80_Configuration_Flow" 
//               onChange={(e) => setTestName(e.target.value)}
//               disabled={uiFLowType === "FLOWVIEW" || uiFLowType === "NAVVIEW"}
//             />
//           </div>

//           <div className="input-group">
//             <label>IDENTIFIER</label>
//             <Input value={uiFlowId || "UI_FLOW_TEST_001"} readOnly className="readonly-input" />
//           </div>

//           <div className="input-group">
//             <label>FLOW TYPE</label>
//             <Select
//               value={selectedValue}
//               onChange={(val) => setSelectedValue(val)}
//               options={[
//                 { value: 'scripted', label: 'UI FLOW' },
//                 { value: 'static', label: 'PAGE NAV' },
//               ]}
//               className="custom-select"
//             />
//           </div>

//           <div className="config-action-btn">
//             <Tooltip title="Add Step to Script">
//               <Button 
//                 type="primary" 
//                 icon={<PlusOutlined />} 
//                 onClick={selectedValue === 'static' ? handlePageNavAddRow : handleAddRow}
//                 className="add-square-btn"
//               />
//             </Tooltip>
//           </div>
//         </div>
//       </div>

//       {/* 3. Main Steps Table Container */}
//       <div className="steps-table-card">
//         <Table
//           loading={loading}
//           rowKey={(record) => record.id || record.key || Math.random()}
//           dataSource={selectedValue === 'static' ? pageNavDataSource : scriptViewDataSource}
//           columns={
//             selectedValue === 'static'
//               ? PAGE_NAV_CREATE_SCRIPT_TABLE_COLUMN({ 
//                   pageNavHandleChange, 
//                   handleNAVAddRowLine, 
//                   handleNAVRemoveRow 
//                 })
//               : UI_FLOW_CREAT_SCRIPT_TABLE_COLUMN({ 
//                   handleChange, 
//                   handleAddRowLine, 
//                   handleRemoveRow, 
//                   handleUpdateRow 
//                 })
//           }
//           pagination={false}
//           scroll={{ x: 1100, y: "calc(100vh - 460px)" }}
//           onRow={(_, index) => ({
//             onClick: () => index !== undefined && setSelectedRowIndex(index),
//           })}
//           rowClassName={(_, index) => (index === selectedRowIndex ? "selected-table-row" : "")}
//           className="editor-modern-table"
//         />

//         {/* Table Footer Toolbar */}
//         <div className="table-footer-bar">
//           <Button 
//             type="dashed" 
//             icon={<PlusOutlined />} 
//             onClick={selectedValue === 'static' ? handlePageNavAddRow : handleAddRow}
//             className="btn-add-step"
//           >
//             Add New Step
//           </Button>

//           <div className="table-footer-stats">
//             <span className="status-indicator">
//               <CheckCircleOutlined className="success-icon" /> All locators validated
//             </span>
//             <span className="divider">|</span>
//             <span className="total-count">
//               Total Steps: {selectedValue === 'static' ? pageNavDataSource.length : scriptViewDataSource.length}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* 4. Bottom Grid: Interaction Details & Insights */}
//       <div className="interaction-insights-grid">
//         <div className="interaction-details-card">
//           <div className="card-header-title">
//             <BlockOutlined className="header-icon" />
//             <span>Step Interaction Details</span>
//           </div>

//           <div className="card-form-grid">
//             <div className="input-group">
//               <label>Element To Wait For</label>
//               <Select 
//                 value={activeStep.elementToWait || "XPath"} 
//                 onChange={(val) => handleChange('elementToWait', activeStep.key || activeStep.id, val)}
//                 options={[
//                   { value: 'XPath', label: 'XPath' },
//                   { value: 'CSS', label: 'CSS Selector' },
//                   { value: 'ID', label: 'Element ID' },
//                 ]} 
//               />
//             </div>

//             <div className="input-group">
//               <label>Action Condition</label>
//               <Select 
//                 defaultValue="Is Visible" 
//                 options={[
//                   { value: 'Is Visible', label: 'Is Visible' },
//                   { value: 'Is Clickable', label: 'Is Clickable' },
//                   { value: 'Is Present', label: 'Is Present' },
//                 ]} 
//               />
//             </div>

//             <div className="input-group">
//               <label>Wait Timeout (ms)</label>
//               <Input 
//                 value={activeStep.timeout || 30000} 
//                 onChange={(e) => handleChange('timeout', activeStep.key || activeStep.id, e.target.value)}
//               />
//             </div>

//             <div className="input-group">
//               <label>Custom Identifier</label>
//               <Input 
//                 value={activeStep.selector || "//button[@id='submit']"} 
//                 onChange={(e) => handleChange('selector', activeStep.key || activeStep.id, e.target.value)}
//               />
//             </div>
//           </div>
//         </div>

//         <div className="insights-dark-card">
//           <div className="insights-header">
//             <ThunderboltOutlined className="thunder-icon" />
//             <span>Performance Insights</span>
//           </div>
          
//           <p className="insights-description">
//             This script contains {scriptViewDataSource.length} steps. Consider using 'WaitFor' instead of fixed 'ThinkTime' to improve execution efficiency.
//           </p>

//           <div className="duration-progress-section">
//             <div className="duration-label">
//               <span>ESTIMATED DURATION</span>
//               <span className="time-val">4.2s</span>
//             </div>
//             <div className="progress-track">
//               <div className="progress-bar-fill" style={{ width: '65%' }}></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Next.js App Router requirements for searchParams: Always wrap searchParams logic inside Suspense
// export default function CreateScriptContents() {
//   return (
//     <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}><Spin size="large" /></div>}>
//       <ScriptEditorInner />
//     </Suspense>
//   );
// }

// 'use client';

// import React, { useEffect, useState, useCallback, Suspense } from 'react';
// import axios from 'axios';
// import { 
//   Button, 
//   Input, 
//   message, 
//   Select, 
//   Table, 
//   Tooltip, 
//   Tag, 
//   Spin
// } from 'antd';
// import { 
//   PlayCircleOutlined, 
//   ReloadOutlined, 
//   SaveOutlined, 
//   PlusOutlined, 
//   CheckCircleOutlined,
//   ThunderboltOutlined,
//   BlockOutlined,
//   CodeOutlined
// } from '@ant-design/icons';

// import './create-client-script-contents.css';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getProjectId } from '@/lib/auth';
// import { PAGE_NAV_CREATE_SCRIPT_TABLE_COLUMN, UI_FLOW_CREAT_SCRIPT_TABLE_COLUMN } from './create-script-table-data-constants';
// import { ROUTES } from '@/lib/routes';
// import { useRouter, useSearchParams } from 'next/navigation';

// export interface ScriptStepRow {
//   key?: any | number | string;
//   id?: any;
//   step?: string | number;
//   testCaseName?: string;
//   testCasesName?: string;
//   action?: string;
//   textToSet?: string;
//   elementToWait?: string;
//   elementIdentifier?: string;
//   selector?: string;
//   locator?: string;
//   parameter?: string | number;
//   request?: string;
//   objectName?: string;
//   scriptId?: string;
//   projectId?: any;
//   timeout?: number;
//   deleted?: boolean;
//   pagePathUrl?: string;
//   elementSelector?: string;
//   timerValue?: string | number;
//   createdAt?: string;
//   [key: string]: any;
// }

// function ScriptEditorInner() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const urlId = searchParams.get('id');
//   const urlType = searchParams.get('type');

//   const [selectedValue, setSelectedValue] = useState<'static' | 'scripted'>('scripted');
//   const [uiFlowId, setUIFlowId] = useState<string | undefined>(urlId || undefined);
//   const [uiFLowType, setUiFLowType] = useState<string | undefined>(urlType || undefined);
  
//   const [scriptViewDataSource, setScriptViewDataSource] = useState<ScriptStepRow[]>([]);
//   const [pageNavDataSource, setPageNavDataSource] = useState<ScriptStepRow[]>([]);
  
//   const [name, setTestName] = useState<string>('');
//   const [flowCreatedAt, setCreatedAt] = useState<string | undefined>();
//   const [loading, setLoading] = useState<boolean>(false);

//   // Selected row index for "Step Interaction Details"
//   const [selectedRowIndex, setSelectedRowIndex] = useState<number>(0);

//   // APIs
//   const getUiFlowScriptById = useCallback((targetId: string) => {
//     setLoading(true);
//     const projectId = getProjectId();
//     const url = END_POINTS.GET_ALL__PERF_BOT_SCRIPT_API;
//     axios.get(`${url}/${projectId}/${targetId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           const dataWithKeys = res.data.data.map((item: ScriptStepRow, idx: number) => ({
//             ...item,
//             key: item.id || idx + 1
//           }));
//           setScriptViewDataSource(dataWithKeys);
//         } else {
//           setScriptViewDataSource([]);
//         }
//       })
//       .catch((err) => {
//         console.error("Error loading UI Flow Steps:", err);
//         setScriptViewDataSource([]);
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const getPageNavScriptById = useCallback((targetId: string) => {
//     setLoading(true);
//     const projectId = getProjectId();
//     const url = END_POINTS.GET_PERF_BOT_PGE_NAV_API;
//     axios.get(`${url}/${projectId}/${targetId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           const dataWithKeys = res.data.data.map((item: ScriptStepRow, idx: number) => ({
//             ...item,
//             key: item.id || idx + 1
//           }));
//           setPageNavDataSource(dataWithKeys);
//         } else {
//           setPageNavDataSource([]);
//         }
//       })
//       .catch((err) => {
//         console.error("Error loading Page Nav Steps:", err);
//         setPageNavDataSource([]);
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const getScriptData = useCallback((targetId: string) => {
//     const projectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_SCRIPT_GET_API;
//     axios.get(`${url}/${projectId}/${targetId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           setTestName(res.data.data.name || '');
//           setCreatedAt(res.data.data.createdAt);
//         }
//       });
//   }, []);

//   const getNavScriptData = useCallback((targetId: string) => {
//     const projectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_GET_API;
//     axios.get(`${url}/${projectId}/${targetId}`)
//       .then((res) => {
//         if (res?.data?.data) {
//           setTestName(res.data.data.name || '');
//           setCreatedAt(res.data.data.createdAt);
//         }
//       });
//   }, []);

//   useEffect(() => {
//     if (!urlId) return;

//     setUIFlowId(urlId);
//     setUiFLowType(urlType || undefined);

//     if (urlType === "NAVVIEW" || urlType === "NAVCLONE") {
//       setSelectedValue("static");
//       getPageNavScriptById(urlId);
//       getNavScriptData(urlId);
//     } else {
//       setSelectedValue("scripted");
//       getUiFlowScriptById(urlId);
//       getScriptData(urlId);
//     }
//   }, [urlId, urlType, getPageNavScriptById, getNavScriptData, getUiFlowScriptById, getScriptData]);

//   // Handle Updates
//   const handleChange = (dataIndex: string, key: string | number, value: any) => {
//     const newData = [...scriptViewDataSource];
//     const index = newData.findIndex((item) => item.id === key || item.key === key); 
//     if (index > -1) {
//       newData[index] = {
//         ...newData[index],
//         [dataIndex]: value
//       };
//       setScriptViewDataSource(newData);
//     }
//   };

//   const pageNavHandleChange = (dataIndex: string, key: string | number, value: any) => {
//     const newNavData = [...pageNavDataSource];
//     const index = newNavData.findIndex((item) => item.key === key || item.id === key);
//     if (index > -1) {
//       newNavData[index] = {
//         ...newNavData[index],
//         [dataIndex]: value,
//       };
//       setPageNavDataSource(newNavData);
//     }
//   };

//   const handleUpdateRow = async (record: ScriptStepRow) => {
//     const projectId = getProjectId();
//     const updateApiUrl = "http://localhost:8084/api/cdp/update-step";

//     const payload = {
//       id: record.id,
//       testCaseName: record.testCaseName,
//       scriptId: record.scriptId,
//       projectId: projectId,
//       step: record.step,
//       objectName: record.objectName,
//       action: record.action,
//       selector: record.selector || "",
//       locator: record.locator || "NA",
//       request: record.request || "",
//       parameter: record.parameter !== null ? String(record.parameter) : "",
//       elementToWait: record.elementToWait || "NA",
//       elementIdentifier: record.elementIdentifier || "NA",
//       timeout: record.timeout || 0,
//       deleted: record.deleted || false,
//     };

//     try {
//       const response = await axios.put(updateApiUrl, payload);
//       if (response.status === 200) {
//         message.success({ content: `Step ID: ${record.id} Updated Successfully!` });
//         if (uiFlowId) getUiFlowScriptById(uiFlowId);
//       } else {
//         message.error({ content: `Failed to update step: ${response.statusText}` });
//       }
//     } catch (error: any) {
//       console.error("Error updating step:", error);
//       message.error({ content: `Network or Server Error: ${error.message}` });
//     }
//   };

//   const handleUpdateAllScripts = async () => {
//     if (scriptViewDataSource.length === 0) {
//       message.info('No steps available to update.');
//       return;
//     }

//     try {
//       const response = await fetch('https://autoloadai.com:8083/api/cdp/update-all', {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(scriptViewDataSource),
//       });

//       if (response.ok) {
//         message.success('All steps updated successfully!');
//         if (uiFlowId) getUiFlowScriptById(uiFlowId);
//       } else {
//         const errorBody = await response.json();
//         message.error(`Failed to update scripts: ${errorBody.message || response.statusText}`);
//       }
//     } catch (error) {
//       console.error('Network error during update:', error);
//       message.error('An unexpected error occurred.');
//     }
//   };

//   const handleAddRow = () => {
//     const newRowKey = scriptViewDataSource.length > 0 
//       ? Math.max(...scriptViewDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newData: ScriptStepRow = {
//       key: newRowKey,
//       step: scriptViewDataSource.length + 1,
//       testCaseName: name,
//       action: "Click",
//       textToSet: '',
//       elementToWait: 'XPath',
//       elementIdentifier: "",
//       selector: "//button[@class='btn']",
//       locator: "xpath",
//       parameter: "",
//       request: "",
//       objectName: "New_Object",
//       scriptId: uiFlowId,
//       projectId: getProjectId(),
//       timeout: 3000,
//       deleted: false
//     };
//     setScriptViewDataSource([...scriptViewDataSource, newData]);
//     setSelectedRowIndex(scriptViewDataSource.length);
//   };

//   const handleAddRowLine = (index: number) => {
//     const newRowKey = scriptViewDataSource.length > 0 
//       ? Math.max(...scriptViewDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newRow: ScriptStepRow = {
//       key: newRowKey,
//       step: index + 2,
//       testCaseName: name,
//       action: "Click",
//       textToSet: '',
//       elementToWait: 'XPath',
//       elementIdentifier: "",
//       selector: "",
//       locator: "xpath",
//       parameter: "",
//       request: "",
//       objectName: "",
//       scriptId: uiFlowId,
//       projectId: getProjectId(),
//       timeout: 3000,
//       deleted: false
//     };

//     const updatedData = [...scriptViewDataSource];
//     updatedData.splice(index + 1, 0, newRow);
//     setScriptViewDataSource(updatedData);
//     setSelectedRowIndex(index + 1);
//   };

//   const handlePageNavAddRow = () => {
//     const newRowKey = pageNavDataSource.length > 0 
//       ? Math.max(...pageNavDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newNavData: ScriptStepRow = {
//       key: newRowKey,
//       testCasesName: name,
//       elementIdentifier: "",
//       timerValue: "1000",
//       pagePathUrl: "/dashboard",
//       elementSelector: "",
//       projectId: getProjectId(),
//     };
//     setPageNavDataSource([...pageNavDataSource, newNavData]);
//   };

//   const handleNAVAddRowLine = (index: number) => {
//     const newRowKey = pageNavDataSource.length > 0 
//       ? Math.max(...pageNavDataSource.map(item => Number(item.key) || 0)) + 1 
//       : 1;

//     const newRow: ScriptStepRow = {
//       key: newRowKey,
//       testCasesName: name,
//       pagePathUrl: "",
//       elementIdentifier: "",
//       elementSelector: "",
//       timerValue: "",
//       projectId: getProjectId(),
//     };

//     const updatedData = [...pageNavDataSource];
//     updatedData.splice(index + 1, 0, newRow);
//     setPageNavDataSource(updatedData);
//   };

//   const handleRemoveRow = (index: number) => {
//     const updatedData = [...scriptViewDataSource];
//     updatedData.splice(index, 1);
//     setScriptViewDataSource(updatedData);
//     if (selectedRowIndex >= updatedData.length && updatedData.length > 0) {
//       setSelectedRowIndex(updatedData.length - 1);
//     }
//   };

//   const handleNAVRemoveRow = (index: number) => {
//     const updatedData = [...pageNavDataSource];
//     updatedData.splice(index, 1);
//     setPageNavDataSource(updatedData);
//   };

//   const saveUiFLowScript = () => {
//     const projectId = getProjectId();
//     const saveTestCaseUrl = END_POINTS.PERF_BOT_SCRIPT_SAVE_API;

//     const testCase = scriptViewDataSource.map((row) => ({
//       testCaseName: row?.testCaseName,
//       elementIdentifier: row?.elementIdentifier,
//       parameter: row?.parameter,
//       request: row?.request,
//       objectName: row?.objectName,
//       textToStep: row?.textToStep,
//       selector: row?.selector,
//       locator: row?.locator,
//       elementToWait: row?.elementToWait,
//       step: row?.step,
//       action: row?.action,
//       projectId: projectId,
//       id: row?.id, 
//       scriptId: row?.scriptId,
//       createdAt: row?.createdAt,
//       deleted: row?.deleted
//     }));

//     let saveBody: any = {
//       name: name,
//       testCases: testCase,
//       projectId: projectId
//     };

//     if (uiFLowType === "FLOWVIEW") {
//       saveBody = {
//         ...saveBody,
//         id: uiFlowId,
//         createdAt: flowCreatedAt,
//       };
//     } else if (uiFLowType === "FLOWCLONE") {
//       saveBody = {
//         ...saveBody,
//         createdAt: flowCreatedAt
//       };
//     }

//     axios.post(saveTestCaseUrl, saveBody)
//       .then(() => {
//         message.success({ content: "Script saved successfully!" });
//         router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS}`);
//       })
//       .catch(() => {
//         message.error({ content: "Failed to save script." });
//       });
//   };

//   const savePageNav = () => {
//     const projectId = getProjectId();
//     const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_SAVE_API;

//     const testCase = pageNavDataSource.map((row) => ({
//       projectId: projectId,
//       testCasesName: row?.testCasesName,
//       elementIdentifier: row?.elementIdentifier,
//       elementSelector: row?.elementSelector,
//       pagePathUrl: row.pagePathUrl,
//       timerValue: row.timerValue,
//       id: row?.id,
//       createdAt: row?.createdAt,
//       deleted: row?.deleted
//     }));

//     let saveNavBody: any = {
//       name: name,
//       testCases: testCase,
//       projectId: projectId
//     };

//     if (uiFLowType === "NAVVIEW") {
//       saveNavBody = {
//         ...saveNavBody,
//         id: uiFlowId,
//         createdAt: flowCreatedAt,
//       };
//     } else if (uiFLowType === "NAVCLONE") {
//       saveNavBody = { ...saveNavBody, createdAt: flowCreatedAt };
//     }

//     axios.post(url, saveNavBody)
//       .then(() => {
//         message.success({ content: "PageNav Script saved successfully!" });
//         router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS}`);
//       })
//       .catch(() => {
//         message.error({ content: "Failed to save script." });
//       });
//   };

//   const currentList = selectedValue === 'static' ? pageNavDataSource : scriptViewDataSource;
//   const activeStep = currentList[selectedRowIndex] || {};
//   const activeStepKey = activeStep.key || activeStep.id;

//   return (
//     <div className="script-editor-workspace">
      
//       {/* 1. Header Toolbar Section */}
//       <div className="editor-top-bar">
//         <div className="script-title-wrapper">
//           <div className="icon-badge">
//             <CodeOutlined className="script-icon" />
//           </div>
//           <div className="script-meta-info">
//             <div className="title-row">
//               <h2>{name || "Untitled_Performance_Script"}</h2>
//               <Tag className="flow-id-tag">{uiFlowId ? `ID: ${uiFlowId}` : "NEW_SCRIPT"}</Tag>
//             </div>
//             <p className="last-modified-text">
//               Last modified: {flowCreatedAt ? new Date(flowCreatedAt).toLocaleDateString() : 'Just now'}
//             </p>
//           </div>
//         </div>

//         <div className="editor-actions">
//           <Button icon={<PlayCircleOutlined />} className="btn-secondary-action">
//             Run Local Test
//           </Button>
//           <Button icon={<ReloadOutlined />} className="btn-secondary-action" onClick={() => window.location.reload()}>
//             Reset
//           </Button>
//           {uiFLowType === "FLOWVIEW" ? (
//             <Button type="primary" icon={<SaveOutlined />} onClick={handleUpdateAllScripts} className="btn-primary-action">
//               Update Script
//             </Button>
//           ) : selectedValue === "static" ? (
//             <Button type="primary" icon={<SaveOutlined />} onClick={savePageNav} className="btn-primary-action">
//               Save Test
//             </Button>
//           ) : (
//             <Button type="primary" icon={<SaveOutlined />} onClick={saveUiFLowScript} className="btn-primary-action">
//               Save Test
//             </Button>
//           )}
//         </div>
//       </div>

//       {/* 2. Script Config Bar */}
//       <div className="script-config-card">
//         <div className="config-grid">
//           <div className="input-group">
//             <label>SCRIPT NAME</label>
//             <Input 
//               value={name} 
//               placeholder="e.g. Flipkart_Checkout_Flow" 
//               onChange={(e) => setTestName(e.target.value)}
//               disabled={uiFLowType === "FLOWVIEW" || uiFLowType === "NAVVIEW"}
//             />
//           </div>

//           <div className="input-group">
//             <label>IDENTIFIER</label>
//             <Input value={uiFlowId || "UI_FLOW_TEST_001"} readOnly className="readonly-input" />
//           </div>

//           <div className="input-group">
//             <label>FLOW TYPE</label>
//             <Select
//               value={selectedValue}
//               onChange={(val) => setSelectedValue(val)}
//               options={[
//                 { value: 'scripted', label: 'UI FLOW' },
//                 { value: 'static', label: 'PAGE NAV' },
//               ]}
//             />
//           </div>

//           <div className="config-action-btn">
//             <Tooltip title="Add Step to Script">
//               <Button 
//                 type="primary" 
//                 icon={<PlusOutlined />} 
//                 onClick={selectedValue === 'static' ? handlePageNavAddRow : handleAddRow}
//                 className="add-square-btn"
//               />
//             </Tooltip>
//           </div>
//         </div>
//       </div>

//       {/* 3. Steps Table Container */}
//       <div className="steps-table-card">
//         <Table
//           loading={loading}
//           rowKey={(record) => record.id || record.key || Math.random()}
//           dataSource={currentList}
//           columns={
//             selectedValue === 'static'
//               ? PAGE_NAV_CREATE_SCRIPT_TABLE_COLUMN({ 
//                   pageNavHandleChange, 
//                   handleNAVAddRowLine, 
//                   handleNAVRemoveRow 
//                 })
//               : UI_FLOW_CREAT_SCRIPT_TABLE_COLUMN({ 
//                   handleChange, 
//                   handleAddRowLine, 
//                   handleRemoveRow, 
//                   handleUpdateRow 
//                 })
//           }
//           pagination={false}
//           scroll={{ x: 1100, y: "calc(100vh - 460px)" }}
//           onRow={(_, index) => ({
//             onClick: () => index !== undefined && setSelectedRowIndex(index),
//           })}
//           rowClassName={(_, index) => (index === selectedRowIndex ? "selected-table-row" : "")}
//           className="editor-modern-table"
//         />

//         {/* Table Footer */}
//         <div className="table-footer-bar">
//           <Button 
//             type="dashed" 
//             icon={<PlusOutlined />} 
//             onClick={selectedValue === 'static' ? handlePageNavAddRow : handleAddRow}
//             className="btn-add-step"
//           >
//             Add New Step
//           </Button>

//           <div className="table-footer-stats">
//             <span className="status-indicator">
//               <CheckCircleOutlined className="success-icon" /> All locators validated
//             </span>
//             <span className="divider">|</span>
//             <span className="total-count">
//               Total Steps: {currentList.length}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* 4. Bottom Grid: Interaction Details (Without Frame Selector) */}
//       <div className="interaction-insights-grid">
        
//         <div className="interaction-details-card">
//           <div className="card-header-title">
//             <BlockOutlined className="header-icon" />
//             <span>Step Interaction Details {activeStep.step ? `(Step #${activeStep.step})` : ''}</span>
//           </div>

//           {currentList.length > 0 ? (
//             <div className="card-form-grid">
              
//               {/* LOCATOR TYPE */}
//               <div className="input-group">
//                 <label>LOCATOR TYPE</label>
//                 <Select 
//                   value={activeStep.locator || "xpath"} 
//                   onChange={(val) => {
//                     if (selectedValue === 'static') {
//                       pageNavHandleChange('elementIdentifier', activeStepKey, val);
//                     } else {
//                       handleChange('locator', activeStepKey, val);
//                     }
//                   }}
//                   options={[
//                     { value: 'NA', label: 'NA' },
//                     { value: 'id', label: 'id' },
//                     { value: 'css', label: 'css' },
//                     { value: 'class', label: 'class' },
//                     { value: 'xpath', label: 'xpath' },
//                     { value: 'text', label: 'text' },
//                   ]} 
//                 />
//               </div>

//               {/* ELEMENT TO WAIT FOR */}
//               <div className="input-group">
//                 <label>ELEMENT TO WAIT FOR</label>
//                 <Select 
//                   value={activeStep.elementToWait || "XPath"} 
//                   onChange={(val) => handleChange('elementToWait', activeStepKey, val)}
//                   options={[
//                     { value: 'XPath', label: 'XPath' },
//                     { value: 'CSS', label: 'CSS Selector' },
//                     { value: 'ID', label: 'Element ID' },
//                   ]} 
//                 />
//               </div>

//               {/* SELECTOR EXPRESSION */}
//               <div className="input-group">
//                 <label>SELECTOR / LOCATOR EXPRESSION</label>
//                 <Input 
//                   value={activeStep.selector || ""} 
//                   placeholder="//button[@id='submit']"
//                   onChange={(e) => handleChange('selector', activeStepKey, e.target.value)}
//                 />
//               </div>

//               {/* WAIT TIMEOUT */}
//               <div className="input-group">
//                 <label>WAIT TIMEOUT (ms)</label>
//                 <Input 
//                   type="number"
//                   value={activeStep.timeout || 3000} 
//                   onChange={(e) => handleChange('timeout', activeStepKey, Number(e.target.value))}
//                 />
//               </div>

//               {/* REQUEST / TEXT TO SET */}
//               <div className="input-group" style={{ gridColumn: 'span 2' }}>
//                 <label>REQUEST / TEXT TO SET</label>
//                 <Input 
//                   value={activeStep.request || activeStep.textToSet || ""} 
//                   placeholder="e.g. Text To Set or GET/POST URL"
//                   onChange={(e) => {
//                     handleChange('request', activeStepKey, e.target.value);
//                     handleChange('textToSet', activeStepKey, e.target.value);
//                   }}
//                 />
//               </div>

//             </div>
//           ) : (
//             <p style={{ color: 'var(--db-text-muted)', fontSize: 13, fontStyle: 'italic' }}>
//               No step selected. Click on a row in the table above or click "Add New Step" to edit step details.
//             </p>
//           )}
//         </div>

//         {/* Performance Insights Card */}
//         <div className="insights-dark-card">
//           <div className="insights-header">
//             <ThunderboltOutlined className="thunder-icon" />
//             <span>Performance Insights</span>
//           </div>
          
//           <p className="insights-description">
//             This script contains {scriptViewDataSource.length} steps. Consider using 'WaitFor' instead of fixed 'ThinkTime' to improve execution efficiency.
//           </p>

//           <div className="duration-progress-section">
//             <div className="duration-label">
//               <span>ESTIMATED DURATION</span>
//               <span className="time-val">4.2s</span>
//             </div>
//             <div className="progress-track">
//               <div className="progress-bar-fill" style={{ width: '65%' }}></div>
//             </div>
//           </div>
//         </div>

//       </div>

//     </div>
//   );
// }

// export default function CreateScriptContents() {
//   return (
//     <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}><Spin size="large" /></div>}>
//       <ScriptEditorInner />
//     </Suspense>
//   );
// }
'use client';

import React, { useEffect, useState, useCallback, useMemo, Suspense } from 'react';
import axios from 'axios';
import { 
  Button, 
  Input, 
  message, 
  Select, 
  Table, 
  Tooltip, 
  Tag, 
  Spin,
  Modal,
  Checkbox,
  Typography,
  Space,
  Badge,
  Alert
} from 'antd';
import { 
  PlayCircleOutlined, 
  ReloadOutlined, 
  SaveOutlined, 
  PlusOutlined, 
  CheckCircleOutlined,
  ThunderboltOutlined,
  BlockOutlined,
  CodeOutlined,
  BulbOutlined,
  FilterOutlined,
  ToolOutlined
} from '@ant-design/icons';

import './create-client-script-contents.css';
import { END_POINTS } from '@/constants/EndPoints';
import { getProjectId } from '@/lib/auth';
import { PAGE_NAV_CREATE_SCRIPT_TABLE_COLUMN, UI_FLOW_CREAT_SCRIPT_TABLE_COLUMN } from './create-script-table-data-constants';
import { ROUTES } from '@/lib/routes';
import { useRouter, useSearchParams } from 'next/navigation';

const { Text, Title } = Typography;

export interface ScriptStepRow {
  key?: any | number | string;
  id?: any;
  step?: string | number;
  testCaseName?: string;
  testCasesName?: string;
  action?: string;
  textToSet?: string;
  elementToWait?: string;
  elementIdentifier?: string;
  selector?: string;
  locator?: string;
  parameter?: string | number;
  request?: string;
  objectName?: string;
  scriptId?: string;
  projectId?: any;
  timeout?: number;
  deleted?: boolean;
  pagePathUrl?: string;
  elementSelector?: string;
  timerValue?: string | number;
  createdAt?: string;
  [key: string]: any;
}

interface AIRefactorResponse {
  cleanedSteps: {
    rowIdx: number;
    testCaseName: string;
    objectName: string;
    action: string;
    selector: string;
    locator: string;
    request: string;
    parameter: string;
  }[];
  changesMadeSummary: string[];
  userSuggestions: {
    id: string;
    question: string;
    actionType: string;
  }[];
}

const GROQ_API_KEY = process.env.NEXT_PUBLIC_GROQ_API_KEY ;

function ScriptEditorInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlId = searchParams.get('id');
  const urlType = searchParams.get('type');

  const [selectedValue, setSelectedValue] = useState<'static' | 'scripted'>('scripted');
  const [uiFlowId, setUIFlowId] = useState<string | undefined>(urlId || undefined);
  const [uiFLowType, setUiFLowType] = useState<string | undefined>(urlType || undefined);
  
  const [scriptViewDataSource, setScriptViewDataSource] = useState<ScriptStepRow[]>([]);
  const [pageNavDataSource, setPageNavDataSource] = useState<ScriptStepRow[]>([]);
  
  const [name, setTestName] = useState<string>('');
  const [flowCreatedAt, setCreatedAt] = useState<string | undefined>();
  const [loading, setLoading] = useState<boolean>(false);

  // Selected row index
  const [selectedRowIndex, setSelectedRowIndex] = useState<number>(0);

  // AI Modal States
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiResult, setAiResult] = useState<AIRefactorResponse | null>(null);
  const [selectedAiOptions, setSelectedAiOptions] = useState<string[]>([]);
  const [selectedFilterTestCase, setSelectedFilterTestCase] = useState<string>("ALL");

  // Get Unique Test Cases for AI Filtering
  const uniqueTestCases = useMemo(() => {
    const list = selectedValue === 'static' ? pageNavDataSource : scriptViewDataSource;
    const names = list
      .map(item => item.testCaseName || item.testCasesName)
      .filter((tc): tc is string => Boolean(tc && tc.trim() !== ''));
    return Array.from(new Set(names));
  }, [scriptViewDataSource, pageNavDataSource, selectedValue]);

  // Fetch Data
  // const getUiFlowScriptById = useCallback((targetId: string) => {
  //   setLoading(true);
  //   const projectId = getProjectId();
  //   const url = END_POINTS.GET_ALL__PERF_BOT_SCRIPT_API;
  //   axios.get(`${url}/${projectId}/${targetId}`)
  //     .then((res:any) => {
  //       if (res?.data?.data) {
  //         const dataWithKeys = res.data.data.map((item: ScriptStepRow, idx: number) => ({
  //           ...item,
  //           key: item.id || idx + 1
  //         }));
  //         setScriptViewDataSource(dataWithKeys);
  //       } else {
  //         setScriptViewDataSource([]);
  //       }
  //     })
  //     .catch((err) => {
  //       console.error("Error loading UI Flow Steps:", err);
  //       setScriptViewDataSource([]);
  //     })
  //     .finally(() => setLoading(false));
  // }, []);

  const getUiFlowScriptById = useCallback((targetId: string) => {
  setLoading(true);
  const projectId = getProjectId();
  const url = END_POINTS.GET_ALL__PERF_BOT_SCRIPT_API;
  axios.get(`${url}/${projectId}/${targetId}`)
    .then((res: any) => {
      if (res?.data?.data) {
        const dataWithKeys = res.data.data.map((item: ScriptStepRow, idx: number) => ({
          ...item,
          key: item.id || idx + 1
        }));
        setScriptViewDataSource(dataWithKeys);
      } else {
        setScriptViewDataSource([]);
      }
    })
    .catch((err: any) => {
      console.error("Error loading UI Flow Steps:", err);
      setScriptViewDataSource([]);
    })
    .then(() => {
      // Runs regardless of success or error (acts as .finally)
      setLoading(false);
    });
}, []);

  // const getPageNavScriptById = useCallback((targetId: string) => {
  //   setLoading(true);
  //   const projectId = getProjectId();
  //   const url = END_POINTS.GET_PERF_BOT_PGE_NAV_API;
  //   axios.get(`${url}/${projectId}/${targetId}`)
  //     .then((res:any) => {
  //       if (res?.data?.data) {
  //         const dataWithKeys = res.data.data.map((item: ScriptStepRow, idx: number) => ({
  //           ...item,
  //           key: item.id || idx + 1
  //         }));
  //         setPageNavDataSource(dataWithKeys);
  //       } else {
  //         setPageNavDataSource([]);
  //       }
  //     })
  //     .catch((err) => {
  //       console.error("Error loading Page Nav Steps:", err);
  //       setPageNavDataSource([]);
  //     })
  //     .finally(() => setLoading(false));
  // }, []);

  const getPageNavScriptById = useCallback(async (targetId: string) => {
  setLoading(true);
  try {
    const projectId = getProjectId();
    const url = END_POINTS.GET_PERF_BOT_PGE_NAV_API;
    const res: any = await axios.get(`${url}/${projectId}/${targetId}`);

    if (res?.data?.data) {
      const dataWithKeys = res.data.data.map((item: ScriptStepRow, idx: number) => ({
        ...item,
        key: item.id || idx + 1
      }));
      setPageNavDataSource(dataWithKeys);
    } else {
      setPageNavDataSource([]);
    }
  } catch (err) {
    console.error("Error loading Page Nav Steps:", err);
    setPageNavDataSource([]);
  } finally {
    setLoading(false);
  }
}, []);

  const getScriptData = useCallback((targetId: string) => {
    const projectId = getProjectId();
    const url = END_POINTS.PERF_BOT_SCRIPT_GET_API;
    axios.get(`${url}/${projectId}/${targetId}`)
      .then((res:any) => {
        if (res?.data?.data) {
          setTestName(res.data.data.name || '');
          setCreatedAt(res.data.data.createdAt);
        }
      });
  }, []);

  const getNavScriptData = useCallback((targetId: string) => {
    const projectId = getProjectId();
    const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_GET_API;
    axios.get(`${url}/${projectId}/${targetId}`)
      .then((res:any) => {
        if (res?.data?.data) {
          setTestName(res.data.data.name || '');
          setCreatedAt(res.data.data.createdAt);
        }
      });
  }, []);

  useEffect(() => {
    if (!urlId) return;

    setUIFlowId(urlId);
    setUiFLowType(urlType || undefined);

    if (urlType === "NAVVIEW" || urlType === "NAVCLONE") {
      setSelectedValue("static");
      getPageNavScriptById(urlId);
      getNavScriptData(urlId);
    } else {
      setSelectedValue("scripted");
      getUiFlowScriptById(urlId);
      getScriptData(urlId);
    }
  }, [urlId, urlType, getPageNavScriptById, getNavScriptData, getUiFlowScriptById, getScriptData]);

  // Handlers
  const handleChange = (dataIndex: string, key: string | number, value: any) => {
    const newData = [...scriptViewDataSource];
    const index = newData.findIndex((item) => item.id === key || item.key === key); 
    if (index > -1) {
      newData[index] = { ...newData[index], [dataIndex]: value };
      setScriptViewDataSource(newData);
    }
  };

  const pageNavHandleChange = (dataIndex: string, key: string | number, value: any) => {
    const newNavData = [...pageNavDataSource];
    const index = newNavData.findIndex((item) => item.key === key || item.id === key);
    if (index > -1) {
      newNavData[index] = { ...newNavData[index], [dataIndex]: value };
      setPageNavDataSource(newNavData);
    }
  };

  const handleUpdateRow = async (record: ScriptStepRow) => {
    const projectId = getProjectId();
    const updateApiUrl = "http://localhost:8084/api/cdp/update-step";

    const payload = {
      id: record.id,
      testCaseName: record.testCaseName,
      scriptId: record.scriptId,
      projectId: projectId,
      step: record.step,
      objectName: record.objectName,
      action: record.action,
      selector: record.selector || "",
      locator: record.locator || "NA",
      request: record.request || "",
      parameter: record.parameter !== null ? String(record.parameter) : "",
      elementToWait: record.elementToWait || "NA",
      elementIdentifier: record.elementIdentifier || "NA",
      timeout: record.timeout || 0,
      deleted: record.deleted || false,
    };

    try {
      const response = await axios.put(updateApiUrl, payload);
      if (response.status === 200) {
        message.success({ content: `Step ID: ${record.id} Updated!` });
        if (uiFlowId) getUiFlowScriptById(uiFlowId);
      }
    } catch (error: any) {
      message.error({ content: `Error: ${error.message}` });
    }
  };

  const handleUpdateAllScripts = async () => {
    if (scriptViewDataSource.length === 0) return;
    try {
      const response = await fetch('https://autoloadai.com:8083/api/cdp/update-all', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(scriptViewDataSource),
      });
      if (response.ok) {
        message.success('All steps updated successfully!');
        if (uiFlowId) getUiFlowScriptById(uiFlowId);
      }
    } catch (error) {
      message.error('Unexpected update error.');
    }
  };

  const handleAddRow = () => {
    const newRowKey = scriptViewDataSource.length > 0 
      ? Math.max(...scriptViewDataSource.map(item => Number(item.key) || 0)) + 1 
      : 1;

    const newData: ScriptStepRow = {
      key: newRowKey,
      step: scriptViewDataSource.length + 1,
      testCaseName: name || "Default_TestCase",
      action: "Click",
      textToSet: '',
      elementToWait: 'XPath',
      elementIdentifier: "",
      selector: "//button[@class='btn']",
      locator: "xpath",
      parameter: "",
      request: "",
      objectName: "New_Object",
      scriptId: uiFlowId,
      projectId: getProjectId(),
      timeout: 3000,
      deleted: false
    };
    setScriptViewDataSource([...scriptViewDataSource, newData]);
    setSelectedRowIndex(scriptViewDataSource.length);
  };

  const handleAddRowLine = (index: number) => {
    const newRowKey = scriptViewDataSource.length > 0 
      ? Math.max(...scriptViewDataSource.map(item => Number(item.key) || 0)) + 1 
      : 1;

    const newRow: ScriptStepRow = {
      key: newRowKey,
      step: index + 2,
      testCaseName: name || "Default_TestCase",
      action: "Click",
      textToSet: '',
      elementToWait: 'XPath',
      elementIdentifier: "",
      selector: "",
      locator: "xpath",
      parameter: "",
      request: "",
      objectName: "",
      scriptId: uiFlowId,
      projectId: getProjectId(),
      timeout: 3000,
      deleted: false
    };

    const updatedData = [...scriptViewDataSource];
    updatedData.splice(index + 1, 0, newRow);
    setScriptViewDataSource(updatedData);
    setSelectedRowIndex(index + 1);
  };

  const handlePageNavAddRow = () => {
    const newRowKey = pageNavDataSource.length > 0 
      ? Math.max(...pageNavDataSource.map(item => Number(item.key) || 0)) + 1 
      : 1;

    const newNavData: ScriptStepRow = {
      key: newRowKey,
      testCasesName: name || "Default_TestCase",
      elementIdentifier: "",
      timerValue: "1000",
      pagePathUrl: "/dashboard",
      elementSelector: "",
      projectId: getProjectId(),
    };
    setPageNavDataSource([...pageNavDataSource, newNavData]);
  };

  const handleNAVAddRowLine = (index: number) => {
    const newRowKey = pageNavDataSource.length > 0 
      ? Math.max(...pageNavDataSource.map(item => Number(item.key) || 0)) + 1 
      : 1;

    const newRow: ScriptStepRow = {
      key: newRowKey,
      testCasesName: name || "Default_TestCase",
      pagePathUrl: "",
      elementIdentifier: "",
      elementSelector: "",
      timerValue: "",
      projectId: getProjectId(),
    };

    const updatedData = [...pageNavDataSource];
    updatedData.splice(index + 1, 0, newRow);
    setPageNavDataSource(updatedData);
  };

  const handleRemoveRow = (index: number) => {
    const updatedData = [...scriptViewDataSource];
    updatedData.splice(index, 1);
    setScriptViewDataSource(updatedData);
  };

  const handleNAVRemoveRow = (index: number) => {
    const updatedData = [...pageNavDataSource];
    updatedData.splice(index, 1);
    setPageNavDataSource(updatedData);
  };

  // =========================================================
  // 🔥 HIGH-POWERED AI REFACTOR & FILTER ENGINE
  // =========================================================
  const handleOpenAiModal = () => {
    if ((selectedValue === 'static' ? pageNavDataSource : scriptViewDataSource).length === 0) {
      message.warning("AI Clean karne ke liye steps hone zaruri hain!");
      return;
    }
    setIsAiModalOpen(true);
  };

  const executeAiRefactor = async () => {
    const fullSourceList = selectedValue === 'static' ? pageNavDataSource : scriptViewDataSource;
    
    // 1. Filter Steps by selected testCaseName
    const itemsToProcess = fullSourceList
      .map((item, originalIndex) => ({ ...item, originalIndex }))
      .filter((item) => {
        if (selectedFilterTestCase === "ALL") return true;
        const tc = item.testCaseName || item.testCasesName || "";
        return tc.toLowerCase().trim() === selectedFilterTestCase.toLowerCase().trim();
      });

    if (itemsToProcess.length === 0) {
      message.error(`Selected TestCase "${selectedFilterTestCase}" me koi steps nahi mile!`);
      return;
    }

    setAiLoading(true);

    // 2. Ultra Slim Payload (Zero 413 Errors, Preserves exact index mapping)
    const payloadForAi = itemsToProcess.map((s) => ({
      rowIdx: s.originalIndex,
      testCaseName: s.testCaseName || s.testCasesName || name || "TestCase_1",
      objectName: s.objectName || "Element",
      action: s.action || "Click",
      selector: s.selector || s.elementSelector || "",
      locator: s.locator || s.elementIdentifier || "xpath",
      request: s.request || s.textToSet || s.pagePathUrl || "",
      parameter: s.parameter || s.timerValue || ""
    }));

    const systemPrompt = `
You are an expert Test Automation AI Engineer.
Your task is to refactor and optimize the given script steps:
1. **Selector Refactoring**: Clean dynamic XPaths into readable short XPaths/CSS selectors.
2. **TestCase & Object Naming**: Standardize and polish 'testCaseName' and 'objectName' consistently.
3. Keep the exact 'rowIdx' untouched.

CRITICAL: Return strictly valid JSON in this format:
{
  "cleanedSteps": [
    {
      "rowIdx": 0,
      "testCaseName": "Clean_TestCase_Name",
      "objectName": "Clean_Object_Name",
      "action": "Click",
      "selector": "//button[@id='submit']",
      "locator": "xpath",
      "request": "",
      "parameter": ""
    }
  ],
  "changesMadeSummary": ["Refactored dynamic XPaths", "Standardized testcase & object naming"],
  "userSuggestions": [
    {
      "id": "opt_convert_wait",
      "question": "Convert fixed ThinkTime into dynamic WaitForElement?",
      "actionType": "CONVERT_THINKTIME"
    }
  ]
}
`;

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: JSON.stringify(payloadForAi) },
          ],
          response_format: { type: "json_object" },
          temperature: 0.1,
        }),
      });

      if (!response.ok) {
        throw new Error(`AI Engine Error Code: ${response.status}`);
      }

      const resData = await response.json();
      const parsedData: AIRefactorResponse = JSON.parse(resData.choices[0].message.content);
      setAiResult(parsedData);
    } catch (error: any) {
      console.error("AI Execution Failed:", error);
      message.error(error.message || "AI Processing fail ho gaya.");
    } finally {
      setAiLoading(false);
    }
  };

  // =========================================================
  // ⚡ APPLY AI REFLECTION TO ACTUAL DATA TABLE
  // =========================================================
  const handleApplyAiChanges = () => {
    if (!aiResult || !aiResult.cleanedSteps) return;

    let aiCleaned = [...aiResult.cleanedSteps];

    if (selectedAiOptions.includes("opt_convert_wait")) {
      aiCleaned = aiCleaned.map((step) => {
        if (step.action === "ThinkTime") {
          return { ...step, action: "WaitForElement" };
        }
        return step;
      });
    }

    if (selectedValue === 'static') {
      const updatedNavData = pageNavDataSource.map((orig, idx) => {
        const matched = aiCleaned.find((item) => item.rowIdx === idx);
        if (matched) {
          return {
            ...orig,
            testCasesName: matched.testCaseName || orig.testCasesName,
            elementSelector: matched.selector || orig.elementSelector,
            elementIdentifier: matched.locator || orig.elementIdentifier,
            timerValue: matched.parameter || orig.timerValue,
            pagePathUrl: matched.request || orig.pagePathUrl
          };
        }
        return orig;
      });

      setPageNavDataSource([...updatedNavData]); 
    } else {
      const updatedUiFlowData = scriptViewDataSource.map((orig, idx) => {
        const matched = aiCleaned.find((item) => item.rowIdx === idx);
        if (matched) {
          return {
            ...orig,
            testCaseName: matched.testCaseName || orig.testCaseName,
            objectName: matched.objectName || orig.objectName,
            action: matched.action || orig.action,
            selector: matched.selector || orig.selector,
            locator: matched.locator || orig.locator,
            request: matched.request || orig.request,
            textToSet: matched.request || orig.textToSet,
            parameter: matched.parameter || orig.parameter
          };
        }
        return orig;
      });

      setScriptViewDataSource([...updatedUiFlowData]); 
    }

    message.success("✨ Selected TestCase Steps AI dwara update kar diye gaye hain!");
    setIsAiModalOpen(false);
    setAiResult(null);
  };

  const saveUiFLowScript = () => {
    const projectId = getProjectId();
    const saveTestCaseUrl = END_POINTS.PERF_BOT_SCRIPT_SAVE_API;

    const testCase = scriptViewDataSource.map((row) => ({
      testCaseName: row?.testCaseName,
      elementIdentifier: row?.elementIdentifier,
      parameter: row?.parameter,
      request: row?.request,
      objectName: row?.objectName,
      textToStep: row?.textToStep,
      selector: row?.selector,
      locator: row?.locator,
      elementToWait: row?.elementToWait,
      step: row?.step,
      action: row?.action,
      projectId: projectId,
      id: row?.id, 
      scriptId: row?.scriptId,
      createdAt: row?.createdAt,
      deleted: row?.deleted
    }));

    let saveBody: any = {
      name: name,
      testCases: testCase,
      projectId: projectId
    };

    if (uiFLowType === "FLOWVIEW") {
      saveBody = { ...saveBody, id: uiFlowId, createdAt: flowCreatedAt };
    } else if (uiFLowType === "FLOWCLONE") {
      saveBody = { ...saveBody, createdAt: flowCreatedAt };
    }

    axios.post(saveTestCaseUrl, saveBody)
      .then(() => {
        message.success({ content: "Script saved successfully!" });
        router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS}`);
      })
      .catch(() => message.error({ content: "Failed to save script." }));
  };

  const savePageNav = () => {
    const projectId = getProjectId();
    const url = END_POINTS.PERF_BOT_PAGE_NAV_SCRIPT_SAVE_API;

    const testCase = pageNavDataSource.map((row) => ({
      projectId: projectId,
      testCasesName: row?.testCasesName,
      elementIdentifier: row?.elementIdentifier,
      elementSelector: row?.elementSelector,
      pagePathUrl: row.pagePathUrl,
      timerValue: row.timerValue,
      id: row?.id,
      createdAt: row?.createdAt,
      deleted: row?.deleted
    }));

    let saveNavBody: any = {
      name: name,
      testCases: testCase,
      projectId: projectId
    };

    if (uiFLowType === "NAVVIEW") {
      saveNavBody = { ...saveNavBody, id: uiFlowId, createdAt: flowCreatedAt };
    } else if (uiFLowType === "NAVCLONE") {
      saveNavBody = { ...saveNavBody, createdAt: flowCreatedAt };
    }

    axios.post(url, saveNavBody)
      .then(() => {
        message.success({ content: "PageNav Script saved!" });
        router.push(`${ROUTES.CLIENT_SIDE_SCRIPTS}`);
      })
      .catch(() => message.error({ content: "Failed to save script." }));
  };

  const currentList = selectedValue === 'static' ? pageNavDataSource : scriptViewDataSource;
  const activeStep = currentList[selectedRowIndex] || {};
  const activeStepKey = activeStep.key || activeStep.id;

  return (
    <div className="script-editor-workspace">
      
      {/* 1. Header Toolbar */}
      <div className="editor-top-bar">
        <div className="script-title-wrapper">
          <div className="icon-badge">
            <CodeOutlined className="script-icon" />
          </div>
          <div className="script-meta-info">
            <div className="title-row">
              <h2>{name || "Untitled_Performance_Script"}</h2>
              <Tag className="flow-id-tag">{uiFlowId ? `ID: ${uiFlowId}` : "NEW_SCRIPT"}</Tag>
            </div>
            <p className="last-modified-text">
              Last modified: {flowCreatedAt ? new Date(flowCreatedAt).toLocaleDateString() : 'Just now'}
            </p>
          </div>
        </div>

        <div className="editor-actions">
          <Button 
            type="primary" 
            icon={<BulbOutlined />} 
            onClick={handleOpenAiModal} 
            className="btn-primary-action"
            style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)', borderColor: 'transparent' }}
          >
            AI Refactor & Filter
          </Button>

          <Button icon={<PlayCircleOutlined />} className="btn-secondary-action">Run Local Test</Button>
          <Button icon={<ReloadOutlined />} className="btn-secondary-action" onClick={() => window.location.reload()}>Reset</Button>
          
          {uiFLowType === "FLOWVIEW" ? (
            <Button type="primary" icon={<SaveOutlined />} onClick={handleUpdateAllScripts} className="btn-primary-action">
              Update Script
            </Button>
          ) : selectedValue === "static" ? (
            <Button type="primary" icon={<SaveOutlined />} onClick={savePageNav} className="btn-primary-action">
              Save Test
            </Button>
          ) : (
            <Button type="primary" icon={<SaveOutlined />} onClick={saveUiFLowScript} className="btn-primary-action">
              Save Test
            </Button>
          )}
        </div>
      </div>

      {/* 2. Script Config Bar */}
      <div className="script-config-card">
        <div className="config-grid">
          <div className="input-group">
            <label>SCRIPT NAME</label>
            <Input 
              value={name} 
              placeholder="e.g. Flipkart_Checkout_Flow" 
              onChange={(e) => setTestName(e.target.value)}
              disabled={uiFLowType === "FLOWVIEW" || uiFLowType === "NAVVIEW"}
            />
          </div>

          <div className="input-group">
            <label>IDENTIFIER</label>
            <Input value={uiFlowId || "UI_FLOW_TEST_001"} readOnly className="readonly-input" />
          </div>

          <div className="input-group">
            <label>FLOW TYPE</label>
            <Select
              value={selectedValue}
              onChange={(val) => setSelectedValue(val)}
              options={[
                { value: 'scripted', label: 'UI FLOW' },
                { value: 'static', label: 'PAGE NAV' },
              ]}
            />
          </div>

          <div className="config-action-btn">
            <Tooltip title="Add Step to Script">
              <Button 
                type="primary" 
                icon={<PlusOutlined />} 
                onClick={selectedValue === 'static' ? handlePageNavAddRow : handleAddRow}
                className="add-square-btn"
              />
            </Tooltip>
          </div>
        </div>
      </div>

      {/* 3. Steps Table */}
      <div className="steps-table-card">
        <Table
          loading={loading}
          rowKey={(record) => record.id || record.key || Math.random()}
          dataSource={currentList}
          columns={
            selectedValue === 'static'
              ? PAGE_NAV_CREATE_SCRIPT_TABLE_COLUMN({ 
                  pageNavHandleChange, 
                  handleNAVAddRowLine, 
                  handleNAVRemoveRow 
                })
              : UI_FLOW_CREAT_SCRIPT_TABLE_COLUMN({ 
                  handleChange, 
                  handleAddRowLine, 
                  handleRemoveRow, 
                  handleUpdateRow 
                })
          }
          pagination={false}
          scroll={{ x: 1100, y: "calc(100vh - 460px)" }}
          onRow={(_, index) => ({
            onClick: () => index !== undefined && setSelectedRowIndex(index),
          })}
          rowClassName={(_, index) => (index === selectedRowIndex ? "selected-table-row" : "")}
          className="editor-modern-table"
        />

        {/* Table Footer */}
        <div className="table-footer-bar">
          <Button 
            type="dashed" 
            icon={<PlusOutlined />} 
            onClick={selectedValue === 'static' ? handlePageNavAddRow : handleAddRow}
            className="btn-add-step"
          >
            Add New Step
          </Button>

          <div className="table-footer-stats">
            <span className="status-indicator">
              <CheckCircleOutlined className="success-icon" /> All locators validated
            </span>
            <span className="divider">|</span>
            <span className="total-count">
              Total Steps: {currentList.length}
            </span>
          </div>
        </div>
      </div>

      {/* 4. Bottom Grid */}
      <div className="interaction-insights-grid">
        <div className="interaction-details-card">
          <div className="card-header-title">
            <BlockOutlined className="header-icon" />
            <span>Step Interaction Details {activeStep.step ? `(Step #${activeStep.step})` : ''}</span>
          </div>

          {currentList.length > 0 ? (
            <div className="card-form-grid">
              <div className="input-group">
                <label>LOCATOR TYPE</label>
                <Select 
                  value={activeStep.locator || "xpath"} 
                  onChange={(val) => {
                    if (selectedValue === 'static') {
                      pageNavHandleChange('elementIdentifier', activeStepKey, val);
                    } else {
                      handleChange('locator', activeStepKey, val);
                    }
                  }}
                  options={[
                    { value: 'NA', label: 'NA' },
                    { value: 'id', label: 'id' },
                    { value: 'css', label: 'css' },
                    { value: 'class', label: 'class' },
                    { value: 'xpath', label: 'xpath' },
                    { value: 'text', label: 'text' },
                  ]} 
                />
              </div>

              <div className="input-group">
                <label>ELEMENT TO WAIT FOR</label>
                <Select 
                  value={activeStep.elementToWait || "XPath"} 
                  onChange={(val) => handleChange('elementToWait', activeStepKey, val)}
                  options={[
                    { value: 'XPath', label: 'XPath' },
                    { value: 'CSS', label: 'CSS Selector' },
                    { value: 'ID', label: 'Element ID' },
                  ]} 
                />
              </div>

              <div className="input-group">
                <label>SELECTOR / LOCATOR EXPRESSION</label>
                <Input 
                  value={activeStep.selector || ""} 
                  placeholder="//button[@id='submit']"
                  onChange={(e) => handleChange('selector', activeStepKey, e.target.value)}
                />
              </div>

              <div className="input-group">
                <label>WAIT TIMEOUT (ms)</label>
                <Input 
                  type="number"
                  value={activeStep.timeout || 3000} 
                  onChange={(e) => handleChange('timeout', activeStepKey, Number(e.target.value))}
                />
              </div>

              <div className="input-group" style={{ gridColumn: 'span 2' }}>
                <label>REQUEST / TEXT TO SET</label>
                <Input 
                  value={activeStep.request || activeStep.textToSet || ""} 
                  placeholder="e.g. Text To Set or GET/POST URL"
                  onChange={(e) => {
                    handleChange('request', activeStepKey, e.target.value);
                    handleChange('textToSet', activeStepKey, e.target.value);
                  }}
                />
              </div>
            </div>
          ) : (
            <p style={{ color: 'var(--db-text-muted)', fontSize: 13, fontStyle: 'italic' }}>
              No step selected. Click on a row in the table above.
            </p>
          )}
        </div>

        <div className="insights-dark-card">
          <div className="insights-header">
            <ThunderboltOutlined className="thunder-icon" />
            <span>Performance Insights</span>
          </div>
          
          <p className="insights-description">
            This script contains {scriptViewDataSource.length} steps. Consider using 'WaitFor' instead of fixed 'ThinkTime'.
          </p>

          <div className="duration-progress-section">
            <div className="duration-label">
              <span>ESTIMATED DURATION</span>
              <span className="time-val">4.2s</span>
            </div>
            <div className="progress-track">
              <div className="progress-bar-fill" style={{ width: '65%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         ✨ POWERFUL FILTER & REFACTOR AI MODAL
         ========================================================= */}
      <Modal
        title={
          <Space>
            <ToolOutlined style={{ color: "var(--db-accent)", fontSize: "20px" }} />
            <Text strong style={{ color: "var(--db-text-main)", fontSize: "16px" }}>
              AI Script Copilot & Refactoring Studio
            </Text>
          </Space>
        }
        open={isAiModalOpen}
        onCancel={() => {
          setIsAiModalOpen(false);
          setAiResult(null);
        }}
        onOk={aiResult ? handleApplyAiChanges : executeAiRefactor}
        okText={aiResult ? "Apply Optimizations to Table" : "Start AI Refactor"}
        okButtonProps={{ loading: aiLoading }}
        width={680}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          
          {/* Filter Selection Panel */}
          {!aiResult && (
            <div style={{ background: "var(--db-table-header)", padding: 16, borderRadius: 8, border: "1px solid var(--db-border)" }}>
              <div style={{ marginBottom: 12 }}>
                <Text strong style={{ color: "var(--db-text-main)" }}>
                  <FilterOutlined style={{ marginRight: 6 }} />
                  Target TestCase Filter:
                </Text>
              </div>

              <Select
                style={{ width: "100%" }}
                value={selectedFilterTestCase}
                onChange={(val) => setSelectedFilterTestCase(val)}
                options={[
                  { label: `🌟 Process ALL Steps (${currentList.length} Steps)`, value: "ALL" },
                  ...uniqueTestCases.map(tc => ({
                    label: `📂 Filter TestCase: ${tc}`,
                    value: tc
                  }))
                ]}
              />

              <Alert
                message="Deep AI Analysis"
                description={`Total ${currentList.length} steps found. Filtering allows you to optimize specific Test Cases without touching the rest of your script.`}
                type="info"
                showIcon
                style={{ marginTop: 12 }}
              />
            </div>
          )}

          {/* AI Execution Spinner */}
          {aiLoading && (
            <div style={{ textAlign: "center", padding: "30px 0" }}>
              <Spin size="large" />
              <Title level={5} style={{ marginTop: 16, color: "var(--db-text-main)" }}>
                Optimizing Testcases & Selectors...
              </Title>
              <Text style={{ color: "var(--db-text-muted)" }}>
                Parsing steps accurately using Llama-3 70B AI engine.
              </Text>
            </div>
          )}

          {/* AI Result View */}
          {aiResult && (
            <>
              <div>
                <Text strong style={{ color: "var(--db-text-main)", display: "block", marginBottom: 8 }}>
                  ✅ Refactoring Complete ({aiResult.cleanedSteps.length} Steps Processed):
                </Text>
                <div style={{ background: "var(--db-table-header)", padding: 12, borderRadius: 8 }}>
                  {aiResult.changesMadeSummary?.map((item, index) => (
                    <div key={index} style={{ marginBottom: 6, display: "flex", alignItems: "center", gap: 8 }}>
                      <CheckCircleOutlined style={{ color: "var(--status-success)" }} />
                      <Text style={{ color: "var(--db-text-main)", fontSize: 13 }}>{item}</Text>
                    </div>
                  ))}
                </div>
              </div>

              {aiResult.userSuggestions && aiResult.userSuggestions.length > 0 && (
                <div>
                  <Text strong style={{ color: "var(--db-text-main)", display: "block", marginBottom: 8 }}>
                    ⚙️ Additional Enhancements:
                  </Text>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {aiResult.userSuggestions.map((opt) => (
                      <Checkbox
                        key={opt.id}
                        onChange={(e) => {
                          if (e.target.checked) setSelectedAiOptions([...selectedAiOptions, opt.id]);
                          else setSelectedAiOptions(selectedAiOptions.filter(id => id !== opt.id));
                        }}
                        style={{ color: "var(--db-text-main)" }}
                      >
                        {opt.question}
                      </Checkbox>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </Modal>

    </div>
  );
}

export default function CreateScriptContents() {
  return (
    <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}><Spin size="large" /></div>}>
      <ScriptEditorInner />
    </Suspense>
  );
}