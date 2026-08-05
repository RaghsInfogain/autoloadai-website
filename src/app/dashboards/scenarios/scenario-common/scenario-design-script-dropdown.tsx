// import React, { useEffect, useState } from 'react'
// import axios from 'axios';
// import { Button, Modal, Select} from 'antd';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getProjectId } from '@/lib/auth';

// const ScenarioDesignScriptDropdown = (props) => {
//     const [scenarioDesignScript, setScenarioDesignScript] = useState([]);
//     // const [name, setName] = useState();

//     useEffect(() => {
//         getScenarioDesignScript()
//     }, [])
//     const getScenarioDesignScript = () => {
//         const url = END_POINTS.ALL_SCRIPT_API
//         const projectId = getProjectId()
//         const params = { projectId: projectId };
//         axios
//             .get(url, { params: params })
//             .then((res) => {
//                 setScenarioDesignScript(res.data);
//             })
//             .catch((res) => {

//             });
//     }
    
//     return (
//         <div style={{width:"100%"}}>
//             <Select
//                 style={{width:"100%"}}
//                 // showSearch
//                 value={props.value}
//                 placeholder="Select Value"
//                 optionFilterProp="children"
//                 onChange={props.onNameChange}
//                 // onSearch={onSearch}
//                 filterOption={(input, option) =>
//                     (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
//                 }
//                 options={scenarioDesignScript.map((row) => ({
//                     value: row.id,
//                     label: row.name,
//                 }))}
            
//             />
//         </div>
//     )
// }

// export default ScenarioDesignScriptDropdown

`use client`;
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Select } from 'antd';
import { END_POINTS } from '@/constants/EndPoints';
import { getProjectId } from '@/lib/auth';
import './scenario-common.css';

// 1. Script Data ka Interface
interface ScriptOption {
  id: number | string;
  name: string;
}

// 2. Props ka Interface
interface ScriptDropdownProps {
  value?: any;
  onNameChange?: (value: any) => void; // '?' lagane se ye optional ho gaya
}

const ScenarioDesignScriptDropdown: React.FC<ScriptDropdownProps> = (props) => {
  // Initial state empty array rakha hai taaki .map crash na ho
  const [scenarioDesignScript, setScenarioDesignScript] = useState<ScriptOption[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    getScenarioDesignScript();
  }, []);

  const getScenarioDesignScript = async () => {
    const projectId = getProjectId();
    
    // Check agar projectId nahi hai toh API call na karein
    if (!projectId) {
      console.warn("Project ID not found");
      return;
    }

    setLoading(true);
    const url = END_POINTS.ALL_SCRIPT_API;
    const params = { projectId: projectId };

    try {
      // Axios ko type bata diya <ScriptOption[]>
      const res = await axios.get<ScriptOption[]>(url, { params });
      
      if (Array.isArray(res.data)) {
        setScenarioDesignScript(res.data);
      } else {
        setScenarioDesignScript([]);
      }
    } catch (err) {
      console.error("Error fetching scripts:", err);
      setScenarioDesignScript([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: "100%" }}>
      <Select
      className="scenario-script-select"
        showSearch
        loading={loading}
        style={{ width: "100%" }}
        value={props.value}
        placeholder="Select Script"
        optionFilterProp="label"
        onChange={props.onNameChange}
        // Search logic ko bulletproof banaya
        filterOption={(input, option) =>
          (option?.label ?? "").toString().toLowerCase().includes(input.toLowerCase())
        }
        // Map options safely
        options={scenarioDesignScript.map((row) => ({
          value: row.id,
          label: row.name,
        }))}
      />
    </div>
  );
};

export default ScenarioDesignScriptDropdown;