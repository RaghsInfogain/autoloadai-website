// import React from "react";
// import { Tabs } from "antd";
// import "./throughput-tabs.css";
// // import ThroughputTabsContent from "../throughput-tabs-content/throughput-tabs-content";
// // import {
// //   REPORTS_TABLE_COLUMNS_TYPE_A,
// // } from "../../../utilities/constants";
// import { PERFORMANCE_REPORT_GRAPH } from "@/constants/graph-utils";
// import { REPORTS_TABLE_COLUMNS_TYPE_A, REPORTS_TABLE_COLUMNS_TYPE_B} from "@/constants/constant";
// import SummaryReportTabsContent from "../summary-reports-tab-contents/summary-reports-tab-contents";

// interface SummaryReportsChartData {
//   table: any[];
//   series: any[];
//   yAxis: any;
//   categories: any[];
//   width: number;
// }

// interface SummaryReportsTabsProps {
//   onSearchChange: (type: string, e: any) => void;
//   throughputHitsPerSecVsThreads: SummaryReportsChartData;
//   hitsPerSecVsThreadsSpinner: boolean;
//   hitsPerSecVsThreadsRef: React.RefObject<any>;
//   throughputTpsVsThreads: SummaryReportsChartData;
//   tpsVsThreadsSpinner: boolean;
//   tpsVsThreadsRef: React.RefObject<any>;
//   throughputHitsVsResponseTime: SummaryReportsChartData;
//   hitsVsResponseTimeSpinner: boolean;
//   hitsVsResponseTimeRef: React.RefObject<any>;
//   throughputHitsVsTps: SummaryReportsChartData;
//   hitsVsTpsSpinner: boolean;
//   hitsVsTpRef: React.RefObject<any>;
//   throughputTpsVsResponseTime: SummaryReportsChartData;
//   tpsVsResponseTimeSpinner: boolean;
//   tpsVsResponseTimeRef: React.RefObject<any>;
//   responseTimeVsVuser: SummaryReportsChartData;
//   responseTimeByTransaction: SummaryReportsChartData;
//   responseTimeUnderLoad: SummaryReportsChartData;
//   responseTimeByLocation: SummaryReportsChartData;
//   ResponseTimeByLocationVsVusers: SummaryReportsChartData;
//   vUserSpinner: boolean;
//   transactionSpinner: boolean;
//   loadSpinner: boolean;
//   locationSpinner: boolean;
//   locationVUsersSpinner: boolean;
//   responseTimeVURef: React.RefObject<any>;
//   responseTimeTransactionRef: React.RefObject<any>;
//   responseTimeULRef: React.RefObject<any>;
//   responseTimeLocRef: React.RefObject<any>;
//   responseTimeLocVURef: React.RefObject<any>;
//   gridcontainLabel: boolean;
//   errorTotalErrorSecVsVuser: SummaryReportsChartData;
//   totalErrorSecVsVuserSpinner: boolean;
//   totalErrorSecVsVuserRef: React.RefObject<any>;
//   errorTotalErrorSecByResponseMsg: SummaryReportsChartData;
//   totalErrorSecByResponseMessageRef: React.RefObject<any>;
//   errorPassVsFail: SummaryReportsChartData;
//   passVsFailSpinner: boolean;
//   passVsFailRef: React.RefObject<any>;
//   errorHitRateVsError: SummaryReportsChartData;
//   hitRateVsErrorSpinner: boolean;
//   hitRateVsErrorRef: React.RefObject<any>;
//   errorFailOnLoad: SummaryReportsChartData;
//   failOnLoadSpinner: boolean;
//   failOnLoadRef: React.RefObject<any>;
//   errorTotalErrorSecByResponseMsgWithLabels: SummaryReportsChartData;
//   totalErrorSecByResponseMessageWithLabelSpinner: boolean;
//   totalErrorSecByResponseMessageWithLabelRef: React.RefObject<any>;
// }

