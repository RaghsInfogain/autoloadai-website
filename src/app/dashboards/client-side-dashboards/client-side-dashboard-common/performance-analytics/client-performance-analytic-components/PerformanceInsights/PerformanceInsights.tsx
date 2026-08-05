import React from 'react';
import './PerformanceInsights.css';

interface Props {
  analytics: any;
}

const PerformanceInsights: React.FC<Props> = ({ analytics }) => {
  return (
    <div className="premium-neon-card insight-panel-wrapper">
      <h4 className="card-title-header">Performance Insights</h4>
      <div className="insights-alerts-list">
        
        <div className="insight-alert-item alert-danger">
          <div className="insight-alert-header">
            <span className="alert-icon">⚠️</span>
            <span className="alert-headline">Largest Contentful Paint is too high</span>
          </div>
          <p className="alert-body-desc">LCP of {(analytics?.lcpValue / 1000 || 12.55).toFixed(2)}s is higher than recommended boundaries (2.5s).</p>
        </div>

        <div className="insight-alert-item alert-warning">
          <div className="insight-alert-header">
            <span className="alert-icon">⚠️</span>
            <span className="alert-headline">Total Blocking Time is high</span>
          </div>
          <p className="alert-body-desc">TBT of {analytics?.tbtValue || 1980}ms can impact critical interaction pipeline response metrics.</p>
        </div>

        <div className="insight-alert-item alert-success">
          <div className="insight-alert-header">
            <span className="alert-icon">✅</span>
            <span className="alert-headline">Cumulative Layout Shift is good</span>
          </div>
          <p className="alert-body-desc">CLS of {analytics?.clsValue || 0.13} is safely inside acceptable stable range quotas.</p>
        </div>

      </div>
    </div>
  );
};

export default PerformanceInsights;