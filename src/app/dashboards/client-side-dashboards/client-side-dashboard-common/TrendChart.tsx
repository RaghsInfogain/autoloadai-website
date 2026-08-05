"use client";
import React from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface Props {
  chartData: any[];
}

const TrendChart = ({
  chartData,
}: Props) => {
  return (
    <div className="glass-card trend-card">

      <div className="section-title">
        Performance Trend
      </div>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <LineChart data={chartData}>

          <CartesianGrid
            strokeDasharray="3 3"
          />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="performance"
            stroke="#00e5ff"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="accessibility"
            stroke="#22c55e"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            // dataKey="seo"
            dataKey="bestPractices"
            stroke="#f59e0b"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
};

export default TrendChart;