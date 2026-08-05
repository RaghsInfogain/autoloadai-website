// import ScenarioDesignInputBox from "../scenario-design-common/scenario-design-input-select-common/scenario-design-iputbox";
// import ScenarioDesignSelectDropdown, { GeneralSettingCashingScenarioDesign, ScenarioDesignChannel } from "../scenario-design-common/scenario-design-input-select-common/scenario-design-select-dropdown";
// import ScenarioDesignScriptDropdown from "../scenario-design-common/scenario-design-input-select-common/scenario-design-script-dropdown";
// import "./scenario-design-contants.css"
// import { Button, Tooltip } from "antd";
// import ScenarioDesignLocationDropdown from "../scenario-design-common/scenario-design-input-select-common/scenario-design-location-dropdown";
// import React, { useState } from "react";
// import { CloseCircleOutlined, PlusCircleOutlined } from "@ant-design/icons";

// export const SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS = (props) => [
//   {
//     title: "Parameters",
//     dataIndex: "parameters",
//     key: "parameters",
//     className: "table-first-column"
//   },
//   {
//     className: "setting-coloumn",
//     title: "Values",
//     dataIndex: "values",
//     key: "values",
//     render: (value, row) => {
//       switch (row.parameters) {
//         case "Error Handling":
//           return <ScenarioDesignSelectDropdown onChange={(e) => props.handleScriptSettingChange(row.parameters, e)} value={value} />;
//         case "Caching":
//           return <GeneralSettingCashingScenarioDesign onCashingChange={(e) => props.handleScriptSettingChange(row.parameters, e)} value={value} />;
//         case "Think Time":
//           return <ScenarioDesignInputBox onChange={(e) => props.handleScriptSettingChange(row.parameters, e.target.value)} value={value} />;
//         case "UI Monitoring":
//         // If 'value' is a boolean, it won't render anything in React. 
//         // The Switch is actually passed into the 'values' property in the Content file.
//         // So we just need to ensure we return the value if it's a component.
//           return React.isValidElement(value) ? value : null; 
//         case "Monitoring Bot":
//           return React.isValidElement(value) ? value : value ?? null;
//         default:
//           return null;
//       }
//     }
//   },
// ];

// export const SCENARIO_DESIGN_SCCRIPT_TABLLE_COLUMNS = (props) => [
//   {
//     title: "Script Name",
//     dataIndex: "scriptName",
//     key: "scriptName",
//     className: "table-first-column",
//     render: (value, row) => {
//       return <ScenarioDesignScriptDropdown onNameChange={(e) => props.handleScriptDistributionChange("scriptName", row.key, e)} value={value} />
//     },
//     width: "55%"
//   },
//   {
//     title: "%Distribution",
//     dataIndex: "distribution",
//     key: "distribution",
//     render: (value, row) => {
//       return <ScenarioDesignInputBox onChange={(e) => props.handleScriptDistributionChange("distribution", row.key, e.target.value)} value={value} />
//     },

//     width: "30%"
//   },
//   {
//     title: (
//       <Tooltip title="Add Row" >
//         <Button
//           type="primary"
//           icon={<PlusCircleOutlined />}
//           onClick={props.onScriptAddClick}
//           className="scenario-add-button"
//         />
//       </Tooltip>
//     ),
//     dataIndex: "buttonColumn",
//     key: "buttonColumn",
//     render: (_, record) => (
//       <Tooltip title="Remove Row" >
//         <Button className="remove-button" type="primary" onClick={() => props.handleRemoveRow(record.key)}><CloseCircleOutlined /></Button>
//       </Tooltip>
//     ),
//   }


// ];

// export const SCENARIO_DESIGN_LOCATION_TABLLE_COLUMNS = (props) => [
//   {
//     title: "Location",
//     dataIndex: "location",
//     key: "location",
//     className: "table-first-column",
//     ellipsis: true,
//     render: (value, row) => {
//       return <ScenarioDesignLocationDropdown locationChanges={(e) => props.handleLocationChange("location", row.key, e)} value={value} />
//     },
//     width: "55%"
//   },
//   {
//     title: "%Distribution",
//     dataIndex: "locationDistribution",
//     key: "locationDistribution",
//     render: (value, row) => {
//       return <ScenarioDesignInputBox onChange={(e) => props.handleLocationChange("locationDistribution", row.key, e.target.value)} value={value} />
//     },
//     width:"30%"
//   },
//   {
//     title: (
//       <Tooltip title="Add Row" >
//         <Button
//           type="primary"
//           icon={<PlusCircleOutlined />}
//           onClick={props.onAddLocationTableClick}
//           className="scenario-add-button"
//         />
//       </Tooltip>
//     ),
//     dataIndex: "buttonColumn",
//     key: "buttonColumn",
//     render: (_, record) => (
//       <Tooltip title="Remove Row" >
//         <Button className="remove-button" type="primary" onClick={() => props.handleLocationRemoveRow(record.key)}><CloseCircleOutlined /></Button>
//       </Tooltip>
//     ),
//   }
// ];

// export const SCENARIO_DESIGN_CHANEL_TABLLE_COLUMNS = (props) => [
//   {
//     title: "Channel",
//     dataIndex: "channel",
//     key: "channel",
//     className: "table-first-column",
//     render: (value, row) => {
//       return <ScenarioDesignChannel onChannelChange={(e) => props.handleChanneDistributionlChange("channel", row.key, e)} value={value} />
//     },
//     width: "55%"
//   },
//   {
//     title: "%Distribution",
//     dataIndex: "chanelDistribution",
//     key: "chanelDistribution",
//     render: (value, row) => {
//       return <ScenarioDesignInputBox onChange={(e) => props.handleChanneDistributionlChange("chanelDistribution", row.key, e.target.value)} value={value} />
//     },
//     width:"30%"
//   },
//   {
//     title: (
//       <Tooltip title="Add Row" >
//         <Button
//           type="primary"
//           icon={<PlusCircleOutlined />}
//           onClick={props.onAddChannelsClick}
//           className="scenario-add-button"
//         />
//       </Tooltip>
//     ),
//     dataIndex: "buttonColumn",
//     key: "buttonColumn",
//     render: (_, record) => (
//       <Tooltip title="Remove Row" >
//         <Button className="remove-button" type="primary" onClick={() => props.handleChannelRemoveRow(record.key)}><CloseCircleOutlined /></Button>
//       </Tooltip>
//     ),
//   }
// ];

