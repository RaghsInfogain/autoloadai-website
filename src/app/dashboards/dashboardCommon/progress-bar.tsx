`use client`;
import React from 'react';
import './progress-bar.css';

interface ProgressProps {
  elapsedSeconds: number;
  totalSeconds: number;
}

const ExecutionProgressBar = ({ elapsedSeconds, totalSeconds }: ProgressProps) => {
  // Percentage calculate karo (Max 100%)
  const percentage = Math.min((elapsedSeconds / totalSeconds) * 100, 100);

  // Time format function (00:00)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="progress-container">
      {/* Header with Text */}
      <div className="progress-header">
        <span style={{ color: '#8b949e', fontSize: '12px' }}>Execution Time</span>
        <span className="elapsed-text">
          {formatTime(elapsedSeconds)} / {formatTime(totalSeconds)}
        </span>
      </div>

      {/* The Bar */}
      <div className="progress-track">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ExecutionProgressBar;