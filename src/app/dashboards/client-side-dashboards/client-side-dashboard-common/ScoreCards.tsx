"use client";
// import React from "react";
// import {
//   CircularProgressbar,
// } from "react-circular-progressbar";

// import "react-circular-progressbar/dist/styles.css";

// interface Props {
//   selectedMetrics: any;
// }

// const ScoreCards = ({
//   selectedMetrics,
// }: Props) => {
//   const cards = [
//     {
//       title: "Performance",
//       value:
//         Math.round(
//           (selectedMetrics?.performanceScore ||
//             0) * 100
//         ),
//     },
//     {
//       title: "Accessibility",
//       value:
//         Math.round(
//           (selectedMetrics?.accessibility ||
//             0) * 100
//         ),
//     },
//     {
//       title: "Best Practices",
//       value:
//         Math.round(
//           (selectedMetrics?.bestPractices ||
//             0) * 100
//         ),
//     },
//     {
//       title: "SEO",
//       value:
//         Math.round(
//           (selectedMetrics?.seo || 0) * 100
//         ),
//     },
//   ];

//   return (
//     <div className="score-cards">

//       {cards.map((card) => (
//         <div
//           key={card.title}
//           className="glass-card score-card"
//         >
//           <div className="score-ring">
//             <CircularProgressbar
//               value={card.value}
//               text={`${card.value}%`}
//             />
//           </div>

//           {/* <div className="score-info">
//             <h4>{card.title}</h4>
//             <p>Quality Score</p>
//           </div> */}
//           <div className="score-info">
//   <h4>{card.title}</h4>

//   <div className="score-value">
//     {card.value}%
//   </div>

//   <div className="score-trend">
//     ↗ +4%
//   </div>
// </div>
//         </div>
//       ))}

//     </div>
//   );
// };

// export default ScoreCards;

// import React from "react";
// import {
//   CircularProgressbar,
//   buildStyles,
// } from "react-circular-progressbar";

// interface Props {
//   selectedMetrics: any;
// }

// const getColor = (score: number) => {
//   if (score < 50)
//     return {
//       color: "#ff4d5a",
//       glow: "rgba(255,77,90,.25)",
//     };

//   if (score < 90)
//     return {
//       color: "#f59e0b",
//       glow: "rgba(245,158,11,.25)",
//     };

//   return {
//     color: "#52c41a",
//     glow: "rgba(82,196,26,.25)",
//   };
// };

// const cards = (data: any) => [
//   {
//     title: "Performance",
//     value: Math.round(
//       (data?.performanceScore || 0) * 100
//     ),
//   },
//   {
//     title: "Accessibility",
//     value: Math.round(
//       (data?.accessibility || 0) * 100
//     ),
//   },
//   {
//     title: "Best Practices",
//     value: Math.round(
//       (data?.bestPractices || 0) * 100
//     ),
//   },
//   {
//     title: "SEO",
//     value: Math.round(
//       (data?.seo || 0) * 100
//     ),
//   },
// ];

// const ScoreCards = ({
//   selectedMetrics,
// }: Props) => {
//   return (
//     <div className="score-cards">

//       {cards(selectedMetrics).map(
//         (card) => {
//           const theme =
//             getColor(card.value);

//           return (
//             <div
//               key={card.title}
//               className="glass-card score-card-v2"
//             >
//               <div className="score-header">

//                 <h3>{card.title}</h3>

//               </div>

//               <div className="score-content">

//                 <div
//                   className="score-ring-v2"
//                   style={{
//                     boxShadow: `0 0 30px ${theme.glow}`,
//                   }}
//                 >
//                   <CircularProgressbar
//                     value={card.value}
//                     text={`${card.value}%`}
//                     styles={buildStyles({
//                       pathColor:
//                         theme.color,
//                       textColor:
//                         "#fff",
//                       trailColor:
//                         "rgba(255,255,255,.08)",
//                     })}
//                   />
//                 </div>

//                 <div className="score-right">

//                   <div
//                     className="score-big"
//                     style={{
//                       color:
//                         theme.color,
//                     }}
//                   >
//                     {card.value}%
//                   </div>

//                   <div className="score-label">
//                     Score
//                   </div>

//                 </div>