// function SummaryReportsTabs(props: SummaryReportsTabsProps) {
//   const onChange = (key: string) => {
//     console.log(key); 
//   };
//   const items = [
//     {
//   key: "1",
//   label: "Response Time vs VUser",
//   children: (
//     <SummaryReportTabsContent
//       type={PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_VS_VUSER}
//       onChange={props.onSearchChange}
//       data={props.responseTimeVsVuser.table}
//       columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//       categories={props.responseTimeVsVuser.categories}
//       series={props.responseTimeVsVuser.series}
//       width={props.responseTimeVsVuser.width}
//       yAxis={props.responseTimeVsVuser.yAxis}
//       spinning={props.vUserSpinner}
//       graphRef={props.responseTimeVURef}
//       gridTop={45}
//       gridLeft={70}
//       gridRight={70}
//       gridBottom={60}
//       xAxisNameGap={50}
//     />
//   ),
// },
// {
//   key: "2",
//   label: "Response Time By Transaction",
//   children: (
//     <SummaryReportTabsContent
//       type={PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_TRANSACTION}
//       onChange={props.onSearchChange}
//       data={props.responseTimeByTransaction.table}
//       columns={REPORTS_TABLE_COLUMNS_TYPE_B}
//       categories={props.responseTimeByTransaction.categories}
//       series={props.responseTimeByTransaction.series}
//       width={props.responseTimeByTransaction.width}
//       yAxis={props.responseTimeByTransaction.yAxis}
//       xAxisTitle={"Transaction"}
//       spinning={props.transactionSpinner}
//       graphRef={props.responseTimeTransactionRef}
//     //   gridcontainLabel={props.gridcontainLabel}
//       gridTop={45}
//       gridLeft={70}
//       gridRight={10}
//       gridBottom={100}
//       xAxisNameGap={90}
//     />
//   ),
// },
// {
//   key: "3",
//   label: "Response Time Under Load",
//   children: (
//     <SummaryReportTabsContent
//       type={PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_UNDER_LOAD}
//       onChange={props.onSearchChange}
//       data={props.responseTimeUnderLoad.table}
//       columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//       categories={props.responseTimeUnderLoad.categories}
//       series={props.responseTimeUnderLoad.series}
//       width={props.responseTimeUnderLoad.width}
//       yAxis={props.responseTimeUnderLoad.yAxis}
//       xAxisTitle={"VUser"}
//       spinning={props.loadSpinner}
//       graphRef={props.responseTimeULRef}
//       gridTop={45}
//       gridLeft={70}
//       gridRight={10}
//       gridBottom={60}
//       xAxisNameGap={50}
//     />
//   ),
// },
// {
//   key: "4",
//   label: "Response Time By Location",
//   children: (
//     <SummaryReportTabsContent
//       type={PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION}
//       onChange={props.onSearchChange}
//       data={props.responseTimeByLocation.table}
//       columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//       categories={props.responseTimeByLocation.categories}
//       series={props.responseTimeByLocation.series}
//       width={props.responseTimeByLocation.width}
//       yAxis={props.responseTimeByLocation.yAxis}
//       xAxisTitle={"Transaction"}
//       spinning={props.locationSpinner}
//       graphRef={props.responseTimeLocRef}
//     //   gridcontainLabel={props.gridcontainLabel}
//       gridTop={45}
//       gridLeft={70}
//       gridRight={10}
//       gridBottom={100}
//       xAxisNameGap={90}
//     />
//   ),
// },
// {
//   key: "5",
//   label: "Response Time By Location vs Vusers",
//   children: (
//     <SummaryReportTabsContent
//       type={PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION_VS_VUSER}
//       onChange={props.onSearchChange}
//       data={props.ResponseTimeByLocationVsVusers.table}
//       columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//       categories={props.ResponseTimeByLocationVsVusers.categories}
//       series={props.ResponseTimeByLocationVsVusers.series}
//       width={props.ResponseTimeByLocationVsVusers.width}
//       yAxis={props.ResponseTimeByLocationVsVusers.yAxis}
//       spinning={props.locationVUsersSpinner}
//       graphRef={props.responseTimeLocVURef}
//       gridTop={45}
//       gridLeft={70}
//       gridRight={70}
//       gridBottom={60}
//       xAxisNameGap={50}
//     />
//   ),
// },
//     {
//       key: "6",
//       label: `Hit/Sec vs Vuser`,
//       children: (
//         <SummaryReportTabsContent
//         type={PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_VUSER}
//           onChange={props.onSearchChange}
//           columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//           data={props.throughputHitsPerSecVsThreads.table}
//           series={props.throughputHitsPerSecVsThreads.series}
//           yAxis={props.throughputHitsPerSecVsThreads.yAxis}
//           categories={props.throughputHitsPerSecVsThreads.categories}
//           spinner={props.hitsPerSecVsThreadsSpinner}
//           width={props.throughputHitsPerSecVsThreads.width}
//           graphRef={props.hitsPerSecVsThreadsRef}
//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {70}
//           gridBottom= {60}
//           xAxisNameGap= {50}
//         />
//       ),
//     },
//     {
//       key: "7",
//       label: `Total Transaction/Sec vs Vuser`,
//       children: (
//         <SummaryReportTabsContent
//         type={ PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_VUSER}
//         onChange={props.onSearchChange}
//                   columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//           data={props.throughputTpsVsThreads.table}
//           series={props.throughputTpsVsThreads.series}
//           yAxis={props.throughputTpsVsThreads.yAxis}
//           categories={props.throughputTpsVsThreads.categories}
//           spinner={props.tpsVsThreadsSpinner}
//           width={props.throughputHitsVsResponseTime.width}
//           graphRef={props.tpsVsThreadsRef}
          
