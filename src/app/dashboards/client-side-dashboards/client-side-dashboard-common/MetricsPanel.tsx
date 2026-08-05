"use client";
// import React from "react";

// interface Props {
//   selectedMetrics: any;
// }

// const MetricsPanel = ({
//   selectedMetrics,
// }: Props) => {

//   const metrics = [
//     {
//       title: "FCP",
//       value:
//         selectedMetrics?.firstContentFulPaint,
//       suffix: "ms",
//     },
//     {
//       title: "LCP",
//       value:
//         selectedMetrics?.lastContentFulPaint,
//       suffix: "ms",
//     },
//     {
//       title: "CLS",
//       value:
//         selectedMetrics?.cumulativeLayoutShift,
//       suffix: "",
//     },
//     {
//       title: "TBT",
//       value:
//         selectedMetrics?.totalBlockingTime,
//       suffix: "ms",
//     },
//     {
//       title: "SI",
//       value:
//         selectedMetrics?.speedIndex,
//       suffix: "ms",
//     },
//     {
//       title: "TTI",
//       value:
//         selectedMetrics?.timeToInteractive,
//       suffix: "ms",
//     },
//   ];

//   return (
//     <div className="metrics-wrapper">

//       {metrics.map((item) => (
//         <div
//           key={item.title}
//           className={`glass-card metric-card`}
//         >
//             <div className="metric-status">
//   GOOD
// </div>
//           <h5>{item.title}</h5>

//           <div className="metric-value">
//             {item.value ?? "-"}
//             {item.suffix}
//           </div>
//         </div>
//       ))}

//     </div>
//   );
// };

// export default MetricsPanel;

import React from "react";
// import { Area } from "recharts/types/cartesian/Area";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
// import { AreaChart } from "lucide-react";

interface Props {
  selectedMetrics: any;
}

// const getMetricStatus = (
//   title: string,
//   value: number
// ) => {
//   switch (title) {
//     case "FCP":
//       if (value <= 1800)
//         return {
//           label: "GOOD",
//           color: "#22c55e",
//         };

//       if (value <= 3000)
//         return {
//           label: "AVERAGE",
//           color: "#f59e0b",
//         };

//       return {
//         label: "POOR",
//         color: "#ef4444",
//       };

//     case "LCP":
//       if (value <= 2500)
//         return {
//           label: "GOOD",
//           color: "#22c55e",
//         };

//       if (value <= 4000)
//         return {
//           label: "AVERAGE",
//           color: "#f59e0b",
//         };

//       return {
//         label: "POOR",
//         color: "#ef4444",
//       };

//     case "CLS":
//       if (value <= 0.1)
//         return {
//           label: "GOOD",
//           color: "#22c55e",
//         };

//       if (value <= 0.25)
//         return {
//           label: "AVERAGE",
//           color: "#f59e0b",
//         };

//       return {
//           label: "POOR",
//           color: "#ef4444",
//       };

//     default:
//       return {
//         label: "GOOD",
//         color: "#22c55e",
//       };
//   }
// };

const getMetricStatus = (
  title: string,
  value: number
) => {

  switch (title) {

    case "FCP":
      if (value <= 1800)
        return {
          label: "GOOD",
          color: "#22c55e",
        };

      if (value <= 3000)
        return {
          label: "NEEDS IMPROVEMENT",
          color: "#f59e0b",
        };

      return {
        label: "POOR",
        color: "#ef4444",
      };

    case "LCP":
      if (value <= 2500)
        return {
          label: "GOOD",
          color: "#22c55e",
        };

      if (value <= 4000)
        return {
          label: "NEEDS IMPROVEMENT",
          color: "#f59e0b",
        };

      return {
        label: "POOR",
        color: "#ef4444",
      };

    case "CLS":
      if (value <= 0.1)
        return {
          label: "GOOD",
          color: "#22c55e",
        };

      if (value <= 0.25)
        return {
          label: "NEEDS IMPROVEMENT",
          color: "#f59e0b",
        };

      return {
        label: "POOR",
        color: "#ef4444",
      };

    case "TBT":
      if (value <= 200)
        return {
          label: "GOOD",
          color: "#22c55e",
        };

      if (value <= 600)
        return {
          label: "NEEDS IMPROVEMENT",
          color: "#f59e0b",
        };

      return {
        label: "POOR",
        color: "#ef4444",
      };

    default:
      return {
        label: "GOOD",
        color: "#22c55e",
      };
  }
};

