import React from "react";

import "./UIStormDashboardV2.css";
import useUIStorm from "../client-side-dashboard-common/use-ui-storm";
import TrendChart from "../client-side-dashboard-common/TrendChart";
import IssueDonut from "../client-side-dashboard-common/IssueDonut";
import MetricsPanel from "../client-side-dashboard-common/MetricsPanel";
import UrlTable from "../client-side-dashboard-common/UrlTable";
import CrawlSummary from "../client-side-dashboard-common/CrawlSummary";
import ScoreCards from "../client-side-dashboard-common/ScoreCards";
import ExecutePanel from "../client-side-dashboard-common/ExecutePanel";
import RunSelector from "./RunSelector";

// import useUIStorm from "./hooks/useUIStorm";

// import ExecutePanel from "./components/ExecutePanel";
// import ScoreCards from "./components/ScoreCards";
// import CrawlSummary from "./components/CrawlSummary";
// import UrlTable from "./components/UrlTable";
// import MetricsPanel from "./components/MetricsPanel";
// import TrendChart from "./components/TrendChart";
// import IssueDonut from "./components/IssueDonut";

const UIStormDashboardV2 = () => {
  const storm = useUIStorm();

  return (
    <div className="storm-v2">

      {/* EXECUTE SECTION */}
<div style={{display: "flex", justifyContent: "space-between", alignItems: "center" ,gap: "20px"}}>
      <ExecutePanel
        executeStorm={storm.executeStorm}
      />

      <RunSelector
  runId={storm.runId}
  runIdOption={storm.runIdOption}
  setRunId={storm.setRunId}
/>
</div>
      {/* SCORES */}

      <div className="top-row">

        <ScoreCards
          selectedMetrics={
            storm.selectedMetrics
          }
        />

        <CrawlSummary
          identifiedCount={
            storm.identifiedCount
          }
          testedUrlCount={
            storm.testedUrlCount
          }
          hostName={storm.hostName}
          testStatus={storm.testStatus}
        />

      </div>

      {/* TABLE */}

      <div className="middle-row">

        <UrlTable
          pageURLData={storm.pageURLData}
          uiStormData={storm.uiStormData}
          selectedMetrics={
            storm.selectedMetrics
          }
          setSelectedMetrics={
            storm.setSelectedMetrics
          }
          sla={storm.sla}
  setSla={storm.setSla}
        />

        <MetricsPanel
          selectedMetrics={
            storm.selectedMetrics
          }
        />

      </div>

      {/* CHARTS */}

      <div className="bottom-row">

        <TrendChart
          chartData={storm.chartData}
        />

        <IssueDonut
          passCount={storm.passCount}
          failCount={storm.failCount}
        />

      </div>
    </div>
  );
};

export default UIStormDashboardV2;