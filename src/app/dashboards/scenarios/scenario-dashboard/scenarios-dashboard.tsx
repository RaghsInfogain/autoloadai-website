// import React, { useEffect, useState } from 'react'
// import './scenario-design-content.css';
// import ScenarioDesignContentCard from '../scenario-design-common/scenario-design-table-common/scenario-design-table';
// import { SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_COLUMNS, SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES, SCENARIO_DESIGN_CHANEL_TABLLE_COLUMNS, SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS, SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES, SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS, SCENARIO_DESIGN_GENERAL_SETTING_DATASOURCES, SCENARIO_DESIGN_LOCATION_TABLLE_COLUMNS, SCENARIO_DESIGN_SCCRIPT_TABLLE_COLUMNS, SCENARIO_DESIGN_SCCRIPT_TABLLE_DATASOURCES, SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_COLUMNS, SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES } from '../scenario-design-constants/scenario-design-constants';
// import scriptTablebgm from "..//..//assets/images/eng-img-b.svg";
// import scenDsgnBasicimg from "..//..//assets/images/scen-desgn-basicimg.svg"
// import scenDsgnUnifStressimg from "..//..//assets/images/scen-desgn-stressimg.svg"
// import scenDsgnCustomDeatilsimg from "..//..//assets/images/scen-desgn-customimg.svg"
// import { PlayCircleFilled, PlusCircleOutlined, SaveOutlined } from '@ant-design/icons';
// import { Button, Switch, Tabs, Tooltip, message} from 'antd';
// // import ScenarioDesignGraphTabCard from '../scenario-design-common/scnario-design-graph-coomon/scenario-design-graph-tab-card';
// import {GetScenarioDesignCustomGraph, getScenarioDesignBasicGraph, getScenarioDesignUniformStressGraph } from '../../../utilities/graph-utils';
// // import ScenarioHeaderSearch from '../scenario-design-common/scenario-header-search/scenario-header-search';
// import axios from 'axios';
// import { useParams } from 'next/navigation';
// import { getProjectId } from '@/lib/auth';
// import { END_POINTS } from '@/constants/EndPoints';
// import { TABLE_ACTION_TYPE } from '@/constants/constant';
// // import { END_POINTS } from '../../../utilities/EndPoint';
// // import { getEmail, getProjectId } from '../../../utilities/common-utility';
// // import { useNavigate, useParams } from 'react-router-dom';
// // import { TABLE_ACTION_TYPE, routes } from '../../../utilities/constants';
// // import RunSetMonitoringBot from "../../monitoring-bots-agents/jmx-monitoring-bot/jmx-monitoring-bot-content/jmx-monitoring-bot-constant/set-monitoring-bot/scenario-set-monitoring-bot/scenario-set-monitoring-bot";
// // import ScenarioDistributionManager from '../scenario-design-common/scenario-load-ditribution/scenario-distribution-manager';
// // import ExecuteScenario from '../../engineering-dashboard/execute-scenario/execute-scenario';

// const ScenarioDesignContent = (props) => {
//   const navigate = useNavigate();
//   const params = useParams();
  
//   const [isDirty, setIsDirty] = useState(false);

//   const [vuser, setVuser] = useState("");
//   const [rampUp, setRampUp] = useState("");
//   const [iteration, setIteration] = useState("");
//   const [duration, setDuration] = useState("");
//   const [initialDelay, setInitialDelay] = useState("")

//   const [ threadGroupType, setThreadGroupType ] = useState("Basic")
//   const [vusers, setVUsers] = useState("");
//   const [stepSize, setStepSize] = useState("");
//   const [stepRampup, setStepRampUp] = useState("");
//   const [stepDur, setStepDur] = useState("");
//   const [holdTime, setHoldTime] = useState("")
//   const [stopSize, setStopSize] = useState("");
//   const [stopTime, setStopTime] = useState("");
//   const [scenarioId,  setScnearioId] = useState()
  
//   const [generalSettingDataSource, setGeneralSettingDataSource] = useState(() => {
//   const base = [...SCENARIO_DESIGN_GENERAL_SETTING_DATASOURCES];
//   if (!base.some(r => r.parameters === "Monitoring Bot")) {
//     base.push({
//       key: Math.random(),
//       parameters: "Monitoring Bot",
//       values: {},
//       type: "monitoringBot"
//     });
//   }
//   return base;
// });

//   const [initialLocations, setInitialLocations] = useState(null);
//   const [distributionStrategy, setDistributionStrategy] = useState([]);
//   const [lgsIdOption, setLgsIdOption] = useState([]);
  
//   // Hardcoded defaults to ensure "Loading..." NEVER gets sent to the DB
//   const [usersPerLg, setUsersPerLg] = useState(100); 
//   const [projectMachineType, setProjectMachineType] = useState("e2-small"); 

//   const [channelsDataSource, setChannelsDataSource] = useState([]);
//   const [scenarioScriptDataSource, setScenarioScriptDataSource] = useState([]);
//   const [basicGraph, setBasicGraph] = useState({categories: [], series: [],  width: [],  yAxis: [],});
//   const [uniformGraph, setUniformGraph] = useState({categories: [], series: [],  width: [],  yAxis: []});
//   const [scenarioDataSppiner, setScenarioDataSppiner] = useState(false);
//   const [scenarioName, setScenarioName] = useState("");
//   const [customDataSource, setCustomDataSource] = useState(SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES);
//   const [customDetailsGraph,setCustomDetailsGraph] = useState({categories: [], series: [],  width: [],  yAxis: [],});
//   const [createdAt, setCreatedAt] = useState();
//   const [scenarioType, setScenarioType] = useState();
//   const [activeField, setActiveField] = useState('duration');
  
//   const [monitoringBotData, setMonitoringBotData] = useState({});
//   const [uiMonitoringFlag, setUiMonitoringFlag] = useState(false); 

//   useEffect(() => {
//     if (params.type) setScenarioType(params.type);
    
//     if (params.id) {
//       setScnearioId(parseInt(params.id));
//       getScenarioId(params.id);
//     } else {
//       setScenarioName("");
//       setScnearioId(null);
//       setScenarioScriptDataSource([]);
//       setDistributionStrategy([]);
//       setInitialLocations(null);
//       setIsDirty(false);
//     }
//   }, [params.id, params.type]);

//   useEffect(() => { 
//     getAvailableAllActiveHost();
//     getVmConfig();
//   }, [])

//   const getScenarioId = (id) => {
//     const projectId = getProjectId();
//     const url = `${END_POINTS.GET_SCENARIO_PROJECT_ID_ALL_API}/${projectId}/${id}`;
//     axios.get(url).then((res) => {
//       const data = res.data.data;
      
//       if (params.type === TABLE_ACTION_TYPE.CLONE) {
//          setScenarioName(""); 
//       } else {
//          setScenarioName(data.scenarioName);
//       }
      
//       setThreadGroupType(data?.threadGroupType);
//       setCreatedAt(data.createdAt);

//       const dataMappings = [
//         { property: 'channels', setter: setChannelsDataSource },
//         { property: 'generalSetting', setter: setGeneralSettingDataSource },
//         { property: 'scripts', setter: setScenarioScriptDataSource }, 
//       ];

//       dataMappings.forEach(row => {
//         if (data[row.property]) {
//           const parsedData = JSON.parse(data[row.property]);
//           row.setter(parsedData.map(sRow => ({...sRow, key: Math.random() })));
//         }
//       });
      
//       if (data.locations) {
//           try {
//               const parsedLocations = JSON.parse(data.locations);
//               if (Array.isArray(parsedLocations)) {
//                   setInitialLocations(parsedLocations.map(sRow => ({...sRow, key: Math.random() })));
//               } 
//               else {
//                   if (parsedLocations.usersPerLg !== undefined) {
//                       setUsersPerLg(parsedLocations.usersPerLg);
//                   }
//                   const strategyArray = parsedLocations.strategy || [];
//                   setInitialLocations(strategyArray.map(sRow => ({...sRow, key: Math.random() })));
//               }
//           } catch (e) {
//               console.error("Failed to parse locations payload", e);
//           }
//       }
      
//       try {
//         if (data.generalSetting) {
//           const parsedGeneral = JSON.parse(data.generalSetting);
//           const monitoringRow = parsedGeneral.find(r => r.parameters === "Monitoring Bot");
//           const uiMonitoringRow = parsedGeneral.find(r => r.parameters === "UI Monitoring");

//           setMonitoringBotData(monitoringRow?.values || {});
//           setUiMonitoringFlag(uiMonitoringRow?.values === true || uiMonitoringRow?.values === "true");

//           setGeneralSettingDataSource(prev => {
//             let updated = [...prev];
//             if (!updated.some(r => r.parameters === "Monitoring Bot")) {
//               updated.push({ key: 'mon-bot', parameters: "Monitoring Bot", values: monitoringRow?.values || {}, type: "monitoringBot" });
//             }
//             if (!updated.some(r => r.parameters === "UI Monitoring")) {
//               updated.push({ key: 'ui-mon', parameters: "UI Monitoring", values: uiMonitoringRow?.values ?? false, type: "uiMonitoring" });
//             }
//             return updated;
//           });
//         }
//       } catch (e) {
//         console.error("Failed to parse generalSetting monitoring bot", e);
//       }

//       const tgType = data?.threadGroupType;
//       const tg = JSON.parse(data.threadGroup); 
//       if (tgType === "Basic") {
//         const {vuser, rampUp, iteration, duration, initialDelay} = tg;
//         setVuser(vuser);
//         setRampUp(rampUp);
//         setIteration(iteration);
//         setDuration(duration);
//         setInitialDelay(initialDelay);
//       } else if (tgType === "Custom") {
//         setCustomDataSource(tg);
//       } else {
//         const {vusers, stepSize, stepDur, stepRampup, holdTime, stopSize, stopTime} = tg;
//         setVUsers(vusers);
//         setStepSize(stepSize);
//         setStepDur(stepDur);
//         setStepRampUp(stepRampup);
//         setHoldTime(holdTime);
//         setStopSize(stopSize);
//         setStopTime(stopTime);
//       }

//       setTimeout(() => setIsDirty(false), 200);

//     }).catch(console.error);
//   }

//   const getAvailableAllActiveHost = () => {
//     const url = END_POINTS.AVAILABALE_ACTIVE_HOST_GET_API;
//     axios.get(url).then((res) => setLgsIdOption(res.data)).catch(() => {});
//   };

//   const getVmConfig = () => {
//     const projectId = getProjectId();
//     if (!projectId) return;

//     const url = `${END_POINTS.VM_CONFIG_GET_ALL_API}?projectId=${projectId}`;
//     axios.get(url).then((res) => {
//         if (res.data && res.data.length > 0) {
//             setProjectMachineType(res.data[0].machineType);
//             if (!params.id) setUsersPerLg(res.data[0].usersPerLg);
//         }
//     }).catch(() => {});
//   };

//   const onScnearioNameChange = (e) =>{
//     setScenarioName(e.target.value);
//     setIsDirty(true);
//   }

//   const addNewScenario = async () => {
//     if(!scenarioName){
//       message.error("Please Enter Scenario Name!");
//       return;
//     }

//     if(scenarioScriptDataSource?.length < 1){
//       message.error("Please Select Scripts!");
//       return;
//     }
//     for (const row of scenarioScriptDataSource) {
//         if (!row.scriptName) {
//             message.error("Please select a Script Name for all script rows.");
//             return;
//         }
//         if (!row.distribution || row.distribution === "") {
//             message.error("Please enter a distribution percentage for all scripts.");
//             return;
//         }
//     }
//     const totalDistribution = scenarioScriptDataSource.reduce((total, row) => total + parseFloat(row.distribution || 0), 0);
//     if (Math.abs(totalDistribution - 100) > 0.0) {
//         message.error(`The total script distribution is ${totalDistribution.toFixed(2)}%, which must equal exactly 100%.`);
//         return;
//     }

//     // STRICT LOCATION VALIDATION
//     if (distributionStrategy?.length < 1) {
//         message.error("Please add at least one Load Distribution location.");
//         return;
//     }
//     for (const row of distributionStrategy) {
//         if (row.type === 'Cloud' && (!row.zone || row.zone.trim() === '')) {
//             message.error("Please select a Zone for all Cloud locations.");
//             return;
//         }
//         if (row.type === 'On-Prem' && (!row.onPremLg || row.onPremLg.trim() === '')) {
//             message.error("Please select a Load Generator for all On-Prem locations.");
//             return;
//         }
//         if (row.percentage === undefined || row.percentage <= 0) {
//             message.error("Please enter a valid percentage for all locations.");
//             return;
//         }
//     }
//     const totalLoadDistribution = distributionStrategy.reduce((total, row) => total + parseFloat(row.percentage || 0), 0);
//     if (Math.abs(totalLoadDistribution - 100) > 0.0) {
//         message.error(`Load distribution total must equal exactly 100%. Currently it is ${totalLoadDistribution.toFixed(2)}%.`);
//         return;
//     }

//     // SAFE TOTAL USERS CALCULATION
//     let calculatedTotalUsers = 0;
//     let formattedThreadGroup;