//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {70}
//           gridBottom= {60}
//           xAxisNameGap= {50}
//        />
//       ),
//     },
//     {
//       key: "8",
//       label: `Hit/Sec vs Avg. Resp. Time`,
//       children: (
//         <SummaryReportTabsContent
//         type={PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME}
//         onChange={props.onSearchChange}

//           columns={REPORTS_TABLE_COLUMNS_TYPE_A}

          
//           data={props.throughputHitsVsResponseTime.table}
//           series={props.throughputHitsVsResponseTime.series}
//           yAxis={props.throughputHitsVsResponseTime.yAxis}
//           categories={props.throughputHitsVsResponseTime.categories}
//           spinner={props.hitsVsResponseTimeSpinner}
//           width={props.throughputHitsVsResponseTime.width}
//           graphRef={props.hitsVsResponseTimeRef}

//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {70}
//           gridBottom= {60}
//           xAxisNameGap= {50}
//        />
//       ),
//     },
//     {
//       key: "9",
//       label: `Hit/Sec vs Total Transaction`,
//       children: (
//         <SummaryReportTabsContent
//         type={PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_TOTAL_TRANSACTION}
//           onChange={props.onSearchChange}
//           columns={REPORTS_TABLE_COLUMNS_TYPE_A}

          
//           data={props.throughputHitsVsTps.table}
//           series={props.throughputHitsVsTps.series}
//           yAxis={props.throughputHitsVsTps.yAxis}
//           categories={props.throughputHitsVsTps.categories}
//           spinner={props.hitsVsTpsSpinner}
//           width={props.throughputHitsVsTps.width}
//           graphRef={props.hitsVsTpRef}

