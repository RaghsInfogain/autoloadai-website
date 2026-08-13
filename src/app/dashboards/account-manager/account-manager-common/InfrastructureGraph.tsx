"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./InfrastructureGraph.css";

interface GraphDataPoint {
  month: string;
  performance: number;
  adoption: number;
}

const defaultData: GraphDataPoint[] = [
  { month: "Oct", performance: 45, adoption: 30 },
  { month: "Nov", performance: 52, adoption: 38 },
  { month: "Dec", performance: 48, adoption: 35 },
  { month: "Jan", performance: 68, adoption: 55 },
  { month: "Feb", performance: 70, adoption: 58 },
  { month: "Mar", performance: 85, adoption: 72 },
];

export const InfrastructureGraph: React.FC = () => {
  return (
    <div className="w-full bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 mb-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-white text-base font-semibold m-0 flex items-center gap-2">
            <span className="text-blue-500">⚡</span> Infrastructure Progress Tracking
          </h3>
          <p className="text-[#64748b] text-xs mt-1">
            Real-time analysis of system performance vs. user adoption
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-blue-400">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span> Performance
          </span>
          <span className="flex items-center gap-1.5 text-purple-400">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span> Adoption
          </span>
        </div>
      </div>

      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={defaultData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorAdopt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="month" stroke="#64748b" tickLine={false} fontSize={12} />
            <YAxis stroke="#64748b" tickLine={false} fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#090e17",
                borderColor: "#1e293b",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Area
              type="monotone"
              dataKey="performance"
              stroke="#2563eb"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorPerf)"
            />
            <Area
              type="monotone"
              dataKey="adoption"
              stroke="#8b5cf6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorAdopt)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};