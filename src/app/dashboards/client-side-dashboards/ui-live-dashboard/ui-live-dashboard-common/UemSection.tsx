"use client";

import React, { FC } from "react";
// ⚠️ Apne path ke hisab se LiveGraphCardWrapper ko import kar lein:
import { LiveGraphCardWrapper } from "./LiveGraphCardWrapper"; 
import "./MetricsToggleTabs.css";

interface UemSectionProps {
  viewMode?: "cards" | "graphs";
  performanceScore?: any;
  performanceScoreSpinner?: boolean;
  firstContentfulPaint?: any;
  firstContentfulPaintSpinner?: boolean;
  largestContentfulPaint?: any;
  largestContentfulPaintSpinner?: boolean;
  totalBlockingTime?: any;
  totalBlockingTimeSpinner?: boolean;
  cumulativeLayoutShift?: any;
  cumulativeLayoutShiftSpinner?: boolean;
  speedIndex?: any;
  speedIndexSpinner?: boolean;
}

export const UemSection: FC<UemSectionProps> = ({
  performanceScore = {},
  performanceScoreSpinner = false,
  firstContentfulPaint = {},
  firstContentfulPaintSpinner = false,
  largestContentfulPaint = {},
  largestContentfulPaintSpinner = false,
  totalBlockingTime = {},
  totalBlockingTimeSpinner = false,
  cumulativeLayoutShift = {},
  cumulativeLayoutShiftSpinner = false,
  speedIndex = {},
  speedIndexSpinner = false,
}) => {
  return (
    <div className="uem-section-container" style={{ marginTop: "16px" }}>
      <div
        className="graphs-grid-container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
        }}
      >
        {/* 1. Performance Score */}
        <LiveGraphCardWrapper
          GraphTitle="Performance Score (%)"
          type="line"
        //   areaStack={true}
          series={performanceScore?.series || []}
          categories={performanceScore?.categories || []}
          yAxis={performanceScore?.yAxis}
          width={performanceScore?.width}
          spinning={performanceScoreSpinner}
          yaxisMillitoSeconds={true}
          gridTop={35}
          gridLeft={45}
        />

        {/* 2. First Contentful Paint */}
        <LiveGraphCardWrapper
          GraphTitle="First Contentful Paint (s)"
          type="line"
          series={firstContentfulPaint?.series || []}
          categories={firstContentfulPaint?.categories || []}
          yAxis={firstContentfulPaint?.yAxis}
          width={firstContentfulPaint?.width}
          spinning={firstContentfulPaintSpinner}
          yaxisMillitoSeconds={true}
          gridTop={35}
          gridLeft={55}
        />

        {/* 3. Largest Contentful Paint */}
        <LiveGraphCardWrapper
          GraphTitle="Largest Contentful Paint (s)"
          type="line"
          series={largestContentfulPaint?.series || []}
          categories={largestContentfulPaint?.categories || []}
          yAxis={largestContentfulPaint?.yAxis}
          width={largestContentfulPaint?.width}
          spinning={largestContentfulPaintSpinner}
          yaxisMillitoSeconds={true}
          gridTop={35}
          gridLeft={55}
        />

        {/* 4. Total Blocking Time */}
        <LiveGraphCardWrapper
          GraphTitle="Total Blocking Time (ms)"
          type="line"
          series={totalBlockingTime?.series || []}
          categories={totalBlockingTime?.categories || []}
          yAxis={totalBlockingTime?.yAxis}
          width={totalBlockingTime?.width}
          spinning={totalBlockingTimeSpinner}
          yaxisMillitoSeconds={true}
          gridTop={35}
          gridLeft={55}
        />

        {/* 5. Cumulative Layout Shift */}
        <LiveGraphCardWrapper
          GraphTitle="Cumulative Layout Shift"
          type="line"
          series={cumulativeLayoutShift?.series || []}
          categories={cumulativeLayoutShift?.categories || []}
          yAxis={cumulativeLayoutShift?.yAxis}
          width={cumulativeLayoutShift?.width}
          spinning={cumulativeLayoutShiftSpinner}
          yaxisMillitoSeconds={false}
          gridTop={35}
          gridLeft={45}
        />

        {/* 6. Speed Index */}
        <LiveGraphCardWrapper
          GraphTitle="Speed Index (s)"
          type="line"
          series={speedIndex?.series || []}
          categories={speedIndex?.categories || []}
          yAxis={speedIndex?.yAxis}
          width={speedIndex?.width}
          spinning={speedIndexSpinner}
          yaxisMillitoSeconds={true}
          gridTop={35}
          gridLeft={55}
        />
      </div>
    </div>
  );
};