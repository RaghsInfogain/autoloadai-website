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

"use client";
import React, { useEffect, useState } from 'react';
import { Select } from 'antd';
import { getAllocatedProjects, getProjectId } from '@/lib/auth';
import "./project-selector.css";

interface ProjectSelectorProps {
  onProjectChange: (id: number) => void;
}

const ProjectSelector = ({ onProjectChange }: ProjectSelectorProps) => {

  const [programs, setPrograms] = useState<any[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<number | undefined>();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {

    const allocatedProjects = getAllocatedProjects() || [];
    const grouped: any[] = [];

    allocatedProjects.forEach((row: any) => {
      const idx = grouped.findIndex(p => p.programId === row.programId);

      if (idx > -1) {
        grouped[idx].projects.push(row);
      } 
      else {
        grouped.push({
          programId: row.programId,
          programName: row.programName,
          projects: [{ ...row }]
        });
      }
    });

    setPrograms(grouped);

    const id = getProjectId();
    if (id) setSelectedProjectId(parseInt(id));

    setMounted(true);

  }, []);

  if (!mounted) return null;

  return (
    <Select
      showSearch
      className="project-selector-dropdown"
      value={selectedProjectId}
      placeholder="Switch Project"
      optionFilterProp="label"
      style={{ width: 240 }}

      onChange={(val:number) => {
        localStorage.setItem("projectId", val.toString()); // important
        setSelectedProjectId(val);
        onProjectChange(val); // parent handle करेगा router.refresh
      }}

      options={programs.map((prog) => ({
        label: (
          <span className="text-[var(--db-accent)] font-bold text-[10px] uppercase tracking-wider">
            {prog.programName}
          </span>
        ),
        options: prog.projects.map((proj: any) => ({
          label: proj.projectName,
          value: proj.projectId,
        })),
      }))}

    />
  );
};

export default ProjectSelector;