//     if (threadGroupType === "Basic") {
//         const finalVuser = vuser || "1";
//         calculatedTotalUsers = parseInt(finalVuser, 10);
//         formattedThreadGroup = {
//             vuser: finalVuser,
//             rampUp: rampUp || "1",
//             initialDelay: initialDelay || "0",
//             duration: activeField === 'duration' ? (duration || "300") : "300",
//             iteration: activeField === 'duration' ? "1" : (iteration || "1")
//         };
//     } else if (threadGroupType === "Custom") {
//         calculatedTotalUsers = customDataSource.reduce((sum, row) => sum + (parseInt(row.vUsers) || 0), 0);
//         formattedThreadGroup = customDataSource.map(row => ({
//             ...row,
//             vUsers: row.vUsers || "0",
//             initialDelay: row.initialDelay || "0",
//             rampUp: row.rampUp || "0",
//             totalDuration: row.totalDuration || "0",
//             rampDown: row.rampDown || "0"
//         }));
//     } else {
//         const finalVusers = vusers || "1";
//         calculatedTotalUsers = parseInt(finalVusers, 10);
//         formattedThreadGroup = {
//             vusers: finalVusers,
//             stepSize: stepSize || "0",
//             stepDur: stepDur || "0",
//             stepRampup: stepRampup || "0",
//             holdTime: holdTime || "0",
//             stopSize: stopSize || "0",
//             stopTime: stopTime || "0"
//         };
//     }

//     setScenarioDataSppiner(true);
//     const projectId = getProjectId();
//     const url = END_POINTS.SCENARIO_SAVE_API;

//     const scripts = scenarioScriptDataSource.map(row => ({scriptName:row.scriptName, distribution:row.distribution}));
    
//     const finalGeneralSetting = generalSettingDataSource.map(row => {
//       let safeValue = row.values;
//       if (row.parameters === "Caching" && (safeValue === "" || !safeValue)) safeValue = []; 
//       if (row.parameters === "Think Time" && (safeValue === "" || !safeValue)) safeValue = "0";
//       if (row.parameters === "Error Handling" && (safeValue === "" || !safeValue)) safeValue = "continue";
//       if (row.parameters === "UI Monitoring") safeValue = uiMonitoringFlag;
//       if (row.parameters === "Monitoring Bot") safeValue = monitoringBotData;
//       return { parameters: row.parameters, values: safeValue };
//     });

//     const channels = channelsDataSource.map(row => ({channel: row.channel, chanelDistribution:row.chanelDistribution}));
    
//     // PERFECTED LOCATION MAPPER
//     const mappedLocations = distributionStrategy.map(row => ({
//       type: row.type, 
//       zone: row.type === 'Cloud' ? (row.zone || "") : "", 
//       onPremLg: row.type === 'On-Prem' ? (row.onPremLg || "") : "", 
//       machineType: projectMachineType, 
//       percentage: parseInt(row.percentage, 10) || 0 
//     }));

//     const locationPayload = {
//         totalUsers: String(calculatedTotalUsers),
//         usersPerLg: usersPerLg,
//         strategy: mappedLocations,
//         threadGroupType: threadGroupType
//     };

//     let body = {
//       projectId: parseInt(projectId),
//       scenarioName: scenarioName, 
//       scripts: JSON.stringify(scripts),
//       generalSetting: JSON.stringify(prepareGeneralSettingBeforeSave(finalGeneralSetting)),
//       channels: JSON.stringify(channels),
//       locations: JSON.stringify(locationPayload),
//       threadGroupType: threadGroupType,
//       threadGroup: JSON.stringify(formattedThreadGroup), 
//       loadPattern: 12, 
//       createdBy: getEmail(),
//       updatedBy: getEmail()
//     };

//     if (scenarioType === TABLE_ACTION_TYPE.EDIT || scenarioType === TABLE_ACTION_TYPE.VIEW) {
//         body.id = scenarioId; 
//         body.createdAt = createdAt;
//     } else if (scenarioType === TABLE_ACTION_TYPE.CLONE) {
//         body.createdAt = createdAt;
//     }

//     axios.post(url, body).then(onSuccess).catch(onFailure);
//   };

//   const onSuccess = (res) => {
//     setScenarioDataSppiner(false);
//     setIsDirty(false); 
    
//     const savedScenarioId = res?.data?.data?.id || res?.data?.id || scenarioId;
//     if (savedScenarioId) {
//       navigate(routes.scenarioDesign.replace(":id", savedScenarioId).replace(':type', TABLE_ACTION_TYPE.VIEW));
//     } else {
//       navigate(routes.recentScenario);
//     }
//     message.success({ content: "Saved Successfully" });
//   };

//   const onFailure = (res) => {
//     setScenarioDataSppiner(false);
//     message.error({ content: res?.response?.data?.message || "Not Able To Add Scenario Data" });
//   };

//   const onGraphRefresh = ()=> {
//     setBasicGraph(getScenarioDesignBasicGraph(vuser, duration, rampUp, initialDelay))
//   }
//   const onUniformmGraphRefresh = ()=> {
//     setUniformGraph(getScenarioDesignUniformStressGraph(vusers, stepSize, stepDur, stepRampup, holdTime, stopTime, stopSize))
//   }

//   useEffect(()=>{
//     setCustomDetailsGraph(GetScenarioDesignCustomGraph(customDataSource))
//   }, [customDataSource] )

//   useEffect(() => {
//     if (params.id && params.type === TABLE_ACTION_TYPE.VIEW) {
//       onUniformmGraphRefresh();
//     }
//   }, [params.id, params.type, vusers, stepSize, stepDur, stepRampup, holdTime, stopTime, stopSize]);

//   const handleSetActiveField = (field) => {
//     setActiveField(field);
//     setIsDirty(true);
//   };

//   const onChange = (e, type)=>{
//     setIsDirty(true);
//     const value = e.target.value
//     const filteredValue = value.replace(/\D/g, '');
//     switch(type) {
//       case "VUSER": setVuser(filteredValue); break;
//       case "RAMPUP": setRampUp(filteredValue); break;
//       case "ITERATION": setIteration(filteredValue); break;
//       case "DURATION": setDuration(filteredValue); break;
//       case "INITIALDELAY": setInitialDelay(filteredValue); break;
//       default: break;
//     }
//   }

//   const onUniformChange = (e, type)=>{
//     setIsDirty(true); 
//     const value = e.target.value;
//     const filteredValue = value.replace(/\D/g, '');
//     switch(type) {
//       case "VUSERS": setVUsers(filteredValue); break;
//       case "STEPSIZE": setStepSize(filteredValue); break;
//       case "STEPDURATION": setStepDur(filteredValue); break;
//       case "STEPRAMPUP": setStepRampUp(filteredValue); break;
//       case "HOLDTIME": setHoldTime(filteredValue); break;
//       case "STOPTIME": setStopTime(filteredValue); break;
//       case "STOPSIZE": setStopSize(filteredValue); break;
//       default: break;
//     } 
//   }

//   const handleChange = ( dataIndex, key, value) => {
//     setIsDirty(true); 
//     const filteredValue = value.replace(/\D/g, '');
//     const newData = [...customDataSource];
//     const index = newData.findIndex((item) => key === item.key);
//     if (index > -1) {
//       newData[index][dataIndex] = filteredValue;
//       setCustomDataSource(newData);
//     }
//   };

//   const handleAddRow = () => {
//     setIsDirty(true); 
//     const newData = {
//       key: customDataSource.length + 1,
//       vUsers: "",
//       initialDelay: "",
//       rampUp: "",
//       rampDown: "",
//       totalDuration: "",
//       action:""
//     };
//     setCustomDataSource([...customDataSource, newData]);
//   };

//   const handleCustomRemoveRow = (keyToRemove) => {
//     setIsDirty(true);
//     setCustomDataSource(prevRows => prevRows.filter(row => row.key !== keyToRemove));
//   };

//   const handleScriptSettingChange = (name, val) => {
//     setIsDirty(true);
//     let updated = [...generalSettingDataSource];
//     let found = false;

//     updated = updated.map(row => {
//       if (row.parameters === name || row.type === name) {
//         found = true;
//         return { ...row, values: val };
//       }
//       return row;
//     });

//     if (!found && (name === 'monitoringBot' || name === 'Monitoring Bot')) {
//       updated.push({
//         key: Math.random(),
//         parameters: "Monitoring Bot",
//         values: val,
//         type: "monitoringBot"
//       });
//     }

//     setGeneralSettingDataSource(updated);

//     if (name === 'monitoringBot' || name === 'Monitoring Bot') {
//       setMonitoringBotData(val);
//     }

//     if (name === 'UI Monitoring') {
//       setUiMonitoringFlag(val);
//     }
//   };

//   const handleScriptDistributionChange = (name, key, val) =>{
//     setIsDirty(true);
//     const cc = [...scenarioScriptDataSource];
//     const itemIdx = cc.findIndex(ccRow => ccRow.key === key)
//     cc[itemIdx][name] = val;
//     setScenarioScriptDataSource(cc)
//   }

//   const onScriptAddClick =()=>{
//     setIsDirty(true); 
//     const cc = [...scenarioScriptDataSource];
//     cc.push({
//       key: Math.random(),
//       scriptName: '',
//       distribution: '',
//       buttonColumn: ''
//     })
//     setScenarioScriptDataSource(cc)
//   }

//   const handleRemoveRow = (key) => {
//     setIsDirty(true); 
//     const updatedDataSource = scenarioScriptDataSource.filter(item => item.key !== key);
//     setScenarioScriptDataSource(updatedDataSource);
//   };

//   const handleChanneDistributionlChange = (name, key, val) =>{
//     setIsDirty(true);
//     const cc = [...channelsDataSource];
//     const itemIdx = cc.findIndex(ccRow => ccRow.key === key)
//     cc[itemIdx][name] = val;
//     setChannelsDataSource(cc)
//   }

//   const onAddChannelsClick = ()=>{
//     setIsDirty(true); 
//     const cc = [...channelsDataSource];
//     cc.push({
//       key: Math.random(),
//       channel:'',
//       chanelDistribution: ''
//     })
//     setChannelsDataSource(cc)
//   }

//   const handleChannelRemoveRow = (key) => {
//     setIsDirty(true); 
//     const updatedDataSource = channelsDataSource.filter(item => item.key !== key);
//     setChannelsDataSource(updatedDataSource);
//   };

//   // Explicit Callback passed to child
//   const handleStrategyChange = React.useCallback((rows, isUserAction = false) => {
//     setDistributionStrategy(rows);
//     if (isUserAction) setIsDirty(true);
//   }, []);

//   const prepareGeneralSettingBeforeSave = (data) => {
//     if (!Array.isArray(data)) return [];
//     const map = new Map();
//     for (const item of data) {
//       const key = (item?.parameters || '').toLowerCase();
//       map.set(key, item);
//     }
//     return Array.from(map.values());
//   };

//   const GeneralSettingTitle = (props) => {
//     return (
//       <div className="recent-script-title-header">
//         <p>{props.titleName}</p>
//         <div className="recent-script-button">
//         <Tooltip title="Add Parameter">
//         <Button
//         onClick={props.onClick}
//           type={"primary"}
//           className="view-button"
//           icon={<PlusCircleOutlined/>}
//         ></Button>
//       </Tooltip>
//         </div>
//       </div>
//     );
//   };

//   const monitoringBotValue = monitoringBotData && typeof monitoringBotData === "object" ? monitoringBotData : {};

//   const extendedGeneralSettingDataSource = generalSettingDataSource.map(row => {
//     if (row.parameters === "Monitoring Bot") {
//       return {
//         ...row,
//         values: (
//           <RunSetMonitoringBot
//             value={monitoringBotValue}
//             onChange={(val) => handleScriptSettingChange("Monitoring Bot", val)}
//           />
//         )
//       };
//     }
//     if (row.parameters === "UI Monitoring") {
//       return {
//         ...row,
//         values: (
//           <Switch 
//             checked={uiMonitoringFlag} 
//             onChange={(checked) => handleScriptSettingChange("UI Monitoring", checked)}
//             checkedChildren="Enabled"
//             unCheckedChildren="Disabled"
//           />
//         )
//       };
//     }
//     return row;
//   });

//   return (
//     <div className='scenario-design-content'>
//       <div className="scenario-design-header">
//        <ScenarioHeaderSearch
//         id={scenarioType === TABLE_ACTION_TYPE.CLONE || !params.id ? null : scenarioId}
//         type={scenarioType}
//         onScnearioNameChange={onScnearioNameChange}
//         value={scenarioName}
//         onScenarioSelect={(newId) => {
//           navigate(routes.scenarioDesign.replace(":id", newId).replace(':type', TABLE_ACTION_TYPE.VIEW));
//         }}
//        />
  
//   <div className="scenario-actions" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
    
//     {(scenarioType !== TABLE_ACTION_TYPE.VIEW || isDirty) && (
//       <Tooltip placement='left' title={isDirty ? "Please save your changes before executing the test" : ""}>
//     <Button
//       className="scenario-save-button"
//       onClick={addNewScenario}
//       type="primary"
//       danger={isDirty} 
//     >
//       <SaveOutlined /> {isDirty ? "Save Changes" : "Save"}
//     </Button>
//       </Tooltip>
//     )}

//     {scenarioType === TABLE_ACTION_TYPE.VIEW && (
//         <div style={{ cursor: isDirty ? 'not-allowed' : 'pointer' }}>
//           <ExecuteScenario
//             disabled={isDirty} 
//             row={{ id: scenarioId, scenarioName: scenarioName }}
//           />
//         </div>
//     )}

//   </div>
//         </div>

//         <div className='scenario-design-table-graph-cards'>
//             <div className='scenario-design-content-card'>
//               <div className='scenario-design-script-table-conten'>
//              <h4 className='script-table-heading'>Script Distribution</h4>
//                 <ScenarioDesignContentCard
//                 title={<GeneralSettingTitle titleName ="Script Table" />}
//                 bgimg={scriptTablebgm}
//                 columns={SCENARIO_DESIGN_SCCRIPT_TABLLE_COLUMNS({ handleRemoveRow, onScriptAddClick, handleScriptDistributionChange})}
//                 dataSource={scenarioScriptDataSource}
//                 scroll={{ y: "calc(50vh - 180px)" }}
//                 className="script-table"
//                 />
//                  </div>