//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {70}
//           gridBottom= {60}
//           xAxisNameGap= {50}
//  />
//       ),
//     },
//     {
//       key: "10",
//       label: `Total Transaction/Sec vs Avg. Resp. Time`,
//       children: (
//         <SummaryReportTabsContent
//           type={PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME}
//           onChange={props.onSearchChange}
//           columns={REPORTS_TABLE_COLUMNS_TYPE_A} 
//           data={props.throughputTpsVsResponseTime.table}
//           series={props.throughputTpsVsResponseTime.series}
//           yAxis={props.throughputTpsVsResponseTime.yAxis}
//           categories={props.throughputTpsVsResponseTime.categories}
//           spinner={props.tpsVsResponseTimeSpinner}
//           width={props.throughputTpsVsResponseTime.width}
//           graphRef={props.tpsVsResponseTimeRef}
//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {70}
//           gridBottom= {60}
//           xAxisNameGap= {50}
//           />
//       ),
//     },
//     {
//       key: "11",
//       label: `Total Error/Sec vs Vuser`,
//       children: (
//         <SummaryReportTabsContent
//           type={PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_VUSER}
//           onChange={props.onSearchChange}
//           columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//           data={props.errorTotalErrorSecVsVuser.table}
//           series={props.errorTotalErrorSecVsVuser.series}
//           yAxis={props.errorTotalErrorSecVsVuser.yAxis}
//           width={props.errorTotalErrorSecVsVuser.width}
//           spinner={props.totalErrorSecVsVuserSpinner}
//           categories={props.errorTotalErrorSecVsVuser.categories}
//           graphRef={props?.totalErrorSecVsVuserRef}

//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {70}
//           gridBottom= {60}
//           xAxisNameGap= {50}
//   />
//       ),
//     },
//     {
//       key: "12",
//       label: `Error/Sec by Response Message`,
//       children: (
//         <SummaryReportTabsContent
//           type={PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE}
//           onChange={props.onSearchChange}
//           columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//           data={props.errorTotalErrorSecByResponseMsg.table}
//           series={props.errorTotalErrorSecByResponseMsg.series}
//           yAxis={props.errorTotalErrorSecByResponseMsg.yAxis}
//           width={props.errorTotalErrorSecByResponseMsg.width}
//           spinner={props.totalErrorSecVsVuserSpinner}
//           categories={props.errorTotalErrorSecByResponseMsg.categories}
//           graphRef={props.totalErrorSecByResponseMessageRef}

//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {10}
//           gridBottom= {60}
//           xAxisNameGap= {50}
//         />
//       ),
//     },

//     {
//       key: "13",
//       label: `Pass % vs Fail % (Transaction)`,
//       children: (
//         <SummaryReportTabsContent
//           type={PERFORMANCE_REPORT_GRAPH.PASS_PERCENTAGE_VS_FAIL_PERCANTAGE_TRANSACTION}
//           onChange={props.onSearchChange}
//           columns={REPORTS_TABLE_COLUMNS_TYPE_A}

//           data={props.errorPassVsFail.table}
//           series={props.errorPassVsFail.series}
//           yAxis={props.errorPassVsFail.yAxis}

//           width={props.errorPassVsFail.width}
//           spinner={props.passVsFailSpinner}
//           categories={props.errorPassVsFail.categories}
//           graphRef={props.passVsFailRef}

//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {10}
//           gridBottom= {60}
//           xAxisNameGap= {50}

//         />

//       ),

//     },
//     {
//       key: "14",
//       label: `Hit Rate vs Error`,
//       children: (
//         <SummaryReportTabsContent
//           type={PERFORMANCE_REPORT_GRAPH.HIT_RATE_VS_ERROR}
//           onChange={props.onSearchChange}
//           columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//           data={props.errorHitRateVsError.table}
//           series={props.errorHitRateVsError.series}
//           yAxis={props.errorHitRateVsError.yAxis}
//           width={props.errorHitRateVsError.width}
//           spinner={props.hitRateVsErrorSpinner}
//           categories={props.errorHitRateVsError.categories}
//           graphRef={props.hitRateVsErrorRef}

//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {70}
//           gridBottom= {60}
//           xAxisNameGap= {50}