// // GRAPH TABLE COLUMN FOR THE GRAPH CREATION

// export const SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_COLUMNS = [
//   {
//     title: "Particulars",
//     dataIndex: "parameters",
//     key: "parameters",
//   },
//   {
//     title: "Values",
//     dataIndex: "values",
//     key: "values",
//   },
// ];

// export const SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_COLUMNS = [
//   {
//     title: "Particulars",
//     dataIndex: "particulars",
//     key: "particulars",
//   },
//   {
//     title: "Values",
//     dataIndex: "values",
//     key: "values",
//   },
// ];

// export const SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS = (props) => [
//   {
//     title: "VUsers",
//     dataIndex: "vUsers",
//     key: "vUsers",
//     render: (value, record) => {
//       return <ScenarioDesignInputBox placeholder="Enter VUsers" onChange={(e) => props.handleChange("vUsers", record.key, e.target.value)} value={value} />
//     }
//   },

//   {
//     title: "I-Delay",
//     dataIndex: "initialDelay",
//     key: "initialDelay",
//     render: (value, record) => {
//       return <ScenarioDesignInputBox placeholder="Enter Initial Delay" onChange={(e) => props.handleChange("initialDelay", record.key, e.target.value)} value={value} />
//     }
//   },

//   {
//     title: "RampUp",
//     dataIndex: "rampUp",
//     key: "rampUp",
//     render: (value, record) => {
//       return <ScenarioDesignInputBox placeholder="Enter RampUp" onChange={(e) => props.handleChange("rampUp", record.key, e.target.value)} value={value} />
//     }
//   },

//   {
//     title: "Duration",
//     dataIndex: "totalDuration",
//     key: "totalDuration",
//     render: (value, record) => {
//       return <ScenarioDesignInputBox placeholder="Enter Duration" onChange={(e) => props.handleChange("totalDuration", record.key, e.target.value)} value={value} />
//     }
//   },

//   {
//     title: "Ramp Down",
//     dataIndex: "rampDown",
//     key: "rampDown",
//     render: (value, record) => {
//       return <ScenarioDesignInputBox placeholder="Enter Ramp Down" onChange={(e) => props.handleChange("rampDown", record.key, e.target.value)} value={value} />
//     }
//   },
//   {
//     title: <Tooltip title="Add Row" >
//     <Button
//       type="primary"
//       icon={<PlusCircleOutlined />}
//       onClick={props.handleAddRow}
//       className="scenario-add-button"
//     />
//   </Tooltip>,
//     dataIndex: 'action',
//     key: 'action',
//     render: (text, record) => (
//       <Tooltip title="Remove Row">
//       <Button className="remove-button" style={{marginLeft:"10px"}} type="primary"  onClick={() => props.handleCustomRemoveRow(record.key)}>
//         <CloseCircleOutlined/>
//       </Button>
//       </Tooltip>
//     ),
//     width:"80px"
//   },
// ]



// ///// DATAS FRO THE TABLE 
// export const SCENARIO_DESIGN_GENERAL_SETTING_DATASOURCES = [
//   {
//     key: 1,
//     parameters: "Error Handling",
//     values: "",
//     type: "errorHandling"
//   },
//   {
//     key: 2,
//     parameters: "Caching",
//     values: "",
//     type: "caching"
//   },
//   {
//     key: 3,
//     parameters: "Think Time",
//     values: "",
//     type: "thinkTime"
//   },
//   {
//     key: 4,
//     parameters: "UI Monitoring",
//     values: "",
//     type: "uiMonitoring"
//   }

// ];

// export const SCENARIO_DESIGN_SCCRIPT_TABLLE_DATASOURCES = [
//   {
//     key: 1,
//     scriptName: <ScenarioDesignScriptDropdown />,
//     distribution: <ScenarioDesignInputBox />
//   },
//   // {
//   //   key: 2,
//   //   scriptName:<ScenarioDesignScriptDropdown/>,
//   //   distribution: <ScenarioDesignInputBox />
//   // },
//   // {
//   //   key: 3,
//   //   scriptName: <ScenarioDesignScriptDropdown/>,
//   //   distribution: <ScenarioDesignInputBox />
//   // },
//   // {
//   //   key: 4,
//   //   scriptName: <ScenarioDesignScriptDropdown/>,
//   //   distribution: <ScenarioDesignInputBox />
//   // }

// ];

// export const SCENARIO_DESIGN_LOCATION_TABLLE_DATASOURCES = [
//   {
//     key: 1,
//     location: <a href="/">Qwertyui</a>,
//     locationDistribution: <ScenarioDesignInputBox />
//   },
//   {
//     key: 2,
//     location: <a href="/">ASDFG</a>,
//     locationDistribution: <ScenarioDesignInputBox />
//   },
//   {
//     key: 3,
//     location: <a href="/">Asdfghjk</a>,
//     locationDistribution: <ScenarioDesignInputBox />
//   },


// ]

// export const SCENARIO_DESIGN_CHANEL_TABLLE_DATASOURCES = [
//   {
//     key: 1,
//     chanel: <a href="/">Qwertyui</a>,
//     chanelDistribution: <ScenarioDesignInputBox />
//   },
//   {
//     key: 2,
//     chanel: <a href="/">ASDFG</a>,
//     chanelDistribution: <ScenarioDesignInputBox />
//   },
//   {
//     key: 3,
//     chanel: <a href="/">Asdfghjk</a>,
//     chanelDistribution: <ScenarioDesignInputBox />
//   },


// ];

// export const BASIC_LOAD_FIELDS = {
//   VUSER: "VUSER",
//   RAMPUP: "RAMPUP",
//   ITERATION: "ITERATION",
//   DURATION: "DURATION",
//   INITIALDELAY: "INITIALDELAY"
// }

