// import React from 'react';
// import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

// interface Props {
//   analytics: any;
// }

// const RadarCard: React.FC<Props> = ({ analytics }) => {
//   // Scaling down mock parameters relative to max boundaries
//   const chartData = [
//     { subject: 'FCP', score: analytics?.fcpPass ? 90 : 40 },
//     { subject: 'LCP', score: analytics?.lcpPass ? 95 : 30 },
//     { subject: 'CLS', score: analytics?.clsPass ? 92 : 45 },
//     { subject: 'TBT', score: analytics?.tbtPass ? 88 : 35 },
//     { subject: 'SI', score: analytics?.siPass ? 85 : 50 },
//     { subject: 'TTI', score: analytics?.ttiPass ? 92 : 25 },
//   ];

//   return (
//     <div className="premium-neon-card">
//       <h4 className="card-title-header">Core Web Vitals Radar</h4>
//       <div style={{ width: '100%', height: 180, display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '10px' }}>
//         <ResponsiveContainer width="100%" height="100%">
//           <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
//             <PolarGrid stroke="#1e293b" />
//             <PolarAngleAxis tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} dataKey="subject" />
//             <Radar
//               name="Score Metrics"
//               dataKey="score"
//               stroke="#6366f1"
//               fill="#4f46e5"
//               fillOpacity={0.25}
//             />
//           </RadarChart>
//         </ResponsiveContainer>
//       </div>
//       <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '10px', marginTop: '8px', color: '#64748b' }}>
//         <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//           <span style={{ width: '8px', height: '2px', background: '#6366f1' }} /> Your Score
//         </span>
//         <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//           <span style={{ width: '8px', height: '2px', background: '#1e293b', backgroundImage: 'linear-gradient(to right, #1e293b 2px, transparent 2px)', backgroundSize: '4px 2px' }} /> Good Threshold
//         </span>
//       </div>
//     </div>
//   );
// };

// export default RadarCard;
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import './RadarCard.css';

interface Props {
  analytics: any;
}

const RadarCard: React.FC<Props> = ({ analytics }) => {
  // Raw data mapping with absolute parameters
  const chartData = [
    { subject: 'FCP', fullTitle: 'First Contentful Paint', score: analytics?.fcpPass ? 90 : 35, actualVal: analytics?.fcpValue ? `${(analytics.fcpValue / 1000).toFixed(2)}s` : '4.69s', pass: analytics?.fcpPass },
    { subject: 'LCP', fullTitle: 'Largest Contentful Paint', score: analytics?.lcpPass ? 95 : 20, actualVal: analytics?.lcpValue ? `${(analytics.lcpValue / 1000).toFixed(2)}s` : '12.55s', pass: analytics?.lcpPass },
    { subject: 'CLS', fullTitle: 'Cumulative Layout Shift', score: analytics?.clsPass ? 92 : 45, actualVal: analytics?.clsValue || '0.13', pass: analytics?.clsPass },
    { subject: 'TBT', fullTitle: 'Total Blocking Time', score: analytics?.tbtPass ? 88 : 30, actualVal: analytics?.tbtValue ? `${analytics.tbtValue}ms` : '1980ms', pass: analytics?.tbtPass },
    { subject: 'SI', fullTitle: 'Speed Index', score: analytics?.siPass ? 85 : 40, actualVal: analytics?.siValue ? `${(analytics.siValue / 1000).toFixed(2)}s` : '5.55s', pass: analytics?.siPass },
    { subject: 'TTI', fullTitle: 'Time to Interactive', score: analytics?.ttiPass ? 92 : 25, actualVal: analytics?.ttiValue ? `${analytics.ttiValue}ms` : '224ms', pass: analytics?.ttiPass },
  ];

  // Target layer line fixed boundary (Humne isko 70 pe set kiya hai as benchmark)
  const referenceData = chartData.map(d => ({ ...d, targetScore: 70 }));

  // Premium Custom Label Renderer - Jo directly corner par Name + Value dono show karega!
  const renderCustomAxisTick = (props: any) => {
    const { x, y, payload } = props;
    const item = chartData.find(d => d.subject === payload.value);
    if (!item) return null;

    // Status color selection
    const textColor = item.pass ? '#10b981' : '#ef4444';

    return (
      <g transform={`translate(${x},${y})`}>
        {/* Metric Name */}
        <text dy={-4} textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="700">
          {item.subject}
        </text>
        {/* Actual Value rendering just below the name */}
        <text dy={10} textAnchor="middle" fill={textColor} fontSize="10" fontWeight="600">
          {item.actualVal}
        </text>
      </g>
    );
  };

  const RadarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const current = payload[0].payload;
      return (
        <div className="radar-custom-tooltip">
          <p className="radar-tooltip-title">{current.fullTitle}</p>
          <div className="radar-tooltip-divider" />
          <p className="radar-tooltip-value">Value: <span className="highlight-neon">{current.actualVal}</span></p>
          <p className="radar-tooltip-status">
            SLA Target Status: <span className={current.pass ? 'txt-good' : 'txt-poor'}>
              {current.pass ? 'PASSED' : 'BREACHED'}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="premium-neon-card radar-card-container">
      <h4 className="card-title-header">Core Web Vitals Radar</h4>
      
      <div className="radar-chart-frame">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="65%" data={referenceData}>
            <PolarGrid stroke="#1e293b" />
            
            {/* Custom Axis Tick applied here */}
            <PolarAngleAxis dataKey="subject" tick={renderCustomAxisTick} />
            <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
            
            <Tooltip content={<RadarTooltip />} cursor={false} />
            
            {/* Standard Target Ring (Dashed Boundary) */}
            <Radar
              name="Good Threshold Target"
              dataKey="targetScore"
              stroke="#ef4444" /* Red ring to show danger limit */
              fill="none"
              strokeDasharray="4 4"
            />
            
            {/* Real performance area */}
            <Radar
              name="Your Score"
              dataKey="score"
              stroke="#6366f1"
              fill="#4f46e5"
              fillOpacity={0.25}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="radar-legend-footer">
        <div className="radar-legend-item">
          <span className="radar-legend-line line-purple" />
          <span className="radar-legend-txt">Your Current Shape</span>
        </div>
        <div className="radar-legend-item">
          <span className="radar-legend-line line-dashed-red" />
          <span className="radar-legend-txt">SLA Boundary Limit</span>
        </div>
      </div>
    </div>
  );
};

export default RadarCard;