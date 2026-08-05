import { Tag, Space, Button, Tooltip } from 'antd';
import { FileCode2, Eye, Download, Trash2, Play, Layers, File } from 'lucide-react';

export const getColumns = () => [
  {
    title: 'SCRIPT NAME',
    dataIndex: 'name',
    key: 'name',
    render: (text: string, record: any) => (
      <div className="script-cell">
        <div className="script-icon-box">
          <FileCode2 size={16} />
        </div>
        <div className="script-name-info">
          <span className="name-main">{text}</span>
          {/* <span className="version-sub">{record.version}</span> */}
        </div>
      </div>
    ),
  },
  {
    title: 'PROJECT',
    dataIndex: 'projectId',
    key: 'project',
    className: 'text-muted-column',
  },
  {
    title: 'TYPE',
    dataIndex: 'type',
    key: 'type',
    render: (type: string) => <span className="badge-type">{type}</span>,
  },
  {
    title: 'SOURCE',
    dataIndex: 'scriptType',
    key: 'scriptType',
    render: (scriptType: string) => (
      <div style={{display:"flex", gap:10, textAlign:"center"}} className="source-info">
        <File size={14} style={{marginTop:5}}/>
        <span>{scriptType}</span>
      </div>
    ),
  },
{
  title: 'STATUS',
  dataIndex: 'status',
  key: 'status',
  // render: (scriptType: string) => {
  //   // Agar scriptType null ya undefined hai toh default value 'unknown' use hogi
  //   const safeType = scriptType?.toLowerCase() || 'default';
    
  //   return (
  //     <span className={`status-pill ${safeType}`}>
  //       {scriptType || 'N/A'}
  //     </span>
  //   );
  // },
},
//   {
//   title: 'ACTION',
//   key: 'action',
//   align: 'right' as const,
//   width: 200,
//   render: (_, record) => (
//     <div className="action-btn-group">
//       <Tooltip title="View Script">
//         <Button className="act-btn view" icon={<Eye size={14} />} onClick={() => console.log(record)} />
//       </Tooltip>
//       <Tooltip title="Download">
//         <Button className="act-btn download" icon={<Download size={14} />} />
//       </Tooltip>
//       <Tooltip title="Delete">
//         <Button className="act-btn delete" icon={<Trash2 size={14} />} />
//       </Tooltip>
//       <Tooltip title="Run Script">
//         <Button className="act-btn run" icon={<Play size={14} />} />
//       </Tooltip>
//     </div>
//   ),
// },
];