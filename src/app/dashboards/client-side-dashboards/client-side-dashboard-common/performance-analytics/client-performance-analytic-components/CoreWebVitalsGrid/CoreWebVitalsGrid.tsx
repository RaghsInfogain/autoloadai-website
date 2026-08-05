import "./CoreWebVitalsGrid.css";

// const CoreWebVitalsGrid = ({
//   analytics,
// }: any) => {

//   const metrics = [
//     {
//       title: "FCP",
//       value: analytics.fcpValue,
//       target: analytics.fcpTarget,
//       pass: analytics.fcpPass,
//       suffix: "ms",
//     },
//     {
//       title: "LCP",
//       value: analytics.lcpValue,
//       target: analytics.lcpTarget,
//       pass: analytics.lcpPass,
//       suffix: "ms",
//     },
//     {
//       title: "CLS",
//       value: analytics.clsValue,
//       target: analytics.clsTarget,
//       pass: analytics.clsPass,
//       suffix: "",
//     },
//     {
//       title: "TBT",
//       value: analytics.tbtValue,
//       target: analytics.tbtTarget,
//       pass: analytics.tbtPass,
//       suffix: "ms",
//     },
//     {
//       title: "SI",
//       value: analytics.siValue,
//       target: analytics.siTarget,
//       pass: analytics.siPass,
//       suffix: "ms",
//     },
//     {
//       title: "TTI",
//       value: analytics.ttiValue,
//       target: analytics.ttiTarget,
//       pass: analytics.ttiPass,
//       suffix: "ms",
//     },
//   ];

//   return (

//     <div className="analytics-card vitals-card">

//       <div className="vitals-title">
//         Core Web Vitals
//       </div>

//       <div className="vitals-grid">

//         {metrics.map((item) => {

//           const percent =
//             Math.min(
//               100,
//               Math.round(
//                 (item.target /
//                   Math.max(item.value, 1))
//                 * 100
//               )
//             );

//           return (

//             <div
//               key={item.title}
//               className="vital-item"
//             >

//               <div className="vital-top">

//                 <span>
//                   {item.title}
//                 </span>

//                 <span
//                   className={
//                     item.pass
//                       ? "pass"
//                       : "fail"
//                   }
//                 >
//                   {item.pass
//                     ? "PASS"
//                     : "FAIL"}
//                 </span>

//               </div>

//               <div className="vital-value">
//                 {item.value}
//                 {item.suffix}
//               </div>

//               <div className="vital-target">
//                 Target:
//                 {" "}
//                 {item.target}
//                 {item.suffix}
//               </div>

//               {/* <div className="vital-progress">

//                 <div
//                   className="vital-progress-fill"
//                   style={{
//                     width:
//                       `${percent}%`,
//                     background:
//                       item.pass
//                         ? "#22c55e"
//                         : "#ef4444",
//                   }}
//                 />

//               </div> */}
//               <div className="vital-gauge">

//   <div
//     className={`gauge-circle ${
//       item.pass
//         ? "success"
//         : "danger"
//     }`}
//   >

//     <span>
//       {Math.round(percent)}%
//     </span>

//   </div>

// </div>

//             </div>

//           );
//         })}

//       </div>

//     </div>

//   );
// };

// export default CoreWebVitalsGrid;

// import React from 'react';
// import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
// // import './VitalsRadarChart.css';

// interface Props {
//   data: any; // Formatted buildAnalytics object
// }

// const CoreWebVitalsGrid: React.FC<Props> = ({ data }) => {
//   // Parsing real values into relative scaled targets (out of 100) for a perfect shapes layout
//   const chartData = [
//     { subject: 'FCP', Value: data.fcpPass ? 95 : 35 },
//     { subject: 'LCP', Value: data.lcpPass ? 90 : 40 },
//     { subject: 'CLS', Value: data.clsPass ? 98 : 20 },
//     { subject: 'TBT', Value: data.tbtPass ? 92 : 45 },
//     { subject: 'SI', Value: data.siPass ? 88 : 30 },
//     { subject: 'TTI', Value: data.ttiPass ? 90 : 50 },
//   ];

//   return (
//     <div className="radar-chart-card">
//       <h3 className="card-mini-title">Vitals Distribution</h3>
//       <div className="radar-wrapper">
//         <ResponsiveContainer width="100%" height={210}>
//           <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
//             <PolarGrid stroke="#1e293b" />
//             <PolarAngleAxis 
//               dataKey="subject" 
//               tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }} 
//             />
//             <Radar
//               name="Metrics"
//               dataKey="Value"
//               stroke="#22d3ee" /* Cyan Neon line edge */
//               fill="#06b6d4"   /* Cyan transparent background fill */
//               fillOpacity={0.25}
//             />
//           </RadarChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// };

// export default CoreWebVitalsGrid;

import React from 'react';
import './CoreWebVitalsGrid.css';

interface Props {
  data: any; // analytics object mapping scores & vitals pass thresholds
}

const CoreWebVitalsGrid: React.FC<Props> = ({ data }) => {
  // Top horizontal row pills mapping
  const categoryPills = [
    { label: 'Performance', score: data?.performance || 30, color: '#ef4444' },
    { label: 'Accessibility', score: data?.accessibility || 97, color: '#10b981' },
    { label: 'Best Practices', score: data?.bestPractices || 100, color: '#10b981' },
    { label: 'SEO', score: data?.seo || 100, color: '#10b981' },
  ];

  // 6 Internal Core Web Vitals blocks mapping
  const vitalsData = [
    { label: 'FCP', val: '4.69 s', status: 'Poor', colorClass: 'poor-red' },
    { label: 'LCP', val: '12.55 s', status: 'Poor', colorClass: 'poor-red' },
    { label: 'CLS', val: '0.13', status: 'Needs Improvement', colorClass: 'need-amber' },
    { label: 'TBT', val: '1.98 s', status: 'Poor', colorClass: 'poor-red' },
    { label: 'SI', val: '5.55 s', status: 'Needs Improvement', colorClass: 'need-amber' },
    { label: 'TTI', val: '224 ms', status: 'Good', colorClass: 'good-green' },
  ];

  return (
    <div className="vitals-master-right-pane">
      
      {/* --- TOP ROW: 4 CATEGORY PILLS --- */}
      <div className="top-categories-pills-row">
        {categoryPills.map((pill, idx) => (
          <div key={idx} className="category-pill-card">
            <div className="pill-icon-wrap" style={{ color: pill.color }}>📊</div>
            <div className="pill-meta-text">
              <span className="pill-label">{pill.label}</span>
              <span className="pill-score-val" style={{ color: pill.color }}>
                {pill.score}<span className="total-sub">/100</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* --- BOTTOM ROW: 6 CORE WEB VITALS BOXES GRID --- */}
      <div className="core-vitals-container-box">
        <div className="vitals-box-header">
          <span className="vitals-box-title">Core Web Vitals</span>
          <span className="view-all-btn">View all metrics</span>
        </div>

        <div className="vitals-cards-six-grid">
          {vitalsData.map((vital, idx) => (
            <div key={idx} className="vital-micro-box">
              <div className="vital-micro-top">
                <span className="vital-icon-tag">⚡</span>
                <span className="vital-micro-name">{vital.label}</span>
              </div>
              <span className={`vital-micro-value ${vital.colorClass}`}>{vital.val}</span>
              <span className={`vital-micro-status ${vital.colorClass}`}>{vital.status}</span>
              
              {/* Underline Mini Progress Fill */}
              <div className="vital-micro-track">
                <div className={`vital-micro-fill ${vital.colorClass}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default CoreWebVitalsGrid;