// /// GRAPH TABLE DATAS
// /// GRAPH TABLE DATAS
// export const SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES = (onChange, vuser, rampup, iteration, duration, initialDelay, activeField, setActiveField) => {
//   // DO NOT PUT useState HERE. It is now handled by the props above!
//   return [
//     {
//       key: 1,
//       parameters: "V Users",
//       values: <ScenarioDesignInputBox placeholder="Enter VU Value" onChange={(e) => onChange(e, BASIC_LOAD_FIELDS.VUSER)} value={vuser} />
//     },
//     {
//       key: 2,
//       parameters: "Ramp up period",
//       values: <ScenarioDesignInputBox placeholder="Enter Ramp Up Value" onChange={(e) => onChange(e, BASIC_LOAD_FIELDS.RAMPUP)} value={rampup} />
//     },
//     {
//       key: 3,
//       parameters: "Iteration",
//       values: activeField === 'iteration' ? (
//         <ScenarioDesignInputBox placeholder="Enter Iteration" onChange={(e) => onChange(e, BASIC_LOAD_FIELDS.ITERATION)} value={iteration} />
//       ) : (
//         <Button type="toggle" onClick={() => setActiveField('iteration')}>Activate Iteration</Button>
//       )
//     },
//     {
//       key: 4,
//       parameters: "Duration",
//       values: activeField === 'duration' ? (
//         <ScenarioDesignInputBox placeholder="Enter Duration" onChange={(e) => onChange(e, BASIC_LOAD_FIELDS.DURATION)} value={duration} />
//       ) : (
//         <Button type="toggle" onClick={() => setActiveField('duration')}>Activate Duration</Button>
//       )
//     },
//     {
//       key: 5,
//       parameters: "Initial Delay",
//       values: <ScenarioDesignInputBox placeholder="Enter Initial Delay" onChange={(e) => onChange(e, BASIC_LOAD_FIELDS.INITIALDELAY)} value={initialDelay} />
//     },
//   ];
// }


// export const UNIFORM_STRESS_FIELDS = {
//   VUSERS: "VUSERS",
//   STEPSIZE: "STEPSIZE",
//   STEPDURATION: "STEPDURATION",
//   STEPRAMPUP: "STEPRAMPUP",
//   HOLDTIME: "HOLDTIME",
//   STOPSIZE: "STOPSIZE",
//   STOPTIME: "STOPTIME"
// }
// export const SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES = (onChange, vusers, stepSize, stepDur, stepRampup, holdTime, stopSize, stopTime) => [
//   {
//     key: 1,
//     particulars: "VU",
//     values: <ScenarioDesignInputBox inputType={"number"} placeholder="Enter VU Value" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.VUSERS)} value={vusers} />

//   },
//   {
//     key: 2,
//     particulars: "Step size",
//     values: <ScenarioDesignInputBox inputType={"number"} placeholder="Enter Step size" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.STEPSIZE)} value={stepSize} />
//   },
//   {
//     key: 3,
//     particulars: "Step duration",
//     values: <ScenarioDesignInputBox inputType={"number"} placeholder="Enter Step duration" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.STEPDURATION)} value={stepDur} />
//   },
//   {
//     key: 4,
//     particulars: "Step ramp up",
//     values: <ScenarioDesignInputBox inputType={"number"} placeholder="Enter Step ramp up" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.STEPRAMPUP)} value={stepRampup} />
//   },
//   {
//     key: 5,
//     particulars: "Hold time",
//     values: <ScenarioDesignInputBox inputType={"number"} placeholder="Enter Hold time" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.HOLDTIME)} value={holdTime} />
//   },
//   {
//     key: 6,
//     particulars: "Stop Size",
//     values: <ScenarioDesignInputBox placeholder="Enter Stop size" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.STOPSIZE)} value={stopSize} />
//   },
//   {
//     key: 7,
//     particulars: "Stop time",
//     values: <ScenarioDesignInputBox placeholder="Enter Stop time" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.STOPTIME)} value={stopTime} />
//   },

// ];

// export const SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES = [
//   {
//     key: 1,
//     vUsers: "",
//     initialDelay: "",
//     rampUp: "",
//     stepSize: "",
//     rampUpDuration: ""

//   },

//   // {
//   //   key: 2,
//   //   vU: "Qwertyui",
//   //   initialDelay: <ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   rampUp:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   stepSize:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   rampDuration:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>
//   // },
//   // {
//   //   key: 3,
//   //   vU: "Qwertyui",
//   //   initialDelay: <ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   rampUp:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   stepSize:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   rampDuration:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>
//   // },
//   // {
//   //   key: 4,
//   //   vU: "Qwertyui",
//   //   initialDelay: <ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   rampUp:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   stepSize:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   rampDuration:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>
//   // },
//   // {
//   //   key: 5, vU: "Qwertyui",
//   //   initialDelay: <ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   rampUp:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   stepSize:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   rampDuration:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>
//   // },
//   // {
//   //   key: 6,
//   //   vU: "Qwertyui",
//   //   initialDelay: <ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   rampUp:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   stepSize:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>,
//   //   rampUpDuration:<ScenarioDesignInputBox placeholder="Enter Uv Value"/>
//   // },

// ];


// import ScenarioDesignInputBox from "../scenario-design-common/scenario-design-input-select-common/scenario-design-inputbox";
// import ScenarioDesignSelectDropdown, { GeneralSettingCashingScenarioDesign, ScenarioDesignChannel } from "../scenario-design-common/scenario-design-input-select-common/scenario-design-select-dropdown";
// import ScenarioDesignScriptDropdown from "../scenario-design-common/scenario-design-input-select-common/scenario-design-script-dropdown";

// import { Button, Tooltip } from "antd";
// import ScenarioDesignLocationDropdown from "../scenario-design-common/scenario-design-input-select-common/scenario-design-location-dropdown";
// import React, { useState } from "react";
import { CloseCircleOutlined, PlusCircleOutlined } from "@ant-design/icons";
import ScenarioDesignSelectDropdown, { GeneralSettingCashingScenarioDesign, ScenarioDesignChannel } from "../scenario-common/scenario-design-select-dropdown";
import ScenarioDesignInputBox from "../scenario-common/scenario-design-iputbox";
import ScenarioDesignScriptDropdown from "../scenario-common/scenario-design-script-dropdown";
import { ColumnsType } from "antd/es/table";

