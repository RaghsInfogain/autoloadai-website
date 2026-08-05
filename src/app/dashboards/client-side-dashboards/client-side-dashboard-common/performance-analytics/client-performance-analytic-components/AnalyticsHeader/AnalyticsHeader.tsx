import React from 'react';
import './AnalyticsHeader.css';

interface Props {
  data: any; // selectedMetrics containing pageUrl, runId, timeStamp
}

const AnalyticsHeader: React.FC<Props> = ({ data }) => {
  return (
    <div className="analytics-header-container">
      <div className="header-meta-left">
        <h2 className="header-main-title">Detailed Performance Analytics</h2>
        <div className="header-url-row">
          <span className="url-label">URL:</span>
          <a href={data?.pageUrl || "#"} target="_blank" rel="noreferrer" className="url-link-anchor">
            {data?.pageUrl || 'https://www.apple.com/us/shop/goto/store'}
          </a>
        </div>
      </div>
      
      <div className="header-meta-right">
        <div className="meta-info-pill">
          <span className="meta-lbl">Run ID:</span>
          <span className="meta-val">{data?.runId || 'Run_1781251688514'}</span>
        </div>
        <div className="meta-info-pill">
          <span className="meta-lbl">Test Time:</span>
          <span className="meta-val">{data?.timeStamp || '12 Jun 2026, 08:08:46 AM'}</span>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsHeader;