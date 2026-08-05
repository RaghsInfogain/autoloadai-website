import React from "react";
import { Tabs } from "antd";
import "./throughput-tabs.css";
import ThroughputTabsContent from "../throughput-tabs-content/throughput-tabs-content";
// import {
//   REPORTS_TABLE_COLUMNS_TYPE_A,
// } from "../../../utilities/constants";
import { PERFORMANCE_REPORT_GRAPH } from "@/constants/graph-utils";
import { REPORTS_TABLE_COLUMNS_TYPE_A } from "@/constants/constant";

interface ThroughputTabsProps {
  onSearchChange: (type: string, e: any) => void;
  throughputHitsPerSecVsThreads: {
    table: any[];
    series: any[];
    yAxis: any;
    categories: any[];
    width: number;
  };
  hitsPerSecVsThreadsSpinner: boolean;
  hitsPerSecVsThreadsRef: React.RefObject<any>;
  throughputTpsVsThreads: {
    table: any[];
    series: any[];
    yAxis: any;
    categories: any[];
    width: number;
  };
  tpsVsThreadsSpinner: boolean;
  tpsVsThreadsRef: React.RefObject<any>;
  throughputHitsVsResponseTime: {
    table: any[];
    series: any[];
    yAxis: any;
    categories: any[];
    width: number;
  };
  hitsVsResponseTimeSpinner: boolean;
  hitsVsResponseTimeRef: React.RefObject<any>;
  throughputHitsVsTps: {
    table: any[];
    series: any[];
    yAxis: any;
    categories: any[];
    width: number;
  };
  hitsVsTpsSpinner: boolean;
  hitsVsTpRef: React.RefObject<any>;
  throughputTpsVsResponseTime: {
    table: any[];
    series: any[];
    yAxis: any;
    categories: any[];
    width: number;
  };
  tpsVsResponseTimeSpinner: boolean;
  tpsVsResponseTimeRef: React.RefObject<any>;
}

function ThroughputTabs(props: ThroughputTabsProps) {
  const onChange = (key: string) => {
    console.log(key); 
  };
  const items = [
    {
      key: "1",
      label: `Hit/Sec vs Vuser`,
      children: (
        <ThroughputTabsContent
        type={PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_VUSER}
          onChange={props.onSearchChange}
          columns={REPORTS_TABLE_COLUMNS_TYPE_A}
          data={props.throughputHitsPerSecVsThreads.table}
          series={props.throughputHitsPerSecVsThreads.series}
          yAxis={props.throughputHitsPerSecVsThreads.yAxis}
          categories={props.throughputHitsPerSecVsThreads.categories}
          spinner={props.hitsPerSecVsThreadsSpinner}
          width={props.throughputHitsPerSecVsThreads.width}
          graphRef={props.hitsPerSecVsThreadsRef}
          gridTop= {45}
          gridLeft= {70}
          gridRight= {70}
          gridBottom= {60}
          xAxisNameGap= {50}
        />
      ),
    },
    {
      key: "2",
      label: `Total Transaction/Sec vs Vuser`,
      children: (
        <ThroughputTabsContent
        type={ PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_VUSER}
        onChange={props.onSearchChange}
                  columns={REPORTS_TABLE_COLUMNS_TYPE_A}
          data={props.throughputTpsVsThreads.table}
          series={props.throughputTpsVsThreads.series}
          yAxis={props.throughputTpsVsThreads.yAxis}
          categories={props.throughputTpsVsThreads.categories}
          spinner={props.tpsVsThreadsSpinner}
          width={props.throughputHitsVsResponseTime.width}
          graphRef={props.tpsVsThreadsRef}
          
          gridTop= {45}
          gridLeft= {70}
          gridRight= {70}
          gridBottom= {60}
          xAxisNameGap= {50}
       />
      ),
    },
    {
      key: "3",
      label: `Hit/Sec vs Avg. Resp. Time`,
      children: (
        <ThroughputTabsContent
        type={PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME}
        onChange={props.onSearchChange}

          columns={REPORTS_TABLE_COLUMNS_TYPE_A}

          
          data={props.throughputHitsVsResponseTime.table}
          series={props.throughputHitsVsResponseTime.series}
          yAxis={props.throughputHitsVsResponseTime.yAxis}
          categories={props.throughputHitsVsResponseTime.categories}
          spinner={props.hitsVsResponseTimeSpinner}
          width={props.throughputHitsVsResponseTime.width}
          graphRef={props.hitsVsResponseTimeRef}

          gridTop= {45}
          gridLeft= {70}
          gridRight= {70}
          gridBottom= {60}
          xAxisNameGap= {50}
       />
      ),
    },
    {
      key: "4",
      label: `Hit/Sec vs Total Transaction`,
      children: (
        <ThroughputTabsContent
        type={PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_TOTAL_TRANSACTION}
          onChange={props.onSearchChange}
          columns={REPORTS_TABLE_COLUMNS_TYPE_A}

          
          data={props.throughputHitsVsTps.table}
          series={props.throughputHitsVsTps.series}
          yAxis={props.throughputHitsVsTps.yAxis}
          categories={props.throughputHitsVsTps.categories}
          spinner={props.hitsVsTpsSpinner}
          width={props.throughputHitsVsTps.width}
          graphRef={props.hitsVsTpRef}

          gridTop= {45}
          gridLeft= {70}
          gridRight= {70}
          gridBottom= {60}
          xAxisNameGap= {50}
 />
      ),
    },
    {
      key: "5",
      label: `Total Transaction/Sec vs Avg. Resp. Time`,
      children: (
        <ThroughputTabsContent
          type={PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME}
          onChange={props.onSearchChange}
          columns={REPORTS_TABLE_COLUMNS_TYPE_A} 
          data={props.throughputTpsVsResponseTime.table}
          series={props.throughputTpsVsResponseTime.series}
          yAxis={props.throughputTpsVsResponseTime.yAxis}
          categories={props.throughputTpsVsResponseTime.categories}
          spinner={props.tpsVsResponseTimeSpinner}
          width={props.throughputTpsVsResponseTime.width}
          graphRef={props.tpsVsResponseTimeRef}
          gridTop= {45}
          gridLeft= {70}
          gridRight= {70}
          gridBottom= {60}
          xAxisNameGap= {50}
          />
      ),
    },
  ];
  return (
    <div className="throughput-tabs-ontabs">
      <Tabs centered defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
  );
}
export default ThroughputTabs;
