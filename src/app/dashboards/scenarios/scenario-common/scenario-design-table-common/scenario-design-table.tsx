// import { Button, Card, Table } from 'antd';
// import React from 'react'
// import './scenrio-design-table.css';
// import { PlusCircleOutlined } from '@ant-design/icons';

// const ScenarioDesignContentCard = (props) => {
//   return (
//     <Card className="scenario-design-card-content" bordered={false}>
//           <div className="scenrio-design-table-container"
//         style={{ "--col-count": props.columns.length }}>
//             <Table
//               className={props.className}
//               dataSource={props.dataSource}
//               columns={props.columns}
//               // pagination={{defaultPageSize: 5, position: ["bottomCenter"]}}
//               scroll={props.scroll}
//               pagination={false}
//               tableLayout="auto"
//               loading = {props.sppiner || false}
//             />
//           </div>
//           {/* {!props.buttonEnabled && <Button
//               onClick={ props.onClick}
//               type={"primary"}
//               className="scenario-add-button"
//               icon={<PlusCircleOutlined/>}
//               > Add Parameter</Button>} */}
//         </Card>
//   )
// }

// export default ScenarioDesignContentCard;

import { Button, Card, Table } from 'antd';
import React from 'react';
import type { ColumnsType } from 'antd/es/table';
import { PlusCircleOutlined } from '@ant-design/icons';
import './scenrio-design-table.css';

// 1. Props ke liye Interface define karo
interface ScenarioDesignContentCardProps {
  columns: ColumnsType<any>;
  dataSource: any[];
  className?: string;
  scroll?: { x?: number | string; y?: number | string };
  sppiner?: boolean; // Spinner spelling as per your original code
  buttonEnabled?: boolean;
  onClick?: () => void;
  title?: React.ReactNode; // Extra: Agar card ko title dena ho
}

const ScenarioDesignContentCard: React.FC<ScenarioDesignContentCardProps> = (props) => {
  const {
    columns,
    dataSource,
    className,
    scroll,
    sppiner = false,
    buttonEnabled = false,
    onClick
  } = props;

  return (
    <Card 
      className="scenario-design-card-content" 
      variant="borderless"
      // Card ko thoda modern look dene ke liye bodyStyle (AntD v4 style)
     styles={{ body: { padding: 0 } }}
    >
      <div 
        className="scenrio-design-table-container"
        style={{ "--col-count": columns.length } as React.CSSProperties}
      >
        <Table
          className={className}
          dataSource={dataSource}
          columns={columns}
          scroll={scroll}
          pagination={false}
          tableLayout="auto"
          loading={sppiner}
          // Row key handle karna zaroori hai table performance ke liye
          rowKey={(record) => record.key || Math.random()}
        />
      </div>

      {/* Button logic if needed in future */}
      {!buttonEnabled && onClick && (
        <Button
          onClick={onClick}
          type="primary"
          className="scenario-add-button"
          icon={<PlusCircleOutlined />}
          style={{ marginTop: '16px' }}
        > 
          Add Parameter
        </Button>
      )}
    </Card>
  );
};

export default ScenarioDesignContentCard;