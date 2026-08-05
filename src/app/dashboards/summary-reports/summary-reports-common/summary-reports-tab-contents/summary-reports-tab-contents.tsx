import React from "react";
import "./summary-reports-tab-contents.css";
import { Card, Input,Table } from "antd";
import { GRAPH_TYPE, GraphCard } from "@/app/dashboards/dashboardCommon/graph-card";
// import { GRAPH_TYPE, GraphCard } from "../../common/graph-card/graph-card";

interface SummaryReportTabsContentProps {
  graphRef?: React.RefObject<any>;
  type: string;
  categories?: any[];
  series: any[];
  yAxis?: any;
  width?: number;
  spinner?: boolean;
  xAxisTitle?: string;
  xAxisNameGap?: number;
  gridLeft?: number;
  spinning?: boolean;
  gridRight?: number;
  gridBottom?: number;
  gridTop?: number;
  onChange: (type: string, e: any) => void;
  columns: any[];
  data: any[];
  customXAxisTimeRange?: boolean;
}

function SummaryReportTabsContent(props: SummaryReportTabsContentProps) {
  
  return ( 
    <div className="summary-contents">
      <div className="chart-container">
  
          <GraphCard
           graphRef={props?.graphRef}
           graphId= {props.type}
           className="graph-card" 
           categories={props?.categories} 
           series={props?.series || []}
           type={GRAPH_TYPE.LINE} 
           yAxis= {props.yAxis} 
           xAxisTitle={props.xAxisTitle}
           width={props.width} 
           spinning={props.spinner}
           xAxisNameGap={props?.xAxisNameGap}
           gridLeft={props?.gridLeft} 
           gridRight={props?.gridRight} 
           gridBottom={props?.gridBottom} 
           gridTop={props?.gridTop} 
           customXAxisTimeRange={props.customXAxisTimeRange}
          />
          
      </div>
      <div className="table-container">
        <Card className="table-card" bordered={false}>
          <div className="input-thing">
            <Input onChange={(e)=>props.onChange(props.type,e)} placeholder="Search" />
          </div>

          <div className="table-content"
          style={{ "--col-count": props.columns.length } as any}>
            <Table
            className="summary-report-table"
            columns={props.columns}
              dataSource={props.data}
              pagination={false}
              scroll={{y: "calc(62vh - 300px)"}}
            //   tableLayout="auto"
              loading={props.spinner || false}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}

export default SummaryReportTabsContent;