//             <Tabs
//              defaultActiveKey="none"
//              color='blue'
//               items={[
//              {
//               label: "General Setting",
//               key: "1",
//               className:"general-setting",
//               children: (
//                 <ScenarioDesignContentCard
//                 columns={SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS({handleScriptSettingChange})} 
//                 dataSource={extendedGeneralSettingDataSource}
//                 scroll={{ y: "calc(50vh - 180px)" }}
//                 className="basic-table"
//                 buttonEnabled= "false"
//                 />
//                 )
//             },
//             {
//               label: "Location Table",
//                 key: "2",
//                 className:"location-table",
//                 children: (
//                     <ScenarioDistributionManager 
//                         initialData={initialLocations} 
//                         onStrategyChange={handleStrategyChange}
//                         onPremOptions={lgsIdOption} 
//                         machineType={projectMachineType}
//                         usersPerLg={usersPerLg}
//                        />
//                 )
//             },
//             {
//                 label: "Channels",
//                 key: "3",
//                 className:"channel-table",
//                 children: (
//                 <ScenarioDesignContentCard
//                 columns={SCENARIO_DESIGN_CHANEL_TABLLE_COLUMNS({handleChannelRemoveRow, onAddChannelsClick, handleChanneDistributionlChange})}
//                 dataSource={channelsDataSource}
//                 scroll={{ y: "calc(50vh - 180px)" }}
//                 className="channel-table"
//                 />
//                 )
//             }
//                 ]
//         }
//         />
//             </div>
            
//             <div className='scenario-design-tab-container'>

//             <Tabs
//             activeKey={threadGroupType}
//           onChange={(key)=> {
//             setThreadGroupType(key);
//             setIsDirty(true); 
//           }}
//           color='green'
//           items={[
//             {
//               label: "Basic",
//               key: "Basic",
//               children: (
//               <ScenarioDesignGraphTabCard
//               className="basic"
//               title="Basic"
//               bgimg={scenDsgnBasicimg}
//               columns={SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_COLUMNS}
//               dataSource={SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES(onChange, vuser, rampUp, iteration, duration, initialDelay, activeField, handleSetActiveField)}
//               scroll={{ y: "calc(50vh - 150px" }}
//               categories={basicGraph.categories}
//               series={basicGraph?.series}
//               yAxis = {basicGraph?.yAxis}
//               xAxisTitle = "Time"
//               onClick={onGraphRefresh}
//               buttonEnabled = "false"
//               />
//               )
//             },
//             {
//               label: "Uniform Stress",
//               key: "Uniform",
//               children: (
//               <ScenarioDesignGraphTabCard
//               className="uniform"
//               title="Uniform"
//               bgimg={scenDsgnUnifStressimg}
//               scroll={{ y: "calc(50vh - 150px" }}
//               columns={SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_COLUMNS}
//               dataSource={SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES(onUniformChange, vusers, stepSize, stepDur, stepRampup, holdTime, stopSize, stopTime)}
//               categories={uniformGraph.categories}
//               series={uniformGraph?.series}
//               yAxis = {uniformGraph?.yAxis}
//               xAxisTitle = "Time"
//               onClick={onUniformmGraphRefresh}
//               buttonEnabled = "false"
//               />
              
//               )

//             },
//             {
//               label: "Custom Details",
//               key: "Custom",
//               children: (
//               <ScenarioDesignGraphTabCard
//               className="custom"
//               title="Custom Details"
//               bgimg={scenDsgnCustomDeatilsimg}
//               scroll={{ y: "calc(50vh - 150px" }}
//               columns={SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS({handleChange, handleCustomRemoveRow, handleAddRow})}
//               dataSource={customDataSource}
//               categories={customDetailsGraph?.categories}
//               series={customDetailsGraph?.series} 
//               yAxis = {customDetailsGraph?.yAxis}
//               onClick={() => setCustomDetailsGraph(GetScenarioDesignCustomGraph(customDataSource))}
//               xAxisTitle = "Elapsed Time"
//               buttonEnabled = "false"
//               />
//               )

//             },


//           ]
//         }
//               />
//             </div>
//             </div>
//     </div>
//   )
// }
// export default ScenarioDesignContent;

// import React, { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import './scenario-design-content.css';
// import ScenarioDesignContentCard from '../scenario-design-common/scenario-design-table-common/scenario-design-table';
// import {
//   SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_COLUMNS,
//   SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES,
//   SCENARIO_DESIGN_CHANNEL_TABLE_COLUMNS,
//   SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS,
//   SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES,
//   SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS,
//   SCENARIO_DESIGN_GENERAL_SETTING_DATASOURCES,
//   SCENARIO_DESIGN_LOCATION_TABLE_COLUMNS,
//   SCENARIO_DESIGN_SCRIPT_TABLE_COLUMNS,
//   SCENARIO_DESIGN_SCRIPT_TABLE_DATASOURCES,
//   SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_COLUMNS,
//   SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES,
// } from '../scenario-design-constants/scenario-design-constants';
// import scriptTablebgm from "..//..//assets/images/eng-img-b.svg";
// import scenDsgnBasicimg from "..//..//assets/images/scen-desgn-basicimg.svg";
// import scenDsgnUnifStressimg from "..//..//assets/images/scen-desgn-stressimg.svg";
// import scenDsgnCustomDeatilsimg from "..//..//assets/images/scen-desgn-customimg.svg";
// import { PlayCircleFilled, PlusCircleOutlined, SaveOutlined } from '@ant-design/icons';
// import { Button, Switch, Tabs, Tooltip, message } from 'antd';
// import { GetScenarioDesignCustomGraph, getScenarioDesignBasicGraph, getScenarioDesignUniformStressGraph } from '../../../utilities/graph-utils';
// import axios from 'axios';
// import { useParams } from 'next/navigation';
// import { getProjectId, getEmail } from '@/lib/auth';
// import { END_POINTS } from '@/constants/EndPoints';
// import { TABLE_ACTION_TYPE } from '@/constants/constant';
// import ScenarioDistributionManager from '../scenario-design-common/scenario-load-ditribution/scenario-distribution-manager';
// import ScenarioHeaderSearch from '../scenario-design-common/scenario-header-search/scenario-header-search';
// import ExecuteScenario from '../../engineering-dashboard/execute-scenario/execute-scenario';
// import RunSetMonitoringBot from "../../monitoring-bots-agents/jmx-monitoring-bot/jmx-monitoring-bot-content/jmx-monitoring-bot-constant/set-monitoring-bot/scenario-set-monitoring-bot/scenario-set-monitoring-bot";
// import ScenarioDesignGraphTabCard from '../scenario-design-common/scnario-design-graph-coomon/scenario-design-graph-tab-card';

// // Routes object - adjust paths as needed for your app
// const routes = {
//   scenarioDesign: '/dashboards/scenarios/:id/:type',
//   recentScenario: '/dashboards/scenarios',
// };

// const ScenarioDesignContent = (props) => {
//   const router = useRouter();
//   const params = useParams();

//   const [isDirty, setIsDirty] = useState(false);

//   const [vuser, setVuser] = useState("");
//   const [rampUp, setRampUp] = useState("");
//   const [iteration, setIteration] = useState("");
//   const [duration, setDuration] = useState("");
//   const [initialDelay, setInitialDelay] = useState("");

//   const [threadGroupType, setThreadGroupType] = useState("Basic");
//   const [vusers, setVUsers] = useState("");
//   const [stepSize, setStepSize] = useState("");
//   const [stepRampup, setStepRampUp] = useState("");
//   const [stepDur, setStepDur] = useState("");
//   const [holdTime, setHoldTime] = useState("");
//   const [stopSize, setStopSize] = useState("");
//   const [stopTime, setStopTime] = useState("");
//   const [scenarioId, setScnearioId] = useState();

//   const [generalSettingDataSource, setGeneralSettingDataSource] = useState(() => {
//     const base = [...SCENARIO_DESIGN_GENERAL_SETTING_DATASOURCES];
//     if (!base.some(r => r.parameters === "Monitoring Bot")) {
//       base.push({
//         key: Math.random(),
//         parameters: "Monitoring Bot",
//         values: {},
//         type: "monitoringBot",
//       });
//     }
//     return base;
//   });

//   const [initialLocations, setInitialLocations] = useState(null);
//   const [distributionStrategy, setDistributionStrategy] = useState([]);
//   const [lgsIdOption, setLgsIdOption] = useState([]);

//   // Hardcoded defaults to ensure "Loading..." NEVER gets sent to the DB
//   const [usersPerLg, setUsersPerLg] = useState(100);
//   const [projectMachineType, setProjectMachineType] = useState("e2-small");

//   const [channelsDataSource, setChannelsDataSource] = useState([]);
//   const [scenarioScriptDataSource, setScenarioScriptDataSource] = useState([]);
//   const [basicGraph, setBasicGraph] = useState({ categories: [], series: [], width: [], yAxis: [] });
//   const [uniformGraph, setUniformGraph] = useState({ categories: [], series: [], width: [], yAxis: [] });
//   const [scenarioDataSppiner, setScenarioDataSppiner] = useState(false);
//   const [scenarioName, setScenarioName] = useState("");
//   const [customDataSource, setCustomDataSource] = useState(SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES);
//   const [customDetailsGraph, setCustomDetailsGraph] = useState({ categories: [], series: [], width: [], yAxis: [] });
//   const [createdAt, setCreatedAt] = useState();
//   const [scenarioType, setScenarioType] = useState();
//   const [activeField, setActiveField] = useState('duration');

//   const [monitoringBotData, setMonitoringBotData] = useState({});
//   const [uiMonitoringFlag, setUiMonitoringFlag] = useState(false);

//   useEffect(() => {
//     if (params.type) setScenarioType(params.type);

//     if (params.id) {
//       setScnearioId(parseInt(params.id));
//       getScenarioId(params.id);
//     } else {
//       setScenarioName("");
//       setScnearioId(null);
//       setScenarioScriptDataSource([]);
//       setDistributionStrategy([]);
//       setInitialLocations(null);
//       setIsDirty(false);
//     }
//   }, [params.id, params.type]);

//   useEffect(() => {
//     getAvailableAllActiveHost();
//     getVmConfig();
//   }, []);

//   const getScenarioId = (id) => {
//     const projectId = getProjectId();
//     const url = `${END_POINTS.GET_SCENARIO_PROJECT_ID_ALL_API}/${projectId}/${id}`;
//     axios.get(url).then((res) => {
//       const data = res.data.data;

//       if (params.type === TABLE_ACTION_TYPE.CLONE) {
//         setScenarioName("");
//       } else {
//         setScenarioName(data.scenarioName);
//       }

//       setThreadGroupType(data?.threadGroupType);
//       setCreatedAt(data.createdAt);

//       const dataMappings = [
//         { property: 'channels', setter: setChannelsDataSource },
//         { property: 'generalSetting', setter: setGeneralSettingDataSource },
//         { property: 'scripts', setter: setScenarioScriptDataSource },
//       ];

//       dataMappings.forEach(row => {
//         if (data[row.property]) {
//           const parsedData = JSON.parse(data[row.property]);
//           row.setter(parsedData.map(sRow => ({ ...sRow, key: Math.random() })));
//         }
//       });

//       if (data.locations) {
//         try {
//           const parsedLocations = JSON.parse(data.locations);
//           if (Array.isArray(parsedLocations)) {
//             setInitialLocations(parsedLocations.map(sRow => ({ ...sRow, key: Math.random() })));
//           } else {
//             if (parsedLocations.usersPerLg !== undefined) {
//               setUsersPerLg(parsedLocations.usersPerLg);
//             }
//             const strategyArray = parsedLocations.strategy || [];
//             setInitialLocations(strategyArray.map(sRow => ({ ...sRow, key: Math.random() })));
//           }
//         } catch (e) {
//           console.error("Failed to parse locations payload", e);
//         }
//       }

//       try {
//         if (data.generalSetting) {
//           const parsedGeneral = JSON.parse(data.generalSetting);
//           const monitoringRow = parsedGeneral.find(r => r.parameters === "Monitoring Bot");
//           const uiMonitoringRow = parsedGeneral.find(r => r.parameters === "UI Monitoring");

//           setMonitoringBotData(monitoringRow?.values || {});
//           setUiMonitoringFlag(uiMonitoringRow?.values === true || uiMonitoringRow?.values === "true");

//           setGeneralSettingDataSource(prev => {
//             let updated = [...prev];
//             if (!updated.some(r => r.parameters === "Monitoring Bot")) {
//               updated.push({
//                 key: 'mon-bot',
//                 parameters: "Monitoring Bot",
//                 values: monitoringRow?.values || {},
//                 type: "monitoringBot",
//               });
//             }
//             if (!updated.some(r => r.parameters === "UI Monitoring")) {
//               updated.push({
//                 key: 'ui-mon',
//                 parameters: "UI Monitoring",
//                 values: uiMonitoringRow?.values ?? false,
//                 type: "uiMonitoring",
//               });
//             }
//             return updated;
//           });
//         }
//       } catch (e) {
//         console.error("Failed to parse generalSetting monitoring bot", e);
//       }

//       const tgType = data?.threadGroupType;
//       const tg = JSON.parse(data.threadGroup);
//       if (tgType === "Basic") {
//         const { vuser, rampUp, iteration, duration, initialDelay } = tg;
//         setVuser(vuser);
//         setRampUp(rampUp);
//         setIteration(iteration);
//         setDuration(duration);
//         setInitialDelay(initialDelay);
//       } else if (tgType === "Custom") {
//         setCustomDataSource(tg);
//       } else {
//         const { vusers, stepSize, stepDur, stepRampup, holdTime, stopSize, stopTime } = tg;
//         setVUsers(vusers);
//         setStepSize(stepSize);
//         setStepDur(stepDur);
//         setStepRampUp(stepRampup);
//         setHoldTime(holdTime);
//         setStopSize(stopSize);
//         setStopTime(stopTime);
//       }

