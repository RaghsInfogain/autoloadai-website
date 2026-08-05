// import React, { FC } from "react";
// import "./project-dashboard-content.css";
// import { Progress } from "antd";
// import { GRAPH_TYPE, GraphCard } from "../dashboardCommon/graph-card";
// import { gridcontainLabel } from "@/constants/constant";
// // import { gridcontainLabel } from "../../../utilities/constants";
// // import { GRAPH_TYPE, GraphCard } from "../../common/graph-card/graph-card";

// interface ProjectDashboardProps {
//   projectAverageResponseTime: any;
//   projectTransactionsPerSecond: any;
//   projectFullLoad: any;
//   projectHitsPerSecondOverTime: any;
//   projectPassPercentage: any;

//   averageResponseTimeSpinner: boolean;
//   transactionsPerSecondSpinner: boolean;
//   fullLoadSpinner: boolean;
//   hitsPerSecondOverTimeSpinner: boolean;
//   passPercentageSpinner: boolean;
// }

// const ProjectDashboardContent: FC<ProjectDashboardProps> = (props) => {

//   return (
//     <div className="project-dashboard-container">

//       {/* TOP GRAPHS */}
//       <div className="project-dashboard-graph-card-container">

//         <GraphCard
//           title="Average Response Time"
//           className="graph-card-half"
//           type={GRAPH_TYPE.LINE}
//           {...props.projectAverageResponseTime}
//            series={props.projectAverageResponseTime.series}
//           categories={props.projectAverageResponseTime.categories}
//           yAxis={props.projectAverageResponseTime.yAxis}
//           width={props.projectAverageResponseTime.width}
//           spinning={props.averageResponseTimeSpinner}
//           gridTop={31}
//           gridLeft={70}
//           gridRight={10}
//           gridBottom={100}
//           xAxisNameGap={90}
//           gridcontainLabel={gridcontainLabel}
//           xAxisTitle="Transaction"
//         />

//         <GraphCard
//           title="Transactions per second"
//           className="graph-card-half"
//           type={GRAPH_TYPE.LINE}
//           {...props.projectTransactionsPerSecond}
//            series={props.projectTransactionsPerSecond.series}
//           categories={props.projectTransactionsPerSecond.categories}
//           yAxis={props.projectTransactionsPerSecond.yAxis}
//           width={props.projectTransactionsPerSecond.width}
//           spinning={props.transactionsPerSecondSpinner}
//           gridTop={31}
//           gridLeft={70}
//           gridRight={10}
//           gridBottom={60}
//           xAxisNameGap={50}
//           gridcontainLabel={gridcontainLabel}
//         />

//       </div>

//       {/* FULL LOAD */}
//       {/* <GraphCard
//         title="Full Load"
//         className="graph-card-full"
//         type={GRAPH_TYPE.LINE}
//         {...props.projectFullLoad}
//         spinning={props.fullLoadSpinner}
//         gridTop={31}
//         gridLeft={70}
//         gridRight={10}
//         gridBottom={60}
//         xAxisNameGap={50}
//       /> */}

//       {/* BOTTOM GRAPHS */}
//       {/* <div className="project-dashboard-graph-card-container">

//         <GraphCard
//           title="Hits per second over time"
//           className="graph-card-half"
//           type={GRAPH_TYPE.LINE}
//           {...props.projectHitsPerSecondOverTime}
//           spinning={props.hitsPerSecondOverTimeSpinner}
//           gridTop={31}
//           gridLeft={70}
//           gridRight={10}
//           gridBottom={60}
//           xAxisNameGap={50}
//           gridcontainLabel={gridcontainLabel}
//         />

//         <GraphCard
//           title="Pass Percentage"
//           className="graph-card-half"
//           type={GRAPH_TYPE.BAR}
//           {...props.projectPassPercentage}
//           spinning={props.passPercentageSpinner}
//           xAxisTitle="Releases"
//           gridTop={31}
//           gridLeft={70}
//           gridRight={10}
//           gridBottom={100}
//           xAxisNameGap={90}
//           gridcontainLabel={gridcontainLabel}
//         />

//       </div> */}

//     </div>
//   );
// };

// export default ProjectDashboardContent;
import React, { FC } from "react";
// import "./project-dashboard-content.css";
import "./engineer-dashboards.css";
import { GRAPH_TYPE, GraphCard } from "../dashboardCommon/graph-card";
import { gridcontainLabel } from "@/constants/constant";
import UIStormDashboard from "../client-side-dashboards/strom-crawler/storm-crawler";
import UIStormDashboardV2 from "../client-side-dashboards/strom-crawler/UIStormDashboardV2";

interface ProjectDashboardProps {
  projectAverageResponseTime: any;
  projectTransactionsPerSecond: any;
  projectFullLoad: any;
  projectHitsPerSecondOverTime: any;
  projectPassPercentage: any;

  averageResponseTimeSpinner: boolean;
  transactionsPerSecondSpinner: boolean;
  fullLoadSpinner: boolean;
  hitsPerSecondOverTimeSpinner: boolean;
  passPercentageSpinner: boolean;
}

const ProjectDashboardContent: FC<ProjectDashboardProps> = (props) => {
  return (
    <div className="project-dashboard-container">
      {/* TOP GRAPHS */}
      <div className="project-dashboard-graph-card-container">
        
        {/* Average Response Time */}
        <GraphCard
          title="Average Response Time"
          className="response-time-graph"
          type={GRAPH_TYPE.LINE}
          // Props pass karte waqt fallback [] dena zaroori hai
          series={props.projectAverageResponseTime?.series || []}
          // categories={props.projectAverageResponseTime?.categories || []}
          yAxis={props.projectAverageResponseTime?.yAxis || []}
          // width={props.projectAverageResponseTime?.width || []}
          spinning={props.averageResponseTimeSpinner}
          gridTop={31}
          gridLeft={50}
          gridRight={10}
          gridBottom={60}
          xAxisNameGap={80}
          gridContainLabel={gridcontainLabel}
          xAxisTitle="Transaction"
        />

        {/* Transactions per second */}
        <GraphCard
          title="Transactions per second"
          className="transactions-graph"
          type={GRAPH_TYPE.LINE}
          series={props.projectTransactionsPerSecond?.series || []}
          // categories={props.projectTransactionsPerSecond?.categories || []}
          yAxis={props.projectTransactionsPerSecond?.yAxis || []}
          // width={props.projectTransactionsPerSecond?.width || []}
          spinning={props.transactionsPerSecondSpinner}
          gridTop={31}
          gridLeft={70}
          gridRight={10}
          gridBottom={60}
          xAxisNameGap={50}
          gridContainLabel={gridcontainLabel}
        />
      </div>
      <UIStormDashboardV2/>
    </div>
  );
};

export default ProjectDashboardContent;