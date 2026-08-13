// "use client";
// import React, { useEffect, useState } from 'react';
// import { Select } from 'antd';
// import { getAllocatedProjects, getProjectId } from '@/lib/auth';
// import "./project-selector.css";

// interface ProjectSelectorProps {
//   onProjectChange: (id: number) => void;
// }

// const ProjectSelector = ({ onProjectChange }: ProjectSelectorProps) => {
//   const [programs, setPrograms] = useState<any[]>([]);
//   const [selectedProjectId, setSelectedProjectId] = useState<number>();
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//   setMounted(true);

//   const allocatedProjects = getAllocatedProjects() || [];
//   const grouped: any[] = [];

//   allocatedProjects.forEach((row: any) => {
//     const idx = grouped.findIndex(p => p.programId === row.programId);

//     if (idx > -1) {
//       grouped[idx].projects.push(row);
//     } else {
//       grouped.push({
//         programId: row.programId,
//         programName: row.programName,
//         projects: [{ ...row }]
//       });
//     }
//   });

//   setPrograms(grouped);

//   const id = getProjectId();
//   if (id) setSelectedProjectId(parseInt(id));

// }, []);
//   if (!mounted) return null;

//   return (
//    <Select
//   showSearch
//   className="project-selector-dropdown"
//   value={selectedProjectId}
//   placeholder="Switch Project"
//   optionFilterProp="label"
//   onChange={(val) => {
//     setSelectedProjectId(val);
//     onProjectChange(val);
//   }}
//   style={{ width: 240 }}
//   options={programs.map((prog) => ({
//     label: (
//       <span className="text-[var(--db-accent)] font-bold text-[10px] uppercase tracking-wider">
//         {prog.programName}
//       </span>
//     ),
//     options: prog.projects.map((proj: any) => ({
//       label: proj.projectName,
//       value: proj.projectId,
//     })),
//   }))}
// />
//   );
// };

// export default ProjectSelector;

// "use client";
// import React, { useEffect, useState } from 'react';
// import { Select } from 'antd';
// import { getAllocatedProjects, getProjectId } from '@/lib/auth';
// import "./project-selector.css";

// interface ProjectSelectorProps {
//   onProjectChange: (id: number) => void;
// }

// const ProjectSelector = ({ onProjectChange }: ProjectSelectorProps) => {

