"use client";

import React from "react";
import { GRAPH_TYPE } from "@/app/dashboards/dashboardCommon/graph-card";
import GraphCardCommon from "./live-graph-card-common";
import "./live-graph-card.css";

interface GraphData {
  categories?: string[];
  series?: any[];
  width?: number[];
  yAxis?: any;
}

interface Props {
  passVSFail?: GraphData;
  averageTransactionResponseTime?: GraphData;
}

export default function TwoLiveMonitorGraphsLayout(props: Props) {
  return (
    <div className="main-live-monitor-layout">

      <div className="main-graph-card">
        <GraphCardCommon
          GraphTitle="Pass vs Fail"
          type={GRAPH_TYPE.LINE}
          categories={props.passVSFail?.categories}
          series={props.passVSFail?.series}
          yAxis={props.passVSFail?.yAxis}
          showLegends={true}
          gridTop={40}
          gridLeft={60}
          gridRight={30}
          gridBottom={60}
        />
      </div>

      <div className="main-graph-card">
        <GraphCardCommon
          GraphTitle="Avg Response Time"
          type={GRAPH_TYPE.LINE}
          categories={props.averageTransactionResponseTime?.categories}
          series={props.averageTransactionResponseTime?.series}
          yAxis={props.averageTransactionResponseTime?.yAxis}
          customXAxisTimeRange={true}
          showLegends={true}
          gridTop={40}
          gridLeft={60}
          gridRight={70}
          gridBottom={60}
        />
      </div>

    </div>
  );
}