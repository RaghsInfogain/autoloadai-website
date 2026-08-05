// import axios from 'axios'
// import React, { useEffect, useState } from 'react'
// import { Select } from 'antd'
// import { END_POINTS } from '@/constants/EndPoints'

// const ScenarioDesignLocationDropdown = (props) => {
    
//   const [locationDataName, setLocationDataName] = useState()

//   useEffect (()=>{ 
//     getLocationName()
//   }, [])
//   const getLocationName = () =>{
//     const url = END_POINTS.AVAILABALE_HOST_GET_API
//     const params = {"id": 47}
//     axios.get(url, {params:params}) 
//     .then((res) => {
//         setLocationDataName(res.data);
//     })
//     .catch((res) => {
      
  
//     });
//   }
  
//   return (
//     <div style={{width: "100%"}}>
//         <Select
//       style={{width:"100%"}}
//       value={props.value}
//       placeholder="Select Location"
//       onChange={props.locationChanges}
//       filterOption={(input, option) =>
//         (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
//     }
//       options={locationDataName?.map((row) => ({
//         value: row.id,
//         label: row.domain,
//     }))}
//     />,
//     </div>
//   )
// }

// export default ScenarioDesignLocationDropdown;

`use client`;
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Select } from 'antd';
import { END_POINTS } from '@/constants/EndPoints';

// 1. Interface for API Response data
interface LocationOption {
  id: number | string;
  domain: string;
}

// 2. Props Interface
interface LocationDropdownProps {
  value?: any;
  locationChanges: (value: any) => void;
}

const ScenarioDesignLocationDropdown: React.FC<LocationDropdownProps> = (props) => {
  // Initialize as empty array to avoid .map errors
  const [locationDataName, setLocationDataName] = useState<LocationOption[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    getLocationName();
  }, []);

  const getLocationName = () => {
    setLoading(true);
    const url = END_POINTS.AVAILABALE_HOST_GET_API;
    const params = { "id": 47 };

    // ✅ Axios call ko Promise<any> mein cast kar diya
    (axios.get(url, { params }) as Promise<any>)
      .then((res) => {
        if (Array.isArray(res.data)) {
          setLocationDataName(res.data);
        }
      })
      .catch((err) => {
        console.error("Error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div style={{ width: "100%" }}>
      <Select
        showSearch
        loading={loading}
        style={{ width: "100%" }}
        value={props.value}
        placeholder="Select Location"
        onChange={props.locationChanges}
        optionFilterProp="label"
        filterOption={(input, option) =>
          (option?.label ?? "").toString().toLowerCase().includes(input.toLowerCase())
        }
        // Options mapping
        options={locationDataName.map((row) => ({
          value: row.id,
          label: row.domain,
        }))}
      />
    </div>
  );
};

export default ScenarioDesignLocationDropdown;