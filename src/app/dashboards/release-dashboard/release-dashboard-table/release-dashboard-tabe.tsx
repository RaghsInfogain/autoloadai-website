// import React from 'react';
// import { Card, Table } from 'antd';
// import type { TableColumnsType } from 'antd';
// import "./release-dashboard-tabe.css";

// interface ReleaseDashboardTableProps {
//     columns: TableColumnsType<any>;
//     dataSource: any[];
//     scroll?: { x?: number | string; y?: number | string };
//     recentTableSpinner?: boolean;
//     onRow?: (record: any) => React.HTMLAttributes<HTMLElement>;
// }

// const ReleaseDashboardTable: React.FC<ReleaseDashboardTableProps> = (props) => {
//     return (
//         <Card className='release-dashboard-table-card' title="Release Summary">
//             <div 
//                 className="table-content"
//                 style={{ "--col-count": props.columns.length } as React.CSSProperties}
//             >          
//                 <Table
//                     className='release-dash-table'
//                     tableLayout='fixed'
//                     onRow={props.onRow}
//                     columns={props.columns}
//                     dataSource={props.dataSource}
//                     scroll={props.scroll}
//                     pagination={false}
//                     loading={props.recentTableSpinner}
//                 />
//             </div>
//         </Card>
//     );
// };

// export default ReleaseDashboardTable;


import React from 'react';
import { Card, Table, ConfigProvider } from 'antd';
import type { TableColumnsType } from 'antd';
import "./release-dashboard-tabe.css";

interface ReleaseDashboardTableProps {
    columns: TableColumnsType<any>;
    dataSource: any[];
    scroll?: { x?: number | string; y?: number | string };
    recentTableSpinner?: boolean;
    onRow?: (record: any) => React.HTMLAttributes<HTMLElement>;
}

const ReleaseDashboardTable: React.FC<ReleaseDashboardTableProps> = (props) => {
    return (
        <Card className='release-dashboard-table-card' title="Release Summary">
            <div 
                className="table-content"
                style={{ "--col-count": props.columns.length } as React.CSSProperties}
            >          
                <Table
                    className='release-dash-table'
                    tableLayout='fixed'
                    onRow={props.onRow}
                    columns={props.columns}
                    dataSource={props.dataSource}
                    scroll={props.scroll}
                    pagination={false}
                    loading={props.recentTableSpinner}
                />
            </div>
        </Card>
    );
};

export default ReleaseDashboardTable;