const MetricsPanel = ({
  selectedMetrics,
}: Props) => {
  const metrics = [
    {
      title: "FCP",
      value:
        selectedMetrics?.firstContentFulPaint,
      suffix: "ms",
    },
    {
      title: "LCP",
      value:
        selectedMetrics?.lastContentFulPaint,
      suffix: "ms",
    },
    {
      title: "CLS",
      value:
        selectedMetrics?.cumulativeLayoutShift,
      suffix: "",
    },
    {
      title: "TBT",
      value:
        selectedMetrics?.totalBlockingTime,
      suffix: "ms",
    },
    {
      title: "SI",
      value:
        selectedMetrics?.speedIndex,
      suffix: "ms",
    },
    {
      title: "TTI",
      value:
        selectedMetrics?.timeToInteractive,
      suffix: "ms",
    },
  ];

//   const buildSparkline = (
//   value: number
// ) =>
//   Array.from(
//     { length: 35 },
//     (_, i) => ({
//       x: i,
//       y:
//         value +
//         (Math.random() * 15 - 7),
//     })
//   );

const buildSparkline = (
  score: "GOOD" | "NEEDS IMPROVEMENT" | "POOR"
) => {

  let base = 80;

  if(score==="GOOD") base = 80;
  if(score==="NEEDS IMPROVEMENT") base = 55;
  if(score==="POOR") base = 30;

  return Array.from(
    { length: 40 },
    (_, i) => ({
      x:i,
      y:
        base +
        (Math.random()*25-12)
    })
  );
};

//   const getMetricStatus = (
//   title: string,
//   value: number
// ) => {

//   switch (title) {

//     case "FCP":
//       if (value <= 1800)
//         return {
//           label: "GOOD",
//           color: "#22c55e",
//         };

//       if (value <= 3000)
//         return {
//           label: "NEEDS IMPROVEMENT",
//           color: "#f59e0b",
//         };

//       return {
//         label: "POOR",
//         color: "#ef4444",
//       };

//     case "LCP":
//       if (value <= 2500)
//         return {
//           label: "GOOD",
//           color: "#22c55e",
//         };

//       if (value <= 4000)
//         return {
//           label: "NEEDS IMPROVEMENT",
//           color: "#f59e0b",
//         };

//       return {
//         label: "POOR",
//         color: "#ef4444",
//       };

//     case "CLS":
//       if (value <= 0.1)
//         return {
//           label: "GOOD",
//           color: "#22c55e",
//         };

//       if (value <= 0.25)
//         return {
//           label: "NEEDS IMPROVEMENT",
//           color: "#f59e0b",
//         };

//       return {
//         label: "POOR",
//         color: "#ef4444",
//       };

//     case "TBT":
//       if (value <= 200)
//         return {
//           label: "GOOD",
//           color: "#22c55e",
//         };

//       if (value <= 600)
//         return {
//           label: "NEEDS IMPROVEMENT",
//           color: "#f59e0b",
//         };

//       return {
//         label: "POOR",
//         color: "#ef4444",
//       };

//     default:
//       return {
//         label: "GOOD",
//         color: "#22c55e",
//       };
//   }
// };

  return (
    <div className="metrics-wrapper">

    {metrics.map((item) => {

  const metricValue =
    Number(item.value || 0);

  const status =
    getMetricStatus(
      item.title,
      metricValue
    );

  return (

    <div
      key={item.title}
      className="glass-card metric-card-v2"
    >

      <div
        className="metric-status"
        style={{
          background:
            `${status.color}20`,
          color: status.color,
        }}
      >
        {status.label}
      </div>

      <h5>{item.title}</h5>

      <div
        className="metric-value"
        style={{
          color: status.color,
        }}
      >
        {item.value ?? "-"}
        {item.suffix}
      </div>

      <div className="metric-sparkline">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart
            data={buildSparkline(
              status.label as "GOOD" | "NEEDS IMPROVEMENT" | "POOR"
            )}
          >

            <defs>

              <linearGradient
                id={`metric-${item.title}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={
                    status.color
                  }
                  stopOpacity={0.4}
                />

                <stop
                  offset="100%"
                  stopColor={
                    status.color
                  }
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <Area
              type="natural"
              dataKey="y"
              stroke={status.color}
              strokeWidth={1.5}
              fill={`url(#metric-${item.title})`}
              isAnimationActive={
                false
              }
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>

  );
})}

    </div>
  );
};

export default MetricsPanel;