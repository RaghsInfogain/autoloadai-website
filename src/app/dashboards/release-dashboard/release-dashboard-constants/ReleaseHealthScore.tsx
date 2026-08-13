// import React from 'react';
// import { InfoCircleOutlined } from '@ant-design/icons';
// import './release-health-score.css';

// interface ReleaseHealthScoreProps {
//     score?: number;
//     status?: string;
//     stabilityIndex?: number;
// }

// const ReleaseHealthScore: React.FC<ReleaseHealthScoreProps> = ({
//     score = 92,
//     status = 'OPTIMIZED',
//     stabilityIndex = 98
// }) => {
//     return (
//         <div className="release-health-card">
//             <div className="card-header">
//                 <h3>RELEASE HEALTH SCORE</h3>
//                 <InfoCircleOutlined className="info-icon" />
//             </div>
//             <div className="health-gauge-box">
//                 <img src="/visily-image.png" alt="Gauge Speedometer" className="gauge-bg-img" />
//                 <div className="gauge-overlay-content">
//                     <span className="score-number">{score}</span>
//                     <span className="score-status">{status}</span>
//                 </div>
//             </div>
//             <div className="stability-section">
//                 <div className="stability-label-row">
//                     <span>STABILITY INDEX</span>
//                     <strong>{stabilityIndex}%</strong>
//                 </div>
//                 <div className="progress-bar-container">
//                     <div className="progress-fill" style={{ width: `${stabilityIndex}%` }}></div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ReleaseHealthScore;

// import React from 'react';
// import './release-health-score.css';

// interface ReleaseHealthScoreProps {
//     score?: number;
//     stabilityIndex?: number;
// }

// const ReleaseHealthScore: React.FC<ReleaseHealthScoreProps> = ({ score = 92, stabilityIndex = 98 }) => {
//     // SVG Donut Circle Math
//     const radius = 38;
//     const circumference = 2 * Math.PI * radius;
//     const strokeDashoffset = circumference - (score / 100) * circumference;

//     const getScoreColor = (val: number) => {
//         if (val >= 90) return '#10b981'; // Success Green
//         if (val >= 70) return '#f59e0b'; // Warning Orange
//         return '#ef4444'; // Danger Red
//     };

//     const strokeColor = getScoreColor(score);

//     return (
//         <div className="health-score-card-container">
//             <div className="health-score-header">
//                 <span className="health-title">RELEASE HEALTH SCORE</span>
//                 <span className="health-badge">LIVE</span>
//             </div>

//             <div className="health-score-body">
//                 {/* Dynamic SVG Radial Ring (No Image) */}
//                 <div className="radial-score-wrapper">
//                     <svg className="radial-svg" viewBox="0 0 100 100">
//                         <circle
//                             className="radial-bg"
//                             cx="50"
//                             cy="50"
//                             r={radius}
//                         />
//                         <circle
//                             className="radial-progress"
//                             cx="50"
//                             cy="50"
//                             r={radius}
//                             style={{
//                                 strokeDasharray: circumference,
//                                 strokeDashoffset: strokeDashoffset,
//                                 stroke: strokeColor,
//                             }}
//                         />
//                     </svg>
//                     <div className="radial-score-val" style={{ color: strokeColor }}>
//                         {score}
//                         <span className="score-unit">%</span>
//                     </div>
//                 </div>

//                 {/* Score Details */}
//                 <div className="health-metrics-list">
//                     <div className="metric-row">
//                         <span className="metric-label">STABILITY INDEX</span>
//                         <span className="metric-value green">{stabilityIndex}%</span>
//                     </div>
//                     <div className="metric-row">
//                         <span className="metric-label">RISK STATUS</span>
//                         <span className="metric-value green">LOW RISK</span>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ReleaseHealthScore;

import React from 'react';
import './release-health-score.css';

interface ReleaseHealthScoreProps {
    score?: number;
    stabilityIndex?: number;
    riskStatus?: string;
}

const ReleaseHealthScore: React.FC<ReleaseHealthScoreProps> = ({ 
    score = 86.8, 
    stabilityIndex = 88,
    riskStatus = "LOW"
}) => {
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    // Score Color (Ring & Inner Text)
    const getScoreColor = (val: number) => {
        if (val >= 90) return '#10b981';
        if (val >= 70) return '#f59e0b';
        return '#ef4444';
    };

    // Dynamic Class for Stability Index (Green / Orange / Red)
    const getStabilityClass = (val: number) => {
        if (val >= 90) return 'green';
        if (val >= 70) return 'orange';
        return 'red';
    };

    const strokeColor = getScoreColor(score);
    const stabilityClass = getStabilityClass(stabilityIndex);

    // Dynamic Risk Status Config
    const getRiskBadgeConfig = (status: string) => {
        const cleanStatus = status.toUpperCase().replace(" RISK", "").trim();
        if (cleanStatus === "HIGH") return { class: "high", text: "HIGH" };
        if (cleanStatus === "MEDIUM" || cleanStatus === "MODERATE") return { class: "medium", text: "MED" };
        return { class: "low", text: "LOW" };
    };

    const riskConfig = getRiskBadgeConfig(riskStatus);

    return (
        <div className="health-score-card-container">
            <div className="health-score-header">
                <span className="health-title">RELEASE HEALTH SCORE</span>
                <span className="health-badge">LIVE</span>
            </div>

            <div className="health-score-body">
                {/* SVG Radial Meter */}
                <div className="radial-score-wrapper">
                    <svg className="radial-svg" viewBox="0 0 100 100">
                        <circle className="radial-bg" cx="50" cy="50" r={radius} />
                        <circle
                            className="radial-progress"
                            cx="50"
                            cy="50"
                            r={radius}
                            style={{
                                strokeDasharray: circumference,
                                strokeDashoffset: strokeDashoffset,
                                stroke: strokeColor,
                            }}
                        />
                    </svg>
                    <div className="radial-score-val" style={{ color: strokeColor }}>
                        {score}
                        <span className="score-unit">%</span>
                    </div>
                </div>

                {/* Right Side Metrics Boxes */}
                <div className="health-metrics-list">
                    {/* Stability Index Box */}
                    <div className="metric-row">
                        <div className="metric-label-group">
                            <span className="metric-label">STABILITY</span>
                            <span className="metric-label">INDEX</span>
                        </div>
                        <div className="metric-value-box">
                            <span className={`metric-value ${stabilityClass}`}>
                                {stabilityIndex}%
                            </span>
                        </div>
                    </div>

                    {/* Risk Status Box */}
                    <div className="metric-row">
                        <div className="metric-label-group">
                            <span className="metric-label">RISK</span>
                            <span className="metric-label">STATUS</span>
                        </div>
                        <div className={`risk-pill-badge ${riskConfig.class}`}>
                            <span className="status-dot"></span>
                            {riskConfig.text}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReleaseHealthScore;