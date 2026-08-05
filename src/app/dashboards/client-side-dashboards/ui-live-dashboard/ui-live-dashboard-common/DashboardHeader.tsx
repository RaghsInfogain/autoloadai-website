// "use client";

// import React, { FC } from "react";
// import { Pause, Square } from "lucide-react";

// interface DashboardHeaderProps {
//   testName?: string;
//   runId?: string;
//   status?: string;
// }

// export const DashboardHeader: FC<DashboardHeaderProps> = ({ testName, runId, status }) => {
//   const isRunning = status === "InProgress" || status?.toUpperCase() === "IN_PROGRESS";

//   return (
//     <div className="execution-header">
//       <div className="header-left">
//         <h1 className="test-title">
//           {testName || (runId ? `UI Run #${runId}` : "No Active Run Selected")}
//         </h1>
//         {isRunning ? (
//           <div className="badge badge-running">
//             <span className="blinking-dot">●</span> Running
//           </div>
//         ) : (
//           <div className="badge badge-live">
//             <span>{status || "OFFLINE"}</span>
//           </div>
//         )}
//       </div>

//       <div className="header-right">
//         <div className="badge badge-live">
//           <span className="blinking-dot">●</span> Live
//         </div>

//         {runId && (
//           <div
//             style={{
//               padding: "6px 12px",
//               background: "#e2e8f0",
//               borderRadius: "6px",
//               fontSize: "13px",
//               fontWeight: 600,
//               color: "#1e293b",
//             }}
//           >
//             🆔 Run #{runId}
//           </div>
//         )}

//         <div className="divider" />
//         <button className="action-btn" title="Pause">
//           <Pause size={18} />
//         </button>
//         <button className="action-btn btn-stop" title="Stop">
//           <Square size={18} />
//         </button>
//       </div>
//     </div>
//   );
// };

"use client";

import React, { FC } from "react";
import { Pause, Square, Radio, Hash } from "lucide-react";
import "./DashboardHeader.css";

interface DashboardHeaderProps {
  testName?: string;
  runId?: string;
  status?: string;
  onPause?: () => void;
  onStop?: () => void;
}

export const DashboardHeader: FC<DashboardHeaderProps> = ({
  testName,
  runId,
  status,
  onPause,
  onStop,
}) => {
  const isRunning =
    status === "InProgress" || status?.toUpperCase() === "IN_PROGRESS";

  return (
    <header className="execution-header">
      {/* Subtle top glow line */}
      <div className="header-glow-bar" />

      {/* Left Section: Title & Status */}
      <div className="header-left">
        <div className="title-wrapper">
          <h1 className="test-title">
            {testName || (runId ? `UI Run #${runId}` : "No Active Run Selected")}
          </h1>
        </div>

        <div className="status-badge-container">
          {isRunning ? (
            <div className="badge badge-running">
              <span className="pulse-ring" />
              <span className="dot" />
              <span className="badge-text">IN PROGRESS</span>
            </div>
          ) : (
            <div className="badge badge-offline">
              <span className="dot" />
              <span className="badge-text">{status || "OFFLINE"}</span>
            </div>
          )}
        </div>
      </div>

      {/* Right Section: Stream Badge, Run ID & Controls */}
      <div className="header-right">
        {/* Live Indicator */}
        <div className="badge badge-live">
          <Radio className="live-icon" size={14} />
          <span>LIVE STREAM</span>
        </div>

        {/* Run ID Chip */}
        {runId && (
          <div className="run-id-chip">
            <Hash size={13} className="chip-icon" />
            <span className="chip-label">RUN:</span>
            <span className="chip-value">#{runId}</span>
          </div>
        )}

        <div className="header-divider" />

        {/* Control Action Buttons */}
        <div className="action-buttons-group">
          <button
            className="action-btn btn-pause"
            title="Pause Execution"
            onClick={onPause}
            disabled={!isRunning}
          >
            <Pause size={16} />
            <span className="btn-tooltip">Pause</span>
          </button>
          <button
            className="action-btn btn-stop"
            title="Stop Execution"
            onClick={onStop}
            disabled={!runId}
          >
            <Square size={16} />
            <span className="btn-tooltip">Stop</span>
          </button>
        </div>
      </div>
    </header>
  );
};