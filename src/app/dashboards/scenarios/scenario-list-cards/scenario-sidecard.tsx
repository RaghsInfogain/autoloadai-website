// import React, { useState, useEffect } from 'react';
// import { Input, List, Button, Typography, Tag, Card, Divider } from 'antd';
// import { PlusOutlined, SearchOutlined, HistoryOutlined, CalendarOutlined } from '@ant-design/icons';
// import { useNavigate, useParams } from 'react-router-dom';
// import "./scenario-sidecards.css";
// import moment from 'moment'; // Dates format karne ke liye

// const { Text, Title } = Typography;

// const ScenarioSidebar = ({ apiData }: { apiData: any[] }) => {
//   const navigate = useNavigate();
//   const { id: currentId } = useParams();
//   const [searchText, setSearchText] = useState("");
//   const [filteredData, setFilteredData] = useState<any[]>([]);

//   // Filter logic jab search text change ho
//   useEffect(() => {
//     const filtered = apiData.filter(item =>
//       item.scenarioName.toLowerCase().includes(searchText.toLowerCase()) ||
//       item.id.toString().includes(searchText)
//     );
//     setFilteredData(filtered);
//   }, [searchText, apiData]);

//   return (
//     <div style={{ width: '350px', borderRight: '1px solid #f0f0f0', height: '100vh', display: 'flex', flexDirection: 'column', background: '#fff' }}>
      
//       {/* Header Section */}
//       <div style={{ padding: '16px' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//           <Title level={4} style={{ margin: 0 }}>Scenarios</Title>
//           <Button 
//             type="primary" 
//             shape="circle" 
//             icon={<PlusOutlined />} 
//             onClick={() => navigate('/scenario-design/new')} 
//           />
//         </div>
//         <Input
//           placeholder="Search by name or ID..."
//           prefix={<SearchOutlined />}
//           onChange={(e) => setSearchText(e.target.value)}
//           allowClear
//         />
//       </div>

//       <Divider style={{ margin: 0 }} />

//       {/* List Section */}
//       <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
//         <List
//           dataSource={filteredData}
//           renderItem={(item) => {
//             const isSelected = String(currentId) === String(item.id);
//             return (
//               <List.Item
//                 onClick={() => navigate(`/scenario-design/${item.id}`)}
//                 style={{
//                   padding: '12px',
//                   cursor: 'pointer',
//                   borderRadius: '8px',
//                   marginBottom: '8px',
//                   border: isSelected ? '1px solid #1890ff' : '1px solid transparent',
//                   background: isSelected ? '#e6f7ff' : 'transparent',
//                   display: 'block',
//                   transition: 'all 0.3s'
//                 }}
//               >
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
//                   <Text strong ellipsis style={{ maxWidth: '200px', color: isSelected ? '#1890ff' : '#000' }}>
//                     {item.scenarioName}
//                   </Text>
//                   <Tag color="blue">ID: {item.id}</Tag>
//                 </div>

//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
//                   {/* Last Executed Date */}
//                   <div style={{ display: 'flex', alignItems: 'center', fontSize: '11px', color: '#8c8c8c' }}>
//                     <HistoryOutlined style={{ marginRight: '4px' }} />
//                     Executed: {item.lastExecutedAt ? moment(item.lastExecutedAt).format('DD MMM, HH:mm') : 'Never'}
//                   </div>

//                   {/* Updated Date */}
//                   <div style={{ display: 'flex', alignItems: 'center', fontSize: '11px', color: '#8c8c8c' }}>
//                     <CalendarOutlined style={{ marginRight: '4px' }} />
//                     Updated: {moment(item.updatedAt).fromNow()}
//                   </div>
//                 </div>
//               </List.Item>
//             );
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// import React, { useState, useEffect } from 'react';
// import { Input, List, Button, Typography, Tag, Divider } from 'antd';
// import { PlusOutlined, SearchOutlined, HistoryOutlined, CalendarOutlined } from '@ant-design/icons';
// import { useNavigate, useParams } from 'react-router-dom';
// import moment from 'moment';
// import "./scenario-sidecards.css";

// const { Text, Title } = Typography;

// const ScenarioSidebar = ({ apiData }: { apiData: any[] }) => {
// //   const navigate = useNavigate();
//   const { id: currentId } = useParams();
//   const [searchText, setSearchText] = useState("");
//   const [filteredData, setFilteredData] = useState<any[]>([]);

//   useEffect(() => {
//     const filtered = apiData.filter(item =>
//       item.scenarioName.toLowerCase().includes(searchText.toLowerCase()) ||
//       item.id.toString().includes(searchText)
//     );
//     setFilteredData(filtered);
//   }, [searchText, apiData]);

