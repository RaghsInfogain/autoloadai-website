// import { buildAnalytics } from "./utils/buildAnalytics";


// const DetailedPerformanceDrawer = ({
//  selectedMetrics,
//   sla
// }:any) => {

//  const analytics =
//   buildAnalytics(
//     selectedMetrics,
//      sla
//   );

//  return (

//   <div className="analytics-wrapper">

//    <AnalyticsHeader
//      data={selectedMetrics}
//    />

//    <div className="analytics-top">

//       <OverallScoreCard
//         analytics={analytics}
//       />

//       <CoreWebVitalsGrid
//         analytics={analytics}
//       />

//    </div>

//    <div className="analytics-middle">

//       <RadarCard
//         analytics={analytics}
//       />

//       <SLAComplianceCard
//         analytics={analytics}
//       />

//       <MetricsStatusCard
//         analytics={analytics}
//       />

//    </div>

//    <WaterfallTimeline
//      data={selectedMetrics}
//    />

//    <div className="analytics-bottom">

//       <PageLifecycle
//         data={selectedMetrics}
//       />

//       <LoadSummary
//         data={selectedMetrics}
//       />

//    </div>

//    <div className="analytics-footer">

//       <PerformanceInsights
//         analytics={analytics}
//       />

//       <FailureAnalysis
//         data={selectedMetrics}
//       />

//       <ScoreBreakdown
//         data={selectedMetrics}
//       />

//    </div>

//   </div>
//  );
// };
// export default DetailedPerformanceDrawer;

// import CoreWebVitalsGrid from "./client-performance-analytic-components/CoreWebVitalsGrid/CoreWebVitalsGrid";
// import OverallScoreCard from "./client-performance-analytic-components/OverallScoreCard/OverallScoreCard";
// import PageLifecycle from "./client-performance-analytic-components/PageLifecycle/PageLifecycle";
// import ScoreBreakdown from "./client-performance-analytic-components/ScoreBreakdown/ScoreBreakdown";
// import SLAComplianceCard from "./client-performance-analytic-components/SLAComplianceCard/SLAComplianceCard";
// import WaterfallTimeline from "./client-performance-analytic-components/WaterfallTimeline/WaterfallTimeline";
// import "./DetailedPerformanceDrawer.css";

// // import AnalyticsHeader from "./client-performance-analytic-components/AnalyticsHeader/AnalyticsHeader";
// // import OverallScoreCard from "./components/OverallScoreCard/OverallScoreCard";
// // import CoreWebVitalsGrid from "./components/CoreWebVitalsGrid/CoreWebVitalsGrid";
// // import RadarCard from "./components/RadarCard/RadarCard";
// // import SLAComplianceCard from "./components/SLAComplianceCard/SLAComplianceCard";
// // import MetricsStatusCard from "./components/MetricsStatusCard/MetricsStatusCard";
// // import WaterfallTimeline from "./components/WaterfallTimeline/WaterfallTimeline";
// // import PageLifecycle from "./components/PageLifecycle/PageLifecycle";
// // import LoadSummary from "./components/LoadSummary/LoadSummary";
// // import PerformanceInsights from "./components/PerformanceInsights/PerformanceInsights";
// // import FailureAnalysis from "./components/FailureAnalysis/FailureAnalysis";
// // import ScoreBreakdown from "./components/ScoreBreakdown/ScoreBreakdown";

// import { buildAnalytics } from "./utils/buildAnalytics";

// const DetailedPerformanceDrawer = ({
//   selectedMetrics,
//   sla,
// }: any) => {

//   const analytics =
//     buildAnalytics(
//       selectedMetrics,
//       sla
//     );

//   if (!analytics) return null;

//   return (
//     <div className="analytics-wrapper">

//       {/* <AnalyticsHeader
//         data={selectedMetrics}
//       /> */}

//       <div className="analytics-top">

//         <OverallScoreCard
//           score={analytics.performance}
//         />

//        <CoreWebVitalsGrid
//           data={analytics}
//         />

//         <SLAComplianceCard
//           data={analytics}
//         />
//         <ScoreBreakdown
//           data={selectedMetrics}
//         />
//         {/* Row 3 Component Layout Mapping */}
// <WaterfallTimeline rawData={selectedMetrics} />

// {/* Row 4 Component Layout Mapping */}
// <PageLifecycle rawData={selectedMetrics} />
//  {/* 
//       </div>

//       <div className="analytics-middle">

//         <RadarCard
//           analytics={analytics}
//         />

//         <SLAComplianceCard
//           analytics={analytics}
//         />

//         <MetricsStatusCard
//           analytics={analytics}
//         />

//       </div>

//       <WaterfallTimeline
//         data={selectedMetrics}
//       />

//       <div className="analytics-bottom">