// export const SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS = (props) => [
//   {
//     title: "Parameters",
//     dataIndex: "parameters",
//     key: "parameters",
//     className: "table-first-column",
//   },
//   {
//     className: "setting-column",
//     title: "Values",
//     dataIndex: "values",
//     key: "values",
//     render: (value, row) => {
//       switch (row.parameters) {
//         case "Error Handling":
//           return <ScenarioDesignSelectDropdown onChange={(e) => props.handleScriptSettingChange(row.parameters, e)} value={value} />;
//         case "Caching":
//           return <GeneralSettingCashingScenarioDesign onCashingChange={(e) => props.handleScriptSettingChange(row.parameters, e)} value={value} />;
//         case "Think Time":
//           return <ScenarioDesignInputBox onChange={(e) => props.handleScriptSettingChange(row.parameters, e.target.value)} value={value} />;
//         case "UI Monitoring":
//           // If 'value' is a boolean, it won't render anything in React.
//           // The Switch is actually passed into the 'values' property in the Content file.
//           // So we just need to ensure we return the value if it's a component.
//           return React.isValidElement(value) ? value : null;
//         case "Monitoring Bot":
//           return React.isValidElement(value) ? value : value ?? null;
//         default:
//           return null;
//       }
//     },
//   },
// ];

// export const SCENARIO_DESIGN_SCRIPT_TABLE_COLUMNS = (props) => [
//   {
//     title: "Script Name",
//     dataIndex: "scriptName",
//     key: "scriptName",
//     className: "table-first-column",
//     render: (value, row) => {
//       return <ScenarioDesignScriptDropdown onNameChange={(e) => props.handleScriptDistributionChange("scriptName", row.key, e)} value={value} />;
//     },
//     width: "55%",
//   },
//   {
//     title: "%Distribution",
//     dataIndex: "distribution",
//     key: "distribution",
//     render: (value, row) => {
//       return <ScenarioDesignInputBox onChange={(e) => props.handleScriptDistributionChange("distribution", row.key, e.target.value)} value={value} />;
//     },
//     width: "30%",
//   },
//   {
//     title: (
//       <Tooltip title="Add Row">
//         <Button
//           type="primary"
//           icon={<PlusCircleOutlined />}
//           onClick={props.onScriptAddClick}
//           className="scenario-add-button"
//         />
//       </Tooltip>
//     ),
//     dataIndex: "buttonColumn",
//     key: "buttonColumn",
//     render: (_, record) => (
//       <Tooltip title="Remove Row">
//         <Button className="remove-button" type="primary" onClick={() => props.handleRemoveRow(record.key)}>
//           <CloseCircleOutlined />
//         </Button>
//       </Tooltip>
//     ),
//   },
// ];

// export const SCENARIO_DESIGN_LOCATION_TABLE_COLUMNS = (props) => [
//   {
//     title: "Location",
//     dataIndex: "location",
//     key: "location",
//     className: "table-first-column",
//     ellipsis: true,
//     render: (value, row) => {
//       return <ScenarioDesignLocationDropdown locationChanges={(e) => props.handleLocationChange("location", row.key, e)} value={value} />;
//     },
//     width: "55%",
//   },
//   {
//     title: "%Distribution",
//     dataIndex: "locationDistribution",
//     key: "locationDistribution",
//     render: (value, row) => {
//       return <ScenarioDesignInputBox onChange={(e) => props.handleLocationChange("locationDistribution", row.key, e.target.value)} value={value} />;
//     },
//     width: "30%",
//   },
//   {
//     title: (
//       <Tooltip title="Add Row">
//         <Button
//           type="primary"
//           icon={<PlusCircleOutlined />}
//           onClick={props.onAddLocationTableClick}
//           className="scenario-add-button"
//         />
//       </Tooltip>
//     ),
//     dataIndex: "buttonColumn",
//     key: "buttonColumn",
//     render: (_, record) => (
//       <Tooltip title="Remove Row">
//         <Button className="remove-button" type="primary" onClick={() => props.handleLocationRemoveRow(record.key)}>
//           <CloseCircleOutlined />
//         </Button>
//       </Tooltip>
//     ),
//   },
// ];

// export const SCENARIO_DESIGN_CHANNEL_TABLE_COLUMNS = (props) => [
//   {
//     title: "Channel",
//     dataIndex: "channel",
//     key: "channel",
//     className: "table-first-column",
//     render: (value, row) => {
//       return <ScenarioDesignChannel onChannelChange={(e) => props.handleChannelDistributionChange("channel", row.key, e)} value={value} />;
//     },
//     width: "55%",
//   },
//   {
//     title: "%Distribution",
//     dataIndex: "channelDistribution",
//     key: "channelDistribution",
//     render: (value, row) => {
//       return <ScenarioDesignInputBox onChange={(e) => props.handleChannelDistributionChange("channelDistribution", row.key, e.target.value)} value={value} />;
//     },
//     width: "30%",
//   },
//   {
//     title: (
//       <Tooltip title="Add Row">
//         <Button
//           type="primary"
//           icon={<PlusCircleOutlined />}
//           onClick={props.onAddChannelsClick}
//           className="scenario-add-button"
//         />
//       </Tooltip>
//     ),
//     dataIndex: "buttonColumn",
//     key: "buttonColumn",
//     render: (_, record) => (
//       <Tooltip title="Remove Row">
//         <Button className="remove-button" type="primary" onClick={() => props.handleChannelRemoveRow(record.key)}>
//           <CloseCircleOutlined />
//         </Button>
//       </Tooltip>
//     ),
//   },
// ];

// GRAPH TABLE COLUMN FOR THE GRAPH CREATION

// Bhai, in bache huye teeno tables (General Settings, Script, aur Location) ko bhi maine ekdam chaka-chak TypeScript mein convert kar diya hai. Ab na toh any ka error aayega aur na hi red lines dikhengi.

// Sabse pehle maine Interfaces banayi hain taaki TypeScript ko pata chale ki row ya record ke andar kya data hai.

// Fixed TypeScript Code (.tsx)
// TypeScript
import React from 'react';
import { Tooltip, Button } from 'antd';
// import { PlusCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
// import type { ColumnsType } from 'antd/es/table';
import ScenarioDesignLocationDropdown from "../scenario-common/scenario-design-location-dropdown";
import "./scenario-design-contants.css"

// --- 1. Sabhi Tables ke liye Row Interfaces ---

interface GeneralSettingRecord {
  key: string | number;
  parameters: string;
  values: any;
}

interface ScriptRecord {
  key: string | number;
  scriptName: string;
  distribution: string | number;
}

