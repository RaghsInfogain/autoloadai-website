import React from "react";
import "./live-graph-card.css";
import { GraphCard } from "@/app/dashboards/dashboardCommon/graph-card";

interface GraphCardCommonProps {
    customXAxisTimeRange?: any;
    xAxisNameGap?: number;
    yaxisDataByte?: any;
    gridTop?: number;
    gridLeft?: number;
    gridRight?: number;
    gridBottom?: number;
    // gridcontainLabel?: any;
    GraphTitle?: string;
    series?: any[];
    type?: any;
    areaStack?: any;
    categories?: any[];
    yaxisMillitoSeconds?: any;
    width?: any;
    yAxis?: any;
    spinning?: boolean;
    showLegends?: any;
    legendStyles?: any;
    markAreaSeries?: any;
}

const GraphCardCommon = (props: GraphCardCommonProps) => {
  return (
    <div className="common-graph-card-container">
      <GraphCard
        className="live-graph-cards"
        customXAxisTimeRange={props?.customXAxisTimeRange}
        xAxisNameGap={props?.xAxisNameGap}
        yaxisDataByte={props?.yaxisDataByte}
        // yAxisNameGap={props?.yAxisNameGap}
        gridTop={props?.gridTop}
        gridLeft={props?.gridLeft}
        gridRight={props?.gridRight}
        gridBottom={props?.gridBottom}
        // gridcontainLabel={props?.gridcontainLabel}
        title={props.GraphTitle}
        series={props?.series || []}
        type={props?.type}
        areaStack={props?.areaStack}
        categories={props?.categories || []}
        yaxisMilliSeconds={props.yaxisMillitoSeconds}
        width={props.width}
        yAxis={props.yAxis}
        spinning={props.spinning}
        showLegends={props.showLegends}
        legendStyles={props.legendStyles}
        markAreaSeries={props.markAreaSeries}


      />
    </div>
  );
};

export default GraphCardCommon;
