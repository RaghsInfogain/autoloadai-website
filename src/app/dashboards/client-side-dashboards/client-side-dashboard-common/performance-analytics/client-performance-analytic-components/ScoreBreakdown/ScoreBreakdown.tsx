// gemeni code 

import React from 'react';
import { Progress } from 'antd';

interface Props {
  data: any; // Type it properly if you have an interface
}

const ScoreBreakdown: React.FC<Props> = ({ data }) => {
  // Helper to determine color based on score (Matching your design logic)
  const getStrokeColor = (score: number) => {
    if (score >= 90) return '#00E676'; // Green
    if (score >= 50) return '#FFEA00'; // Yellow
    return '#FF1744'; // Red
  };

//   const metrics = [
//     { label: 'Performance', score: data.performance },
//     { label: 'Accessibility', score: data.accessibility },
//     { label: 'Best Practices', score: data.bestPractices },
//     { label: 'SEO', score: data.seo },
//   ];
const metrics = [
  {
    label: 'Performance',
    score: Math.round(
      (data.performanceScore || 0) * 100
    ),
  },

  {
    label: 'Accessibility',
    score: Math.round(
      (data.accessibility || 0) * 100
    ),
  },

  {
    label: 'Best Practices',
    score: Math.round(
      (data.bestPractices || 0) * 100
    ),
  },

  {
    label: 'SEO',
    score: Math.round(
      (data.seo || 0) * 100
    ),
  },
];

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
      <h3 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Score Breakdown</h3>
      
      <div className="flex justify-around items-center">
        {metrics.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <span className="text-gray-400 text-xs mb-3">{item.label}</span>
            <Progress
              type="circle"
              percent={item.score}
              strokeColor={getStrokeColor(item.score)}
              trailColor="#1F2937" // Dark background for the circle
              size={80}
              format={(percent) => (
                <div className="flex flex-col items-center justify-center">
                  <span className="text-white font-bold text-xl leading-none">{percent}</span>
                  <span className="text-gray-500 text-[10px] mt-1">/100</span>
                </div>
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScoreBreakdown;