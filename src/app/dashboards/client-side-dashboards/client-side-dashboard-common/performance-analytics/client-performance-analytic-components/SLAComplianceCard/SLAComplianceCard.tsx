// gemeni code 

// import React from 'react';
// import './SLAComplianceCard.css';

// interface Props {
//   data: any; // formatted buildAnalytics object
// }

// const SLAComplianceCard: React.FC<Props> = ({ data }) => {
  
//   const complianceItems = [
//     { label: 'FCP Compliance', current: (data.fcpValue / 1000).toFixed(2) + 's', target: (data.fcpTarget / 1000).toFixed(2) + 's', pass: data.fcpPass },
//     { label: 'LCP Compliance', current: (data.lcpValue / 1000).toFixed(2) + 's', target: (data.lcpTarget / 1000).toFixed(2) + 's', pass: data.lcpPass },
//     { label: 'CLS Compliance', current: data.clsValue.toFixed(3), target: data.clsTarget, pass: data.clsPass },
//     { label: 'TBT Compliance', current: data.tbtValue + 'ms', target: data.tbtTarget + 'ms', pass: data.tbtPass },
//   ];

//   return (
//     <div className="sla-compliance-card">
//       <h3 className="card-mini-title">SLA / Target Alignment</h3>
      
//       <div className="sla-list-wrapper">
//         {complianceItems.map((item, index) => (
//           <div key={index} className="sla-row-item">
//             <div className="sla-meta-info">
//               <span className="sla-item-label">{item.label}</span>
//               <span className={`sla-badge ${item.pass ? 'badge-pass' : 'badge-fail'}`}>
//                 {item.pass ? 'PASSED' : 'BREACHED'}
//               </span>
//             </div>
            
//             <div className="sla-bars-comparison">
//               <div className="sla-bar-metric">
//                 <span className="bar-title">Actual:</span>
//                 <span className={`bar-value ${item.pass ? 'text-green' : 'text-red'}`}>{item.current}</span>
//               </div>
//               <div className="sla-bar-metric">
//                 <span className="bar-title">SLA Limit:</span>
//                 <span className="bar-value text-muted">{item.target}</span>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SLAComplianceCard;

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import './SLAComplianceCard.css';

interface Props {
  data: any; 
}

const SLAComplianceCard: React.FC<Props> = ({ data }) => {
  const metricsList = [
    { name: 'FCP (First Contentful Paint)', pass: data?.fcpPass, val: data?.fcpValue, limit: data?.fcpTarget || 1800 },
    { name: 'LCP (Largest Contentful Paint)', pass: data?.lcpPass, val: data?.lcpValue, limit: data?.lcpTarget || 2500 },
    { name: 'CLS (Cumulative Layout Shift)', pass: data?.clsPass, val: data?.clsValue, limit: data?.clsTarget || 0.1 },
    { name: 'TBT (Total Blocking Time)', pass: data?.tbtPass, val: data?.tbtValue, limit: data?.tbtTarget || 200 },
    { name: 'SI (Speed Index)', pass: data?.siPass, val: data?.siValue, limit: data?.siTarget || 3000 },
    { name: 'TTI (Time to Interactive)', pass: data?.ttiPass, val: data?.ttiValue, limit: data?.ttiTarget || 3500 },
  ];

  const goodItems: string[] = [];
  const needsImprovementItems: string[] = [];
  const poorItems: string[] = [];

  metricsList.forEach(m => {
    const value = m.val ?? 0;
    const limit = m.limit;

    if (m.pass) {
      goodItems.push(m.name);
    } else if (value > limit * 1.5) {
      poorItems.push(m.name);
    } else {
      needsImprovementItems.push(m.name);
    }
  });

  const totalMetrics = metricsList.length;
  const compliancePercentage = Math.round(((goodItems.length + needsImprovementItems.length * 0.5) / totalMetrics) * 100);

  const chartData = [
    { name: 'Good', value: goodItems.length, color: '#10b981', items: goodItems },
    { name: 'Needs Improvement', value: needsImprovementItems.length, color: '#f59e0b', items: needsImprovementItems },
    { name: 'Poor', value: poorItems.length, color: '#ef4444', items: poorItems }
  ].filter(item => item.value > 0);

  // Fixed the bracket closing issue here inside CustomTooltip helper
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const currentSlice = payload[0].payload;
      return (
        <div className="sla-custom-tooltip">
          <p className="tooltip-title" style={{ color: currentSlice.color }}>
            {currentSlice.name} ({currentSlice.value})
          </p>
          <div className="tooltip-divider" />
          <ul className="tooltip-items-list">
            {currentSlice.items.map((item: string, idx: number) => (
              <li key={idx} className="tooltip-item-bullet">{item}</li>
            ))}
          </ul>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="premium-neon-card sla-compliance-card-container">
      <h4 className="card-title-header">SLA Compliance</h4>

      <div className="sla-graph-center-wrapper">
        <div className="chart-outer-frame">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={<CustomTooltip />} cursor={false} />
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={75}  /* Pehle 55 tha, ab ring ka andar ka ghera bada kiya */
                outerRadius={95}
                startAngle={90}
                endAngle={-270}
                paddingAngle={chartData.length > 1 ? 4 : 0}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          
          <div className="sla-absolute-center-labels">
            <span className="sla-big-percentage">{compliancePercentage}%</span>
            <span className="sla-sub-lbl">SLA Compliant</span>
          </div>
        </div>
      </div>

      <div className="sla-legends-grid-layout">
        <div className="legend-pill-item" title={goodItems.join(', ') || 'None'}>
          <span className="legend-dot bg-good" />
          <span className="legend-txt">Good ({goodItems.length})</span>
        </div>
        <div className="legend-pill-item" title={needsImprovementItems.join(', ') || 'None'}>
          <span className="legend-dot bg-warning" />
          <span className="legend-txt">Needs Imp. ({needsImprovementItems.length})</span>
        </div>
        <div className="legend-pill-item" title={poorItems.join(', ') || 'None'}>
          <span className="legend-dot bg-poor" />
          <span className="legend-txt">Poor ({poorItems.length})</span>
        </div>
      </div>
    </div>
  );
};

export default SLAComplianceCard;