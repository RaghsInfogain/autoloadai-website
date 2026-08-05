import React from 'react';
import './LoadSummary.css';

interface Props {
  data: any; // Raw metrics array
}

const LoadSummary: React.FC<Props> = ({ data }) => {
  const totalLoad = ((data?.playwrightFullPageLoadTime || 1250) / 1000).toFixed(2);
  const firstByte = data?.timeToFirstByte || 469;
  const lastContentful = ((data?.lcpValue || 12550) / 1000).toFixed(2);
  const speedIdx = ((data?.speedIndex || 5550) / 1000).toFixed(2);

  return (
    <div className="premium-neon-card load-summary-box">
      <h4 className="card-title-header">Load Summary</h4>
      <div className="summary-rows-stack">
        <div className="summary-tile-item">
          <span className="summary-tile-lbl">Total Load Time</span>
          <span className="summary-tile-val">{totalLoad} s</span>
        </div>
        <div className="summary-tile-item">
          <span className="summary-tile-lbl">First Byte</span>
          <span className="summary-tile-val">{firstByte} ms</span>
        </div>
        <div className="summary-tile-item">
          <span className="summary-tile-lbl">Last Contentful Paint</span>
          <span className="summary-tile-val">{lastContentful} s</span>
        </div>
        <div className="summary-tile-item">
          <span className="summary-tile-lbl">Speed Index</span>
          <span className="summary-tile-val">{speedIdx} s</span>
        </div>
      </div>
    </div>
  );
};

export default LoadSummary;