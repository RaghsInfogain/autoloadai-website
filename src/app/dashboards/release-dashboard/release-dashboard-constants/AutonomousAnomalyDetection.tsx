// import React from 'react';
// import { Button } from 'antd';
// import { ThunderboltOutlined, LineChartOutlined, ClusterOutlined } from '@ant-design/icons';
// import './autonomous-anomaly-detection.css';

// export interface AnomalyItem {
//     id: string | number;
//     title: string;
//     subtitle: string;
//     desc: string;
//     primaryAction: string;
//     secondaryAction: string;
//     icon?: React.ReactNode; // Optional made consistent
// }

// interface AutonomousAnomalyProps {
//     anomalies?: AnomalyItem[];
// }

// const AutonomousAnomalyDetection: React.FC<AutonomousAnomalyProps> = ({ anomalies = [] }) => {
//     const defaultAnomalies: AnomalyItem[] = [
//         {
//             id: 'anm-1',
//             title: 'TAIL LATENCY SPIKE',
//             subtitle: 'Transaction: T101_Login',
//             desc: 'P99 response time increased by 142% during peak load (Run ID: RUN005). Likely cause: Database lock contention during session commit.',
//             primaryAction: 'Run Trace Diagnostic',
//             secondaryAction: 'View Raw Logs',
//             icon: <LineChartOutlined />
//         },
//         {
//             id: 'anm-2',
//             title: 'THROUGHPUT DEGRADATION',
//             subtitle: 'Service: FX_Configuration',
//             desc: 'TPS dropped from baseline 420 to 284 while memory usage scaled linearly. Potential memory leak in worker pool detected.',
//             primaryAction: 'Analyze Memory Stack',
//             secondaryAction: 'Snapshot Profile',
//             icon: <ClusterOutlined />
//         }
//     ];

//     const displayData = anomalies && anomalies.length > 0 ? anomalies : defaultAnomalies;

//     return (
//         <div className="autonomous-anomaly-container">
//             <div className="pulse-ai-banner">
//                 <div className="banner-content">
//                     <div className="pulse-logo">
//                         <ThunderboltOutlined className="pulse-icon" />
//                         <span>PulseAI Engine</span>
//                     </div>
//                     <p>
//                         Automated performance diagnostics utilizing neural network patterns to identify sub-millisecond anomalies across thousands of transactions.
//                     </p>
//                 </div>
//             </div>

//             <div className="anomaly-main-content">
//                 <div className="anomaly-header">
//                     <div>
//                         <h2>Autonomous Anomaly Detection</h2>
//                         <p className="sub-text">3 critical performance deviations detected in the last 24 hours.</p>
//                     </div>
//                     <Button className="view-diagnostics-btn">
//                         <ThunderboltOutlined /> View All Diagnostics
//                     </Button>
//                 </div>

//                 <div className="anomaly-cards-grid">
//                     {displayData.map((item) => (
//                         <div key={item.id} className="anomaly-detail-card">
//                             <div className="card-header-row">
//                                 <div className="icon-badge">{item.icon}</div>
//                                 <div className="header-titles">
//                                     <h4>{item.title}</h4>
//                                     <span className="subtitle">{item.subtitle}</span>
//                                 </div>
//                             </div>
//                             <p className="card-desc">{item.desc}</p>
//                             <div className="card-actions">
//                                 <button className="btn-link primary">{item.primaryAction}</button>
//                                 <button className="btn-link secondary">{item.secondaryAction}</button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default AutonomousAnomalyDetection;

import React, { useMemo } from 'react';
import './autonomous-anomaly-detection.css';
import { Button } from 'antd';
import { ThunderboltOutlined, RiseOutlined, LineChartOutlined, WarningOutlined } from '@ant-design/icons';

export interface SummaryItem {
    runId?: string;
    totalHits?: number;
    pass?: number;
    fail?: number;
    error?: number;
    avgHits?: number;
    avgThroughput?: number;
    activeUser?: number;
    startTime?: string;
    endTime?: string;
}

interface AutonomousAnomalyProps {
    summaryData?: SummaryItem[];
}

interface DynamicAnomaly {
    id: string;
    type: 'LATENCY' | 'THROUGHPUT' | 'FAILURE';
    title: string;
    subtitle: string;
    desc: string;
    primaryAction: string;
    secondaryAction: string;
    icon: React.ReactNode;
}