//   return (
//     <div className="sidebar-container">
//       {/* Header Section */}
//       <div className="sidebar-header">
//         <div className="header-top">
//           <Title level={4} className="sidebar-title">Scenarios</Title>
//           <Button 
//             type="primary" 
//             shape="circle" 
//             icon={<PlusOutlined />} 
//             onClick={() => navigate('/scenario-design/new')} 
//           />
//         </div>
//         <Input
//           placeholder="Search by name or ID..."
//           className="sidebar-search"
//           prefix={<SearchOutlined />}
//           onChange={(e) => setSearchText(e.target.value)}
//           allowClear
//         />
//       </div>

//       <Divider className="sidebar-divider" />

//       {/* List Section */}
//       <div className="sidebar-list-wrapper">
//         <List
//           dataSource={filteredData}
//           renderItem={(item) => {
//             const isSelected = String(currentId) === String(item.id);
//             return (
//               <List.Item
//                 onClick={() => navigate(`/scenario-design/${item.id}`)}
//                 className={`sidebar-item ${isSelected ? 'selected' : ''}`}
//               >
//                 <div className="item-main-row">
//                   <Text strong ellipsis className={`item-name ${isSelected ? 'active-text' : ''}`}>
//                     {item.scenarioName}
//                   </Text>
//                   <Tag className="item-id-tag">ID: {item.id}</Tag>
//                 </div>

//                 <div className="item-meta-info">
//                   <div className="meta-row">
//                     <HistoryOutlined />
//                     <span>Executed: {item.lastExecutedAt ? moment(item.lastExecutedAt).format('DD MMM, HH:mm') : 'Never'}</span>
//                   </div>
//                   <div className="meta-row">
//                     <CalendarOutlined />
//                     <span>Updated: {moment(item.updatedAt).fromNow()}</span>
//                   </div>
//                 </div>
//               </List.Item>
//             );
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// export default ScenarioSidebar;

// import React, { useState, useEffect } from 'react';
// import { Input, List, Button, Typography, Tag, Divider } from 'antd';
// import {
//   PlusOutlined,
//   SearchOutlined,
//   HistoryOutlined,
//   CalendarOutlined
// } from '@ant-design/icons';
// import moment from 'moment';
// import './scenario-sidecards.css';

// const { Text, Title } = Typography;

// // ✅ Proper type
// type Scenario = {
//   id: number | string;
//   scenarioName: string;
//   lastExecutedAt?: string;
//   updatedAt?: string;
//   deleted?: boolean;
// };

// interface SidebarProps {
//   apiData: Scenario[];
//   onSelect: (id: number | string | null) => void;
//   selectedId: number | string | null;
// }

// const ScenarioSidebar: React.FC<SidebarProps> = ({
//   apiData,
//   onSelect,
//   selectedId
// }) => {
//   const [searchText, setSearchText] = useState<string>('');
//   const [filteredData, setFilteredData] = useState<Scenario[]>([]);

//   // ✅ Filter logic safe
//   useEffect(() => {
//     const filtered = apiData.filter((item) =>
//       item?.scenarioName?.toLowerCase().includes(searchText.toLowerCase()) ||
//       String(item?.id).includes(searchText)
//     );

//     setFilteredData(filtered);
//   }, [searchText, apiData]);

//   return (
//     <div className="sidebar-container">
//       {/* Header */}
//       <div className="sidebar-header">
//         <div className="header-top">
//           <Title level={4} className="sidebar-title">
//             Scenarios
//           </Title>

//           <Button
//             type="primary"
//             shape="circle"
//             icon={<PlusOutlined />}
//             onClick={() => onSelect(null)} // ✅ new scenario
//           />
//         </div>

//         <Input
//           placeholder="Search by name or ID..."
//           className="sidebar-search"
//           prefix={<SearchOutlined />}
//           value={searchText}
//           onChange={(e) => setSearchText(e.target.value)}
//           allowClear
//         />
//       </div>

//       <Divider className="sidebar-divider" />

//       {/* List */}
//       <div className="sidebar-list-wrapper">
//         <List
//           dataSource={filteredData}
//           locale={{ emptyText: "No scenarios found" }} // ✅ UX improve
//           renderItem={(item) => {
//             const isSelected = selectedId == item.id;

//             return (
//               <List.Item
//                 onClick={() => onSelect(item.id)}
//                 className={`sidebar-item ${
//                   isSelected ? 'selected' : ''
//                 }`}
//               >
//                 {/* Name + ID */}
//                 <div className="item-main-row">
//                   <Text
//                     strong
//                     ellipsis
//                     className={`item-name ${
//                       isSelected ? 'active-text' : ''
//                     }`}
//                   >
//                     {item.scenarioName}
//                   </Text>

//                   <Tag className="item-id-tag">
//                     ID: {item.id}
//                   </Tag>
//                 </div>

