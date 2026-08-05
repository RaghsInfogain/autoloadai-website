import React from 'react';
import './WaterfallTimeline.css';

interface Props {
  rawData: any;
}

const WaterfallTimeline: React.FC<Props> = ({ rawData }) => {
  // Extracting timings safely from your API telemetry response
  const dns = rawData.dnsLookupTime || 0;
  const conn = rawData.connectionTime || 0;
  const req = rawData.requestTime || 0;
  const server = rawData.serverProcessingTime || 0;
  const browser = rawData.browserTime || 0;
  
  const total = dns + conn + req + server + browser || 1; // avoid divide by zero

  const phases = [
    { label: 'DNS Lookup Time', value: dns, color: '#3b82f6' },
    { label: 'Connection Time', value: conn, color: '#6366f1' },
    { label: 'Request Time', value: req, color: '#10b981' },
    { label: 'Server Processing Time', value: server, color: '#f59e0b' },
    { label: 'Browser Time', value: browser, color: '#ef4444' },
  ];

  // Dynamic Insight Calculation: Identify max contributor phase
  const maxPhase = phases.reduce((prev, current) => (prev.value > current.value) ? prev : current);
  const percentageOfTotal = Math.round((maxPhase.value / total) * 100);

  return (
    <div className="premium-neon-card waterfall-container-layout">
      
      {/* Left Block: Horizontal Micro Stacked Timeline Bars */}
      <div className="waterfall-bars-section">
        <h4 className="card-title-header">Waterfall Timeline (Page Load Breakdown)</h4>
        
        <div className="timeline-axis-labels">
          <span>0ms</span>
          <span>200ms</span>
          <span>400ms</span>
          <span>600ms</span>
          <span>800ms</span>
          <span>1000ms</span>
        </div>

        <div className="phases-list-wrapper">
          {phases.map((phase, idx) => {
            const widthPercentage = Math.min((phase.value / 1000) * 100, 100); // Scale up to 1000ms grid axis limit
            
            return (
              <div key={idx} className="waterfall-row-grid">
                <div className="phase-label-meta">
                  <span className="phase-dot" style={{ backgroundColor: phase.color }} />
                  <span className="phase-name">{phase.label}</span>
                </div>
                <div className="phase-duration-text">{phase.value} ms</div>
                <div className="phase-bar-track-line">
                  <div 
                    className="phase-bar-fill-glow" 
                    style={{ 
                      width: `${widthPercentage || 1}%`, 
                      backgroundColor: phase.color,
                      boxShadow: `0 0 8px ${phase.color}60`
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Block: Dynamic Key Insight Circle Panel matching exact screenshot */}
      <div className="key-insight-panel-card">
        <div className="insight-header">
          <span className="insight-icon">💡</span>
          <span className="insight-tag-title">Key Insight</span>
        </div>
        <p className="insight-statement">
          <strong>{maxPhase.label}</strong> is the highest contributor to overall load time.
        </p>

        <div className="insight-radial-donut-wrap">
          <svg className="radial-svg" viewBox="0 0 36 36">
            <path className="circle-bg-track" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path 
              className="circle-fill-glow-stroke" 
              stroke={maxPhase.color}
              strokeDasharray={`${percentageOfTotal}, 100`}
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
            />
          </svg>
          <div className="radial-inner-metric-text">
            <span className="radial-percentage-num">{percentageOfTotal}%</span>
            <span className="radial-subtext">of total time</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default WaterfallTimeline;