//         />
//       ),
//     },
//     {
//       key: "15",
//       label: `Fail % On Load`,
//       children: (
//         <SummaryReportTabsContent
//           type={PERFORMANCE_REPORT_GRAPH.FAIL_PERCENTAGE_ON_LOAD}
//           onChange={props.onSearchChange}
//           columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//           data={props.errorFailOnLoad.table}
//           series={props.errorFailOnLoad.series}
//           yAxis={props.errorFailOnLoad.yAxis}
//         //   xAxisTitle={"VUser"}
//           width={props.errorFailOnLoad.width}
//           spinner={props.failOnLoadSpinner}
//           categories={props.errorFailOnLoad.categories}
//           graphRef={props.failOnLoadRef}

//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {10}
//           gridBottom= {60}
//           xAxisNameGap= {50}
//         />
//       ),
//     },
   
//     {
//       key: "16",
//       label: `Error/Sec by Response Message With Labels`,
//       children: (
//         <SummaryReportTabsContent
//           type={PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE_WITH_LABEL}
//           onChange={props.onSearchChange}
//           columns={REPORTS_TABLE_COLUMNS_TYPE_A}
//           data={props.errorTotalErrorSecByResponseMsgWithLabels.table}
//           series={props.errorTotalErrorSecByResponseMsgWithLabels.series}
//           yAxis={props.errorTotalErrorSecByResponseMsgWithLabels.yAxis}
//           width={props.errorTotalErrorSecByResponseMsgWithLabels.width}
//           spinner={props.totalErrorSecByResponseMessageWithLabelSpinner}
//           categories={props.errorTotalErrorSecByResponseMsgWithLabels.categories}
//           graphRef={props.totalErrorSecByResponseMessageWithLabelRef}

//           gridTop= {45}
//           gridLeft= {70}
//           gridRight= {10}
//           gridBottom= {60}
//           xAxisNameGap= {50}
//         />
//       ),
//     },
//   ];
//   return (
//     <div className="throughput-tabs-ontabs">
//       <Tabs centered defaultActiveKey="1" items={items} onChange={onChange} />
//     </div>
//   );
// }
// export default SummaryReportsTabs;

// import React from "react";
`use client`;
import { Button, Tabs } from "antd";
import "./summary-reports-tabs.css";

import { PERFORMANCE_REPORT_GRAPH } from "@/constants/graph-utils";
import {
  REPORTS_TABLE_COLUMNS_TYPE_A,
  REPORTS_TABLE_COLUMNS_TYPE_B,
} from "@/constants/constant";

import SummaryReportTabsContent from "../summary-reports-tab-contents/summary-reports-tab-contents";
import { useEffect, useMemo, useState } from "react";
import CheckableTag from "antd/es/tag/CheckableTag";

interface SummaryReportsChartData {
  table: any[];
  series: any[];
  yAxis: any;
  categories: any[];
  width: number;
}

// interface SummaryReportsTabsProps {
//   onSearchChange: (type: string, e: any) => void;
// fetchGraphData: (
//   key: string,
//   customFilters?: {
//     releaseId?: string;
//     runId?: string;
//     granularity?: string;
//   }
// ) => Promise<void>;
// filters: {
//     releaseId?: string;
//     runId?: string;
//     granularity?: string;
//   };
// }
interface SummaryReportsTabsProps {
  onSearchChange: (
    type: string,
    e: any
  ) => void;

  fetchGraphData: (
    key: string,
    customFilters?: {
      releaseId?: string;
      runId?: string;
      granularity?: string;
    },

force?: boolean
  ) => Promise<void>;

  filters: {
    releaseId?: string;
    runId?: string;
    granularity?: string;
  };
  [key: string]: any;
  selectedKeys: string[];

setSelectedKeys: React.Dispatch<
  React.SetStateAction<string[]>
>;
}

