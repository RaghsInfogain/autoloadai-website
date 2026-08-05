import React from 'react';
import './PageLifecycle.css';

interface Props {
  rawData: any;
}

const PageLifecycle: React.FC<Props> = ({ rawData }) => {
  const domInteractive = rawData.domInteractiveTime || 0;
  const domContent = rawData.domContentLoadedTime || 0;
  const domComplete = rawData.domCompleteTime || 0;
  const loaded = rawData.pageLoaded || 0;
  const playwrightFull = rawData.playwrightFullPageLoadTime || 0;

  console.log('PageLifecycle rawData:', domContent, domComplete, loaded, playwrightFull);

  const pipelineSteps = [
    { label: 'DOM Interactive', val: domInteractive + ' ms', active: domInteractive > 0 },
    { label: 'DOM Content Loaded', val: domContent + ' ms', active: domContent > 0 },
    { label: 'DOM Complete', val: domComplete + ' ms', active: domComplete > 0 },
    { label: 'Page Loaded', val: (loaded / 1000).toFixed(2) + ' s', active: loaded > 0 },
    { label: 'Playwright Full Load', val: (playwrightFull / 1000).toFixed(2) + ' s', active: playwrightFull > 0 },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '16px', marginTop: '16px' }}>
      
      {/* Left Box: Horizontal Line Flow Pipeline Tracker */}
      <div className="premium-neon-card">
        <h4 className="card-title-header">Page Lifecycle</h4>
        
        <div className="lifecycle-pipeline-flow">
          <div className="pipeline-connecting-back-line" />
          
          <div className="pipeline-nodes-flex">
            {pipelineSteps.map((step, idx) => (
              <div key={idx} className="pipeline-step-node-item">
                <div className={`node-circle-dot ${step.active ? 'node-active' : ''}`} />
                <span className="node-label-title">{step.label}</span>
                <span className="node-time-badge">{step.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Box: Dynamic Minimal Summary Metrics */}
      {/* <div className="premium-neon-card">
        <h4 className="card-title-header">Load Summary</h4>
        <div className="summary-list-vertical-rows">
          <div className="summary-row-item">
            <span className="summary-lbl">Total Load Time</span>
            <span className="summary-val">{(playwrightFull / 1000).toFixed(2)} s</span>
          </div>
          <div className="summary-row-item">
            <span className="summary-lbl">First Byte</span>
            <span className="summary-val">{rawData.timeToFirstByte || 0} ms</span>
          </div>
          <div className="summary-row-item">
            <span className="summary-lbl">Speed Index</span>
            <span className="summary-val">{(rawData.speedIndex / 1000).toFixed(2)} s</span>
          </div>
        </div>
      </div> */}

    </div>
  );
};

export default PageLifecycle;