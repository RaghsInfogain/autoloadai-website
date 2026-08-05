"use client";
import React from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  passCount: number;
  failCount: number;
}

const IssueDonut = ({
  passCount,
  failCount,
}: Props) => {

  const data = [
    {
      name: "Pass",
      value: passCount,
    },
    {
      name: "Fail",
      value: failCount,
    },
  ];

  const COLORS = [
    "#22c55e",
    "#ef4444",
  ];

  return (
    <div className="glass-card donut-card">

      <div className="section-title">
        Result Distribution
      </div>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <PieChart>

          <Pie
            data={data}
            innerRadius={70}
            outerRadius={100}
            dataKey="value"
          >
            {data.map(
              (entry, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[index]
                  }
                />
              )
            )}
          </Pie>

          <Tooltip />

        </PieChart>
      </ResponsiveContainer>

      <div className="donut-footer">

        <div className="pass-box">
          PASS : {passCount}
        </div>

        <div className="fail-box">
          FAIL : {failCount}
        </div>

      </div>
    </div>
  );
};

export default IssueDonut;