//       setTimeout(() => setIsDirty(false), 200);
//     }).catch(console.error);
//   };

//   const getAvailableAllActiveHost = () => {
//     const url = END_POINTS.AVAILABALE_ACTIVE_HOST_GET_API;
//     axios.get(url).then((res) => setLgsIdOption(res.data)).catch(() => {});
//   };

//   const getVmConfig = () => {
//     const projectId = getProjectId();
//     if (!projectId) return;

//     const url = `${END_POINTS.VM_CONFIG_GET_ALL_API}?projectId=${projectId}`;
//     axios.get(url).then((res) => {
//       if (res.data && res.data.length > 0) {
//         setProjectMachineType(res.data[0].machineType);
//         if (!params.id) setUsersPerLg(res.data[0].usersPerLg);
//       }
//     }).catch(() => {});
//   };

//   const onScnearioNameChange = (e) => {
//     setScenarioName(e.target.value);
//     setIsDirty(true);
//   };

//   const addNewScenario = async () => {
//     if (!scenarioName) {
//       message.error("Please Enter Scenario Name!");
//       return;
//     }

//     if (scenarioScriptDataSource?.length < 1) {
//       message.error("Please Select Scripts!");
//       return;
//     }
//     for (const row of scenarioScriptDataSource) {
//       if (!row.scriptName) {
//         message.error("Please select a Script Name for all script rows.");
//         return;
//       }
//       if (!row.distribution || row.distribution === "") {
//         message.error("Please enter a distribution percentage for all scripts.");
//         return;
//       }
//     }
//     const totalDistribution = scenarioScriptDataSource.reduce((total, row) => total + parseFloat(row.distribution || 0), 0);
//     if (Math.abs(totalDistribution - 100) > 0.0) {
//       message.error(`The total script distribution is ${totalDistribution.toFixed(2)}%, which must equal exactly 100%.`);
//       return;
//     }

//     // STRICT LOCATION VALIDATION
//     if (distributionStrategy?.length < 1) {
//       message.error("Please add at least one Load Distribution location.");
//       return;
//     }
//     for (const row of distributionStrategy) {
//       if (row.type === 'Cloud' && (!row.zone || row.zone.trim() === '')) {
//         message.error("Please select a Zone for all Cloud locations.");
//         return;
//       }
//       if (row.type === 'On-Prem' && (!row.onPremLg || row.onPremLg.trim() === '')) {
//         message.error("Please select a Load Generator for all On-Prem locations.");
//         return;
//       }
//       if (row.percentage === undefined || row.percentage <= 0) {
//         message.error("Please enter a valid percentage for all locations.");
//         return;
//       }
//     }
//     const totalLoadDistribution = distributionStrategy.reduce((total, row) => total + parseFloat(row.percentage || 0), 0);
//     if (Math.abs(totalLoadDistribution - 100) > 0.0) {
//       message.error(`Load distribution total must equal exactly 100%. Currently it is ${totalLoadDistribution.toFixed(2)}%.`);
//       return;
//     }

//     // SAFE TOTAL USERS CALCULATION
//     let calculatedTotalUsers = 0;
//     let formattedThreadGroup;

//     if (threadGroupType === "Basic") {
//       const finalVuser = vuser || "1";
//       calculatedTotalUsers = parseInt(finalVuser, 10);
//       formattedThreadGroup = {
//         vuser: finalVuser,
//         rampUp: rampUp || "1",
//         initialDelay: initialDelay || "0",
//         duration: activeField === 'duration' ? (duration || "300") : "300",
//         iteration: activeField === 'duration' ? "1" : (iteration || "1"),
//       };
//     } else if (threadGroupType === "Custom") {
//       calculatedTotalUsers = customDataSource.reduce((sum, row) => sum + (parseInt(row.vUsers) || 0), 0);
//       formattedThreadGroup = customDataSource.map(row => ({
//         ...row,
//         vUsers: row.vUsers || "0",
//         initialDelay: row.initialDelay || "0",
//         rampUp: row.rampUp || "0",
//         totalDuration: row.totalDuration || "0",
//         rampDown: row.rampDown || "0",
//       }));
//     } else {
//       const finalVusers = vusers || "1";
//       calculatedTotalUsers = parseInt(finalVusers, 10);
//       formattedThreadGroup = {
//         vusers: finalVusers,
//         stepSize: stepSize || "0",
//         stepDur: stepDur || "0",
//         stepRampup: stepRampup || "0",
//         holdTime: holdTime || "0",
//         stopSize: stopSize || "0",
//         stopTime: stopTime || "0",
//       };
//     }

//     setScenarioDataSppiner(true);
//     const projectId = getProjectId();
//     const url = END_POINTS.SCENARIO_SAVE_API;

//     const scripts = scenarioScriptDataSource.map(row => ({ scriptName: row.scriptName, distribution: row.distribution }));

//     const finalGeneralSetting = generalSettingDataSource.map(row => {
//       let safeValue = row.values;
//       if (row.parameters === "Caching" && (safeValue === "" || !safeValue)) safeValue = [];
//       if (row.parameters === "Think Time" && (safeValue === "" || !safeValue)) safeValue = "0";
//       if (row.parameters === "Error Handling" && (safeValue === "" || !safeValue)) safeValue = "continue";
//       if (row.parameters === "UI Monitoring") safeValue = uiMonitoringFlag;
//       if (row.parameters === "Monitoring Bot") safeValue = monitoringBotData;
//       return { parameters: row.parameters, values: safeValue };
//     });

//     const channels = channelsDataSource.map(row => ({ channel: row.channel, channelDistribution: row.channelDistribution }));

//     // PERFECTED LOCATION MAPPER
//     const mappedLocations = distributionStrategy.map(row => ({
//       type: row.type,
//       zone: row.type === 'Cloud' ? (row.zone || "") : "",
//       onPremLg: row.type === 'On-Prem' ? (row.onPremLg || "") : "",
//       machineType: projectMachineType,
//       percentage: parseInt(row.percentage, 10) || 0,
//     }));

//     const locationPayload = {
//       totalUsers: String(calculatedTotalUsers),
//       usersPerLg: usersPerLg,
//       strategy: mappedLocations,
//       threadGroupType: threadGroupType,
//     };

//     let body = {
//       projectId: parseInt(projectId),
//       scenarioName: scenarioName,
//       scripts: JSON.stringify(scripts),
//       generalSetting: JSON.stringify(prepareGeneralSettingBeforeSave(finalGeneralSetting)),
//       channels: JSON.stringify(channels),
//       locations: JSON.stringify(locationPayload),
//       threadGroupType: threadGroupType,
//       threadGroup: JSON.stringify(formattedThreadGroup),
//       loadPattern: 12,
//       createdBy: getEmail(),
//       updatedBy: getEmail(),
//     };

//     if (scenarioType === TABLE_ACTION_TYPE.EDIT || scenarioType === TABLE_ACTION_TYPE.VIEW) {
//       body.id = scenarioId;
//       body.createdAt = createdAt;
//     } else if (scenarioType === TABLE_ACTION_TYPE.CLONE) {
//       body.createdAt = createdAt;
//     }

//     axios.post(url, body).then(onSuccess).catch(onFailure);
//   };

//   const onSuccess = (res) => {
//     setScenarioDataSppiner(false);
//     setIsDirty(false);

//     const savedScenarioId = res?.data?.data?.id || res?.data?.id || scenarioId;
//     if (savedScenarioId) {
//       router.push(routes.scenarioDesign.replace(":id", savedScenarioId).replace(':type', TABLE_ACTION_TYPE.VIEW));
//     } else {
//       router.push(routes.recentScenario);
//     }
//     message.success({ content: "Saved Successfully" });
//   };

//   const onFailure = (res) => {
//     setScenarioDataSppiner(false);
//     message.error({ content: res?.response?.data?.message || "Not Able To Add Scenario Data" });
//   };

//   const onGraphRefresh = () => {
//     setBasicGraph(getScenarioDesignBasicGraph(vuser, duration, rampUp, initialDelay));
//   };

//   const onUniformmGraphRefresh = () => {
//     setUniformGraph(getScenarioDesignUniformStressGraph(vusers, stepSize, stepDur, stepRampup, holdTime, stopTime, stopSize));
//   };

//   useEffect(() => {
//     setCustomDetailsGraph(GetScenarioDesignCustomGraph(customDataSource));
//   }, [customDataSource]);

//   useEffect(() => {
//     if (params.id && params.type === TABLE_ACTION_TYPE.VIEW) {
//       onUniformmGraphRefresh();
//     }
//   }, [params.id, params.type, vusers, stepSize, stepDur, stepRampup, holdTime, stopTime, stopSize]);

//   const handleSetActiveField = (field) => {
//     setActiveField(field);
//     setIsDirty(true);
//   };

//   const onChange = (e, type) => {
//     setIsDirty(true);
//     const value = e.target.value;
//     const filteredValue = value.replace(/\D/g, '');
//     switch (type) {
//       case "VUSER":
//         setVuser(filteredValue);
//         break;
//       case "RAMPUP":
//         setRampUp(filteredValue);
//         break;
//       case "ITERATION":
//         setIteration(filteredValue);
//         break;
//       case "DURATION":
//         setDuration(filteredValue);
//         break;
//       case "INITIALDELAY":
//         setInitialDelay(filteredValue);
//         break;
//       default:
//         break;
//     }
//   };

//   const onUniformChange = (e, type) => {
//     setIsDirty(true);
//     const value = e.target.value;
//     const filteredValue = value.replace(/\D/g, '');
//     switch (type) {
//       case "VUSERS":
//         setVUsers(filteredValue);
//         break;
//       case "STEPSIZE":
//         setStepSize(filteredValue);
//         break;
//       case "STEPDURATION":
//         setStepDur(filteredValue);
//         break;
//       case "STEPRAMPUP":
//         setStepRampUp(filteredValue);
//         break;
//       case "HOLDTIME":
//         setHoldTime(filteredValue);
//         break;
//       case "STOPTIME":
//         setStopTime(filteredValue);
//         break;
//       case "STOPSIZE":
//         setStopSize(filteredValue);
//         break;
//       default:
//         break;
//     }
//   };

//   const handleChange = (dataIndex, key, value) => {
//     setIsDirty(true);
//     const filteredValue = value.replace(/\D/g, '');
//     const newData = [...customDataSource];
//     const index = newData.findIndex((item) => key === item.key);
//     if (index > -1) {
//       newData[index][dataIndex] = filteredValue;
//       setCustomDataSource(newData);
//     }
//   };

//   const handleAddRow = () => {
//     setIsDirty(true);
//     const newData = {
//       key: customDataSource.length + 1,
//       vUsers: "",
//       initialDelay: "",
//       rampUp: "",
//       rampDown: "",
//       totalDuration: "",
//       action: "",
//     };
//     setCustomDataSource([...customDataSource, newData]);
//   };

//   const handleCustomRemoveRow = (keyToRemove) => {
//     setIsDirty(true);
//     setCustomDataSource(prevRows => prevRows.filter(row => row.key !== keyToRemove));
//   };

//   const handleScriptSettingChange = (name, val) => {
//     setIsDirty(true);
//     let updated = [...generalSettingDataSource];
//     let found = false;

//     updated = updated.map(row => {
//       if (row.parameters === name || row.type === name) {
//         found = true;
//         return { ...row, values: val };
//       }
//       return row;
//     });

//     if (!found && (name === 'monitoringBot' || name === 'Monitoring Bot')) {
//       updated.push({
//         key: Math.random(),
//         parameters: "Monitoring Bot",
//         values: val,
//         type: "monitoringBot",
//       });
//     }

//     setGeneralSettingDataSource(updated);

//     if (name === 'monitoringBot' || name === 'Monitoring Bot') {
//       setMonitoringBotData(val);
//     }

//     if (name === 'UI Monitoring') {
//       setUiMonitoringFlag(val);
//     }
//   };

//   const handleScriptDistributionChange = (name, key, val) => {
//     setIsDirty(true);
//     const cc = [...scenarioScriptDataSource];
//     const itemIdx = cc.findIndex(ccRow => ccRow.key === key);
//     cc[itemIdx][name] = val;
//     setScenarioScriptDataSource(cc);
//   };

//   const onScriptAddClick = () => {
//     setIsDirty(true);
//     const cc = [...scenarioScriptDataSource];
//     cc.push({
//       key: Math.random(),
//       scriptName: '',
//       distribution: '',
//       buttonColumn: '',
//     });
//     setScenarioScriptDataSource(cc);
//   };

//   const handleRemoveRow = (key) => {
//     setIsDirty(true);
//     const updatedDataSource = scenarioScriptDataSource.filter(item => item.key !== key);
//     setScenarioScriptDataSource(updatedDataSource);
//   };

//   const handleChannelDistributionChange = (name, key, val) => {
//     setIsDirty(true);
//     const cc = [...channelsDataSource];
//     const itemIdx = cc.findIndex(ccRow => ccRow.key === key);
//     cc[itemIdx][name] = val;
//     setChannelsDataSource(cc);
//   };

//   const onAddChannelsClick = () => {
//     setIsDirty(true);
//     const cc = [...channelsDataSource];
//     cc.push({
//       key: Math.random(),
//       channel: '',
//       channelDistribution: '',
//     });
//     setChannelsDataSource(cc);
//   };

