"use client";

import React, { FC } from "react";

export const DonutPerformanceCharts: FC = () => {
  return (
    <div className="charts-split-grid">
      {/* 1. Core Web Vitals Distribution (Donut Chart View) */}
      <div className="chart-card">
        <div className="chart-card-title">
          <span className="icon">🌐</span> CORE WEB VITALS DISTRIBUTION
        </div>
        
        <div className="donut-chart-wrapper">
          {/* SVG Donut Visual */}
          <svg viewBox="0 0 36 36" className="circular-chart">
            <path
              className="circle-bg"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            {/* LCP Segment */}
            <path
              className="circle-segment lcp-seg"
              strokeDasharray="45, 100"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            {/* FID Segment */}
            <path
              className="circle-segment fid-seg"
              strokeDasharray="25, 100"
              strokeDashoffset="-45"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            {/* CLS Segment */}
            <path
              className="circle-segment cls-seg"
              strokeDasharray="30, 100"
              strokeDashoffset="-70"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
        </div>

        <div className="vitals-stats-row">
          <div className="stat-box">
            <span className="lbl">LCP</span>
            <span className="val">45%</span>
          </div>
          <div className="stat-box">
            <span className="lbl">FID</span>
            <span className="val">25%</span>
          </div>
          <div className="stat-box">
            <span className="lbl">CLS</span>
            <span className="val">30%</span>
          </div>
        </div>
      </div>

      {/* 2. Performance Waterfall Chart */}
      <div className="chart-card">
        <div className="chart-card-title">
          <span className="icon">📊</span> PERFORMANCE WATERFALL (MS)
        </div>

        <div className="waterfall-bars-list">
          <div className="waterfall-item">
            <span className="wf-label">DNS</span>
            <div className="wf-track">
              <div className="wf-bar" style={{ marginLeft: "0%", width: "8%" }}></div>
            </div>
          </div>

          <div className="waterfall-item">
            <span className="wf-label">Connect</span>
            <div className="wf-track">
              <div className="wf-bar" style={{ marginLeft: "8%", width: "12%" }}></div>
            </div>
          </div>

          <div className="waterfall-item">
            <span className="wf-label">SSL</span>
            <div className="wf-track">
              <div className="wf-bar" style={{ marginLeft: "20%", width: "10%" }}></div>
            </div>
          </div>

          <div className="waterfall-item">
            <span className="wf-label">TTFB</span>
            <div className="wf-track">
              <div className="wf-bar" style={{ marginLeft: "30%", width: "35%" }}></div>
            </div>
          </div>

          <div className="waterfall-item">
            <span className="wf-label">Download</span>
            <div className="wf-track">
              <div className="wf-bar" style={{ marginLeft: "65%", width: "25%" }}></div>
            </div>
          </div>
        </div>

        <div className="waterfall-ticks">
          <span>0ms</span>
          <span>100ms</span>
          <span>200ms</span>
          <span>300ms</span>
          <span>400ms</span>
        </div>
      </div>
    </div>
  );
};