interface LocationRecord {
  key: string | number;
  location: any;
  locationDistribution: string | number;
}

// --- 2. Props Interface (Jo functions parent se aa rahe hain) ---

interface ScenarioTableProps {
  handleScriptSettingChange: (param: string, e: any) => void;
  handleScriptDistributionChange: (field: string, key: React.Key, e: any) => void;
  onScriptAddClick: () => void;
  handleRemoveRow: (key: React.Key) => void;
  handleLocationChange: (field: string, key: React.Key, e: any) => void;
  onAddLocationTableClick: () => void;
  handleLocationRemoveRow: (key: React.Key) => void;
}

// --- 3. Fixed Columns Functions ---

// A. General Setting Columns
export const SCENARIO_DESIGN_GENERAL_SETTING_COLUMNS = (
  props: Partial<ScenarioTableProps>
): ColumnsType<GeneralSettingRecord> => [
  {
    title: "Parameters",
    dataIndex: "parameters",
    key: "parameters",
    className: "table-first-column",
  },
  {
    className: "setting-column",
    title: "Values",
    dataIndex: "values",
    key: "values",
    render: (value: any, row: GeneralSettingRecord) => {
      switch (row.parameters) {
        case "Error Handling":
          return <ScenarioDesignSelectDropdown onChange={(e: any) => props.handleScriptSettingChange?.(row.parameters, e)} value={value} />;
        case "Caching":
          return <GeneralSettingCashingScenarioDesign onCashingChange={(e: any) => props.handleScriptSettingChange?.(row.parameters, e)} value={value} />;
        case "Think Time":
          return <ScenarioDesignInputBox onChange={(e: any) => props.handleScriptSettingChange?.(row.parameters, e.target.value)} value={value} />;
        case "UI Monitoring":
        case "Monitoring Bot":
          return React.isValidElement(value) ? value : value ?? null;
        default:
          return null;
      }
    },
  },
];

// B. Script Distribution Columns
export const SCENARIO_DESIGN_SCRIPT_TABLE_COLUMNS = (
  props: Partial<ScenarioTableProps>
): ColumnsType<ScriptRecord> => [
  {
    title: "Script Name",
    dataIndex: "scriptName",
    key: "scriptName",
    className: "table-first-column",
    width: "55%",
    render: (value: any, row: ScriptRecord) => (
      <ScenarioDesignScriptDropdown 
        onNameChange={(e: any) => props.handleScriptDistributionChange?.("scriptName", row.key, e)} 
        value={value} 
      />
    ),
  },
  {
    title: "%Distribution",
    dataIndex: "distribution",
    key: "distribution",
    width: "30%",
    render: (value: any, row: ScriptRecord) => (
      <ScenarioDesignInputBox 
        onChange={(e: any) => props.handleScriptDistributionChange?.("distribution", row.key, e.target.value)} 
        value={value} 
      />
    ),
  },
  {
    title: (
      <Tooltip title="Add Row">
        <Button type="primary" icon={<PlusCircleOutlined />} onClick={props.onScriptAddClick} className="scenario-add-button" />
      </Tooltip>
    ),
    dataIndex: "buttonColumn",
    key: "buttonColumn",
    align: 'center',
    render: (_: any, record: ScriptRecord) => (
      <Tooltip title="Remove Row">
        <Button danger type="primary" icon={<CloseCircleOutlined />} onClick={() => props.handleRemoveRow?.(record.key)} />
      </Tooltip>
    ),
  },
];

// C. Location Table Columns
export const SCENARIO_DESIGN_LOCATION_TABLE_COLUMNS = (
  props: Partial<ScenarioTableProps>
): ColumnsType<LocationRecord> => [
  {
    title: "Location",
    dataIndex: "location",
    key: "location",
    className: "table-first-column",
    ellipsis: true,
    width: "55%",
    render: (value: any, row: LocationRecord) => (
      <ScenarioDesignLocationDropdown 
        locationChanges={(e: any) => props.handleLocationChange?.("location", row.key, e)} 
        value={value} 
      />
    ),
  },
  {
    title: "%Distribution",
    dataIndex: "locationDistribution",
    key: "locationDistribution",
    width: "30%",
    render: (value: any, row: LocationRecord) => (
      <ScenarioDesignInputBox 
        onChange={(e: any) => props.handleLocationChange?.("locationDistribution", row.key, e.target.value)} 
        value={value} 
      />
    ),
  },
  {
    title: (
      <Tooltip title="Add Row">
        <Button type="primary" icon={<PlusCircleOutlined />} onClick={props.onAddLocationTableClick} className="scenario-add-button" />
      </Tooltip>
    ),
    dataIndex: "buttonColumn",
    key: "buttonColumn",
    align: 'center',
    render: (_: any, record: LocationRecord) => (
      <Tooltip title="Remove Row">
        <Button danger type="primary" icon={<CloseCircleOutlined />} onClick={() => props.handleLocationRemoveRow?.(record.key)} />
      </Tooltip>
    ),
  },
];

interface ChannelRecord {
  key: string | number;
  channel: any;
  channelDistribution: string | number;
}

// 2. Props ke liye Interface
interface ChannelTableProps {
  handleChannelDistributionChange: (field: string, key: React.Key, value: any) => void;
  onAddChannelsClick: () => void;
  handleChannelRemoveRow: (key: React.Key) => void;
}

export const SCENARIO_DESIGN_CHANNEL_TABLE_COLUMNS = (
  props: ChannelTableProps
): ColumnsType<ChannelRecord> => [
  {
    title: "Channel",
    dataIndex: "channel",
    key: "channel",
    className: "table-first-column",
    width: "55%",
    render: (value: any, record: ChannelRecord) => {
      return (
        <ScenarioDesignChannel 
          onChannelChange={(e: any) => props.handleChannelDistributionChange("channel", record.key, e)} 
          value={value} 
        />
      );
    },
  },
  {
    title: "%Distribution",
    dataIndex: "channelDistribution",
    key: "channelDistribution",
    width: "30%",
    render: (value: any, record: ChannelRecord) => {
      return (
        <ScenarioDesignInputBox 
          onChange={(e: any) => props.handleChannelDistributionChange("channelDistribution", record.key, e.target.value)} 
          value={value} 
        />
      );
    },
  },
  {
    title: (
      <Tooltip title="Add Row">
        <Button
          type="primary"
          icon={<PlusCircleOutlined />}
          onClick={props.onAddChannelsClick}
          className="scenario-add-button"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        />
      </Tooltip>
    ),
    dataIndex: "buttonColumn",
    key: "buttonColumn",
    align: 'center',
    render: (_: any, record: ChannelRecord) => (
      <Tooltip title="Remove Row">
        <Button 
          className="remove-button" 
          type="primary" 
          danger
          icon={<CloseCircleOutlined />} 
          onClick={() => props.handleChannelRemoveRow(record.key)} 
        />
      </Tooltip>
    ),
  },
];