//   const handleChannelRemoveRow = (key) => {
//     setIsDirty(true);
//     const updatedDataSource = channelsDataSource.filter(item => item.key !== key);
//     setChannelsDataSource(updatedDataSource);
//   };

//   // Explicit Callback passed to child
//   const handleStrategyChange = React.useCallback((rows, isUserAction = false) => {
//     setDistributionStrategy(rows);
//     if (isUserAction) setIsDirty(true);
//   }, []);

//   const prepareGeneralSettingBeforeSave = (data) => {
//     if (!Array.isArray(data)) return [];
//     const map = new Map();
//     for (const item of data) {
//       const key = (item?.parameters || '').toLowerCase();
//       map.set(key, item);
//     }
//     return Array.from(map.values());
//   };

//   const GeneralSettingTitle = (props) => {
//     return (
//       <div className="recent-script-title-header">
//         <p>{props.titleName}</p>
//         <div className="recent-script-button">
//           <Tooltip title="Add Parameter">
//             <Button
//               onClick={props.onClick}
//               type={"primary"}
//               className="view-button"
//               icon={<PlusCircleOutlined />}
//             />
//           </Tooltip>
//         </div>
//       </div>
//     );
//   };

//   const monitoringBotValue = monitoringBotData && typeof monitoringBotData === "object" ? monitoringBotData : {};

//   const extendedGeneralSettingDataSource = generalSettingDataSource.map(row => {
//     if (row.parameters === "Monitoring Bot") {
//       return {
//         ...row,
//         values: (
//           <RunSetMonitoringBot
//             value={monitoringBotValue}
//             onChange={(val) => handleScriptSettingChange("Monitoring Bot", val)}
//           />
//         ),
//       };
//     }
//     if (row.parameters === "UI Monitoring") {
//       return {
//         ...row,
//         values: (
//           <Switch
//             checked={uiMonitoringFlag}
//             onChange={(checked) => handleScriptSettingChange("UI Monitoring", checked)}
//             checkedChildren="Enabled"
//             unCheckedChildren="Disabled"
//           />
//         ),
//       };
//     }
//     return row;
//   });

//   return (
//     <div className="scenario-design-content">
//       <div className="scenario-design-header">
//         <ScenarioHeaderSearch
//           id={scenarioType === TABLE_ACTION_TYPE.CLONE || !params.id ? null : scenarioId}
//           type={scenarioType}
//           onScnearioNameChange={onScnearioNameChange}
//           value={scenarioName}
//           onScenarioSelect={(newId) => {
//             router.push(routes.scenarioDesign.replace(":id", newId).replace(':type', TABLE_ACTION_TYPE.VIEW));
//           }}
//         />

//         <div className="scenario-actions" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
//           {(scenarioType !== TABLE_ACTION_TYPE.VIEW || isDirty) && (
//             <Tooltip placement="left" title={isDirty ? "Please save your changes before executing the test" : ""}>
//               <Button
//                 className="scenario-save-button"
//                 onClick={addNewScenario}
//                 type="primary"
//                 danger={isDirty}
//               >
//                 <SaveOutlined /> {isDirty ? "Save Changes" : "Save"}
//               </Button>
//             </Tooltip>
//           )}

//           {scenarioType === TABLE_ACTION_TYPE.VIEW && (
//             <div style={{ cursor: isDirty ? 'not-allowed' : 'pointer' }}>
//               <ExecuteScenario
//                 disabled={isDirty}
//                 row={{ id: scenarioId, scenarioName: scenarioName }}
//               />
//             </div>
//           )}
//         </div>
//       </div>

//       <div className="scenario-design-table-graph-cards">
//         <div className="scenario-design-content-card">
//           <div className="scenario-design-script-table-conten">
//             <h4 className="script-table-heading">Script Distribution</h4>
//             <ScenarioDesignContentCard
//               title={<GeneralSettingTitle titleName="Script Table" />}
//               bgimg={scriptTablebgm}
//               columns={SCENARIO_DESIGN_SCRIPT_TABLE_COLUMNS({ handleRemoveRow, onScriptAddClick, handleScriptDistributionChange })}
//               dataSource={scenarioScriptDataSource}
//               scroll={{ y: "calc(50vh - 180px)" }}
//               className="script-table"
//             />
//           </div>

//           <Tabs
//             defaultActiveKey="none"
//             color="blue"
//             items={[
//               {
//                 label: "General Setting",
//                 key: "1",
//                 className: "general-setting",
//                 children: (
//                   <ScenarioDesignContentCard
//                     columns={SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS({ handleScriptSettingChange })}
//                     dataSource={extendedGeneralSettingDataSource}
//                     scroll={{ y: "calc(50vh - 180px)" }}
//                     className="basic-table"
//                     buttonEnabled="false"
//                   />
//                 ),
//               },
//               {
//                 label: "Location Table",
//                 key: "2",
//                 className: "location-table",
//                 children: (
//                   <ScenarioDistributionManager
//                     initialData={initialLocations}
//                     onStrategyChange={handleStrategyChange}
//                     onPremOptions={lgsIdOption}
//                     machineType={projectMachineType}
//                     usersPerLg={usersPerLg}
//                   />
//                 ),
//               },
//               {
//                 label: "Channels",
//                 key: "3",
//                 className: "channel-table",
//                 children: (
//                   <ScenarioDesignContentCard
//                     columns={SCENARIO_DESIGN_CHANNEL_TABLE_COLUMNS({ handleChannelRemoveRow, onAddChannelsClick, handleChannelDistributionChange })}
//                     dataSource={channelsDataSource}
//                     scroll={{ y: "calc(50vh - 180px)" }}
//                     className="channel-table"
//                   />
//                 ),
//               },
//             ]}
//           />
//         </div>

//         <div className="scenario-design-tab-container">
//           <Tabs
//             activeKey={threadGroupType}
//             onChange={(key) => {
//               setThreadGroupType(key);
//               setIsDirty(true);
//             }}
//             color="green"
//             items={[
//               {
//                 label: "Basic",
//                 key: "Basic",
//                 children: (
//                   <ScenarioDesignGraphTabCard
//                     className="basic"
//                     title="Basic"
//                     bgimg={scenDsgnBasicimg}
//                     columns={SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_COLUMNS}
//                     dataSource={SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES(onChange, vuser, rampUp, iteration, duration, initialDelay, activeField, handleSetActiveField)}
//                     scroll={{ y: "calc(50vh - 150px)" }}
//                     categories={basicGraph.categories}
//                     series={basicGraph?.series}
//                     yAxis={basicGraph?.yAxis}
//                     xAxisTitle="Time"
//                     onClick={onGraphRefresh}
//                     buttonEnabled="false"
//                   />
//                 ),
//               },
//               {
//                 label: "Uniform Stress",
//                 key: "Uniform",
//                 children: (
//                   <ScenarioDesignGraphTabCard
//                     className="uniform"
//                     title="Uniform"
//                     bgimg={scenDsgnUnifStressimg}
//                     scroll={{ y: "calc(50vh - 150px)" }}
//                     columns={SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_COLUMNS}
//                     dataSource={SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES(onUniformChange, vusers, stepSize, stepDur, stepRampup, holdTime, stopSize, stopTime)}
//                     categories={uniformGraph.categories}
//                     series={uniformGraph?.series}
//                     yAxis={uniformGraph?.yAxis}
//                     xAxisTitle="Time"
//                     onClick={onUniformmGraphRefresh}
//                     buttonEnabled="false"
//                   />
//                 ),
//               },
//               {
//                 label: "Custom Details",
//                 key: "Custom",
//                 children: (
//                   <ScenarioDesignGraphTabCard
//                     className="custom"
//                     title="Custom Details"
//                     bgimg={scenDsgnCustomDeatilsimg}
//                     scroll={{ y: "calc(50vh - 150px)" }}
//                     columns={SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS({ handleChange, handleCustomRemoveRow, handleAddRow })}
//                     dataSource={customDataSource}
//                     categories={customDetailsGraph?.categories}
//                     series={customDetailsGraph?.series}
//                     yAxis={customDetailsGraph?.yAxis}
//                     onClick={() => setCustomDetailsGraph(GetScenarioDesignCustomGraph(customDataSource))}
//                     xAxisTitle="Elapsed Time"
//                     buttonEnabled="false"
//                   />
//                 ),
//               },
//             ]}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ScenarioDesignContent;


