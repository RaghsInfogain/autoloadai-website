"use client";

import React, { FC } from "react";
// ⚠️ Apne path ke hisab se LiveGraphCardWrapper ko import kar lein:
import { LiveGraphCardWrapper } from "./LiveGraphCardWrapper"; 
import "./MetricsToggleTabs.css";

interface RumSectionProps {
  pageLoadTiming?: any;
  pageLoadTimingSpinner?: boolean;
  pageLoadTime?: any;
  pageLoadTimeSpinner?: boolean;
  fullPageLoadOverTime?: any;
  fullPageLoadOverTimeSpinner?: boolean;
  fullPageLoadTimeByTransactionOverTime?: any;
  fullPageLoadTimeByTransactionOverTimeSpinner?: boolean;
  elementLoadTimeByTransactionOverTime?: any;
  elementLoadTimeByTransactionOverTimeSpinner?: boolean;
}

export const RumSection: FC<RumSectionProps> = ({
  pageLoadTiming = {},
  pageLoadTimingSpinner = false,
  pageLoadTime = {},
  pageLoadTimeSpinner = false,
  fullPageLoadOverTime = {},
  fullPageLoadOverTimeSpinner = false,
  fullPageLoadTimeByTransactionOverTime = {},
  fullPageLoadTimeByTransactionOverTimeSpinner = false,
  elementLoadTimeByTransactionOverTime = {},
  elementLoadTimeByTransactionOverTimeSpinner = false,
}) => {
  return (
    <div className="rum-section-container" style={{ marginTop: "16px" }}>
      <div
        className="graphs-grid-container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
        }}
      >
        {/* 1. Page Load Timing Breakdown */}
        <LiveGraphCardWrapper
          GraphTitle="Page Load Timing Breakdown"
          type="line"
          series={pageLoadTiming?.series || []}
          categories={pageLoadTiming?.categories || []}
          yAxis={pageLoadTiming?.yAxis}
          width={pageLoadTiming?.width}
          spinning={pageLoadTimingSpinner}
          yaxisMillitoSeconds={true}
          gridTop={35}
          gridLeft={55}
        />

        {/* 2. Full Page Load Time */}
        <LiveGraphCardWrapper
          GraphTitle="Full Page Load Time (s)"
          type="line"
          series={pageLoadTime?.series || []}
          categories={pageLoadTime?.categories || []}
          yAxis={pageLoadTime?.yAxis}
          width={pageLoadTime?.width}
          spinning={pageLoadTimeSpinner}
          yaxisMillitoSeconds={true}
          gridTop={35}
          gridLeft={55}
        />

        {/* 3. Full Page Load Over Time */}
        <LiveGraphCardWrapper
          GraphTitle="Full Page Load Over Time"
          type="line"
          series={fullPageLoadOverTime?.series || []}
          categories={fullPageLoadOverTime?.categories || []}
          yAxis={fullPageLoadOverTime?.yAxis}
          width={fullPageLoadOverTime?.width}
          spinning={fullPageLoadOverTimeSpinner}
          yaxisMillitoSeconds={true}
          gridTop={35}
          gridLeft={55}
        />

        {/* 4. Full Page Load Time By Transaction Over Time */}
        <LiveGraphCardWrapper
          GraphTitle="Full Page Load Time By Transaction Over Time"
          type="line"
          series={fullPageLoadTimeByTransactionOverTime?.series || []}
          categories={fullPageLoadTimeByTransactionOverTime?.categories || []}
          yAxis={fullPageLoadTimeByTransactionOverTime?.yAxis}
          width={fullPageLoadTimeByTransactionOverTime?.width}
          spinning={fullPageLoadTimeByTransactionOverTimeSpinner}
          yaxisMillitoSeconds={true}
          gridTop={35}
          gridLeft={55}
        />

        {/* 5. Element Load Time By Transaction Over Time */}
        <LiveGraphCardWrapper
          GraphTitle="Element Load Time By Transaction Over Time"
          type="line"
          series={elementLoadTimeByTransactionOverTime?.series || []}
          categories={elementLoadTimeByTransactionOverTime?.categories || []}
          yAxis={elementLoadTimeByTransactionOverTime?.yAxis}
          width={elementLoadTimeByTransactionOverTime?.width}
          spinning={elementLoadTimeByTransactionOverTimeSpinner}
          yaxisMillitoSeconds={true}
          gridTop={35}
          gridLeft={55}
        />
      </div>
    </div>
  );
};