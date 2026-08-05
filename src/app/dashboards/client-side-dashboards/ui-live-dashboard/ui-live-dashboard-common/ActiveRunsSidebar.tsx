"use client";

import React, { FC } from "react";
import "./ActiveRunsSidebar.css";

interface RunItemDetail {
  runId: string;
  name?: string;
  status?: string;
  scriptType?: string;
  startTime?: number | string;
  [key: string]: any;
}

interface ActiveRunsSidebarProps {
  runningTests: RunItemDetail[];
  selectedRunId?: string;
  onSelectRun: (runId: string) => void;
  calculateProgress: (startTime?: number | string, runId?: string) => number;
}

export const ActiveRunsSidebar: FC<ActiveRunsSidebarProps> = ({
  runningTests,
  selectedRunId,
  onSelectRun,
  calculateProgress,
}) => {
  return (
    <div className="client-side-panel">
      <div className="console-card">
        <h3 className="card-title">Active Tests ({runningTests.length})</h3>
        <div className="active-tests-list">
          {runningTests.length === 0 ? (
            <div style={{ padding: "12px", color: "#64748b", fontSize: "13px" }}>
              No active runs found.
            </div>
          ) : (
            runningTests.map((test) => {
              const progressVal = calculateProgress(test.startTime, test.runId);
              const isSelected = selectedRunId === test.runId;

              return (
                <div
                  key={test.runId}
                  onClick={() => onSelectRun(test.runId)}
                  className={`test-item ${isSelected ? "active-tab" : ""}`}
                >
                  <div className="test-row header-row">
                    <span className="test-name">{test.name || `Run #${test.runId}`}</span>
                    <span className="running-badge">● Running</span>
                  </div>

                  <div className="test-row metrics-row">
                    <div className="metric-box">🆔 #{test.runId}</div>
                    <div className="metric-box">⚡ {test.scriptType || "UI_FLOW"}</div>
                  </div>

                  <div className="test-row progress-row">
                    <span>Progress</span>
                    <span className="progress-text">{progressVal.toFixed(0)}%</span>
                  </div>

                  <div className="custom-progress">
                    <div
                      className="progress-fill"
                      style={{ width: `${progressVal.toFixed(0)}%` }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};