import React, { Key, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import './scenario-design-content.css';
// import ScenarioDesignContentCard from '../scenario-design-common/scenario-design-table-common/scenario-design-table';
// import {
//   SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_COLUMNS,
//   SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES,
//   SCENARIO_DESIGN_CHANNEL_TABLE_COLUMNS,
//   SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS,
//   SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES,
//   SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS,
//   SCENARIO_DESIGN_GENERAL_SETTING_DATASOURCES,
//   SCENARIO_DESIGN_LOCATION_TABLE_COLUMNS,
//   SCENARIO_DESIGN_SCRIPT_TABLE_COLUMNS,
//   SCENARIO_DESIGN_SCRIPT_TABLE_DATASOURCES,
//   SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_COLUMNS,
//   SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES,
// } from '../scenario-design-constants/scenario-design-constants';
// import scriptTablebgm from "../../assets/images/eng-img-b.svg";
// import scenDsgnBasicimg from "../../assets/images/scen-desgn-basicimg.svg";
// import scenDsgnUnifStressimg from "../../assets/images/scen-desgn-stressimg.svg";
// import scenDsgnCustomDeatilsimg from "../../assets/images/scen-desgn-customimg.svg";
import { CopyOutlined, DatabaseOutlined, PlayCircleFilled, PlusCircleOutlined, PlusOutlined, SaveOutlined, SettingOutlined } from '@ant-design/icons';
import { Button, Input, Modal, Switch, Tabs, Tooltip, message } from 'antd';
// import { GetScenarioDesignCustomGraph, getScenarioDesignBasicGraph, getScenarioDesignUniformStressGraph } from '../../../utilities/graph-utils';
import axios from 'axios';
import { useParams } from 'next/navigation';
import { getProjectId, getEmail } from '@/lib/auth';
import { END_POINTS } from '@/constants/EndPoints';
import { TABLE_ACTION_TYPE } from '@/constants/constant';
// import ScenarioDistributionManager from '../scenario-design-common/scenario-load-ditribution/scenario-distribution-manager';
// import ScenarioHeaderSearch from '../scenario-design-common/scenario-header-search/scenario-header-search';
// import ExecuteScenario from '../../engineering-dashboard/execute-scenario/execute-scenario';
// import RunSetMonitoringBot from "../../monitoring-bots-agents/jmx-monitoring-bot/jmx-monitoring-bot-content/jmx-monitoring-bot-constant/set-monitoring-bot/scenario-set-monitoring-bot/scenario-set-monitoring-bot";
// import ScenarioDesignGraphTabCard from '../scenario-design-common/scnario-design-graph-coomon/scenario-design-graph-tab-card';
import ScenarioDesignContentCard from '../scenario-common/scenario-design-table-common/scenario-design-table';
// import { SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_COLUMNS, SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES, SCENARIO_DESIGN_CHANNEL_TABLE_COLUMNS, SCENARIO_DESIGN_CHANNEL_TABLE_COLUMNS, SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS, SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES, SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES, SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS, SCENARIO_DESIGN_GENERAL_SETTING_DATASOURCES, SCENARIO_DESIGN_SCRIPT_TABLE_COLUMNS, SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_COLUMNS, SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES } from '../scenario-constants/scenario-design-constants';
import ScenarioDistributionManager from '../scenario-common/scenario-load-ditribution/scenario-distribution-manager';
import ScenarioDesignGraphTabCard from '../scenario-common/scnario-design-graph-coomon/scenario-design-graph-tab-card';
import { SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_COLUMNS, SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES, SCENARIO_DESIGN_CHANNEL_TABLE_COLUMNS, SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS, SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES, SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS, SCENARIO_DESIGN_GENERAL_SETTING_DATASOURCES, SCENARIO_DESIGN_SCRIPT_TABLE_COLUMNS, SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_COLUMNS, SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES } from '../scenario-constants/scenario-design-constants';
import { getScenarioDesignBasicGraph, GetScenarioDesignCustomGraph, getScenarioDesignUniformStressGraph } from '@/constants/graph-utils';
import RunSetMonitoringBot from '../../dashboardCommon/scenario-set-monitoring-bot/scenario-set-monitoring-bot';
import ScenarioSidebar from '../scenario-list-cards/scenario-sidecard';
import { Layers } from 'lucide-react';
import ExecuteScenario from '../../dashboardCommon/executor/executor';
import TargetValuesModal from '../../summary-reports/ai-analysis-reports/ai-analysis-reports-common/target-values-modal';

// Define interfaces for data structures
interface GeneralSettingRow {
  key: string | number;
  parameters: string;
  values: any; // Can be string, boolean, object, etc.
  type?: string;
}

interface ChannelRow {
  key: number;
  channel: string;
  channelDistribution: string;
}

interface ScriptRow {
  key: number;
  scriptName: string;
  distribution: string;
}

interface LocationRow {
  key: number;
  type?: string;
  zone?: string;
  onPremLg?: string;
  percentage?: number;
  machineType?: string;
}

// type LocalSeriesItem = {
//   name: string;
//   data: number[];
// };

// interface GraphData {
//   categories: string[];
//   series: LocalSeriesItem[];  // ✅ correct
//   width: number[];
//   yAxis: number[];
// }
type LocalSeriesItem = {
  name: string;
  data: (string | number)[][];   // ✅ [x, y] format
  type?: string;
  connectNulls?: boolean;
  yAxisIndex?: number;
  lineStyle?: { color: string };
  symbolSize?: number;
  smooth?: boolean;
  emphasis?: { focus: string };
};

interface GraphData {
  categories: string[];
  series: LocalSeriesItem[];
  width: number[];
  yAxis: any[];   // ✅ object array
  xAxis?: any;    // optional (kyunki tu kabhi bhej raha hai)
}

interface CustomDataRow {
  key: number;
  vUsers: string;
  initialDelay: string;
  rampUp: string;
  rampDown: string;
  totalDuration: string;
  action: string;
}

interface ScenarioData {
  id: number;
  scenarioName: string;
  threadGroupType: string;
  createdAt: string;
  channels?: string;
  generalSetting?: string;
  scripts?: string;
  lastExecutedAt?: string;
  locations?: string;
  threadGroup: string;
}

interface ApiResponse {
  data: ScenarioData;
}

interface VmConfig {
  machineType: string;
  usersPerLg: number;
}

interface VmConfigResponse extends Array<VmConfig> {}

interface LgsOption {
  // Define based on actual structure, assuming string for simplicity
  [key: string]: any;
}

interface Props {}

interface DataMapping {
  property: keyof ScenarioData;
  setter: React.Dispatch<React.SetStateAction<any[]>>;
}

interface ThreadGroupBasic {
  vuser: string;
  rampUp: string;
  iteration: string;
  duration: string;
  initialDelay: string;
}

interface ThreadGroupUniform {
  vusers: string;
  stepSize: string;
  stepDur: string;
  stepRampup: string;
  holdTime: string;
  stopSize: string;
  stopTime: string;
}

interface LocationPayload {
  totalUsers: string;
  usersPerLg: number;
  strategy: LocationRow[];
  threadGroupType: string;
}

interface SaveBody {
  projectId: number;
  scenarioName: string;
  scripts: string;
  generalSetting: string;
  channels: string;
  locations: string;
  threadGroupType: string;
  threadGroup: string;
  loadPattern: number;
  createdBy: string;
  updatedBy: string;
  id?: number;
  createdAt?: string;
}

export interface DistributionRowData {
  type: 'Cloud' | 'On-Prem';
  zone: string;
  onPremLg: string;
  percentage: number;
}

// Routes object - adjust paths as needed for your app
const routes = {
  scenarioDesign: '/dashboards/scenarios/:id/:type',
  recentScenario: '/dashboards/scenarios',
};

const ScenarioDesignContent: React.FC<Props> = (props) => {
  const router = useRouter();
  const params = useParams<{ id: string; type: string }>();

  const [isDirty, setIsDirty] = useState<boolean>(false);

  const [vuser, setVuser] = useState<string>("");
  const [rampUp, setRampUp] = useState<string>("");
  const [iteration, setIteration] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [initialDelay, setInitialDelay] = useState<string>("");

  const [threadGroupType, setThreadGroupType] = useState<string>("Basic");
  const [vusers, setVUsers] = useState<string>("");
  const [stepSize, setStepSize] = useState<string>("");
  const [stepRampup, setStepRampUp] = useState<string>("");
  const [stepDur, setStepDur] = useState<string>("");
  const [holdTime, setHoldTime] = useState<string>("");
  const [stopSize, setStopSize] = useState<string>("");
  const [stopTime, setStopTime] = useState<string>("");
  const [scenarioId, setScnearioId] = useState<number | null>(null);
const [selectedScenarioId, setSelectedScenarioId] = useState<number | string | null>(null);
  const [generalSettingDataSource, setGeneralSettingDataSource] = useState<GeneralSettingRow[]>(() => {
    const base = [...SCENARIO_DESIGN_GENERAL_SETTING_DATASOURCES] as GeneralSettingRow[];
    if (!base.some(r => r.parameters === "Monitoring Bot")) {
      base.push({
        key: Math.random(),
        parameters: "Monitoring Bot",
        values: {},
        type: "monitoringBot",
      });
    }
    return base;
  });

  const [initialLocations, setInitialLocations] = useState<DistributionRowData[] | undefined>(undefined);
  const [distributionStrategy, setDistributionStrategy] = useState<LocationRow[]>([]);
  const [lgsIdOption, setLgsIdOption] = useState<LgsOption[]>([]);

  // Hardcoded defaults to ensure "Loading..." NEVER gets sent to the DB
  const [usersPerLg, setUsersPerLg] = useState<number>(100);
  const [projectMachineType, setProjectMachineType] = useState<string>("e2-small");

  const [channelsDataSource, setChannelsDataSource] = useState<ChannelRow[]>([]);
  const [scenarioScriptDataSource, setScenarioScriptDataSource] = useState<ScriptRow[]>([]);
  const [basicGraph, setBasicGraph] = useState<GraphData>({ categories: [], series: [], width: [], yAxis: [] });
  const [uniformGraph, setUniformGraph] = useState<GraphData>({ categories: [], series: [], width: [], yAxis: [] });
  const [scenarioDataSppiner, setScenarioDataSppiner] = useState<boolean>(false);
  const [scenarioName, setScenarioName] = useState<string>("");
  const [customDataSource, setCustomDataSource] = useState<CustomDataRow[]>(SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES as unknown as CustomDataRow[]);
  const [customDetailsGraph, setCustomDetailsGraph] = useState<GraphData>({ categories: [], series: [], width: [], yAxis: [] });
  const [createdAt, setCreatedAt] = useState<string | undefined>(undefined);
  const [scenarioType, setScenarioType] = useState<string | undefined>(undefined);
  const [activeField, setActiveField] = useState<string>('duration');

  const [monitoringBotData, setMonitoringBotData] = useState<Record<string, any>>({});
  const [uiMonitoringFlag, setUiMonitoringFlag] = useState<boolean>(false);
  const [recentScenario, setRecentScenario] = useState<any[]>([]);
const [recentScenarioSpinner, setRecentScenarioSpinner] = useState<boolean>(false);
const [scenarioTableBackUp, setScenarioTableBAck] =useState<any[]>([]);
const [isCloneModalVisible, setIsCloneModalVisible] = useState(false);
const [newCloneName, setNewCloneName] = useState("");
const [lastExecutedTime, setLastExecutedTime] = useState("");
const [targetModalOpen, setTargetModalOpen] =
  useState(false);

const [targetsSaved, setTargetsSaved] =
  useState(false);

const [savedTargets, setSavedTargets] =
  useState<any>(null);

// Jab user Clone button dabaye
const handleCloneClick = () => {
  setNewCloneName(`${scenarioName}_Copy`); // Default suggestion
  setIsCloneModalVisible(true);
};

//   useEffect(() => {
//     if (params.type) setScenarioType(params.type);

//     if (params.id) {
//       setScnearioId(parseInt(params.id, 10));
//       getScenarioId(params.id);
//     } else {
//       setScenarioName("");
//       setScnearioId(null);
//       setScenarioScriptDataSource([]);
//       setDistributionStrategy([]);
//       setInitialLocations(undefined);
//       setIsDirty(false);
//     }
//   }, [params.id, params.type]);

useEffect(() => {
  if (params.type) setScenarioType(params.type);

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  if (id) {
    setScnearioId(parseInt(id, 10));
    getScenarioId(id); // ✅ ab safe string hai
  } else {
    setScenarioName("");
    setScnearioId(null);
    setScenarioScriptDataSource([]);
    setDistributionStrategy([]);
    setInitialLocations(undefined);
    setIsDirty(false);
  }
}, [params.id, params.type]);

  useEffect(() => {
    getAvailableAllActiveHost();
    getVmConfig();
  }, []);

  const getScenarioId = (id: string | number) => {
    const projectId = getProjectId();
    if (!projectId) return;
    const url = `${END_POINTS.GET_SCENARIO_PROJECT_ID_ALL_API}/${projectId}/${id}`;
    axios.get<ApiResponse>(url).then((res) => {
      const data = res.data.data;
      setLastExecutedTime(data.lastExecutedAt || ""); 
      console.log("Fetched scenario data:", data.lastExecutedAt);
      setScnearioId(data.id)

      if (params.type === TABLE_ACTION_TYPE.CLONE) {
        setScenarioName("");
      } else {
        setScenarioName(data.scenarioName);
      }

      setThreadGroupType(data.threadGroupType);
      setCreatedAt(data.createdAt);

      const dataMappings: DataMapping[] = [
        { property: 'channels', setter: setChannelsDataSource },
        { property: 'generalSetting', setter: setGeneralSettingDataSource },
        { property: 'scripts', setter: setScenarioScriptDataSource },
      ];

      dataMappings.forEach(row => {
        if (data[row.property]) {
          const parsedData = JSON.parse(data[row.property] as string) as any[];
          row.setter(parsedData.map(sRow => ({ ...sRow, key: Math.random() })));
        }
      });

    //   if (data.locations) {
    //     try {
    //       const parsedLocations = JSON.parse(data.locations) as LocationRow[] | LocationPayload;
    //       if (Array.isArray(parsedLocations)) {
    //         setInitialLocations(parsedLocations.map(sRow => ({ ...sRow, key: Math.random() })));
    //       } else {
    //         if (parsedLocations.usersPerLg !== undefined) {
    //           setUsersPerLg(parsedLocations.usersPerLg);
    //         }
    //         const strategyArray = parsedLocations.strategy || [];
    //         setInitialLocations(strategyArray.map(sRow => ({ ...sRow, key: Math.random() })));
    //       }
    //     } catch (e) {
    //       console.error("Failed to parse locations payload", e);
    //     }
    //   }
if (data.locations) {
  try {
    const parsedLocations = JSON.parse(data.locations) as LocationRow[] | LocationPayload;

    const mapToDistribution = (arr: any[]): DistributionRowData[] =>
      arr.map((sRow, index) => ({
        key: sRow.key ?? index,

        type:
          sRow.type === 'Cloud' || sRow.type === 'On-Prem'
            ? sRow.type
            : 'Cloud',   // ✅ default

        zone: sRow.zone ?? '',
        onPremLg: sRow.onPremLg ?? '',
        percentage: Number(sRow.percentage) || 0,
      }));

    if (Array.isArray(parsedLocations)) {
      setInitialLocations(mapToDistribution(parsedLocations));
    } else {
      if (parsedLocations.usersPerLg !== undefined) {
        setUsersPerLg(parsedLocations.usersPerLg);
      }

      const strategyArray = parsedLocations.strategy || [];
      setInitialLocations(mapToDistribution(strategyArray));
    }

  } catch (e) {
    console.error("Failed to parse locations payload", e);
  }
}
      try {
        if (data.generalSetting) {
          const parsedGeneral = JSON.parse(data.generalSetting) as GeneralSettingRow[];
          const monitoringRow = parsedGeneral.find(r => r.parameters === "Monitoring Bot");
          const uiMonitoringRow = parsedGeneral.find(r => r.parameters === "UI Monitoring");

          setMonitoringBotData(monitoringRow?.values || {});
          setUiMonitoringFlag(uiMonitoringRow?.values === true || uiMonitoringRow?.values === "true");

          setGeneralSettingDataSource(prev => {
            let updated = [...prev];
            if (!updated.some(r => r.parameters === "Monitoring Bot")) {
              updated.push({
                key: 'mon-bot',
                parameters: "Monitoring Bot",
                values: monitoringRow?.values || {},
                type: "monitoringBot",
              });
            }
            if (!updated.some(r => r.parameters === "UI Monitoring")) {
              updated.push({
                key: 'ui-mon',
                parameters: "UI Monitoring",
                values: uiMonitoringRow?.values ?? false,
                type: "uiMonitoring",
              });
            }
            return updated;
          });
        }
      } catch (e) {
        console.error("Failed to parse generalSetting monitoring bot", e);
      }

      const tgType = data.threadGroupType;
      const tg = JSON.parse(data.threadGroup) as ThreadGroupBasic | ThreadGroupUniform | CustomDataRow[];
      if (tgType === "Basic") {
        const basicTg = tg as ThreadGroupBasic;
        setVuser(basicTg.vuser);
        setRampUp(basicTg.rampUp);
        setIteration(basicTg.iteration);
        setDuration(basicTg.duration);
        setInitialDelay(basicTg.initialDelay);
      } else if (tgType === "Custom") {
        setCustomDataSource(tg as CustomDataRow[]);
      } else {
        const uniformTg = tg as ThreadGroupUniform;
        setVUsers(uniformTg.vusers);
        setStepSize(uniformTg.stepSize);
        setStepDur(uniformTg.stepDur);
        setStepRampUp(uniformTg.stepRampup);
        setHoldTime(uniformTg.holdTime);
        setStopSize(uniformTg.stopSize);
        setStopTime(uniformTg.stopTime);
      }

      setTimeout(() => setIsDirty(false), 200);
    }).catch(console.error);
  };

  const getAvailableAllActiveHost = () => {
    const url = END_POINTS.AVAILABALE_ACTIVE_HOST_GET_API;
    axios.get<LgsOption[]>(url).then((res) => setLgsIdOption(res.data)).catch(() => {});
  };

  const getVmConfig = () => {
    const projectId = getProjectId();
    if (!projectId) return;

    const url = `${END_POINTS.VM_CONFIG_GET_ALL_API}?projectId=${projectId}`;
    axios.get<VmConfigResponse>(url).then((res) => {
      if (res.data && res.data.length > 0) {
        setProjectMachineType(res.data[0].machineType);
        if (!params.id) setUsersPerLg(res.data[0].usersPerLg);
      }
    }).catch(() => {});
  };

  const onScnearioNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setScenarioName(e.target.value);
    setIsDirty(true);
  };

  const addNewScenario = async (isClone = false) => {
    if (!scenarioName) {
      message.error("Please Enter Scenario Name!");
      return;
    }

    if (scenarioScriptDataSource?.length < 1) {
      message.error("Please Select Scripts!");
      return;
    }
    for (const row of scenarioScriptDataSource) {
      if (!row.scriptName) {
        message.error("Please select a Script Name for all script rows.");
        return;
      }
      if (!row.distribution || row.distribution === "") {
        message.error("Please enter a distribution percentage for all scripts.");
        return;
      }
    }
    const totalDistribution = scenarioScriptDataSource.reduce((total, row) => total + parseFloat(row.distribution || "0"), 0);
    if (Math.abs(totalDistribution - 100) > 0.0) {
      message.error(`The total script distribution is ${totalDistribution.toFixed(2)}%, which must equal exactly 100%.`);
      return;
    }

    // STRICT LOCATION VALIDATION
    if (distributionStrategy?.length < 1) {
      message.error("Please add at least one Load Distribution location.");
      return;
    }
    for (const row of distributionStrategy) {
      if (row.type === 'Cloud' && (!row.zone || row.zone.trim() === '')) {
        message.error("Please select a Zone for all Cloud locations.");
        return;
      }
      if (row.type === 'On-Prem' && (!row.onPremLg || row.onPremLg.trim() === '')) {
        message.error("Please select a Load Generator for all On-Prem locations.");
        return;
      }
      if (row.percentage === undefined || row.percentage <= 0) {
        message.error("Please enter a valid percentage for all locations.");
        return;
      }
    }
    const totalLoadDistribution = distributionStrategy.reduce((total, row) => total + parseFloat(row.percentage?.toString() || "0"), 0);
    if (Math.abs(totalLoadDistribution - 100) > 0.0) {
      message.error(`Load distribution total must equal exactly 100%. Currently it is ${totalLoadDistribution.toFixed(2)}%.`);
      return;
    }

    // SAFE TOTAL USERS CALCULATION
    let calculatedTotalUsers = 0;
    let formattedThreadGroup: ThreadGroupBasic | ThreadGroupUniform | CustomDataRow[];

    if (threadGroupType === "Basic") {
      const finalVuser = vuser || "1";
      calculatedTotalUsers = parseInt(finalVuser, 10);
      formattedThreadGroup = {
        vuser: finalVuser,
        rampUp: rampUp || "1",
        initialDelay: initialDelay || "0",
        duration: activeField === 'duration' ? (duration || "300") : "300",
        iteration: activeField === 'duration' ? "1" : (iteration || "1"),
      };
    } else if (threadGroupType === "Custom") {
      calculatedTotalUsers = customDataSource.reduce((sum, row) => sum + (parseInt(row.vUsers, 10) || 0), 0);
      formattedThreadGroup = customDataSource.map(row => ({
        ...row,
        vUsers: row.vUsers || "0",
        initialDelay: row.initialDelay || "0",
        rampUp: row.rampUp || "0",
        totalDuration: row.totalDuration || "0",
        rampDown: row.rampDown || "0",
      }));
    } else {
      const finalVusers = vusers || "1";
      calculatedTotalUsers = parseInt(finalVusers, 10);
      formattedThreadGroup = {
        vusers: finalVusers,
        stepSize: stepSize || "0",
        stepDur: stepDur || "0",
        stepRampup: stepRampup || "0",
        holdTime: holdTime || "0",
        stopSize: stopSize || "0",
        stopTime: stopTime || "0",
      };
    }

    setScenarioDataSppiner(true);
    const projectId = getProjectId();
    if (!projectId) return;
    const url = END_POINTS.SCENARIO_SAVE_API;

    const scripts = scenarioScriptDataSource.map(row => ({ scriptName: row.scriptName, distribution: row.distribution }));

    const finalGeneralSetting = generalSettingDataSource.map(row => {
      let safeValue: any = row.values;
      if (row.parameters === "Caching" && (safeValue === "" || !safeValue)) safeValue = [];
      if (row.parameters === "Think Time" && (safeValue === "" || !safeValue)) safeValue = "0";
      if (row.parameters === "Error Handling" && (safeValue === "" || !safeValue)) safeValue = "continue";
      if (row.parameters === "UI Monitoring") safeValue = uiMonitoringFlag;
      if (row.parameters === "Monitoring Bot") safeValue = monitoringBotData;
      return { key: row.key, parameters: row.parameters, values: safeValue };
    });

    const channels = channelsDataSource.map(row => ({ channel: row.channel, channelDistribution: row.channelDistribution }));

    // PERFECTED LOCATION MAPPER
   const mappedLocations = distributionStrategy.map(row => ({
      key: row.key,
      type: row.type,
      zone: row.type === 'Cloud' ? (row.zone || "") : "",
      onPremLg: row.type === 'On-Prem' ? (row.onPremLg || "") : "",
      machineType: projectMachineType,
      percentage: parseInt(row.percentage?.toString() || "0", 10),
    }));

    const locationPayload: LocationPayload = {
      totalUsers: calculatedTotalUsers.toString(),
      usersPerLg: usersPerLg,
      strategy: mappedLocations,
      threadGroupType: threadGroupType,
    };
if (scenarioDataSppiner) return;

  // 2. Form Validation
  const currentName = isClone ? newCloneName : scenarioName;
  if (!currentName) {
    message.error("Please enter a Scenario Name!");
    return;
  }
    let body: SaveBody = {
      projectId: parseInt(projectId, 10),
     scenarioName: currentName,
      scripts: JSON.stringify(scripts),
      generalSetting: JSON.stringify(prepareGeneralSettingBeforeSave(finalGeneralSetting)),
      channels: JSON.stringify(channels),
      locations: JSON.stringify(locationPayload),
      threadGroupType: threadGroupType,
      threadGroup: JSON.stringify(formattedThreadGroup),
      loadPattern: 12,
      createdBy: getEmail() || "",
      updatedBy: getEmail() || "",
    };

    if (!isClone && scenarioId) {
    // Agar clone nahi hai aur ID hai, toh UPDATE karo
    body.id = scenarioId;
    body.createdAt = createdAt;
  } 
  // Agar isClone true hai, toh ID mat bhejo, backend naya create karega

  // try {
  //   const res = await axios.post(END_POINTS.SCENARIO_SAVE_API, body);
    
  //   setIsDirty(false);
  //   setIsCloneModalVisible(false);
  //   message.success(isClone ? "Scenario Cloned Successfully" : "Changes Updated Successfully");

  //   const savedId = res?.data?.data?.id || res?.data?.id;

  //   if (isClone) {
  //     // Clone ke baad naye scenario par chale jao
  //     router.push(routes.scenarioDesign.replace(":id", savedId.toString()).replace(':type', 'VIEW'));
  //   } else {
  //     // Normal update ke baad sirf refresh karo
  //     getRecentScenario(); 
  //   }
  // } catch (error) {
  //   message.error("Action Failed!");
  // } finally {
  //   setScenarioDataSppiner(false);
  // }
setScenarioDataSppiner(true)
    // if (scenarioType === TABLE_ACTION_TYPE.EDIT || scenarioType === TABLE_ACTION_TYPE.VIEW) {
    //   body.id = scenarioId || undefined;
    //   body.createdAt = createdAt;
    // } else if (scenarioType === TABLE_ACTION_TYPE.CLONE) {
    //   body.createdAt = createdAt;
    // }

    axios.post(url, body).then((res) => onSuccess(res, isClone)).catch(onFailure);
  };

  const onSuccess = (res: any, isClone: boolean) => {
    setScenarioDataSppiner(false);
    setIsDirty(false);
    setIsCloneModalVisible(false);

    const savedScenarioId = res?.data?.data?.id || res?.data?.id || scenarioId;
    // if (savedScenarioId) {
    //   router.push(routes.scenarioDesign.replace(":id", savedScenarioId.toString()).replace(':type', TABLE_ACTION_TYPE.VIEW));
    // } else {
    //   router.push(routes.recentScenario);
    // }
    // message.success({ content: "Saved Successfully" });
    if (isClone && savedScenarioId) {
        // CASE: CLONE - Naye ID par navigate karein
        message.success("Scenario Cloned Successfully!");
        router.push(
            routes.scenarioDesign
                .replace(":id", savedScenarioId.toString())
                .replace(':type', TABLE_ACTION_TYPE.VIEW)
        );
    } else {
        // CASE: UPDATE - Kahin navigate mat karo, bas data refresh karo
        message.success("Changes Saved Successfully!");
        
        // Sidebar refresh taaki naya naam ya updated time dikhe
        getRecentScenario(); 
        
        // Form refresh karne ke liye agar zaroori ho
        if (scenarioId) getScenarioId(scenarioId);
    }
  };

  const onFailure = (res: any) => {
    setScenarioDataSppiner(false);
    message.error({ content: res?.response?.data?.message || "Not Able To Add Scenario Data" });
  };

  const onGraphRefresh = () => {
    setBasicGraph(getScenarioDesignBasicGraph(vuser, duration, rampUp, initialDelay));
  };

  const onUniformmGraphRefresh = () => {
    setUniformGraph(getScenarioDesignUniformStressGraph(vusers, stepSize, stepDur, stepRampup, holdTime, stopTime, stopSize));
  };
  useEffect(() => {
  setBasicGraph(
    getScenarioDesignBasicGraph(vuser, duration, rampUp, initialDelay)
  );
}, [vuser, duration, rampUp, initialDelay]);
useEffect(() => {
  setUniformGraph(
    getScenarioDesignUniformStressGraph(
      vusers,
      stepSize,
      stepDur,
      stepRampup,
      holdTime,
      stopTime,
      stopSize
    )
  );
}, [vusers, stepSize, stepDur, stepRampup, holdTime, stopTime, stopSize]);

  useEffect(() => {
    setCustomDetailsGraph(GetScenarioDesignCustomGraph(customDataSource));
  }, [customDataSource]);

  useEffect(() => {
    if (params.id && params.type === TABLE_ACTION_TYPE.VIEW) {
      onUniformmGraphRefresh();
    }
  }, [params.id, params.type, vusers, stepSize, stepDur, stepRampup, holdTime, stopTime, stopSize]);

  const handleSetActiveField = (field: string) => {
    setActiveField(field);
    setIsDirty(true);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    setIsDirty(true);
    const value = e.target.value;
    const filteredValue = value.replace(/\D/g, '');
    switch (type) {
      case "VUSER":
        setVuser(filteredValue);
        break;
      case "RAMPUP":
        setRampUp(filteredValue);
        break;
      case "ITERATION":
        setIteration(filteredValue);
        break;
      case "DURATION":
        setDuration(filteredValue);
        break;
      case "INITIALDELAY":
        setInitialDelay(filteredValue);
        break;
      default:
        break;
    }
  };

  const onUniformChange = (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    setIsDirty(true);
    const value = e.target.value;
    const filteredValue = value.replace(/\D/g, '');
    switch (type) {
      case "VUSERS":
        setVUsers(filteredValue);
        break;
      case "STEPSIZE":
        setStepSize(filteredValue);
        break;
      case "STEPDURATION":
        setStepDur(filteredValue);
        break;
      case "STEPRAMPUP":
        setStepRampUp(filteredValue);
        break;
      case "HOLDTIME":
        setHoldTime(filteredValue);
        break;
      case "STOPTIME":
        setStopTime(filteredValue);
        break;
      case "STOPSIZE":
        setStopSize(filteredValue);
        break;
      default:
        break;
    }
  };

  const handleChange = (dataIndex: string, key: Key, value: string) => {
  setIsDirty(true);

  const filteredValue = value.replace(/\D/g, '');
  const newData = [...customDataSource];

  const index = newData.findIndex((item) => key === item.key);

  if (index > -1) {
    (newData[index] as any)[dataIndex] = filteredValue;
    setCustomDataSource(newData);
  }
};

  const handleAddRow = () => {
    setIsDirty(true);
    const newData: CustomDataRow = {
      key: customDataSource.length + 1,
      vUsers: "",
      initialDelay: "",
      rampUp: "",
      rampDown: "",
      totalDuration: "",
      action: "",
    };
    setCustomDataSource([...customDataSource, newData]);
  };

//   const handleCustomRemoveRow = (keyToRemove: number) => {
//     setIsDirty(true);
//     setCustomDataSource(prevRows => prevRows.filter(row => row.key !== keyToRemove));
//   };
const handleCustomRemoveRow = (keyToRemove: Key) => {
  setIsDirty(true);

  setCustomDataSource(prevRows =>
    prevRows.filter(row => Number(row.key) !== Number(keyToRemove))
  );
};

  const handleScriptSettingChange = (name: string, val: any) => {
    setIsDirty(true);
    let updated = [...generalSettingDataSource];
    let found = false;

    updated = updated.map(row => {
      if (row.parameters === name || row.type === name) {
        found = true;
        return { ...row, values: val };
      }
      return row;
    });

    if (!found && (name === 'monitoringBot' || name === 'Monitoring Bot')) {
      updated.push({
        key: Math.random(),
        parameters: "Monitoring Bot",
        values: val,
        type: "monitoringBot",
      });
    }

    setGeneralSettingDataSource(updated);

    if (name === 'monitoringBot' || name === 'Monitoring Bot') {
      setMonitoringBotData(val);
    }

    if (name === 'UI Monitoring') {
      setUiMonitoringFlag(val);
    }
  };

const handleScriptDistributionChange = (
  name: string,
  key: Key,
  val: string
) => {
  setIsDirty(true);

  const cc = [...scenarioScriptDataSource];

  const itemIdx = cc.findIndex(
    (row) => Number(row.key) === Number(key)
  );

  if (itemIdx > -1) {
    cc[itemIdx] = {
      ...cc[itemIdx],
      [name]: val,
    };

    setScenarioScriptDataSource(cc);
  }
};

  const onScriptAddClick = () => {
    setIsDirty(true);
    const cc = [...scenarioScriptDataSource];
    cc.push({
      key: Math.random(),
      scriptName: '',
      distribution: '',
    });
    setScenarioScriptDataSource(cc);
  };

  const handleRemoveRow = (key: Key) => {
  setIsDirty(true);

  const updatedDataSource = scenarioScriptDataSource.filter(
    item => Number(item.key) !== Number(key)
  );

  setScenarioScriptDataSource(updatedDataSource);
};
  const handleChannelDistributionChange = (
  name: string,
  key: Key,
  val: string
) => {
  setIsDirty(true);

  const cc = [...channelsDataSource];
  const itemIdx = cc.findIndex(ccRow => Number(ccRow.key) === Number(key));

  if (itemIdx > -1) {
    (cc[itemIdx] as any)[name] = val;
    setChannelsDataSource(cc);
  }
};

  const onAddChannelsClick = () => {
    setIsDirty(true);
    const cc = [...channelsDataSource];
    cc.push({
      key: Math.random(),
      channel: '',
      channelDistribution: '',
    });
    setChannelsDataSource(cc);
  };

  const handleChannelRemoveRow = (key: React.Key) => {
    setIsDirty(true);
    const updatedDataSource = channelsDataSource.filter(item => item.key !== key);
    setChannelsDataSource(updatedDataSource);
  };

  // Explicit Callback passed to child
//   const handleStrategyChange = React.useCallback((rows: LocationRow[], isUserAction = false) => {
//     setDistributionStrategy(rows);
//     if (isUserAction) setIsDirty(true);
//   }, []);
const handleStrategyChange = React.useCallback(
  (rows: DistributionRowData[], isUserAction = false) => {

    const mapped: LocationRow[] = rows.map((row, index) => ({
      key: index,  // ✅ REQUIRED FIX
      type: row.type,
      zone: row.zone,
      onPremLg: row.onPremLg,
      percentage: row.percentage,
    }));

    setDistributionStrategy(mapped);

    if (isUserAction) setIsDirty(true);
  },
  []
);
  const prepareGeneralSettingBeforeSave = (data: GeneralSettingRow[]) => {
    if (!Array.isArray(data)) return [];
    const map = new Map<string, GeneralSettingRow>();
    for (const item of data) {
      const key = (item.parameters || '').toLowerCase();
      map.set(key, item);
    }
    return Array.from(map.values());
  };

  const GeneralSettingTitle = (props: { titleName: string; onClick?: () => void }) => {
    return (
      <div className="recent-script-title-header">
        <p>{props.titleName}</p>
        <div className="recent-script-button">
          <Tooltip title="Add Parameter">
            <Button
              onClick={props.onClick}
              type="primary"
              className="view-button"
              icon={<PlusCircleOutlined />}
            />
          </Tooltip>
        </div>
      </div>
    );
  };

  const monitoringBotValue = monitoringBotData && typeof monitoringBotData === "object" ? monitoringBotData : {};

  const extendedGeneralSettingDataSource = generalSettingDataSource.map(row => {
    if (row.parameters === "Monitoring Bot") {
      return {
        ...row,
        values: (
          <RunSetMonitoringBot
            value={monitoringBotValue}
            onChange={(val: any) => handleScriptSettingChange("Monitoring Bot", val)}
          />
        ),
      };
    }
    if (row.parameters === "UI Monitoring") {
      return {
        ...row,
        values: (
          <Switch
            checked={uiMonitoringFlag}
            onChange={(checked: boolean) => handleScriptSettingChange("UI Monitoring", checked)}
            checkedChildren="Enabled"
            unCheckedChildren="Disabled"
          />
        ),
      };
    }
    return row;
  });
  const [projectId, setProjectId] = useState(getProjectId());
  useEffect(() => {
  const handleProjectChange = () => {
    setProjectId(getProjectId());
  };

  window.addEventListener("projectChanged", handleProjectChange);

  return () => {
    window.removeEventListener("projectChanged", handleProjectChange);
  };
}, []);
useEffect(() => {
  if (projectId) {
    getRecentScenario();
  }
}, [projectId]);
  const getRecentScenario = async () => {
  setRecentScenarioSpinner(true);

  try {
    const projectId = getProjectId();
    const url = `${END_POINTS.SCENARIO_GET_ALL_API}/${projectId}`;

    const res = await axios.get<any>(url);

    const data = res?.data?.data || [];

    const filteredData = data.filter(
      (item: any) => item?.deleted === false
    );

    setScenarioTableBAck(filteredData);
    setRecentScenario(filteredData);

  } catch (error) {
    console.error("Error fetching scenarios:", error);

    setScenarioTableBAck([]);
    setRecentScenario([]);
  } finally {
    setRecentScenarioSpinner(false); // ✅ always stop loader
  }
};
const resetForm = () => {
  setScenarioName("");
  setScnearioId(null);
  setScenarioScriptDataSource([]);
  setDistributionStrategy([]);
  setInitialLocations(undefined);
  setIsDirty(false);
};
const handleSelect = (id: number | string | null) => {
  setSelectedScenarioId(id);

  if (id) {
    getScenarioId(id); // 🔥 API call
  } else {
    resetForm(); // new scenario
  }
};

  return (
    <div className="scenario-design-content">
        <div className="scenario-left-sidebar">
           <ScenarioSidebar
  apiData={recentScenario}
  selectedId={selectedScenarioId}
  onSelect={handleSelect}
/>

        </div>
        <div className="scenario-design-main-content">
      {/* <div className="scenario-design-header">
       
        <div className="scenario-actions" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {(scenarioType !== TABLE_ACTION_TYPE.VIEW || isDirty) && (
            <Tooltip placement="left" title={isDirty ? "Please save your changes before executing the test" : ""}>
              <Button
                className="scenario-save-button"
                onClick={addNewScenario}
                type="primary"
                danger={isDirty}
              >
                <SaveOutlined /> {isDirty ? "Save Changes" : "Save"}
              </Button>
            </Tooltip>
          )}

          {scenarioType === TABLE_ACTION_TYPE.VIEW && (
            <div style={{ cursor: isDirty ? 'not-allowed' : 'pointer' }}>
              <ExecuteScenario
                disabled={isDirty}
                row={{ id: scenarioId, scenarioName: scenarioName }}
              />
            </div>
          )}
        </div>
      </div> */}
      <div className="scenario-design-header" style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 15px',}}>
  <div className="scenario-header-left">
   {!scenarioId ? (
    <Input
    className='scenario-name-inputs'
      placeholder="Enter New Scenario Name"
      value={scenarioName}
      onChange={(e) => {
        setScenarioName(e.target.value);
        setIsDirty(true);
      }}
      // style={{ width: '300px', fontSize: '18px', fontWeight: 'bold' }}
    />
  ) : (
    <div className='scenario-header-title'>
      <div className='layers-outlined-scenario'>
      <Layers />
      </div>
    <h2 style={{ margin: 0 }}>{scenarioName}</h2>
    </div>
  )}
    <span style={{ fontSize: '12px', color: '#888' }}>
     Executed: {lastExecutedTime ? new Date(lastExecutedTime).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }) : "Never"}
