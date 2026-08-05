`use client`;
import React from 'react';
import "./scenario-list.css";

interface ScenarioCardProps {
  name: string;
  status: 'running' | 'idle' | 'failed';
  lastRun: string;
  avgTps: string;
  isSelected: boolean;
  onClick: () => void;
  accentColor: string; // e.g., '#8b5cf6' for purple, '#22c55e' for green
}

const ScenarioCard = ({ 
  name, status, lastRun, avgTps, isSelected, onClick, accentColor 
}: ScenarioCardProps) => {
  return (
    <div 
      className={`scenario-list-card ${isSelected ? 'active' : ''}`} 
      onClick={onClick}
      style={{ '--accent-color': accentColor } as React.CSSProperties}
    >
      {/* Selection Accent Line (Left Side) */}
      {isSelected && <div className="selection-bar" />}

      <div className="card-header-row">
        <span className="scenario-name">{name}</span>
        <div className={`status-badge-mini ${status}`}>
          <span className="blinking-dot-small">●</span>
          {status}
        </div>
      </div>

      <div className="card-stats-row">
        <div className="stat-pill">
          <span>Last Run:</span> <b>{lastRun}</b>
        </div>
        <div className="stat-pill">
          <span>Avg TPS:</span> <b>{avgTps}</b>
        </div>
      </div>
    </div>
  );
};

export default ScenarioCard;