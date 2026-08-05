"use client";

import React from "react";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

export const MetricCardView = () => {
  return (
    <div className="metrics-cards-grid">
      <div className="metric-card">
        <div className="card-header">
          <span className="card-title-text">PERFORMANCE SCORE</span>
          <span className="badge-trend positive"><ArrowUpOutlined /> +5%</span>
        </div>
        <div className="card-value">88%</div>
        <div className="card-footer-sub">Snapshot ID: 0422-0</div>
      </div>

      <div className="metric-card">
        <div className="card-header">
          <span className="card-title-text">FIRST CONTENTFUL PAINT</span>
          <span className="badge-trend negative"><ArrowDownOutlined /> -2%</span>
        </div>
        <div className="card-value">1.2s</div>
        <div className="card-footer-sub">Snapshot ID: 0422-1</div>
      </div>

      <div className="metric-card">
        <div className="card-header">
          <span className="card-title-text">LARGEST CONTENTFUL PAINT</span>
          <span className="badge-trend positive"><ArrowUpOutlined /> +12%</span>
        </div>
        <div className="card-value">2.4s</div>
        <div className="card-footer-sub">Snapshot ID: 0422-2</div>
      </div>

      <div className="metric-card">
        <div className="card-header">
          <span className="card-title-text">TOTAL BLOCKING TIME</span>
          <span className="badge-status-text">Stable</span>
        </div>
        <div className="card-value">112ms</div>
        <div className="card-footer-sub">Snapshot ID: 0422-3</div>
      </div>

      <div className="metric-card">
        <div className="card-header">
          <span className="card-title-text">SPEED INDEX</span>
          <span className="badge-trend positive"><ArrowUpOutlined /> +1%</span>
        </div>
        <div className="card-value">1.8s</div>
        <div className="card-footer-sub">Snapshot ID: 0422-4</div>
      </div>

      <div className="metric-card">
        <div className="card-header">
          <span className="card-title-text">CUMULATIVE LAYOUT SHIFT</span>
          <span className="badge-status-text">Passing</span>
        </div>
        <div className="card-value">0.02</div>
        <div className="card-footer-sub">Snapshot ID: 0422-5</div>
      </div>
    </div>
  );
};