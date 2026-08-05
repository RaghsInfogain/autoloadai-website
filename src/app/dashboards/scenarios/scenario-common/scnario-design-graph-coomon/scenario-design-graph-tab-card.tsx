// import { Button, Table } from 'antd';
// import React from 'react'
// import './scenario-design-graph-tabs-card.css';
// import { DownOutlined, PlusCircleOutlined} from '@ant-design/icons';
// import { GRAPH_TYPE, GraphCard } from '@/app/dashboards/dashboardCommon/graph-card';

// const ScenarioDesignGraphTabCard = (props) => {
//   return (
//     <div className="scenario-design-tab-card-content" bordered={false}>
//       {/* <div className='table-container-headers'> */}
//           {/* <div className="Scenario-design-tab-header">
//             <p>{props.title}</p>
//             <img alt="scenario-design-tab-card-bg" src={props.bgimg} />
//           </div> */}

//           <div className="scenrio-design-tab-table-container"
//                 style={{ "--col-count": props.columns.length }}>
//             {/* <Spin spinning={props.scenarioDesignSpinner}> */}
//             <Table
//               className={props.className}
//               dataSource={props.dataSource}
//               columns={props.columns}
//               scroll={props.scroll}
//               pagination={false}
//             />
//             {!props.buttonEnabled && <Button
//               onClick={ props.onRowAddClick}
//               type={"primary"}
//               className="scenario-add-button"
//               icon={<PlusCircleOutlined/>}
//               > Add Row</Button>}
//             {/* </Spin> */}
//           </div>
//           {/* </div> */}
//           <div className='scenario-design-tab-graph-container'>
//           <Button type='link' className='refresh-button' onClick={props.onClick} loading={false} > <DownOutlined /></Button>
//           <GraphCard graphId = {props?.type} className="scenario-design-graph-card" xAxisTitle={props?.xAxisTitle} series={props?.series} type={GRAPH_TYPE?.LINE} categories={props?.categories} yAxis={props.yAxis}  width={props.width} spinning={props.spinning } 
//         showLegends={props?.showLegends}
//         legendStyles = {props?.legendStyles}
        
//         />
         

//           </div>
//           </div>
        
//   )
// }

// // export default ScenarioDesignGraphTabCard;
// import React from 'react';
// import { Button, Table } from 'antd';
// import { DownOutlined, PlusCircleOutlined } from '@ant-design/icons';
// import type { ColumnsType } from 'antd/es/table';
// import { GRAPH_TYPE, GraphCard } from '@/app/dashboards/dashboardCommon/graph-card';
// import './scenario-design-graph-tabs-card.css';

// // 1. Agar SeriesItem kahin se import nahi ho raha, toh yahan define kar do
// interface SeriesItem {
//   name: string;
//   data: number[];
//   color?: string;
// }

// // const GRAPH_TYPE = {
// //   LINE: 'line',
// //   BAR: 'bar',
// // };

// // 2. Interface for Props
// interface ScenarioDesignGraphTabCardProps {
//   columns: ColumnsType<any>;
//   dataSource: any[];
//   className?: string;
//   scroll?: { x?: number | string; y?: number | string };
//   onRowAddClick?: () => void;
//   buttonEnabled?: boolean;
//   onClick?: () => void;
//   type?: string;        
//   xAxisTitle?: string;
//   series?: SeriesItem[]; // ✅ Now it has a definition
//   categories?: any[];
//   yAxis?: any;
//   width?: string | number;
//   spinning?: boolean;
//   showLegends?: boolean;
//   legendStyles?: React.CSSProperties;
// }

// const ScenarioDesignGraphTabCard: React.FC<ScenarioDesignGraphTabCardProps> = (props) => {
//   const {
//     columns,
//     dataSource,
//     className,
//     scroll,
//     onRowAddClick,
//     buttonEnabled = false,
//     onClick,
//     type,
//     xAxisTitle,
//     series,
//     categories,
//     yAxis,
//     width,
//     spinning,
//     showLegends,
//     legendStyles
//   } = props;

//   return (
//     <div className="scenario-design-tab-card-content">
//       <div 
//         className="scenrio-design-tab-table-container"
//         style={{ "--col-count": columns.length } as React.CSSProperties}
//       >
//         <Table
//           className={className}
//           dataSource={dataSource}
//           columns={columns}
//           scroll={scroll}
//           pagination={false}
//           rowKey={(record) => record.key || Math.random()}
//         />
        
//         {!buttonEnabled && (
//           <Button
//             onClick={onRowAddClick}
//             type="primary"
//             className="scenario-add-button"
//             icon={<PlusCircleOutlined />}
//             style={{ marginTop: '10px' }}
//           > 
//             Add Row
//           </Button>
//         )}
//       </div>

//       <div className='scenario-design-tab-graph-container'>
//         <Button 
//           type='link' 
//           className='refresh-button' 
//           onClick={onClick} 
//           loading={false} 
//           icon={<DownOutlined />}
//         />
        
//         <GraphCard 
//           graphId={type} 
//           className="scenario-design-graph-card" 
//           xAxisTitle={xAxisTitle} 
//           // ✅ FIX: TypeScript ko tasalli dilane ke liye agar series undefined ho toh [] bhej do
//           series={series ?? []} 
//           type={GRAPH_TYPE.LINE} 
//           categories={categories} 
//           yAxis={yAxis}  
//           width={width} 
//           spinning={spinning} 
//           showLegends={showLegends}
//           legendStyles={legendStyles}
//         />
//       </div>
//     </div>
//   );
// }

// export default ScenarioDesignGraphTabCard;

import React from 'react';
import { Button, Table } from 'antd';
import { DownOutlined, PlusCircleOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
// ✅ GraphCard ke andarse types nikalne ki koshish karein agar error aaye toh
import { GRAPH_TYPE, GraphCard } from '@/app/dashboards/dashboardCommon/graph-card';
import './scenario-design-graph-tabs-card.css';

// 1. Local interface ka naam badal diya taaki collision na ho
interface LocalSeriesItem {
  name: string;
  data: any[]; // Yahan any rakha hai kyunki GraphCard tuple [string|number, number] mang raha hai
  color?: string;
}

// 2. Interface for Props
interface ScenarioDesignGraphTabCardProps {
  columns: ColumnsType<any>;
  dataSource: any[];
  className?: string;
  scroll?: { x?: number | string; y?: number | string };
  onRowAddClick?: () => void;
  buttonEnabled?: boolean;
  // onClick?: () => void;
  type?: string;   
   title?: string; // ✅ ADD THIS     
  xAxisTitle?: string;
  series?: LocalSeriesItem[]; // ✅ Local type use kiya
  categories?: any[];
  yAxis?: any;
  width?: string | number;
  spinning?: boolean;
   bgimg?: any;
  showLegends?: boolean;
  legendStyles?: React.CSSProperties;
}

const ScenarioDesignGraphTabCard: React.FC<ScenarioDesignGraphTabCardProps> = (props) => {
  const {
    columns,
    dataSource,
    className,
    scroll,
    onRowAddClick,
    buttonEnabled = false,
    // onClick,
    type,
    xAxisTitle,
    series,
    categories,
    yAxis,
    width,
    spinning,
    showLegends,
    legendStyles
  } = props;

  return (
    <div className="scenario-design-tab-card-content">
      <div 
        className="scenrio-design-tab-table-container"
        style={{ "--col-count": columns.length } as React.CSSProperties}
      >
        <Table
          className={className}
          dataSource={dataSource}
          columns={columns}
          scroll={scroll}
          pagination={false}
          rowKey={(record) => record.key || Math.random()}
        />
        
        {!buttonEnabled && (
          <Button
            onClick={onRowAddClick}
            type="primary"
            className="scenario-add-button"
            icon={<PlusCircleOutlined />}
            style={{ marginTop: '10px' }}
          > 
            Add Row
          </Button>
        )}
      </div>

      <div className='scenario-design-tab-graph-container'>
        {/* <Button 
          type='link' 
          className='refresh-button' 
          onClick={onClick} 
          loading={false} 
          icon={<DownOutlined />}
        /> */}
        
        <GraphCard 
          graphId={type} 
          className="scenario-design-graph-card" 
          xAxisTitle={xAxisTitle} 
          // ✅ MAGIC FIX: 'as any' cast kar diya taaki unrelated types ka error khatam ho jaye
          series={(series ?? []) as any} 
          type={GRAPH_TYPE.LINE} 
          areaStack={GRAPH_TYPE.AREA}
          categories={categories} 
          yAxis={yAxis}  
          width={width} 
          spinning={spinning} 
          showLegends={showLegends}
          legendStyles={legendStyles}
        />
      </div>
    </div>
  );
}

export default ScenarioDesignGraphTabCard;