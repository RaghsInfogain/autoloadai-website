// 'use client'

// import { Table } from 'antd';
// import './script.css'; // Apni CSS file import karo
// import { getColumns } from '@/constants/TableColumns';
// import { useEffect, useState } from 'react';
// import { END_POINTS } from '@/constants/EndPoints';
// import { getProjectId } from '@/lib/auth';
// import axios from 'axios';

// export default function ScriptsDashboard() {
//   const [recentScript, setRecentScript] = useState<any[]>([]);
//   const [recentScriptSpinner, setRecentScriptSpinner] = useState(false);
//   const [scriptTableBack, setScriptTableBAck] = useState<any[]>([]);
//   const columns = getColumns();


//   useEffect(() => {
//     getRecentScript()
//   }, []);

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

//   return (
//     <div className="table-wrapper-dark">
//       <Table
//       scroll={{ y: 400 }}
//       loading={recentScriptSpinner}
//       dataSource={recentScript}
//         columns={columns}  
//         pagination={false} // Image mein pagination nahi thi
//         className="antd-custom-table"
//         // rowKey={(record) => record.scriptId || record.id || Math.random()}
//       />
//     </div>
//   );
// }

"use client";

import RecentScript from "./script";
import ScriptsDashboards from "./script";

export default function ScriptsDashboard() {
  return (
    <div>
      {/* <h2>Scripts Dashboard</h2> */}
     <RecentScript />
    </div>
  );
}