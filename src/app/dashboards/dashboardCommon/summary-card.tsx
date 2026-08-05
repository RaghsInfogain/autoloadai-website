// `use client`;
// import React from "react";
// import * as LucideIcons from "lucide-react";
// import "./summary-card.css";

// interface SummaryCardProps {
//   title: string;
//   value: string | number;
//   iconName: keyof typeof LucideIcons; // Lucide icon ka naam string mein
//   color?: string;       // Example: "#3b82f6" (Blue)
//   colorRgb?: string;    // Example: "59, 130, 246" (Glow ke liye)
//   trend?: string;       // Example: "+12.3%"
// }

// const SummaryCard = ({ 
//   title, 
//   value, 
//   iconName, 
//   color = "#3b82f6", 
//   colorRgb = "59, 130, 246", 
//   trend 
// }: SummaryCardProps) => {
  
//   // Lucide icon ko dynamically uthane ke liye
//   const Icon = LucideIcons[iconName] as LucideIcons.LucideIcon;

//   return (
//     <div 
//       className="summary-card" 
//       style={{ "--card-color": color, "--card-color-rgb": colorRgb } as React.CSSProperties}
//     >
//       <div className="summary-card-content">
//         <div className="summary-card-info">
//           <div className="summary-card-header">{title}</div>
//           <div className="summary-card-value">{value}</div>
          
//           {trend && (
//             <div className="summary-card-trend" style={{ color: trend.startsWith('+') ? '#22c55e' : '#ef4444' }}>
//               {trend.startsWith('+') ? '↗' : '↘'} {trend} 
//               <span style={{ color: '#484f58', marginLeft: '4px' }}>vs last run</span>
//             </div>
//           )}
//         </div>

//         <div className="summary-card-icon">
//           {Icon && <Icon size={24} />}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SummaryCard;

`use client`;
import React from "react";
// Hum saare icons ko ek saath 'icons' naam se import karenge
import { icons } from 'lucide-react'; 
import "./summary-card.css";

interface SummaryCardProps {
  title: string;
  value: string | number;
  iconName: keyof typeof icons; // Ye TypeScript ko batayega ki sirf valid icons hi chalen
  variant?: "blue" | "green" | "purple" | "orange";
  trend?: string;
}

const SummaryCard = ({ 
  title, 
  value, 
  iconName, 
  variant = "blue", 
  trend 
}: SummaryCardProps) => {

  // ✅ Icons ko access karne ka sahi tareeka
  const LucideIcon = icons[iconName];
  // const BaseLucideIcon =icons[iconName];

  // Variant ke according CSS variables mapping
  const themeStyles: Record<string, string> = {
    "--card-bg": `var(--summary-${variant}-bg)`,
    "--card-border": `var(--summary-${variant}-border)`,
    "--card-glow-rgb": `var(--summary-${variant}-glow)`,
  };

  return (
    <div className="summary-card" style={themeStyles as React.CSSProperties}>
      <div className="summary-card-content" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <div className="summary-card-info">
          <div className="summary-card-header">{title}</div>
          <div className="summary-card-value">{value}</div>
          <div className="summary-card-baseline" style={{ height: '8px' }}>
            {/* {LucideIcon ? <LucideIcon size={22} strokeWidth={2.5} /> : null} */}
            </div> {/* Value aur trend ke beech thoda space */}
          
          {trend && (
            <div className="summary-card-trend" style={{ 
              color: trend.startsWith('+') ? '#22c55e' : '#ef4444',
              fontSize: '12px',
              marginTop: '8px'
            }}>
              {trend} <span style={{ color: '#484f58' }}>vs last run</span>
            </div>
          )}
        </div>

        <div className="summary-card-icon">
          {/* ✅ Icon render karne ka safe tareeka */}
          {LucideIcon ? <LucideIcon size={22} strokeWidth={2.5} /> : null}  
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;


// import React from "react";
// import { Activity, Zap, Clock, BarChart3, AlertTriangle } from "lucide-react";

// const cards = [
//   {
//     title: "Active Runs",
//     value: "3",
//     icon: <Activity size={20} />,
//     color: "from-purple-500 to-purple-700",
//   },
//   {
//     title: "TPS",
//     value: "2.8K",
//     sub: "+12.3% vs baseline",
//     icon: <Zap size={20} />,
//     color: "from-blue-500 to-blue-700",
//   },
//   {
//     title: "Avg Response Time",
//     value: "245 ms",
//     sub: "-5.2% vs baseline",
//     icon: <Clock size={20} />,
//     color: "from-green-500 to-green-700",
//   },
//   {
//     title: "P95 Latency",
//     value: "680 ms",
//     icon: <BarChart3 size={20} />,
//     color: "from-yellow-500 to-yellow-700",
//   },
//   {
//     title: "P99 Latency",
//     value: "1.2K ms",
//     icon: <BarChart3 size={20} />,
//     color: "from-orange-500 to-orange-700",
//   },
//   {
//     title: "Error Rate",
//     value: "0.8%",
//     icon: <AlertTriangle size={20} />,
//     color: "from-red-500 to-red-700",
//   },
// ];

// export default function DashboardCards() {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-black min-h-screen">
//       {cards.map((card, index) => (
//         <div
//           key={index}
//           className={`relative p-5 rounded-2xl bg-gradient-to-br ${card.color} text-white shadow-lg overflow-hidden`}
//         >
//           <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

//           <div className="relative z-10 flex justify-between items-start">
//             <div>
//               <p className="text-sm text-gray-300 uppercase tracking-wide">
//                 {card.title}
//               </p>
//               <h2 className="text-2xl font-bold mt-2">{card.value}</h2>
//               {card.sub && (
//                 <p className="text-xs mt-1 text-green-300">{card.sub}</p>
//               )}
//             </div>

//             <div className="p-2 rounded-lg bg-white/10">
//               {card.icon}
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