</span>
  </div>

  <div className="scenario-header-right" style={{ display: 'flex', gap: '10px' }}>
    {/* Agar kuch change hua hai toh Save Changes dikhao */}
    {isDirty && (
      <Button 
      className='scenario-save-button'
        type="primary" 
        danger 
        icon={<SaveOutlined />} 
        onClick={() => addNewScenario(false)} // false means NOT a clone
      >
        Save Changes
      </Button>
    )}

    {/* Clone Button (Sirf tab dikhao jab scenario already saved ho) */}
    {scenarioId && (
      <>
      <Button
      className='scenario-clones-button' 
        icon={<CopyOutlined />} 
        onClick={handleCloneClick}
      >
        Clone
      </Button>
      <Button
      className="scenario-target-button"
      icon={<SettingOutlined />}
      onClick={() => setTargetModalOpen(true)}
    >
      Targets
    </Button>
      <ExecuteScenario  disabled={isDirty || !targetsSaved} 
            row={{ id: scenarioId }}
            savedTargets={savedTargets}
            />
            </>
    )}

    {/* Create New Scenario ka alag button */}
    {/* <Button 
      type="dashed" 
      icon={<PlusOutlined />} 
      onClick={resetForm}
    >
      New Scenario
    </Button> */}
  </div>
</div>
<Modal
  title="Clone Scenario"
  open={isCloneModalVisible}
  onOk={() => addNewScenario(true)} // true means IT IS a clone
  onCancel={() => setIsCloneModalVisible(false)}
  okText="Create Clone"
