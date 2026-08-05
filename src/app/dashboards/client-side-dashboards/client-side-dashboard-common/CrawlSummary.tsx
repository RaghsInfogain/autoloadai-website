"use client";
import React from "react";

interface Props {
  identifiedCount: number;
  testedUrlCount: number;
  hostName: string;
  testStatus: string;
}

const CrawlSummary = ({
  identifiedCount,
  testedUrlCount,
  hostName,
  testStatus,
}: Props) => {
  return (
    <div className="glass-card crawl-summary">

      <h3>Crawl Summary</h3>

      <div className="summary-item">
        <span>Total URLs</span>
        <strong>
          {identifiedCount}
        </strong>
      </div>

      <div className="summary-item">
        <span>Tested URLs</span>
        <strong>
          {testedUrlCount}
        </strong>
      </div>

      <div className="summary-item">
        <span>Status</span>
        <strong>
          {testStatus}
        </strong>
      </div>

      <div className="summary-item">
  <span>Success Rate</span>
  <strong>
    {testedUrlCount
      ? Math.round(
          (testedUrlCount /
            identifiedCount) *
            100
        )
      : 0}
    %
  </strong>
</div>

      <div className="summary-item">
        <span>Domain</span>
        <strong>
          {hostName || "-"}
        </strong>
      </div>

    </div>
  );
};

export default CrawlSummary;