//         <PageLifecycle
//           data={selectedMetrics}
//         />

//         <LoadSummary
//           data={selectedMetrics}
//         />

//       </div>

//       <div className="analytics-footer">

//         <PerformanceInsights
//           analytics={analytics}
//         />

//         <FailureAnalysis
//           data={selectedMetrics}
//         />

//         <ScoreBreakdown
//           data={selectedMetrics}
//         /> */}

//       </div>

//     </div>
//   );
// };

// export default DetailedPerformanceDrawer;

import React, { useMemo } from "react";
import { buildAnalytics } from "./utils/buildAnalytics";

// Sub-Components Imports
// import AnalyticsHeader from "./client-performance-analytic-components/AnalyticsHeader/AnalyticsHeader";
import OverallScoreCard from "./client-performance-analytic-components/OverallScoreCard/OverallScoreCard";
import CoreWebVitalsGrid from "./client-performance-analytic-components/CoreWebVitalsGrid/CoreWebVitalsGrid";
// import RadarCard from "./client-performance-analytic-components/RadarCard/RadarCard";
import SLAComplianceCard from "./client-performance-analytic-components/SLAComplianceCard/SLAComplianceCard";
import MetricsStatusCard from "./client-performance-analytic-components/MetricsStatusCard/MetricsStatusCard";
import WaterfallTimeline from "./client-performance-analytic-components/WaterfallTimeline/WaterfallTimeline";
import PageLifecycle from "./client-performance-analytic-components/PageLifecycle/PageLifecycle";
// import LoadSummary from "./client-performance-analytic-components/LoadSummary/LoadSummary";
// import PerformanceInsights from "./client-performance-analytic-components/PerformanceInsights/PerformanceInsights";
// import FailureAnalysis from "./client-performance-analytic-components/FailureAnalysis/FailureAnalysis";
import ScoreBreakdown from "./client-performance-analytic-components/ScoreBreakdown/ScoreBreakdown";

import "./DetailedPerformanceDrawer.css";
import AnalyticsHeader from "./client-performance-analytic-components/AnalyticsHeader/AnalyticsHeader";
import PerformanceInsights from "./client-performance-analytic-components/PerformanceInsights/PerformanceInsights";
import FailureAnalysis from "./client-performance-analytic-components/FailureAnalysis/FailureAnalysis";
import RadarCard from "./client-performance-analytic-components/RadarCard/RadarCard";
import LoadSummary from "./client-performance-analytic-components/LoadSummary/LoadSummary";

interface Props {
  selectedMetrics: any;
  sla: any;
}

const DetailedPerformanceDrawer: React.FC<Props> = ({ selectedMetrics, sla }) => {
  const analytics = useMemo(() => {
    if (!selectedMetrics || !sla) return null;
    return buildAnalytics(selectedMetrics, sla);
  }, [selectedMetrics, sla]);

  if (!selectedMetrics || !analytics) {
    return <div className="no-telemetry-error">No active performance telemetry loaded.</div>;
  }

  return (
    <div className="analytics-wrapper">
      
      {/* --- HEADER SECTION --- */}
      <AnalyticsHeader data={selectedMetrics} />

      {/* --- ROW 1: OVERALL SCORE & CORE WEB VITALS GRID (1fr 3fr Split) --- */}
      <div className="analytics-row row-top-grid">
        <div className="grid-left-score">
          <OverallScoreCard score={analytics.performance} />
        </div>
        <div className="grid-right-vitals">
          <CoreWebVitalsGrid data={analytics} />
        </div>
      </div>

      {/* --- ROW 2: RADAR, SLA, AND METRICS STATUS (3 Equal Columns) --- */}
      <div className="analytics-row row-middle-three-cols">
        <RadarCard analytics={analytics} />
        <SLAComplianceCard data={analytics} />
        <MetricsStatusCard rawData={analytics} />
      </div>

      {/* --- ROW 3: WATERFALL TIMELINE BREAKDOWN --- */}
      <div className="analytics-row">
        <WaterfallTimeline rawData={selectedMetrics} />
      </div>

      {/* --- ROW 4: PAGE LIFECYCLE & LOAD SUMMARY (3fr 1fr Split) --- */}
      <div className="analytics-row row-lifecycle-summary-split">
        <PageLifecycle rawData={selectedMetrics} />
        <LoadSummary data={selectedMetrics} />
      </div>

      {/* --- ROW 5: INSIGHTS, FAILURE, & BREAKDOWN (35% 25% 40% Split) --- */}
      <div className="analytics-row row-footer-insights-grid">
        <PerformanceInsights analytics={analytics} />
        <FailureAnalysis data={selectedMetrics} />
        <ScoreBreakdown data={selectedMetrics} />
      </div>

    </div>
  );
};

export default DetailedPerformanceDrawer;