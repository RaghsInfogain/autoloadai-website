// import React from 'react';
// import './latency-heatmap.css';

// interface LatencyHeatmapProps {
//     coldSpots?: number;
//     warmZones?: number;
//     hotZones?: number;
// }

// const LatencyHeatmap: React.FC<LatencyHeatmapProps> = ({
//     coldSpots = 82,
//     warmZones = 14,
//     hotZones = 4
// }) => {
//     return (
//         <div className="latency-heatmap-panel">
//             <div className="heatmap-header">
//                 <span className="title-tag">LATENCY HEATMAP</span>
//                 <p className="sub-title">Spatial intensity of transaction latency</p>
//             </div>
            
//             <div className="heatmap-img-card">
//                 <img src="/visily-image.jpg" alt="Latency Spectrum" className="spectrum-img" />
//                 <div className="spectrum-overlay">
//                     <span className="overlay-tag cool">COOL (STABLE)</span>
//                     <span className="overlay-tag hot">HOT (HIGH LATENCY)</span>
//                 </div>
//             </div>

//             <div className="heatmap-stats-grid">
//                 <div className="stat-box">
//                     <span className="lbl">COLD SPOTS</span>
//                     <span className="val">{coldSpots}%</span>
//                 </div>
//                 <div className="stat-box">
//                     <span className="lbl">WARM ZONES</span>
//                     <span className="val">{warmZones}%</span>
//                 </div>
//                 <div className="stat-box">
//                     <span className="lbl">HOT ZONES</span>
//                     <span className="val">{hotZones}%</span>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default LatencyHeatmap;

import React from 'react';
import './latency-heatmap.css';

const LatencyHeatmap: React.FC = () => {
    return (
        <div className="latency-heatmap-card">
            <div className="heatmap-header">
                <div>
                    <h3>LATENCY HEATMAP</h3>
                    <p>Spatial Intensity Distribution Across Endpoints</p>
                </div>
                <div className="live-indicator">
                    <span className="dot"></span>
                    <span>Realtime Telemetry</span>
                </div>
            </div>

            {/* Background Image Removed - Replaced with Gradient Wave */}
            <div className="heatmap-visual-wrapper">
                <div className="heatmap-gradient-strip">
                    <div className="heat-zone zone-cold" style={{ flex: '82%' }}>
                        <span className="zone-tag">COLD (82%)</span>
                    </div>
                    <div className="heat-zone zone-warm" style={{ flex: '14%' }}>
                        <span className="zone-tag">WARM (14%)</span>
                    </div>
                    <div className="heat-zone zone-hot" style={{ flex: '4%' }}>
                        <span className="zone-tag">HOT (4%)</span>
                    </div>
                </div>
            </div>

            {/* Heat Breakdown Metrics */}
            <div className="heatmap-stats-grid">
                <div className="stat-box cold-box">
                    <span className="stat-title">COLD SPOTS (&lt;200ms)</span>
                    <span className="stat-value">82%</span>
                </div>
                <div className="stat-box warm-box">
                    <span className="stat-title">WARM ZONES (200ms - 800ms)</span>
                    <span className="stat-value">14%</span>
                </div>
                <div className="stat-box hot-box">
                    <span className="stat-title">HOT ZONES (&gt;800ms)</span>
                    <span className="stat-value">4%</span>
                </div>
            </div>
        </div>
    );
};

export default LatencyHeatmap;