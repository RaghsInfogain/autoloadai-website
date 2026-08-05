// `use client`;
// import React from 'react';
// import * as LucideIcons from 'lucide-react';
// import './live-stats-grid.css';

// // Har metric ke liye configuration
// const metricsConfig = [
//   { 
//     id: 'activeUsers', 
//     label: 'Active Users', 
//     icon: 'Users', 
//     accentRgb: '139, 148, 158', // Greyish
//     footerLabel: 'of 1.5K target' 
//   },
//   { 
//     id: 'throughput', 
//     label: 'Throughput', 
//     icon: 'Zap', 
//     accentRgb: '168, 85, 247', // Purple
//     footerLabel: 'TPS',
//     coloredValue: true 
//   },
//   { 
//     id: 'avgResponse', 
//     label: 'Avg Response', 
//     icon: 'Clock', 
//     accentRgb: '34, 197, 94', // Green
//     footerLabel: 'ms',
//     coloredValue: true 
//   },
//   { 
//     id: 'p95', 
//     label: 'P95 Response', 
//     icon: 'Target', 
//     accentRgb: '245, 158, 11', // Orange
//     footerLabel: 'ms',
//     coloredValue: true 
//   },
//   { 
//     id: 'errorRate', 
//     label: 'Error Rate', 
//     icon: 'AlertTriangle', 
//     accentRgb: '239, 68, 68', // Red
//     footerLabel: 'threshold: 1%',
//     coloredValue: true 
//   }
// ];

// const LiveStatsGrid = ({ data }: any) => {
//   return (
//     <div className="stats-grid">
//       {metricsConfig.map((config) => {
//         const Icon = (LucideIcons as any)[config.icon];
//         const value = data[config.id];

//         return (
//           <div 
//             key={config.id} 
//             className="stat-card" 
//             style={{ '--accent-rgb': config.accentRgb } as any}
//           >
//             <div className="stat-card-header">
//               <Icon size={16} className="stat-card-icon" />
//               <span>{config.label}</span>
//             </div>
            
//             <div className={`stat-card-value ${config.coloredValue ? 'colored' : ''}`}>
//               {value}
//             </div>

//             <div className="stat-card-footer">
//               {config.footerLabel}
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default LiveStatsGrid;

// `use client`;
// import React from 'react';
// import * as LucideIcons from 'lucide-react';
// import './live-stats-grid.css';

// const metricsConfig = [
//   { id: 'activeUsers', label: 'Active Users', icon: 'Users', accentRgb: '139, 148, 158', footerLabel: 'of 1.5K target' },
//   { id: 'throughput', label: 'Throughput', icon: 'Zap', accentRgb: '168, 85, 247', footerLabel: 'TPS', coloredValue: true },
//   { id: 'avgResponse', label: 'Avg Response', icon: 'Clock', accentRgb: '34, 197, 94', footerLabel: 'ms', coloredValue: true },
//   { id: 'p95', label: 'P95 Response', icon: 'Target', accentRgb: '245, 158, 11', footerLabel: 'ms', coloredValue: true },
//   { id: 'errorRate', label: 'Error Rate', icon: 'AlertTriangle', accentRgb: '239, 68, 68', footerLabel: 'threshold: 1%', coloredValue: true }
// ];

// const LiveStatsGrid = ({ data }: any) => {
  
//   // ✅ Value Formatter: 1000 -> 1K
//   const formatValue = (val: any) => {
//     const num = parseFloat(val);
//     if (isNaN(num) || num < 1000) return val;
//     return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
//   };

//   return (
//     <div className="stats-grid">
//       {metricsConfig.map((config) => {
//         const Icon = (LucideIcons as any)[config.icon];
//         const rawValue = data[config.id];
//         const displayValue = formatValue(rawValue);

//         return (
//           <div 
//             key={config.id} 
//             className="stat-card" 
//             /* Yahan hum RGB variable pass kar rahe hain jo CSS mein use hoga */
//             style={{ '--accent-rgb': config.accentRgb } as React.CSSProperties}
//           >
//             <div className="stat-card-header">
//               <Icon size={16} className="stat-card-icon" />
//               <span>{config.label}</span>
//             </div>
            
//             <div className={`stat-card-value ${config.coloredValue ? 'colored' : ''}`}>
//               {displayValue}
//             </div>

//             <div className="stat-card-footer">
//               {config.footerLabel}
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default LiveStatsGrid;

'use client';
import React from 'react';
import * as LucideIcons from 'lucide-react';
import './live-stats-grid.css';

// ---------------- CONFIG ----------------
const metricsConfig = [
  { id: 'activeUsers', label: 'Active Users', icon: 'Users', accentRgb: '139, 148, 158', footerLabel: 'of 500 target' },
  { id: 'throughput', label: 'Throughput', icon: 'Zap', accentRgb: '168, 85, 247', footerLabel: 'TPS', coloredValue: true },
  { id: 'avgResponse', label: 'Avg Response', icon: 'Clock', accentRgb: '34, 197, 94', footerLabel: 'ms', coloredValue: true },
  { id: 'p95', label: 'P95 Response', icon: 'Target', accentRgb: '245, 158, 11', footerLabel: 'ms', coloredValue: true },
  { id: 'errorRate', label: 'Error Rate', icon: 'AlertTriangle', accentRgb: '239, 68, 68', footerLabel: 'threshold: 1%', coloredValue: true }
];

// ---------------- FORMATTERS ----------------

// ✅ K / M / B formatter
const formatNumber = (value: number | string): string => {
  const num = Number(value);

  if (isNaN(num)) return "0";

  if (num >= 1_000_000_000) {
    return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
  }

  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  }

  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  }

  return num.toString();
};

// ✅ Throughput formatter (Bytes → KB → MB → GB)
const formatThroughput = (value: number | string): string => {
  const val = Number(value);

  if (isNaN(val) || val === 0) return "0 B";

  const KB = 1024;
  const MB = KB * 1024;
  const GB = MB * 1024;

  if (val >= GB) {
    return (val / GB).toFixed(2).replace(/\.0$/, "") + " GB";
  }

  if (val >= MB) {
    return (val / MB).toFixed(2).replace(/\.0$/, "") + " MB";
  }

  if (val >= KB) {
    return (val / KB).toFixed(2).replace(/\.0$/, "") + " KB";
  }

  return val + " B";
};

// ---------------- COMPONENT ----------------

interface LiveStatsGridProps {
  data: any;
}

const LiveStatsGrid: React.FC<LiveStatsGridProps> = ({ data }) => {
  return (
    <div className="stats-grid">
      {metricsConfig.map((config) => {
        const Icon = (LucideIcons as any)[config.icon];

        const rawValue = data?.[config.id];

        // 🔥 Smart Formatting
        let displayValue: string;

        if (config.id === "throughput") {
          displayValue = formatThroughput(rawValue);
        } else {
          displayValue = formatNumber(rawValue);
        }

        return (
          <div
            key={config.id}
            className="stat-card"
            style={{ '--accent-rgb': config.accentRgb } as React.CSSProperties}
          >
            {/* Header */}
            <div className="stat-card-header">
              <Icon size={16} className="stat-card-icon" />
              <span>{config.label}</span>
            </div>

            {/* Value */}
            <div className={`stat-card-value ${config.coloredValue ? 'colored' : ''}`}>
              {displayValue}
            </div>

            {/* Footer */}
            <div className="stat-card-footer">
              {config.footerLabel}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default LiveStatsGrid;