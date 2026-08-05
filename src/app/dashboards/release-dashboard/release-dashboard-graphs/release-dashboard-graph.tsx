import React from 'react';
import "./release-dashboard-graph.css";
import { gridcontainLabel } from '@/constants/constant';
import { GraphCard } from '../../dashboardCommon/graph-card';

// Interface for GraphCard props passed dynamically
interface ReleaseDashboardGraphProps {
    GraphTitle?: string;
    series?: any[];
    type?: any;
    categories?: any[];
    width?: any;
    yAxis?: any;
    spinning?: boolean;
    showLegends?: boolean;
    legendStyles?: React.CSSProperties;
    xAxisTitle?: string;
    gridLeft?: number;
    gridRight?: number;
    gridBottom?: number;
    gridTop?: number;
    xAxisNameGap?: number;
    yaxisMilliSeconds?: any;
}

// Importing external JS/TS GraphCard component safely
// const { GraphCard } = require('../../common/graph-card/graph-card');
// const { gridcontainLabel } = require('../../../utilities/constants');

const ReleaseDashboardGraph: React.FC<ReleaseDashboardGraphProps> = (props) => {
    return (
        <div className='release-dashboard-garph'>
            <GraphCard
                className="release-dashboard-graph-card"
                title={props?.GraphTitle}
                series={props?.series || []}
                type={props.type}
                categories={props?.categories || []}
                width={props?.width}
                yAxis={props?.yAxis}
                spinning={props?.spinning}
                showLegends={props?.showLegends}
                legendStyles={props?.legendStyles}
                xAxisTitle={props?.xAxisTitle}
                gridLeft={props?.gridLeft}
                gridRight={props?.gridRight}
                gridBottom={props?.gridBottom}
                gridTop={props?.gridTop}
                // gridcontainLabel={gridcontainLabel}
                xAxisNameGap={props?.xAxisNameGap}
            />
        </div>
    );
};

export default ReleaseDashboardGraph;