>
  <p>Naye scenario ka naam enter karein:</p>
  <Input 
    value={newCloneName} 
    onChange={(e) => setNewCloneName(e.target.value)} 
    placeholder="Scenario Name"
  />
</Modal>
      <div className="scenario-design-table-graph-cards">
        <div className="scenario-design-content-card">
          <div className="scenario-design-script-table-conten">
            <h4 className="script-table-heading">Script Distribution</h4>
            <ScenarioDesignContentCard
              title={<GeneralSettingTitle titleName="Script Table" />}
            //   bgimg={scriptTablebgm}
              columns={SCENARIO_DESIGN_SCRIPT_TABLE_COLUMNS({ handleRemoveRow, onScriptAddClick, handleScriptDistributionChange })}
              dataSource={scenarioScriptDataSource}
              scroll={{ y: "calc(50vh - 220px)" }}
              className="script-table"
            />
          </div>

          <Tabs
            defaultActiveKey="none"
            className='scenario-setting'
            color="blue"
            items={[
              {
                label: "General Setting",
                key: "1",
                className: "general-setting",
                children: (
                  <ScenarioDesignContentCard
                    columns={SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS({ handleScriptSettingChange })}
                    dataSource={extendedGeneralSettingDataSource}
                    scroll={{ y: "calc(50vh - 195px)" }}
                    className="basic-table"
                    // buttonEnabled="false"
                  />
                ),
              },
              {
                label: "Location Table",
                key: "2",
                className: "location-table",
                children: (
                  <ScenarioDistributionManager
                    initialData={initialLocations}
                    onStrategyChange={handleStrategyChange}
                    onPremOptions={lgsIdOption}
                    machineType={projectMachineType}
                    usersPerLg={usersPerLg}
                  />
                ),
              },
              {
                label: "Channels",
                key: "3",
                className: "channel-table",
                children: (
                  <ScenarioDesignContentCard
                    columns={SCENARIO_DESIGN_CHANNEL_TABLE_COLUMNS({ handleChannelRemoveRow, onAddChannelsClick, handleChannelDistributionChange })}
                    dataSource={channelsDataSource}
                    scroll={{ y: "calc(50vh - 195px)" }}
                    className="channel-table"
                  />
                ),
              },
            ]}
          />
        </div>

        <div className="scenario-design-tab-container">
          <Tabs
            activeKey={threadGroupType}
            onChange={(key: string) => {
              setThreadGroupType(key);
              setIsDirty(true);
            }}
            color="green"
            items={[
              {
                label: "Basic",
                key: "Basic",
                children: (
                  <ScenarioDesignGraphTabCard
                    className="basic"
                    title="Basic"
                    // bgimg={scenDsgnBasicimg}
                    columns={SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_COLUMNS}
                    dataSource={SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES(onChange, vuser, rampUp, iteration, duration, initialDelay, activeField, handleSetActiveField)}
                    scroll={{ y: "calc(50vh - 150px)" }}
                    categories={basicGraph.categories}
                    series={basicGraph.series}
                    yAxis={basicGraph.yAxis}
                    xAxisTitle="Time"
                    // onClick={onGraphRefresh}
                    buttonEnabled={true}
                  />
                ),
              },
              {
                label: "Uniform Stress",
                key: "Uniform",
                children: (
                  <ScenarioDesignGraphTabCard
                    className="uniform"
                    title="Uniform"
                    // bgimg={scenDsgnUnifStressimg}
                    scroll={{ y: "calc(50vh - 150px)" }}
                    columns={SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_COLUMNS}
                    dataSource={SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES(onUniformChange, vusers, stepSize, stepDur, stepRampup, holdTime, stopSize, stopTime)}
                    categories={uniformGraph.categories}
                    series={uniformGraph.series}
                    yAxis={uniformGraph.yAxis}
                    xAxisTitle="Time"
                    // onClick={onUniformmGraphRefresh}
                    buttonEnabled={true}
                  />
                ),
              },
              {
                label: "Custom Details",
                key: "Custom",
                children: (
                  <ScenarioDesignGraphTabCard
                    className="custom"
                    title="Custom Details"
                    // bgimg={scenDsgnCustomDeatilsimg}
                    scroll={{ y: "calc(50vh - 150px)" }}
                    columns={SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS({ handleChange, handleCustomRemoveRow, handleAddRow })}
                    dataSource={customDataSource}
                    categories={customDetailsGraph.categories}
                    series={customDetailsGraph.series}
                    yAxis={customDetailsGraph.yAxis}
                    // onClick={() => setCustomDetailsGraph(GetScenarioDesignCustomGraph(customDataSource))}
                    xAxisTitle="Elapsed Time"
                    buttonEnabled={true}
                  />
                ),
              },
            ]}
          />
        </div>
      </div>
      </div>
      <TargetValuesModal
       mode="draft"
  isOpen={targetModalOpen}
  runId=""
  runLabel={scenarioName}
  onClose={() =>
    setTargetModalOpen(false)
  }
 onConfirm={async (targets) => {
    setSavedTargets(targets);
    setTargetsSaved(true);

    message.success(
      "Targets saved successfully"
    );

    setTargetModalOpen(false);
  }}
/>
    </div>
  );
};

export default ScenarioDesignContent;