export const SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_COLUMNS = [
  {
    title: "Particulars",
    dataIndex: "parameters",
    key: "parameters",
  },
  {
    title: "Values",
    dataIndex: "values",
    key: "values",
  },
];

export const SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_COLUMNS = [
  {
    title: "Particulars",
    dataIndex: "particulars",
    key: "particulars",
  },
  {
    title: "Values",
    dataIndex: "values",
    key: "values",
  },
];

// export const SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS = (props) => [
//   {
//     title: "VUsers",
//     dataIndex: "vUsers",
//     key: "vUsers",
//     render: (value, record) => {
//       return <ScenarioDesignInputBox placeholder="Enter VUsers" onChange={(e) => props.handleChange("vUsers", record.key, e.target.value)} value={value} />;
//     },
//   },
//   {
//     title: "I-Delay",
//     dataIndex: "initialDelay",
//     key: "initialDelay",
//     render: (value, record) => {
//       return <ScenarioDesignInputBox placeholder="Enter Initial Delay" onChange={(e) => props.handleChange("initialDelay", record.key, e.target.value)} value={value} />;
//     },
//   },
//   {
//     title: "RampUp",
//     dataIndex: "rampUp",
//     key: "rampUp",
//     render: (value, record) => {
//       return <ScenarioDesignInputBox placeholder="Enter RampUp" onChange={(e) => props.handleChange("rampUp", record.key, e.target.value)} value={value} />;
//     },
//   },
//   {
//     title: "Duration",
//     dataIndex: "totalDuration",
//     key: "totalDuration",
//     render: (value, record) => {
//       return <ScenarioDesignInputBox placeholder="Enter Duration" onChange={(e) => props.handleChange("totalDuration", record.key, e.target.value)} value={value} />;
//     },
//   },
//   {
//     title: "Ramp Down",
//     dataIndex: "rampDown",
//     key: "rampDown",
//     render: (value, record) => {
//       return <ScenarioDesignInputBox placeholder="Enter Ramp Down" onChange={(e) => props.handleChange("rampDown", record.key, e.target.value)} value={value} />;
//     },
//   },
//   {
//     title: (
//       <Tooltip title="Add Row">
//         <Button
//           type="primary"
//           icon={<PlusCircleOutlined />}
//           onClick={props.handleAddRow}
//           className="scenario-add-button"
//         />
//       </Tooltip>
//     ),
//     dataIndex: "action",
//     key: "action",
//     render: (text, record) => (
//       <Tooltip title="Remove Row">
//         <Button className="remove-button" style={{ marginLeft: "10px" }} type="primary" onClick={() => props.handleCustomRemoveRow(record.key)}>
//           <CloseCircleOutlined />
//         </Button>
//       </Tooltip>
//     ),
//     width: "80px",
//   },
// ];

///// DATAS FOR THE TABLE
interface CustomDetailRecord {
  key: string | number;
  vUsers: string | number;
  initialDelay: string | number;
  rampUp: string | number;
  totalDuration: string | number;
  rampDown: string | number;
}

// 2. Props ka Interface banao
interface CustomDetailsProps {
  handleChange: (field: string, key: React.Key, value: any) => void;
  handleAddRow: () => void;
  handleCustomRemoveRow: (key: React.Key) => void;
}

// 3. Columns Function mein Types apply karo
export const SCENARIO_DESIGN_CUSTOM_DETAILS_COLUMNS = (
  props: CustomDetailsProps
): ColumnsType<CustomDetailRecord> => [
  {
    title: "VUsers",
    dataIndex: "vUsers",
    key: "vUsers",
    render: (value: any, record: CustomDetailRecord) => (
      <ScenarioDesignInputBox 
        placeholder="Enter VUsers" 
        onChange={(e: any) => props.handleChange("vUsers", record.key, e.target.value)} 
        value={value} 
      />
    ),
  },
  {
    title: "I-Delay",
    dataIndex: "initialDelay",
    key: "initialDelay",
    render: (value: any, record: CustomDetailRecord) => (
      <ScenarioDesignInputBox 
        placeholder="Enter Initial Delay" 
        onChange={(e: any) => props.handleChange("initialDelay", record.key, e.target.value)} 
        value={value} 
      />
    ),
  },
  {
    title: "RampUp",
    dataIndex: "rampUp",
    key: "rampUp",
    render: (value: any, record: CustomDetailRecord) => (
      <ScenarioDesignInputBox 
        placeholder="Enter RampUp" 
        onChange={(e: any) => props.handleChange("rampUp", record.key, e.target.value)} 
        value={value} 
      />
    ),
  },
  {
    title: "Duration",
    dataIndex: "totalDuration",
    key: "totalDuration",
    render: (value: any, record: CustomDetailRecord) => (
      <ScenarioDesignInputBox 
        placeholder="Enter Duration" 
        onChange={(e: any) => props.handleChange("totalDuration", record.key, e.target.value)} 
        value={value} 
      />
    ),
  },
  {
    title: "Ramp Down",
    dataIndex: "rampDown",
    key: "rampDown",
    render: (value: any, record: CustomDetailRecord) => (
      <ScenarioDesignInputBox 
        placeholder="Enter Ramp Down" 
        onChange={(e: any) => props.handleChange("rampDown", record.key, e.target.value)} 
        value={value} 
      />
    ),
  },
  {
    title: (
      <Tooltip title="Add Row">
        <Button
          type="primary"
          icon={<PlusCircleOutlined />}
          onClick={props.handleAddRow}
          className="scenario-add-button"
        />
      </Tooltip>
    ),
    dataIndex: "action",
    key: "action",
    width: "80px",
    align: 'center',
    // Yahan 'record' ka type CustomDetailRecord de diya
    render: (_: any, record: CustomDetailRecord) => (
      <Tooltip title="Remove Row">
        <Button 
          className="remove-button" 
          danger
          type="text"
          icon={<CloseCircleOutlined />} 
          onClick={() => props.handleCustomRemoveRow(record.key)}
          style={{ marginLeft: "10px" }}
        />
      </Tooltip>
    ),
  },
];
export const SCENARIO_DESIGN_GENERAL_SETTING_DATASOURCES = [
  {
    key: 1,
    parameters: "Error Handling",
    values: "",
    type: "errorHandling",
  },
  {
    key: 2,
    parameters: "Caching",
    values: "",
    type: "caching",
  },
  {
    key: 3,
    parameters: "Think Time",
    values: "",
    type: "thinkTime",
  },
  {
    key: 4,
    parameters: "UI Monitoring",
    values: "",
    type: "uiMonitoring",
  },
];

