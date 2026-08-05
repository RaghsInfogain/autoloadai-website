// import { Checkbox, Select } from 'antd'
// import React from 'react'



// const ScenarioDesignSelectDropdown = (props) => {

//   return (
//     <div>
//       <Select
//         style={{ width: "100%" }}
//         value={props.value}
//         placeholder="Select Value"
//         optionFilterProp="children"
//         onChange={props.onChange}
//         // onSearch={onSearch}
//         filterOption={(input, option) =>
//           (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
//         }
//         options={[
//           {
//             value: 'continue',
//             label: 'Continue',
//           },
//           {
//             value: 'startnextloop',
//             label: 'Start Next Thread Loop',
//           },
//           {
//             value: 'stopthread',
//             label: 'Stop Thread',
//           },
//           {
//             value: 'stoptest',
//             label: 'Stop Test',
//           },
//           {
//             value: 'stoptestnow',
//             label: 'Stop Test Now',
//           },
//         ]}
//       />
//     </div>
//   )
// }

// export default ScenarioDesignSelectDropdown

// export const GeneralSettingCashingScenarioDesign = (props) => {
//   const options=[
//     {
//       value: 'clearEachIteration',
//       label: 'Clear cache each iteration?',
//     },
//     {
//       value: 'CacheManager.controlledByThread',
//       label: 'Use Thread Group configuration to controll cache clearing',
//     },
//     {
//       value: 'useExpires',
//       label: 'Use Cache-Control/Expires headers when processing GET requests',
//     },
//   ]
//   return (
//     <div>
//       {/* <Select
//         style={{ width: "100%" }}
//         value={props.value}
//         placeholder="Select Value"
//         optionFilterProp="children"
//         onChange={props.onCashingChange}
//         // onSearch={onSearch}
//         filterOption={(input, option) =>
//           (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
//         }
//         options={[
//           {
//             value: '1',
//             label: 'Caching1',
//           },
//           {
//             value: '2',
//             label: 'Caching2',
//           },
//           {
//             value: '3',
//             label: 'Caching3',
//           },
//         ]}
//       /> */}
     
//       <Checkbox.Group options={options} value={props.value} onChange={props.onCashingChange} />
//     </div>
//   )

// }

// export const ScenarioDesignChannel = (props) => {
//   return (
//     <div>
//       <Select
//         style={{ width: "100%" }}
//         value={props.value}
//         placeholder="Select Value"
//         optionFilterProp="children"
//         onChange={props.onChannelChange}
//         // onSearch={onSearch}
//         filterOption={(input, option) =>
//           (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
//         }
//         options={[
//           {
//             value: 'Chrome',
//             label: 'Chrome',
//           },
//           {
//             value: 'FireFox',
//             label: 'FireFox',
//           },
          
//         ]}
//       />
//     </div>
//   )

// }

import { Checkbox, Select } from 'antd';
import React from 'react';
import './scenario-common.css';

// --- Interfaces ---

interface DropdownProps {
  value?: any;
  onChange?: (value: any) => void;
}

interface CachingProps {
  value?: any[]; // Checkbox group usually takes an array
  onCashingChange?: (checkedValues: any[]) => void;
}

interface ChannelProps {
  value?: any;
  onChannelChange?: (value: any) => void;
}

// --- Components ---

// 1. Error Handling Dropdown
export const ScenarioDesignSelectDropdown: React.FC<DropdownProps> = (props) => {
  return (
    <div style={{ width: "100%" }}>
      <Select
      className='error-handle-select'
        style={{ width: "100%" }}
        value={props.value}
        placeholder="Select Error Handling"
        optionFilterProp="label"
        onChange={props.onChange}
        showSearch
        filterOption={(input, option) =>
          (option?.label ?? "").toString().toLowerCase().includes(input.toLowerCase())
        }
        options={[
          { value: 'continue', label: 'Continue' },
          { value: 'startnextloop', label: 'Start Next Thread Loop' },
          { value: 'stopthread', label: 'Stop Thread' },
          { value: 'stoptest', label: 'Stop Test' },
          { value: 'stoptestnow', label: 'Stop Test Now' },
        ]}
      />
    </div>
  );
};

// 2. Caching Checkbox Group
export const GeneralSettingCashingScenarioDesign: React.FC<CachingProps> = (props) => {
  const options = [
    { value: 'clearEachIteration', label: 'Clear cache each iteration?' },
    { value: 'CacheManager.controlledByThread', label: 'Use Thread Group configuration' },
    { value: 'useExpires', label: 'Use Cache-Control/Expires headers' },
  ];

  return (
    <div className="caching-checkbox-wrapper">
      <Checkbox.Group 
      className='caching-checkbox-group'
        options={options} 
        value={props.value} 
        onChange={props.onCashingChange} 
        style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
      />
    </div>
  );
};

// 3. Channel Selection Dropdown
export const ScenarioDesignChannel: React.FC<ChannelProps> = (props) => {
  return (
    <div style={{ width: "100%" }}>
      <Select
        style={{ width: "100%" }}
        value={props.value}
        placeholder="Select Channel"
        optionFilterProp="label"
        onChange={props.onChannelChange}
        showSearch
        filterOption={(input, option) =>
          (option?.label ?? "").toString().toLowerCase().includes(input.toLowerCase())
        }
        options={[
          { value: 'Chrome', label: 'Chrome' },
          { value: 'FireFox', label: 'Firefox' },
          { value: 'Safari', label: 'Safari' },
          { value: 'Edge', label: 'Edge' },
        ]}
      />
    </div>
  );
};

export default ScenarioDesignSelectDropdown;