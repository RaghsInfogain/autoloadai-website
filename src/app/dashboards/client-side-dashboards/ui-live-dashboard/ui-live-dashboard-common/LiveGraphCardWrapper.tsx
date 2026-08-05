"use client";

import { GraphCard } from "@/app/dashboards/dashboardCommon/graph-card";
import React, { FC } from "react";
// Path aapke project structure ke hisab se adjust kar lein:
// import GraphCard from "./GraphCard"; 
import "./LiveGraphCardWrapper.css";

export interface LiveGraphCardWrapperProps {
  GraphTitle: string;
  series?: any[];
  categories?: any[];
  type?: any;
  spinning?: boolean;
  yaxisMillitoSeconds?: boolean;
  yaxisDataByte?: boolean;
  showLegends?: boolean;
  areaStack?: any;
  yAxis?: any;
  width?: any;
  gridTop?: number | any;
  gridLeft?: number | any;
  gridRight?: number | any;
  gridBottom?: number | any;
  xAxisNameGap?: number;
  customXAxisTimeRange?: any;
  markAreaSeries?: any;
  legendStyles?: any;
}

export const LiveGraphCardWrapper: FC<LiveGraphCardWrapperProps> = ({
  GraphTitle,
  series = [],
  categories = [],
  type = "line",
  spinning = false,
  yaxisMillitoSeconds = true,
  yaxisDataByte = false,
  showLegends = true,
  areaStack = false,
  yAxis,
  width,
  gridTop = 40,
  gridLeft = 50,
  gridRight = 20,
  gridBottom = 40,
  xAxisNameGap = 25,
  customXAxisTimeRange,
  markAreaSeries,
  legendStyles = { top: 0, right: 10, icon: "circle" },
}) => {
  return (
    <div className="common-graph-card-container">
      <GraphCard
        className="live-graph-cards"
        customXAxisTimeRange={customXAxisTimeRange}
        xAxisNameGap={xAxisNameGap}
        yaxisDataByte={yaxisDataByte}
        gridTop={gridTop}
        gridLeft={gridLeft}
        gridRight={gridRight}
        gridBottom={gridBottom}
        title={GraphTitle}
        series={series}
        type={type}
        areaStack={areaStack}
        categories={categories}
        yaxisMilliSeconds={yaxisMillitoSeconds}
        width={width}
        yAxis={yAxis}
        spinning={spinning}
        showLegends={showLegends}
        legendStyles={legendStyles}
        markAreaSeries={markAreaSeries}
      />
    </div>
  );
};