//               </div>

//               <div
//                 className="mini-chart"
//                 style={{
//                   background: `linear-gradient(
//                     180deg,
//                     transparent,
//                     ${theme.glow}
//                   )`,
//                 }}
//               >
//                 <svg
//                   viewBox="0 0 300 60"
//                   preserveAspectRatio="none"
//                 >
//                   <path
//                     d="
//                     M0 45
//                     L20 40
//                     L40 44
//                     L60 25
//                     L80 30
//                     L100 22
//                     L120 28
//                     L140 18
//                     L160 25
//                     L180 12
//                     L200 18
//                     L220 10
//                     L240 15
//                     L260 8
//                     L280 16
//                     L300 6
//                   "
//                     fill="none"
//                     stroke={
//                       theme.color
//                     }
//                     strokeWidth="3"
//                   />
//                 </svg>
//               </div>

//             </div>
//           );
//         }
//       )}

//     </div>
//   );
// };

// export default ScoreCards;

import React from "react";
import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

interface Props {
  selectedMetrics: any;
}

// const getColor = (value: number) => {
//   if (value < 50) return "#ff4d5a";
//   if (value < 90) return "#ffb020";
//   return "#56d364";
// };
// const getColor = (
//   title:string,
//   value:number
// ) => {

//   if(title==="Performance"){
//     if(value<50) return "#ff4d5a";
//     if(value<90) return "#ffb020";
//     return "#56d364";
//   }

//   if(title==="Accessibility")
//     return "#56d364";

//   if(title==="Best Practices")
//     return "#ffb020";

//   if(title==="SEO")
//     return "#56d364";

//   return "#56d364";
// };

// const buildTrendData = (
//   value: number
// ) => {
//   return Array.from(
//     { length: 40 },
//     (_, i) => ({
//       x: i,
//       y:
//         Math.max(
//           0,
//           Math.min(
//             100,
//             value +
//               (Math.random() * 14 - 7)
//           )
//         ),
//     })
//   );
// };
const getColor = (
  title: string,
  value: number
) => {
  if (title === "Performance") {
    if (value < 50) return "#ff4d5a";
    if (value < 90) return "#ffb020";
    return "#56d364";
  }

  if (title === "Accessibility")
    return "#56d364";

  if (title === "Best Practices")
    return "#ffb020";

  if (title === "SEO")
    return "#56d364";

  return "#56d364";
};

const buildTrendData = (
  value: number
) =>
  Array.from(
    { length: 60 },
    (_, i) => ({
      x: i,
      y:
        value +
        (Math.random() * 20 - 10),
    })
  );

const cards = (data: any) => [
  {
    title: "Performance",
    value: Math.round(
      (data?.performanceScore || 0) * 100
    ),
  },
  {
    title: "Accessibility",
    value: Math.round(
      (data?.accessibility || 0) * 100
    ),
  },
  {
    title: "Best Practices",
    value: Math.round(
      (data?.bestPractices || 0) * 100
    ),
  },
  {
    title: "SEO",
    value: Math.round(
      (data?.seo || 0) * 100
    ),
  },
];