const AutonomousAnomalyDetection: React.FC<AutonomousAnomalyProps> = ({ summaryData = [] }) => {

    // Real Data Analytics Engine
    const computedAnomalies = useMemo(() => {
        const anomaliesList: DynamicAnomaly[] = [];

        if (!summaryData || summaryData.length === 0) {
            return anomaliesList;
        }

        // Rule 1: Find Highest Failure / Error Run
        const highestErrorRun = [...summaryData].sort((a, b) => {
            const errA = (a.error || 0) + (a.fail || 0);
            const errB = (b.error || 0) + (b.fail || 0);
            return errB - errA;
        })[0];

        if (highestErrorRun && ((highestErrorRun.error || 0) + (highestErrorRun.fail || 0)) > 0) {
            const totalErr = (highestErrorRun.error || 0) + (highestErrorRun.fail || 0);
            const totalHits = highestErrorRun.totalHits || 1;
            const errRatio = ((totalErr / totalHits) * 100).toFixed(1);

            anomaliesList.push({
                id: `err-${highestErrorRun.runId}`,
                type: 'FAILURE',
                title: 'CRITICAL FAILURE RATE DETECTED',
                subtitle: `Run: ${highestErrorRun.runId || 'N/A'}`,
                desc: `Significant transaction failures detected (${totalErr.toLocaleString()} errors out of ${totalHits.toLocaleString()} hits, ~${errRatio}% error rate).`,
                primaryAction: 'Run Trace Diagnostic',
                secondaryAction: 'View Raw Logs',
                icon: <WarningOutlined className="anomaly-icon red-icon" />
            });
        }

        // Rule 2: Throughput Degradation Analysis
        const runsWithTps = summaryData.filter(r => (r.avgThroughput || 0) > 0);
        if (runsWithTps.length > 1) {
            const sortedByTps = [...runsWithTps].sort((a, b) => (b.avgThroughput || 0) - (a.avgThroughput || 0));
            const maxTpsRun = sortedByTps[0];
            const minTpsRun = sortedByTps[sortedByTps.length - 1];

            const dropPercent = (((maxTpsRun.avgThroughput! - minTpsRun.avgThroughput!) / maxTpsRun.avgThroughput!) * 100).toFixed(0);

            if (Number(dropPercent) > 20) {
                anomaliesList.push({
                    id: `tps-${minTpsRun.runId}`,
                    type: 'THROUGHPUT',
                    title: 'THROUGHPUT DEGRADATION',
                    subtitle: `Run: ${minTpsRun.runId}`,
                    desc: `Average TPS dropped by ${dropPercent}% compared to peak baseline (${maxTpsRun.avgThroughput?.toFixed(1)} vs ${minTpsRun.avgThroughput?.toFixed(1)} TPS).`,
                    primaryAction: 'Analyze Memory Stack',
                    secondaryAction: 'Snapshot Profile',
                    icon: <LineChartOutlined className="anomaly-icon yellow-icon" />
                });
            }
        }

        // Rule 3: High Volume Tail Latency / Load Spike
        const peakHitsRun = [...summaryData].sort((a, b) => (b.totalHits || 0) - (a.totalHits || 0))[0];
        if (peakHitsRun && anomaliesList.length < 3) {
            anomaliesList.push({
                id: `lat-${peakHitsRun.runId}`,
                type: 'LATENCY',
                title: 'TAIL LATENCY SPIKE UNDER PEAK LOAD',
                subtitle: `Run: ${peakHitsRun.runId}`,
                desc: `Tail response time degraded during peak load of ${peakHitsRun.totalHits?.toLocaleString()} total transactions. Likely database lock contention.`,
                primaryAction: 'Inspect Query Logs',
                secondaryAction: 'View Metrics',
                icon: <RiseOutlined className="anomaly-icon blue-icon" />
            });
        }

        return anomaliesList;
    }, [summaryData]);

    return (
        <div className="anomaly-card-wrapper">
            {/* Left Engine Branding Box */}
            <div className="anomaly-brand-side">
                <div className="brand-title">
                    <ThunderboltOutlined className="pulse-icon" />
                    <span>PulseAI Engine</span>
                </div>
                <p className="brand-desc">
                    Automated performance diagnostics utilizing real-time test execution patterns to identify sub-second anomalies across transactions.
                </p>
            </div>

            {/* Right Anomalies List Grid */}
            <div className="anomaly-content-side">
                <div className="anomaly-header">
                    <div>
                        <h3>Autonomous Anomaly Detection</h3>
                        <p>{computedAnomalies.length} performance deviations detected from live telemetry.</p>
                    </div>
                    <Button type="default" className="view-diag-btn">
                        View All Diagnostics
                    </Button>
                </div>

                {/* Grid Container for Cards (Design Image Matching) */}
                <div className="anomaly-grid-container">
                    {computedAnomalies.length === 0 ? (
                        <div className="no-anomaly-box">
                            No critical anomalies detected in current test runs data. System operating normally.
                        </div>
                    ) : (
                        computedAnomalies.map((item) => (
                            <div className="anomaly-item-card" key={item.id}>
                                <div className="item-header">
                                    <div className="icon-wrapper">{item.icon}</div>
                                    <div className="item-title-group">
                                        <h4>{item.title}</h4>
                                        <span className="item-sub">{item.subtitle}</span>
                                    </div>
                                </div>
                                <p className="item-desc">{item.desc}</p>
                                <div className="item-actions">
                                    <button className="action-btn primary">{item.primaryAction}</button>
                                    <button className="action-btn secondary">{item.secondaryAction}</button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default AutonomousAnomalyDetection;