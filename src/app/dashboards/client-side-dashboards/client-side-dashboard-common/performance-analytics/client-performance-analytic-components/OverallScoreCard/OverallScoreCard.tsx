// import "./OverallScoreCard.css";
// import { Progress } from "antd";

// const OverallScoreCard = ({
//   analytics,
// }: any) => {

//     console.log("analytics:", analytics);
//   const score =
//     analytics?.performance || 0;

//   const getGrade = () => {

//     if (score >= 90)
//       return {
//         grade: "A+",
//         label: "Excellent",
//         color: "#22c55e",
//       };

//     if (score >= 75)
//       return {
//         grade: "A",
//         label: "Good",
//         color: "#84cc16",
//       };

//     if (score >= 50)
//       return {
//         grade: "B",
//         label: "Needs Improvement",
//         color: "#f59e0b",
//       };

//     return {
//       grade: "C",
//       label: "Poor",
//       color: "#ef4444",
//     };
//   };

//   const result =
//     getGrade();

//   return (

//     <div className="analytics-card overall-score-card">

//       <div className="overall-title">
//         Performance Score
//       </div>

//       <div className="score-circle">

//         <Progress
//           type="circle"
//           percent={score}
//           size={220}
//           strokeColor={result.color}
//           trailColor="#1e293b"
//           format={() => (
//             <div>

//               <div className="score-number">
//                 {score}
//               </div>

//               <div
//                 className="score-grade"
//                 style={{
//                   color:
//                     result.color,
//                 }}
//               >
//                 {result.grade}
//               </div>

//             </div>
//           )}
//         />

//       </div>

//       <div className="score-footer">

//         <div
//           className="score-status"
//           style={{
//             color:
//               result.color,
//           }}
//         >
//           {result.label}
//         </div>

//       </div>

//     </div>

//   );
// };

// export default OverallScoreCard;

// gemeni code
import React from 'react';
import { Progress } from 'antd';
import './OverallScoreCard.css';

interface Props {
  score: number;
}

const OverallScoreCard: React.FC<Props> = ({ score }) => {
  // Score color determination
  const getStatusDetails = (val: number) => {
    if (val >= 90) return { color: '#10b981', text: 'Good', bg: 'rgba(16, 185, 129, 0.1)' };
    if (val >= 50) return { color: '#f59e0b', text: 'Needs Improvement', bg: 'rgba(245, 158, 11, 0.1)' };
    return { color: '#ef4444', text: 'Poor', bg: 'rgba(239, 68, 68, 0.1)' };
  };

  const status = getStatusDetails(score);

  return (
    <div className="overall-score-card-container">
      <h3 className="card-mini-title">Overall Score</h3>
      
      <div className="gauge-wrapper">
        <Progress
          type="dashboard" // Sleek semi-circle dial look
          percent={score}
          gapDegree={70}
          strokeWidth={10}
          size={140}
          strokeColor={status.color}
          trailColor="#1e293b"
          format={(percent) => (
            <div className="gauge-internal-text">
              <span className="gauge-num">{percent}</span>
              <span className="gauge-total">/100</span>
            </div>
          )}
        />
      </div>

      <div 
        className="status-pill" 
        style={{ color: status.color, backgroundColor: status.bg, borderColor: status.color }}
      >
        {status.text}
      </div>
    </div>
  );
};

export default OverallScoreCard;