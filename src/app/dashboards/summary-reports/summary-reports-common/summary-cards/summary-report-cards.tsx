// import React from "react";
// import { Spin } from "antd";
// import * as Icons from "lucide-react";
// import { LucideProps } from "lucide-react";
// import "./summary-card.css";

// // Interface for props safety
// interface SummaryDataItem {
//   label: string;
//   value: string | number;
//   trend?: boolean;
//   trendType?: "up" | "down";
// }

// interface SummaryCardProps {
//   title: string;
//   subtitle?: string;
//   iconName: keyof typeof Icons; // Lucide icon name as string
//   iconColor?: string;
//   bgColor?: string;
//   width?: string | number;
//   maxHeight?: string;
//   padding?: string;
//   spinning?: boolean;
//   data?: SummaryDataItem[];
// }

// const SummaryCard: React.FC<SummaryCardProps> = ({
//   title,
//   subtitle,
//   iconName,
//   iconColor = "#38bdf8",
//   bgColor,
//   width,
//   maxHeight = "auto",
//   padding = "24px",
//   spinning = false,
//   data,
// }) => {
//   // Dynamic Icon component rendering
//   const LucideIcon = (Icons[iconName] as React.FC<LucideProps>) || Icons.LayoutDashboard;

//   return (
//     <div
//       className="modern-summary-card"
//       style={{
//         background: bgColor || "rgba(30, 41, 59, 0.5)",
//         width: width,
//         maxHeight: maxHeight,
//         padding: padding,
//       }}
//     >
//       {/* Background Glossy Effect */}
//       <div className="card-glass-shine" />

//       <div className="card-header">
//         <div className="icon-container" style={{ borderColor: `${iconColor}33` }}>
//           <LucideIcon size={22} color={iconColor} strokeWidth={2.2} />
//         </div>
//         <div className="title-area">
//           <h3 className="card-main-title">{title}</h3>
//           {subtitle && <p className="card-subtitle">{subtitle}</p>}
//         </div>
//       </div>

//       <div className="card-body">
//         <Spin spinning={spinning}>
//           <div className="data-grid">
//             {data?.map((row, idx) => (
//               <div key={idx} className="data-row">
//                 <span className="data-label">{row.label}</span>
//                 <div className="data-value-group">
//                   <span className="data-value">{row.value}</span>
//                   {row.trend && (
//                     <span className={`trend-indicator ${row.trendType}`}>
//                       {row.trendType === "up" ? (
//                         <Icons.TrendingUp size={14} />
//                       ) : (
//                         <Icons.TrendingDown size={14} />
//                       )}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Spin>
//       </div>

//       {/* Decorative SVG/Blob at the bottom */}
//       <div className="card-decoration">
//         <div className="blob" style={{ background: iconColor }} />
//       </div>
//     </div>
//   );
// };

// export default SummaryCard;

// import React from "react";
// import { Spin, Progress } from "antd";
// import * as Icons from "lucide-react";
// import "./summary-report-card.css";

// interface SummaryCardProps {
//   title: string;
//   subtitle: string;
//   mainValue: string | number;
//   secondaryValue?: string;
//   iconName: keyof typeof Icons;
//   statusText: string;      // e.g., "Live", "Active"
//   percentage: number;      // For the circular gauge (e.g., 80)
//   color: string;           // Theme color (Orange, Purple, etc.)
//   bgColor: string;         // Light background color
//   chartData: number[];     // Array for the bottom bars
//   spinning?: boolean;
// }

// const SummaryReportsCard: React.FC<SummaryCardProps> = ({
//   title,
//   subtitle,
//   mainValue,
//   secondaryValue,
//   iconName,
//   statusText,
//   percentage,
//   color,
//   bgColor,
//   chartData,
//   spinning = false,
// }) => {
//   const LucideIcon = (Icons[iconName] as any) || Icons.Activity;

