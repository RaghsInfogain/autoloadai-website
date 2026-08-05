import React from 'react';
// import './MetricsStatusCard.tsx';
import './MetricsStatusCard.css';

interface Props {
  rawData: any; /* selectedMetrics object containing core system logs */
}

const MetricsStatusCard: React.FC<Props> = ({ rawData }) => {
  const diagnosticLogs = [
    { title: 'Browser Time Execution', val: (rawData.browserTime || 0) + ' ms', desc: 'Total execution runtime instance inside rendering context.' },
    { title: 'DOM Processing Phase', val: (rawData.domCompleteTime || 0) + ' ms', desc: 'Time taken to completely parse and prepare internal document trees.' },
    { title: 'Connection Setup Handshake', val: (rawData.connectionTime || 0) + ' ms', desc: 'Network delays mapping TCP/SSL server authorization slots.' },
    { title: 'Server Processing Window', val: (rawData.serverProcessingTime || 0) + ' ms', desc: 'TTFB backend execution window latency log.' },
  ];

  return (
    <div className="metrics-status-card">
      <h3 className="card-mini-title">Server & Dom Diagnostics</h3>
      
      <div className="diagnostic-list">
        {diagnosticLogs.map((log, index) => (
          <div key={index} className="diagnostic-row-box">
            <div className="diagnostic-header-meta">
              <span className="diagnostic-title-text">{log.title}</span>
              <span className="diagnostic-val-tag">{log.val}</span>
            </div>
            <p className="diagnostic-desc-para">{log.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MetricsStatusCard;