function SummaryReportsTabs(props: SummaryReportsTabsProps) {
    const {
    selectedKeys,
    setSelectedKeys,
  } = props;
  const onChange = (key: string) => console.log(key);
//   const [selectedKeys, setSelectedKeys] = useState<string[]>(["1"]);
//   const handleToggle = (key: string, checked: boolean) => {
//     const nextSelectedKeys = checked
//       ? [...selectedKeys, key]
//       : selectedKeys.filter((t) => t !== key);
    
//     // Kam se kam ek select rahe (Optional)
//     if (nextSelectedKeys.length > 0) {
//         setSelectedKeys(nextSelectedKeys);
//     }
//   };

  // 3. Select All Logic
  
  const handleToggle = async (
  key: string,
  checked: boolean
) => {

  const nextSelectedKeys = checked
    ? [...selectedKeys, key]
    : selectedKeys.filter(
        (t) => t !== key
      );

  if (nextSelectedKeys.length > 0) {
    setSelectedKeys(nextSelectedKeys);
  }

  // ✅ selected hone pe api hit
  if (checked) {

    const selectedTab =
      TABS_CONFIG.find(
        (t) => t.key === key
      );

    // if (selectedTab) {

    //   await props.fetchGraphData(
    //     selectedTab.dataKey
    //   );
    // }
    if (selectedTab) {

  await props.fetchGraphData(
    selectedTab.dataKey,
    props.filters
  );
}
  }
};

//   const selectAll = () => {
//     setSelectedKeys(TABS_CONFIG.map(t => t.key));
//   };

const selectAll = async () => {

  const allKeys = TABS_CONFIG.map(
    (t) => t.key
  );

  setSelectedKeys(allKeys);

  // all selected graphs ki api hit
  await Promise.all(

    TABS_CONFIG.map((tab) =>
      props.fetchGraphData(
        tab.dataKey,
              props.filters,
               true

      )
    )
  );
};

  const deselectAll = () => {
    setSelectedKeys(["1"]);
  };

  // ✅ ALL TABS CONFIG IN ONE PLACE
  const TABS_CONFIG = useMemo(() => [
    {
      key: "1",
      label: "Response Time vs VUser",
      dataKey: "responseTimeVsVuser",
      graphType: PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_VS_VUSER,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.vUserSpinner,
    //   xAxisTitle: "VUser",
      ref: props.responseTimeVURef,
      customXAxisTimeRange: true,
    },
    {
      key: "2",
      label: "Response Time By Transaction",
      dataKey: "responseTimeByTransaction",
      graphType: PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_TRANSACTION,
      columns: REPORTS_TABLE_COLUMNS_TYPE_B,
      spinner: props.transactionSpinner,
      ref: props.responseTimeTransactionRef,
      xAxisTitle: "Transaction",
      gridBottom: 100,
      xAxisNameGap: 90,
    },
    {
      key: "3",
      label: "Response Time Under Load",
      dataKey: "responseTimeUnderLoad",
      graphType: PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_UNDER_LOAD,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.loadSpinner,
      ref: props.responseTimeULRef,
      xAxisTitle: "VUser",
    },
    {
      key: "4",
      label: "Response Time By Location",
      dataKey: "responseTimeByLocation",
      graphType: PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.locationSpinner,
      ref: props.responseTimeLocRef,
      xAxisTitle: "Transaction",
      gridBottom: 100,
      xAxisNameGap: 90,
    },
    {
      key: "5",
      label: "Response Time By Location vs Vusers",
      dataKey: "ResponseTimeByLocationVsVusers",
      graphType:
        PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION_VS_VUSER,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.locationVUsersSpinner,
      ref: props.responseTimeLocVURef,
      customXAxisTimeRange: true,
    },

    // ================= THROUGHPUT =================
    {
      key: "6",
      label: "Hit/Sec vs Vuser",
      dataKey: "throughputHitsPerSecVsThreads",
      graphType: PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_VUSER,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.hitsPerSecVsThreadsSpinner,
      ref: props.hitsPerSecVsThreadsRef,
      customXAxisTimeRange: true,
    },
    {
      key: "7",
      label: "Total Transaction/Sec vs Vuser",
      dataKey: "throughputTpsVsThreads",
      graphType:
        PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_VUSER,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.tpsVsThreadsSpinner,
      ref: props.tpsVsThreadsRef,
      customXAxisTimeRange: true,
    },
    {
      key: "8",
      label: "Hit/Sec vs Avg. Resp. Time",
      dataKey: "throughputHitsVsResponseTime",
      graphType:
        PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.hitsVsResponseTimeSpinner,
      ref: props.hitsVsResponseTimeRef,
      customXAxisTimeRange: true,
    },
    {
      key: "9",
      label: "Hit/Sec vs Total Transaction",
      dataKey: "throughputHitsVsTps",
      graphType:
        PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_TOTAL_TRANSACTION,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.hitsVsTpsSpinner,
      ref: props.hitsVsTpRef,
      customXAxisTimeRange: true,
    },
    {
      key: "10",
      label: "Total Transaction/Sec vs Avg. Resp. Time",
      dataKey: "throughputTpsVsResponseTime",
      graphType:
        PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.tpsVsResponseTimeSpinner,
      ref: props.tpsVsResponseTimeRef,
      customXAxisTimeRange: true,
    },

    // ================= ERROR =================
    {
      key: "11",
      label: "Total Error/Sec vs Vuser",
      dataKey: "errorTotalErrorSecVsVuser",
      graphType: PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_VUSER,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.totalErrorSecVsVuserSpinner,
      ref: props.totalErrorSecVsVuserRef,
      customXAxisTimeRange: true,
    },
    {
      key: "12",
      label: "Error/Sec by Response Message",
      dataKey: "errorTotalErrorSecByResponseMsg",
      graphType:
        PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.totalErrorSecVsVuserSpinner,
      ref: props.totalErrorSecByResponseMessageRef,
      customXAxisTimeRange: true,
    },
    {
      key: "13",
      label: "Pass % vs Fail %",
      dataKey: "errorPassVsFail",
      graphType:
        PERFORMANCE_REPORT_GRAPH.PASS_PERCENTAGE_VS_FAIL_PERCANTAGE_TRANSACTION,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.passVsFailSpinner,
      ref: props.passVsFailRef,
      customXAxisTimeRange: true,
    },
    {
      key: "14",
      label: "Hit Rate vs Error",
      dataKey: "errorHitRateVsError",
      graphType: PERFORMANCE_REPORT_GRAPH.HIT_RATE_VS_ERROR,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.hitRateVsErrorSpinner,
      ref: props.hitRateVsErrorRef,
      customXAxisTimeRange: true,
    },
    {
      key: "15",
      label: "Fail % On Load",
      dataKey: "errorFailOnLoad",
      graphType: PERFORMANCE_REPORT_GRAPH.FAIL_PERCENTAGE_ON_LOAD,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.failOnLoadSpinner,
      ref: props.failOnLoadRef,
    },
    {
      key: "16",
      label: "Error/Sec by Response Message With Labels",
      dataKey: "errorTotalErrorSecByResponseMsgWithLabels",
      graphType:
        PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE_WITH_LABEL,
      columns: REPORTS_TABLE_COLUMNS_TYPE_A,
      spinner: props.totalErrorSecByResponseMessageWithLabelSpinner,
      ref: props.totalErrorSecByResponseMessageWithLabelRef,
      customXAxisTimeRange: true,
    },
  ], [props]);

  // ✅ COMMON DEFAULTS
//   useEffect(() => {

//   const loadInitialGraph = async () => {

//     const firstTab = TABS_CONFIG.find(
//       (t) => t.key === "1"
//     );

//     if (firstTab) {

//       await props.fetchGraphData(
//         firstTab.dataKey
//       );
//     }
//   };

//   loadInitialGraph();

// }, []);
  const DEFAULT_GRID = {
    gridTop: 45,
    gridLeft: 70,
    gridRight: 70,
    gridBottom: 60,
    xAxisNameGap: 50,
  };
  

  return (
    // <div className="throughput-tabs-ontabs">
    //   <Tabs
    //     centered
    //     defaultActiveKey="1"
    //     onChange={onChange}
    //     items={TABS_CONFIG.map((tab) => {
    //       const d = props[tab.dataKey];
    //       const { columns, spinner, ref, ...restTab } = tab;
    //       return {
    //         key: tab.key,
    //         label: tab.label,
    //         children: (
    //           <SummaryReportTabsContent
    //             type={tab.graphType}
    //             onChange={props.onSearchChange}
    //             data={d?.table || []}
    //             columns={columns}
    //             categories={d?.categories || []}
    //             series={d?.series || []}
    //             width={d?.width || 0}
    //             yAxis={d?.yAxis || []}
    //             spinner={spinner}
    //             graphRef={tab.ref}
    //             xAxisTitle={tab.xAxisTitle}
    //             {...DEFAULT_GRID}
    //             {...restTab}
    //           />
    //         ),
    //       };
    //     })}
    //   />
    // </div>
//     <div className="summary-tabs-wrapper">
//   <Tabs
//    destroyInactiveTabPane={false}
//    centered={false} //
// //    tabBarGutter={12} // Tabs ke beech ka gap 
//     // centered
//     defaultActiveKey="1"
//     onChange={onChange}
//     items={TABS_CONFIG.map((tab) => {
//       const d = props[tab.dataKey];

//       const {
//         key,
//         label,
//         dataKey,
//         graphType,
//         columns,
//         spinner,
//         ref,
//         xAxisTitle,
//         gridBottom,
//         xAxisNameGap,
//         customXAxisTimeRange,
//       } = tab;

//       return {
//         key,
//         label,
//         children: (
//           <SummaryReportTabsContent
//             type={graphType}
//             onChange={props.onSearchChange}
//             data={d?.table || []}
//             columns={columns}
//             categories={d?.categories || []}
//             series={d?.series || []}
//             width={d?.width || 0}
//             yAxis={d?.yAxis || []}
//             spinner={spinner}
//             graphRef={ref}
//             xAxisTitle={xAxisTitle}
//             gridTop={45}
//             gridLeft={70}
//             gridRight={70}
//             gridBottom={gridBottom ?? 60}
//             xAxisNameGap={xAxisNameGap ?? 50}
//             customXAxisTimeRange={customXAxisTimeRange}
//           />
//         ),
//       };
//     })}
//   />
// </div>
<div className="summary-tabs-wrapper">
      {/* --- Header: Selection Controls --- */}
      <div className="selection-header">
        <div className="selection-actions">
          <Button size="small" onClick={selectAll} type="link">Select All</Button>
          <Button size="small" onClick={deselectAll} type="link">Reset</Button>
        </div>
        
        <div className="custom-tab-list">
          {TABS_CONFIG.map((tab) => (
            <CheckableTag
              key={tab.key}
              checked={selectedKeys.includes(tab.key)}
              onChange={(checked) => handleToggle(tab.key, checked)}
              className="premium-tag"
            >
              {tab.label}
            </CheckableTag>
          ))}
        </div>
      </div>

      {/* --- Body: Dynamic Grid of Selected Graphs --- */}
      <div className="graphs-multi-grid">
        {TABS_CONFIG.filter(tab => selectedKeys.includes(tab.key)).map((tab) => {
          const d = props[tab.dataKey];
          return (
            <div className="summary-graph-cards" key={tab.key}>
              <h3 className="graph-title">{tab.label}</h3>
              <SummaryReportTabsContent
                type={tab.graphType}
                onChange={props.onSearchChange}
                data={d?.table || []}
                columns={tab.columns}
                categories={d?.categories || []}
                series={d?.series || []}
                width={d?.width || 0}
                yAxis={d?.yAxis || []}
                spinner={tab.spinner}
                graphRef={tab.ref}
                xAxisTitle={tab.xAxisTitle}
                gridTop={45}
                gridLeft={70}
                gridRight={70}
                gridBottom={tab.gridBottom ?? 60}
                xAxisNameGap={tab.xAxisNameGap ?? 50}
                customXAxisTimeRange={tab.customXAxisTimeRange}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SummaryReportsTabs;