//                 {/* Meta Info */}
//                 <div className="item-meta-info">
//                   <div className="meta-row">
//                     <HistoryOutlined />
//                     <span>
//                       Executed:{' '}
//                       {item?.lastExecutedAt
//                         ? moment(item.lastExecutedAt).format('DD MMM, HH:mm')
//                         : 'Never'}
//                     </span>
//                   </div>

//                   <div className="meta-row">
//                     <CalendarOutlined />
//                     <span>
//                       Updated:{' '}
//                       {item?.updatedAt
//                         ? moment(item.updatedAt).fromNow()
//                         : '-'}
//                     </span>
//                   </div>
//                 </div>
//               </List.Item>
//             );
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// export default ScenarioSidebar;

import React, { useState, useEffect } from 'react';
import { Input, List, Button, Typography, Divider } from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import moment from 'moment';
import './scenario-sidecards.css';

const { Text, Title } = Typography;

type Scenario = {
  id: number | string;
  scenarioName: string;
  lastExecutedAt?: string;
  updatedAt?: string;
  deleted?: boolean;
};

interface SidebarProps {
  apiData: Scenario[];
  onSelect: (id: number | string | null) => void;
  selectedId: number | string | null;
}

const ScenarioSidebar: React.FC<SidebarProps> = ({
  apiData,
  onSelect,
  selectedId
}) => {
  const [searchText, setSearchText] = useState<string>('');
  const [filteredData, setFilteredData] = useState<Scenario[]>([]);

  useEffect(() => {
    // Pehle filter apply hoga name aur ID check karne ke liye
    const filtered = apiData.filter((item) =>
      item?.scenarioName?.toLowerCase().includes(searchText.toLowerCase()) ||
      String(item?.id).includes(searchText)
    );

    // AGAR SEARCH EMPTY HAI: toh sirf top 3 latest items dikhao, warna saare filtered results dikhao
    if (searchText.trim() === '') {
      setFilteredData(filtered.slice(0, 3));
    } else {
      setFilteredData(filtered);
    }
  }, [searchText, apiData]);

  // Unique Color Variants Logic
  const getColorVariant = (id: number | string) => {
    const num = Number(id) || 0;
    if (num % 3 === 1) return 'variant-blue';
    if (num % 3 === 2) return 'variant-gold';
    return 'variant-purple';
  };

  return (
    <div className="sidebar-container">
      {/* Header */}
      <div className="sidebar-header">
        <div className="header-top">
          <Title level={4} className="sidebar-title">Scenarios</Title>
          <Button
            type="primary"
            shape="circle"
            icon={<PlusOutlined />}
            onClick={() => onSelect(null)}
          />
        </div>
        <Input
          placeholder="Search by name or ID..."
          className="sidebar-search"
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
        />
      </div>

      <Divider className="sidebar-divider" />

      {/* List Wrapper without scrollbars */}
      <div className="sidebar-list-wrapper no-scroll">
        <List
          dataSource={filteredData}
          locale={{ emptyText: "No scenarios found" }}
          renderItem={(item) => {
            const isSelected = selectedId == item.id;
            const variantClass = getColorVariant(item.id);

            return (
              <div
                onClick={() => onSelect(item.id)}
                className={`premium-dash-card ${variantClass} ${isSelected ? 'selected' : ''}`}
              >
                {/* Top Row: Icon + Pill Status */}
                <div className="card-top-row">
                  <div className="card-icon-box">
                    <FileTextOutlined className="card-icon" />
                  </div>
                  <span className="card-status-pill">
                    ● ID: {item.id}
                  </span>
                </div>

                {/* Main Content Info */}
                <div className="card-body">
                  <span className="card-label-mini">SCENARIO DETAILS</span>
                  <Text className="card-main-title" ellipsis>
                    {item.scenarioName}
                  </Text>
                </div>

                {/* Execution Dates Row */}
                <div className="card-meta-row">
                  <div className="meta-block">
                    <span className="meta-lbl">Executed:</span>
                    <span className="meta-val">
                      {item?.lastExecutedAt
                        ? moment(item.lastExecutedAt).format('DD MMM, HH:mm')
                        : 'Never'}
                    </span>
                  </div>
                  <div className="meta-block">
                    <span className="meta-lbl">Updated:</span>
                    <span className="meta-val">
                      {item?.updatedAt ? moment(item.updatedAt).fromNow() : '-'}
                    </span>
                  </div>
                </div>

                {/* Bottom Graphic Chart Decorator */}
                <div className="card-chart-graphic">
                  <div className="chart-bar bar-1"></div>
                  <div className="chart-bar bar-2"></div>
                  <div className="chart-bar bar-3"></div>
                  <div className="chart-bar bar-4"></div>
                  <div className="chart-bar bar-5"></div>
                  <div className="chart-bar bar-6"></div>
                  <div className="chart-bar bar-7"></div>
                </div>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
};

export default ScenarioSidebar;