export const SCENARIO_DESIGN_SCRIPT_TABLE_DATASOURCES = [
  {
    key: 1,
    scriptName: <ScenarioDesignScriptDropdown />,
    distribution: <ScenarioDesignInputBox />,
  },
  
];

export const SCENARIO_DESIGN_LOCATION_TABLE_DATASOURCES = [
  {
    key: 1,
    location: <a href="/">Qwertyui</a>,
    locationDistribution: <ScenarioDesignInputBox />,
  },
  {
    key: 2,
    location: <a href="/">ASDFG</a>,
    locationDistribution: <ScenarioDesignInputBox />,
  },
  {
    key: 3,
    location: <a href="/">Asdfghjk</a>,
    locationDistribution: <ScenarioDesignInputBox />,
  },
];

export const SCENARIO_DESIGN_CHANNEL_TABLE_DATASOURCES = [
  {
    key: 1,
    channel: <a href="/">Qwertyui</a>,
    channelDistribution: <ScenarioDesignInputBox />,
  },
  {
    key: 2,
    channel: <a href="/">ASDFG</a>,
    channelDistribution: <ScenarioDesignInputBox />,
  },
  {
    key: 3,
    channel: <a href="/">Asdfghjk</a>,
    channelDistribution: <ScenarioDesignInputBox />,
  },
];

export const BASIC_LOAD_FIELDS = {
  VUSER: "VUSER",
  RAMPUP: "RAMPUP",
  ITERATION: "ITERATION",
  DURATION: "DURATION",
  INITIALDELAY: "INITIALDELAY",
};

/// GRAPH TABLE DATAS
/// GRAPH TABLE DATAS
// export const SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES = (onChange, vuser, rampup, iteration, duration, initialDelay, activeField, setActiveField) => {
//   // DO NOT PUT useState HERE. It is now handled by the props above!
//   return [
//     {
//       key: 1,
//       parameters: "V Users",
//       values: <ScenarioDesignInputBox placeholder="Enter VU Value" onChange={(e) => onChange(e, BASIC_LOAD_FIELDS.VUSER)} value={vuser} />,
//     },
//     {
//       key: 2,
//       parameters: "Ramp up period",
//       values: <ScenarioDesignInputBox placeholder="Enter Ramp Up Value" onChange={(e) => onChange(e, BASIC_LOAD_FIELDS.RAMPUP)} value={rampup} />,
//     },
//     {
//       key: 3,
//       parameters: "Iteration",
//       values: activeField === "iteration" ? (
//         <ScenarioDesignInputBox placeholder="Enter Iteration" onChange={(e) => onChange(e, BASIC_LOAD_FIELDS.ITERATION)} value={iteration} />
//       ) : (
//         <Button type="default" onClick={() => setActiveField("iteration")}>
//           Activate Iteration
//         </Button>
//       ),
//     },
//     {
//       key: 4,
//       parameters: "Duration",
//       values: activeField === "duration" ? (
//         <ScenarioDesignInputBox placeholder="Enter Duration" onChange={(e) => onChange(e, BASIC_LOAD_FIELDS.DURATION)} value={duration} />
//       ) : (
//         <Button type="default" onClick={() => setActiveField("duration")}>
//           Activate Duration
//         </Button>
//       ),
//     },
//     {
//       key: 5,
//       parameters: "Initial Delay",
//       values: <ScenarioDesignInputBox placeholder="Enter Initial Delay" onChange={(e) => onChange(e, BASIC_LOAD_FIELDS.INITIALDELAY)} value={initialDelay} />,
//     },
//   ];
// };
interface BasicCustomDataSource {
  key: number;
  parameters: string;
  values: React.ReactNode; // Kyunki hum elements (Inputs/Buttons) bhej rahe hain
}

// 2. Constants (Inhe file ke upar ya alag file mein rakhein)
// export const BASIC_LOAD_FIELDS = {
//   VUSER: "VUSER",
//   RAMPUP: "RAMPUP",
//   ITERATION: "ITERATION",
//   DURATION: "DURATION",
//   INITIALDELAY: "INITIALDELAY",
// };

