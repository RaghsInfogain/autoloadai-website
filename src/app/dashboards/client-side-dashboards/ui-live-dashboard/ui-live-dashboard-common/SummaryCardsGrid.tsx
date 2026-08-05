"use client";

import SummaryReportsCard from "@/app/dashboards/summary-reports/summary-reports-common/summary-cards/summary-report-cards";
import React, { FC } from "react";
// import SummaryReportsCard from "../../summary-reports/summary-reports-common/summary-cards/summary-report-cards";

interface SummaryCardsGridProps {
  duration: string;
  totalHits: number;
  passCount: number;
  failCount: number;
  isLoading: boolean;
  formatNumber: (val: number | string) => string;
}

export const SummaryCardsGrid: FC<SummaryCardsGridProps> = ({
  duration,
  totalHits,
  passCount,
  failCount,
  isLoading,
  formatNumber,
}) => {
  const evaluatedRequests = passCount + failCount;
  const successPct =
    evaluatedRequests === 0 ? 100 : Math.max(0, Math.min(100, (passCount / evaluatedRequests) * 100));
  const successRateFormatted = successPct.toFixed(2).replace(/\.00$/, "");

  const isStable = successPct >= 95 && failCount === 0;
  const integrityColor = isStable ? "#528a2c" : "#ef4444";
  const integrityBg = isStable ? "#eef5e9" : "#fff5f5";

  return (
    <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
      {/* Time Elapsed */}
      <SummaryReportsCard
        width="25%"
        title="Time Elapsed"
        subtitle="Current test duration"
        mainValue={duration || "00:00:00"}
        iconName="Clock"
        statusText="Active"
        percentage={100}
        color="#1890ff"
        bgColor="#e6f7ff"
        chartData={[20, 40, 35, 50, 70, 60, 90]}
        spinning={isLoading}
      />

      {/* Total Hits */}
      <SummaryReportsCard
        width="25%"
        title="Total Hits"
        subtitle="Accumulated request load"
        mainValue={formatNumber(totalHits)}
        iconName="Activity"
        statusText="Monitoring"
        percentage={85}
        color="#722ed1"
        bgColor="#f9f0ff"
        chartData={[30, 40, 45, 50, 55, 65, 85]}
        spinning={isLoading}
      />

      {/* Passed Requests */}
      <SummaryReportsCard
        width="25%"
        title="Passed Requests"
        subtitle="Successful executions"
        mainValue={formatNumber(passCount)}
        iconName="CheckCircle"
        statusText="Passed"
        percentage={95}
        color="#16a34a"
        bgColor="#f0fdf4"
        chartData={[40, 50, 60, 70, 80, 88, 95]}
        spinning={isLoading}
      />

      {/* Integrity */}
      <SummaryReportsCard
        width="25%"
        title="INTEGRITY"
        subtitle="Success Rate"
        mainValue={`${successRateFormatted}%`}
        secondaryValue={
          <div style={{ fontSize: "13px", display: "flex", gap: "8px", marginTop: "4px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
              <span style={{ color: "#528a2c", fontWeight: 600 }}>● Pass:</span>
              <span>{formatNumber(passCount)}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
              <span style={{ color: "#ef4444", fontWeight: 600 }}>● Fail:</span>
              <span>{formatNumber(failCount)}</span>
            </div>
          </div>
        }
        iconName="ShieldCheck"
        statusText={isStable ? "Stable" : "Critical"}
        percentage={Math.round(successPct)}
        color={integrityColor}
        bgColor={integrityBg}
        chartData={[90, 95, 99, 100, 98, 99, Math.round(successPct)]}
        spinning={isLoading}
      />
    </div>
  );
};