const ScoreCards = ({
  selectedMetrics,
}: Props) => {
  return (
    <div className="score-cards">

      {cards(selectedMetrics).map((card) => {
        const color = getColor(card.title, card.value);

        return (
//           <div
//             key={card.title}
//             className="glass-card score-card-v2"
//           >
//             <h4>{card.title}</h4>

//             <div className="score-top">

//               <div className="score-ring-mini">
//                 <CircularProgressbar
//                   value={card.value}
//                   text={`${card.value}%`}
//                   styles={buildStyles({
//                     pathColor: color,
//                     textColor: "#fff",
//                     trailColor:
//                       "rgba(255,255,255,.08)",
//                   })}
//                 />
//               </div>

//               <div className="score-content">
//                 <div
//                   className="score-number"
//                   style={{
//                     color,
//                   }}
//                 >
//                   {card.value}%
//                 </div>

//                 <div className="score-label">
//                   Score
//                 </div>
//               </div>

//             </div>
//             <div className="score-mini-chart">
//     {Array.from({ length: 60 }).map(
//       (_, i) => (
//         <span
//           key={i}
//           style={{
//             height: `${
//               15 +
//               Math.random() * 40
//             }px`,
//           }}
//         />
//       )
//     )}
//   </div>

//             {/* <div
//               className="sparkline"
//               style={{
//                 background: `linear-gradient(
//                   to top,
//                   ${color}25,
//                   transparent
//                 )`,
//               }}
//             >
//                <svg
//     viewBox="0 0 100 30"
//     preserveAspectRatio="none"
//   >
//     <path
//       d="
//       M0 24
//       L2 23
//       L4 25
//       L6 22
//       L8 24
//       L10 21
//       L12 23
//       L14 20
//       L16 24
//       L18 22
//       L20 19
//       L22 21
//       L24 18
//       L26 22
//       L28 20
//       L30 17
//       L32 19
//       L34 15
//       L36 18
//       L38 16
//       L40 14
//       L42 17
//       L44 13
//       L46 16
//       L48 12
//       L50 15
//       L52 11
//       L54 14
//       L56 10
//       L58 13
//       L60 11
//       L62 9
//       L64 12
//       L66 8
//       L68 11
//       L70 7
//       L72 10
//       L74 8
//       L76 6
//       L78 9
//       L80 5
//       L82 8
//       L84 6
//       L86 4
//       L88 7
//       L90 5
//       L92 3
//       L94 6
//       L96 4
//       L98 2
//       L100 5
//       "
//       fill="none"
//       stroke={color}
//       strokeWidth="0.8"
//       strokeLinecap="round"
//     />
//   </svg>
//             </div> */}
//             <div className="sparkline-chart">

//   <ResponsiveContainer
//     width="100%"
//     height="100%"
//   >
//     <AreaChart
//       data={buildTrendData(
//         card.value
//       )}
//     >
//       <defs>
//         <linearGradient
//           id={`gradient-${card.title}`}
//           x1="0"
//           y1="0"
//           x2="0"
//           y2="1"
//         >
//           <stop
//             offset="0%"
//             stopColor={color}
//             stopOpacity={0.4}
//           />

//           <stop
//             offset="100%"
//             stopColor={color}
//             stopOpacity={0}
//           />
//         </linearGradient>
//       </defs>

//       <Area
//         type="monotone"
//         dataKey="y"
//         stroke={color}
//         strokeWidth={1}
//         fill={`url(#gradient-${card.title})`}
//       />
//     </AreaChart>
//   </ResponsiveContainer>

// </div>

//           </div>
<div
  key={card.title}
  className="glass-card score-card-v2"
>
  <h4>{card.title}</h4>

  <div className="score-top">

    <div className="score-ring-mini">
      {/* <CircularProgressbar
        value={card.value}
        text={`${card.value}%`}
        styles={buildStyles({
    pathColor: color,
    textColor: "#fff",
    trailColor: "rgba(255,255,255,.08)",
    textSize: "20px",
  })}
      /> */}
      <CircularProgressbar
    value={card.value}
    styles={buildStyles({
      pathColor: color,
      trailColor:
        "rgba(255,255,255,.08)",
    })}
  />

  <div className="score-center-text">
    {card.value}%
  </div>

    </div>

    <div className="score-content">
      <div
        className="score-number"
        style={{ color }}
      >
        {card.value}%
      </div>

      <div className="score-label">
        Quality Score
      </div>
    </div>

  </div>

  <div className="sparkline-chart">

    <ResponsiveContainer
      width="100%"
      height="100%"
    >
      <AreaChart
        data={buildTrendData(
          card.value
        )}
        margin={{
          top: 0,
          right: 0,
          left: 0,
          bottom: 0,
        }}
      >
        <defs>

          <linearGradient
            id={`g-${card.title.replaceAll(
              " ",
              "-"
            )}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor={color}
              stopOpacity={0.45}
            />

            <stop
              offset="100%"
              stopColor={color}
              stopOpacity={0}
            />

          </linearGradient>

        </defs>

        <Area
          type="natural"
          dataKey="y"
          stroke={color}
          strokeWidth={1}
          fill={`url(#g-${card.title.replaceAll(
            " ",
            "-"
          )})`}
          isAnimationActive={true}
  animationDuration={2000}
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

export default ScoreCards;