//   const [programs, setPrograms] = useState<any[]>([]);
//   const [selectedProjectId, setSelectedProjectId] = useState<number | undefined>();
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {

//     const allocatedProjects = getAllocatedProjects() || [];
//     const grouped: any[] = [];

//     allocatedProjects.forEach((row: any) => {
//       const idx = grouped.findIndex(p => p.programId === row.programId);

//       if (idx > -1) {
//         grouped[idx].projects.push(row);
//       } 
//       else {
//         grouped.push({
//           programId: row.programId,
//           programName: row.programName,
//           projects: [{ ...row }]
//         });
//       }
//     });

//     setPrograms(grouped);

//     const id = getProjectId();
//     if (id) setSelectedProjectId(parseInt(id));

//     setMounted(true);

//   }, []);

//   if (!mounted) return null;

//   return (
//     <Select
//       showSearch
//       className="project-selector-dropdown"
//       value={selectedProjectId}
//       placeholder="Switch Project"
//       optionFilterProp="label"
//       style={{ width: 240 }}

//       onChange={(val:number) => {
//         localStorage.setItem("projectId", val.toString()); // important
//         setSelectedProjectId(val);
//         onProjectChange(val); // parent handle करेगा router.refresh
//       }}

//       options={programs.map((prog) => ({
//         label: (
//           <span className="text-[var(--db-accent)] font-bold text-[10px] uppercase tracking-wider">
//             {prog.programName}
//           </span>
//         ),
//         options: prog.projects.map((proj: any) => ({
//           label: proj.projectName,
//           value: proj.projectId,
//         })),
//       }))}

//     />
//   );
// };

// export default ProjectSelector;

"use client";
import React, { useEffect, useState } from 'react';
import { Select, message } from 'antd';
import axios from 'axios';
import { 
  getAllocatedProjects, 
  getProjectId, 
  getAccountId, 
  getCurrentUser, 
  setProjectId 
} from '@/lib/auth';
import "./project-selector.css";
import { END_POINTS } from '@/constants/EndPoints';
import { ROLES } from '@/lib/role-config';

interface ProjectSelectorProps {
  onProjectChange: (id: number) => void;
}

const ProjectSelector = ({ onProjectChange }: ProjectSelectorProps) => {
  const [programs, setPrograms] = useState<any[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<number | undefined>();
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = getCurrentUser();
    const role = user?.role;
    const accountId = getAccountId();

    // 🎯 IF ROLE IS accountAdmin -> API SE PROJECTS NIKALENGE
    // 🎯 Enum / Config Constant se compare karein:
if (role === ROLES.ACCOUNT_ADMIN) {
  if (accountId) {
    fetchAccountProgramsAndProjects(accountId);
  } else {
    message.error("Account ID missing for accountAdmin");
  }
} else {
  loadProjectsFromLocalhost();
}

    // Default Selected Project ID LocalStorage se read karke state me set karo
    const currentId = getProjectId();
    if (currentId) {
      setSelectedProjectId(parseInt(currentId, 10));
    }

    setMounted(true);
  }, []);

  // -----------------------------------------------------------------
  // 1. API HIT (FOR accountAdmin ROLE)
  // API URL: END_POINTS.ACCOUNT_MANAGER_PROGRAMS_GET_API / {accountId}
  // -----------------------------------------------------------------
  const fetchAccountProgramsAndProjects = async (accId: string | number) => {
    setLoading(true);
    try {
      const response = await axios.get(`${END_POINTS.ACCOUNT_MANAGER_PROGRAMS_GET_API}/${accId}`);
      
      // Response JSON Format: { data: [ { id, name, projects: [ { id, name } ] } ] }
      const apiPrograms = response.data?.data || [];

      // Dropdown UI Map Structure
      const formattedPrograms = apiPrograms.map((prog: any) => ({
        programId: prog.id,
        programName: prog.name,
        projects: (prog.projects || []).map((proj: any) => ({
          projectId: proj.id,
          projectName: proj.name,
        }))
      }));

      setPrograms(formattedPrograms);

      // Agar localStorage me pehle se koi projectId set nahi hai, toh API ka pehla Project auto-select kar do
      const existingProjectId = getProjectId();
      if (!existingProjectId) {
        for (const prog of formattedPrograms) {
          if (prog.projects && prog.projects.length > 0) {
            const firstProjId = prog.projects[0].projectId;
            handleProjectSelect(firstProjId);
            break;
          }
        }
      }

    } catch (error) {
      console.error("Failed to fetch programs for accountAdmin:", error);
      message.error("Projects load nahi ho paye");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------------------------------------
  // 2. LOCALSTORAGE READ (FOR OTHER ROLES) - Aapka Original Logic
  // -----------------------------------------------------------------
  const loadProjectsFromLocalhost = () => {
    const allocatedProjects = getAllocatedProjects() || [];
    const grouped: any[] = [];

    allocatedProjects.forEach((row: any) => {
      const idx = grouped.findIndex((p) => p.programId === row.programId);

      if (idx > -1) {
        grouped[idx].projects.push(row);
      } else {
        grouped.push({
          programId: row.programId,
          programName: row.programName,
          projects: [{ ...row }],
        });
      }
    });

    setPrograms(grouped);
  };

  // -----------------------------------------------------------------
  // 3. SELECTION CHANGE HANDLER
  // -----------------------------------------------------------------
  const handleProjectSelect = (val: number) => {
    // 🎯 LocalStorage aur currentUser JSON object me ID Sync karega:
    setProjectId(val); 
    setSelectedProjectId(val);
    
    // Parent Dashboard callback
    onProjectChange(val); 
  };

  if (!mounted) return null;

  return (
    <Select
      showSearch
      className="project-selector-dropdown"
      value={selectedProjectId}
      placeholder="Switch Project"
      optionFilterProp="label"
      style={{ width: 240 }}
      loading={loading}
      onChange={handleProjectSelect}
      options={programs.map((prog) => ({
        label: (
          <span className="text-[var(--db-accent)] font-bold text-[10px] uppercase tracking-wider">
            {prog.programName}
          </span>
        ),
        options: (prog.projects || []).map((proj: any) => ({
          label: proj.projectName,
          value: proj.projectId,
        })),
      }))}
    />
  );
};

export default ProjectSelector;