// 3. Fixed Typed Function
export const SCENARIO_DESIGN_BASIC_CUSTOM_DETAILS_DATASOURCES = (
  onChange: (e: any, field: string) => void,
  vuser: string | number,
  rampup: string | number,
  iteration: string | number,
  duration: string | number,
  initialDelay: string | number,
  activeField: "iteration" | "duration" | string,
  setActiveField: (field: string) => void
): BasicCustomDataSource[] => {
  
  return [
    {
      key: 1,
      parameters: "V Users",
      values: (
        <ScenarioDesignInputBox 
          placeholder="Enter VU Value" 
          onChange={(e: any) => onChange(e, BASIC_LOAD_FIELDS.VUSER)} 
          value={vuser} 
        />
      ),
    },
    {
      key: 2,
      parameters: "Ramp up period",
      values: (
        <ScenarioDesignInputBox 
          placeholder="Enter Ramp Up Value" 
          onChange={(e: any) => onChange(e, BASIC_LOAD_FIELDS.RAMPUP)} 
          value={rampup} 
        />
      ),
    },
    {
      key: 3,
      parameters: "Iteration",
      values: activeField === "iteration" ? (
        <ScenarioDesignInputBox 
          placeholder="Enter Iteration" 
          onChange={(e: any) => onChange(e, BASIC_LOAD_FIELDS.ITERATION)} 
          value={iteration} 
        />
      ) : (
        <Button 
          type="default" 
          onClick={() => setActiveField("iteration")}
          style={{ width: '100%', borderRadius: '6px' }}
        >
          Activate Iteration
        </Button>
      ),
    },
    {
      key: 4,
      parameters: "Duration",
      values: activeField === "duration" ? (
        <ScenarioDesignInputBox 
          placeholder="Enter Duration" 
          onChange={(e: any) => onChange(e, BASIC_LOAD_FIELDS.DURATION)} 
          value={duration} 
        />
      ) : (
        <Button 
          type="default" 
          onClick={() => setActiveField("duration")}
          style={{ width: '100%', borderRadius: '6px' }}
        >
          Activate Duration
        </Button>
      ),
    },
    {
      key: 5,
      parameters: "Initial Delay",
      values: (
        <ScenarioDesignInputBox 
          placeholder="Enter Initial Delay" 
          onChange={(e: any) => onChange(e, BASIC_LOAD_FIELDS.INITIALDELAY)} 
          value={initialDelay} 
        />
      ),
    },
  ];
};
export const UNIFORM_STRESS_FIELDS = {
  VUSERS: "VUSERS",
  STEPSIZE: "STEPSIZE",
  STEPDURATION: "STEPDURATION",
  STEPRAMPUP: "STEPRAMPUP",
  HOLDTIME: "HOLDTIME",
  STOPSIZE: "STOPSIZE",
  STOPTIME: "STOPTIME",
};
// export const SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES = (onChange, vusers, stepSize, stepDur, stepRampup, holdTime, stopSize, stopTime) => [
//   {
//     key: 1,
//     particulars: "VU",
//     values: <ScenarioDesignInputBox inputType={"number"} placeholder="Enter VU Value" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.VUSERS)} value={vusers} />,
//   },
//   {
//     key: 2,
//     particulars: "Step size",
//     values: <ScenarioDesignInputBox inputType={"number"} placeholder="Enter Step size" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.STEPSIZE)} value={stepSize} />,
//   },
//   {
//     key: 3,
//     particulars: "Step duration",
//     values: <ScenarioDesignInputBox inputType={"number"} placeholder="Enter Step duration" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.STEPDURATION)} value={stepDur} />,
//   },
//   {
//     key: 4,
//     particulars: "Step ramp up",
//     values: <ScenarioDesignInputBox inputType={"number"} placeholder="Enter Step ramp up" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.STEPRAMPUP)} value={stepRampup} />,
//   },
//   {
//     key: 5,
//     particulars: "Hold time",
//     values: <ScenarioDesignInputBox inputType={"number"} placeholder="Enter Hold time" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.HOLDTIME)} value={holdTime} />,
//   },
//   {
//     key: 6,
//     particulars: "Stop Size",
//     values: <ScenarioDesignInputBox placeholder="Enter Stop size" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.STOPSIZE)} value={stopSize} />,
//   },
//   {
//     key: 7,
//     particulars: "Stop time",
//     values: <ScenarioDesignInputBox placeholder="Enter Stop time" onChange={(e) => onChange(e, UNIFORM_STRESS_FIELDS.STOPTIME)} value={stopTime} />,
//   },
// ];

interface UniformStressDataSource {
  key: number;
  particulars: string;
  values: React.ReactNode;
}

// 3. Fixed Typed Function
export const SCENARIO_DESIGN_UNIFORM_CUSTOM_DETAILS_DATASOURCES = (
  onChange: (e: any, field: string) => void,
  vusers: string | number,
  stepSize: string | number,
  stepDur: string | number,
  stepRampup: string | number,
  holdTime: string | number,
  stopSize: string | number,
  stopTime: string | number
): UniformStressDataSource[] => [
  {
    key: 1,
    particulars: "VU",
    values: (
      <ScenarioDesignInputBox 
        inputType="number" 
        placeholder="Enter VU Value" 
        onChange={(e: any) => onChange(e, UNIFORM_STRESS_FIELDS.VUSERS)} 
        value={vusers} 
      />
    ),
  },
  {
    key: 2,
    particulars: "Step size",
    values: (
      <ScenarioDesignInputBox 
        inputType="number" 
        placeholder="Enter Step size" 
        onChange={(e: any) => onChange(e, UNIFORM_STRESS_FIELDS.STEPSIZE)} 
        value={stepSize} 
      />
    ),
  },
  {
    key: 3,
    particulars: "Step duration",
    values: (
      <ScenarioDesignInputBox 
        inputType="number" 
        placeholder="Enter Step duration" 
        onChange={(e: any) => onChange(e, UNIFORM_STRESS_FIELDS.STEPDURATION)} 
        value={stepDur} 
      />
    ),
  },
  {
    key: 4,
    particulars: "Step ramp up",
    values: (
      <ScenarioDesignInputBox 
        inputType="number" 
        placeholder="Enter Step ramp up" 
        onChange={(e: any) => onChange(e, UNIFORM_STRESS_FIELDS.STEPRAMPUP)} 
        value={stepRampup} 
      />
    ),
  },
  {
    key: 5,
    particulars: "Hold time",
    values: (
      <ScenarioDesignInputBox 
        inputType="number" 
        placeholder="Enter Hold time" 
        onChange={(e: any) => onChange(e, UNIFORM_STRESS_FIELDS.HOLDTIME)} 
        value={holdTime} 
      />
    ),
  },
  {
    key: 6,
    particulars: "Stop Size",
    values: (
      <ScenarioDesignInputBox 
        placeholder="Enter Stop size" 
        onChange={(e: any) => onChange(e, UNIFORM_STRESS_FIELDS.STOPSIZE)} 
        value={stopSize} 
      />
    ),
  },
  {
    key: 7,
    particulars: "Stop time",
    values: (
      <ScenarioDesignInputBox 
        placeholder="Enter Stop time" 
        onChange={(e: any) => onChange(e, UNIFORM_STRESS_FIELDS.STOPTIME)} 
        value={stopTime} 
      />
    ),
  },
];


export const SCENARIO_DESIGN_CUSTOM_DETAILS_DATASOURCES = [
  {
    key: 1,
    vUsers: "",
    initialDelay: "",
    rampUp: "",
    stepSize: "",
    rampUpDuration: "",
  },
  
];