//   return (
//     <div className="perf-card" style={{ backgroundColor: bgColor, border: `1px solid ${color}33` }}>
//       <Spin spinning={spinning}>
//         {/* Top Header Row */}
//         <div className="perf-card-header">
//           <div className="perf-icon-box" style={{ backgroundColor: `${color}15` }}>
//             <LucideIcon size={20} color={color} strokeWidth={2.5} />
//           </div>
//           <div className="perf-status-box">
//             <div className="status-badge" style={{ color: color }}>
//               <span className="dot" style={{ backgroundColor: color }}></span>
//               {statusText}
//             </div>
//             <Progress 
//               type="circle" 
//               percent={percentage} 
//               size={45} 
//               strokeColor={color} 
//               format={(percent) => <span style={{ fontSize: '10px', color: '#333', fontWeight: 'bold' }}>{percent}%</span>}
//             />
//           </div>
//         </div>

//         {/* Content Section */}
//         <div className="perf-card-body">
//           <div className="perf-title">{title}</div>
//           <div className="perf-subtitle">{subtitle}</div>
//           <div className="perf-main-value" style={{ color: '#1a1a1a' }}>{mainValue}</div>
//           <div className="perf-sec-value">{secondaryValue}</div>
//         </div>

//         {/* Bottom Bar Chart Section */}
//         <div className="perf-mini-chart">
//           {chartData.map((val, i) => (
//             <div 
//               key={i} 
//               className="chart-bar" 
//               style={{ 
//                 height: `${val}%`, 
//                 backgroundColor: color,
//                 opacity: 0.6 + (i / chartData.length) * 0.4 
//               }} 
//             />
//           ))}
//         </div>
//       </Spin>
//     </div>
//   );
// };

// export default SummaryReportsCard;

import React from "react";
import { Spin, Progress } from "antd";
import * as Icons from "lucide-react";
import "./summary-report-card.css";

interface SummaryCardProps {
  title: string;
  subtitle: string;
  mainValue: string | number;
  secondaryValue?: string | React.ReactNode;
  iconName: keyof typeof Icons;
  statusText: string;
  percentage: number;
  color: string;
  bgColor: string;
  chartData: number[];
  spinning?: boolean;
  width?: string | number; // Optional width for the card
  onValueClick?: () => void; // Modal kholne ke liye function
}

const SummaryReportsCard: React.FC<SummaryCardProps> = ({
  title,
  subtitle,
  mainValue,
  secondaryValue,
  iconName,
  statusText,
  percentage,
  color,
  bgColor,
  chartData,
  spinning = false,
  width,
  onValueClick
}) => {
  const LucideIcon = (Icons[iconName] as any) || Icons.Activity;

  return (
    <div 
      className="perf-card" 
      style={{ width: width || '24%', backgroundColor: bgColor, border: `1px solid ${color}33` }}
    >
      <Spin spinning={spinning}>
        {/* Header: Icon and Circular Gauge */}
        <div className="perf-card-header">
          <div className="perf-icon-box" style={{ backgroundColor: `${color}15` }}>
            <LucideIcon size={20} color={color} strokeWidth={2.5} />
          </div>
          <div className="perf-status-box">
            <div className="status-badge" style={{ color: color }}>
              <span className="dot" style={{ backgroundColor: color }}></span>
              {statusText}
            </div>
           
          </div>
        </div>

        {/* Content Section */}
        <div className="perf-card-body">
          <div className="perf-card-body-right">
          <div className="perf-title">{title}</div>
          <div className="perf-subtitle">{subtitle}</div>
          <div 
            className={`perf-main-value ${onValueClick ? 'clickable' : ''}`} 
            onClick={onValueClick}
          >
            {mainValue}
          </div>
          <div className="perf-sec-value">{secondaryValue}</div>
          </div>
           <Progress 
              type="circle" 
              percent={percentage} 
              size={45} 
              strokeColor={color} 
              format={(percent) => <span className="gauge-text">{percent}%</span>}
            />
        </div>

        {/* Bottom Mini Bar Chart */}
        <div className="perf-mini-chart">
          {chartData.map((val, i) => (
            <div 
              key={i} 
              className="chart-bar" 
              style={{ 
                height: `${val}%`, 
                backgroundColor: color,
                opacity: 0.5 + (i / chartData.length) * 0.5 
              }} 
            />
          ))}
        </div>
      </Spin>
    </div>
  );
};

export default SummaryReportsCard;