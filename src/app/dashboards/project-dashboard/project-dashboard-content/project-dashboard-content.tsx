import React from "react";
import "./project-dashboard-content.css";
import { Progress, Table, Input, Tag } from "antd";
import { 
  SearchOutlined, 
  FilterOutlined, 
  SwapOutlined, 
  ThunderboltFilled, 
  WarningFilled, 
  InfoCircleFilled,
  // ActivityOutlined,
  CheckCircleOutlined
} from "@ant-design/icons";
import { GRAPH_TYPE, GraphCard } from "../../dashboardCommon/graph-card";
import { gridcontainLabel, PROGRAM_DASHBOARD_TABLE_COLUMNS_TYPE_A, TransactionRowData } from "@/constants/constant";
// import { PROGRAM_DASHBOARD_TABLE_COLUMNS_TYPE_A, getMilliSecondsToSeconds, gridcontainLabel } from "../../../utilities/constants";
// import { GRAPH_TYPE, GraphCard } from "../../common/graph-card/graph-card";
// 
// ✅ Type Interfaces for TSX
interface GraphDataState {
  series: any[];
  categories: any[];
  width: any[];
  yAxis: any[];
}

interface ProjectDashboardContentProps {
  averageResponseTimeSpinner: boolean;
  transactionsPerSecondSpinner: boolean;
  fullLoadSpinner: boolean;
  hitsPerSecondOverTimeSpinner: boolean;
  passPercentageSpinner: boolean;
  transactionProjectSpinner: boolean;
  projectAverageResponseTime: GraphDataState;
  projectTransactionsPerSecond: GraphDataState;
  projectFullLoad: GraphDataState;
  projectHitsPerSecondOverTime: GraphDataState;
  projectPassPercentage: GraphDataState;
  projectTransactionProject: any[];
}

const ProjectDashboardContent: React.FC<ProjectDashboardContentProps> = (props) => {

  const PercentageProgress = ({ percentage }: { percentage: number }) => {
    let color = "#10B981";
    if (percentage < 50) color = "#EF4444";
    else if (percentage < 75) color = "#F59E0B";

    return (
      <div className="cyber-progress-cell">
        <Progress
          type="circle"
          percent={percentage}
          size={36}
          strokeColor={color}
          trailColor="#1E293B"
          format={(percent) => <span style={{ color: '#E2E8F0', fontSize: '11px' }}>{percent}%</span>}
        />
      </div>
    );
  };

  const extendedColumns = PROGRAM_DASHBOARD_TABLE_COLUMNS_TYPE_A.map((col: any) => {
    if (col.dataIndex === 'health' || col.key === 'health') {
      return {
        ...col,
        render: (status: string) => (
          <Tag className={`health-tag ${status === 'DEGRADED' ? 'tag-degraded' : 'tag-healthy'}`}>
            {status || 'HEALTHY'}
          </Tag>
        )
      };
    }
    return col;
  });

  return (
    <div className="project-dashboard-container">
      
      {/* 🚀 TOP HERO BANNER & METRICS */}
      <div className="hero-banner-section">
        <div className="hero-card-left">
          <div className="status-badge">
            <span className="dot"></span> SYSTEM HEALTH: OPTIMAL
          </div>
          <h2>Performance Baseline Analysis</h2>
          <p className="hero-description">
            Project overall health score is <strong>94/100</strong>. We detected a 12% improvement in P90 tail latency across all critical checkout transactions since last release.
          </p>
          <div className="hero-stats-row">
            <div className="stat-item">
              <span className="stat-label">UPTIME</span>
              <span className="stat-value text-green">99.998%</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">EFFICIENCY</span>
              <span className="stat-value text-blue">82.4%</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">COMPLIANCE</span>
              <span className="stat-value text-cyan">100%</span>
            </div>
          </div>
        </div>

        <div className="hero-card-right-stats">
          <div className="mini-kpi-card">
            <div className="kpi-info">
              <span className="kpi-title">SUCCESS RATE</span>
              <span className="kpi-num">99.94%</span>
              <span className="kpi-trend positive">+0.2%</span>
            </div>
            <CheckCircleOutlined className="kpi-icon text-green" />
          </div>

          <div className="mini-kpi-card">
            <div className="kpi-info">
              <span className="kpi-title">AVG RESPONSE</span>
              <span className="kpi-num">124ms</span>
              <span className="kpi-trend positive">-15ms</span>
            </div>
            <ThunderboltFilled className="kpi-icon text-blue" />
          </div>

          <div className="mini-kpi-card">
            <div className="kpi-info">
              <span className="kpi-title">ERROR COUNT</span>
              <span className="kpi-num">12</span>
              <span className="kpi-trend negative">+2/h</span>
            </div>
            <WarningFilled className="kpi-icon text-red" />
          </div>
        </div>
      </div>

      {/* 📊 SECTION 1: GRAPH 1 (Average Response Time) + AI INTELLIGENCE PANEL */}
      <div className="dashboard-grid-2col">
        <div className="graph-col-left">
          <GraphCard
            title="Average Response Time"
            className="graph-card-dark"
            type={GRAPH_TYPE.LINE}
            series={props.projectAverageResponseTime.series}
            categories={props.projectAverageResponseTime.categories}
            yAxis={props.projectAverageResponseTime.yAxis}
            width={props.projectAverageResponseTime.width}
            spinning={props.averageResponseTimeSpinner}
            gridTop={45}
            gridLeft={70}
            gridRight={10}
            gridBottom={100}
            xAxisNameGap={90}
            // gridcontainLabel={gridcontainLabel}
            xAxisTitle={"Transaction"}
          />
        </div>

        {/* AI Intelligence Panel */}
        <div className="ai-intelligence-panel">
          <div className="ai-panel-header">
            <div className="ai-title">
              <ThunderboltFilled className="text-cyan" />
              <span>AI INTELLIGENCE</span>
            </div>
            <span className="ai-sub">Auto-generated diagnostic insights</span>
          </div>

          <div className="insight-card risk-critical">
            <div className="insight-header">
              <WarningFilled /> CRITICAL RISK
            </div>
            <p className="insight-title">Latency Regression Detected</p>
            <p className="insight-desc">Transaction 'Checkout_Complete' is 62% slower compared to the last successful release run.</p>
          </div>

          <div className="insight-card risk-warning">
            <div className="insight-header">
              <WarningFilled /> WARNING RISK
            </div>
            <p className="insight-title">Throughput Saturation Risk</p>
            <p className="insight-desc">API Gateway thread pool is reaching 85% utilization during peak 10:30 AM UTC throughput windows.</p>
          </div>

          <div className="insight-card risk-info">
            <div className="insight-header">
              <InfoCircleFilled /> INFO RISK
            </div>
            <p className="insight-title">Optimal Scale Identified</p>
            <p className="insight-desc">Performance testing suggests a cluster size of 4 nodes provides the most efficient CPU/TPS ratio.</p>
          </div>

          <button className="view-full-report-btn">VIEW FULL INTELLIGENCE REPORT</button>
        </div>
      </div>

      {/* 📊 SECTION 2: GRAPH 2 (Transactions per second) + GRAPH 3 (Hits per second over time) */}
      <div className="dashboard-grid-2col margin-top-24">
        <GraphCard
          title="Transactions per second"
          className="graph-card-dark"
          type={GRAPH_TYPE.LINE}
          series={props.projectTransactionsPerSecond.series}
          categories={props.projectTransactionsPerSecond.categories}
          yAxis={props.projectTransactionsPerSecond.yAxis}
          width={props.projectTransactionsPerSecond.width}
          spinning={props.transactionsPerSecondSpinner}
          gridTop={45}
          gridLeft={70}
          gridRight={10}
          gridBottom={60}
          xAxisNameGap={50}
          // gridcontainLabel={gridcontainLabel}
        />

        <GraphCard
          title="Hits per second over time"
          className="graph-card-dark"
          type={GRAPH_TYPE.LINE}
          series={props.projectHitsPerSecondOverTime.series}
          categories={props.projectHitsPerSecondOverTime.categories}
          yAxis={props.projectHitsPerSecondOverTime.yAxis}
          width={props.projectHitsPerSecondOverTime.width}
          spinning={props.hitsPerSecondOverTimeSpinner}
          gridTop={45}
          gridLeft={70}
          gridRight={10}
          gridBottom={60}
          xAxisNameGap={50}
          // gridcontainLabel={gridcontainLabel}
        />
      </div>

      {/* 📊 SECTION 3: GRAPH 4 (Full Load) FULL WIDTH */}
      <div className="margin-top-24">
        <GraphCard
          title="Full Load"
          className="graph-card-full-dark"
          type={GRAPH_TYPE.LINE}
          series={props.projectFullLoad.series}
          categories={props.projectFullLoad.categories}
          yAxis={props.projectFullLoad.yAxis}
          width={props.projectFullLoad.width}
          spinning={props.fullLoadSpinner}
          gridTop={45}
          gridLeft={70}
          gridRight={10}
          gridBottom={60}
          xAxisNameGap={50}
        />
      </div>

      {/* 📊 SECTION 4: GRAPH 5 (Pass Percentage) + BOTTLENECK HEATMAP */}
      <div className="dashboard-grid-2col margin-top-24">
        <GraphCard
          title="Pass Percentage"
          className="graph-card-dark"
          type={GRAPH_TYPE.BAR}
          series={props.projectPassPercentage.series}
          categories={props.projectPassPercentage.categories}
          yAxis={props.projectPassPercentage.yAxis}
          width={props.projectPassPercentage.width}
          xAxisTitle={"Releases"}
          spinning={props.passPercentageSpinner}
          gridTop={45}
          gridLeft={70}
          gridRight={10}
          gridBottom={100}
          xAxisNameGap={90}
          // gridcontainLabel={gridcontainLabel}
        />

        <div className="graph-col">
          <div className="section-header">
            <h3>BOTTLENECK HEATMAP</h3>
            <span className="live-pill">LIVE METRICS</span>
          </div>
          
          <div className="heatmap-grid">
            {Array.from({ length: 15 }).map((_, idx) => (
              <div 
                key={idx} 
                className={`heatmap-box ${idx === 4 ? 'critical' : idx === 8 || idx === 11 ? 'warning' : 'optimized'}`}
              >
                <span>T_{101 + idx}</span>
              </div>
            ))}
          </div>
          <div className="heatmap-legend">
            <span className="leg-item"><span className="dot opt"></span> OPTIMIZED</span>
            <span className="leg-item"><span className="dot warn"></span> WARNING</span>
            <span className="leg-item"><span className="dot crit"></span> CRITICAL</span>
          </div>
        </div>
      </div>

      {/* 📋 DIAGNOSTICS TABLE SECTION */}
      {/* <div className="table-section-wrapper margin-top-32">
        <div className="table-top-bar">
          <h3>PROJECT DIAGNOSTICS</h3>
          <div className="table-actions">
            <Input 
              prefix={<SearchOutlined className="text-gray" />} 
              placeholder="Search transactions..." 
              className="table-search-input"
            />
            <button className="cyber-icon-btn"><FilterOutlined /> FILTER</button>
            <button className="cyber-icon-btn"><SwapOutlined /> COMPARE RUNS</button>
          </div>
        </div>

        <div className="cyber-table-container">
          <Table
            dataSource={props.projectTransactionProject?.map((row: any, idx: number) => ({
              ...row, 
              key: idx,
              health: row.health || (idx % 2 === 0 ? 'HEALTHY' : 'DEGRADED'),
              performance: <PercentageProgress percentage={row.performance} />,
              accessibility: <PercentageProgress percentage={row.accessibility} />,
              seo: <PercentageProgress percentage={row.seo} />,
              cls: getMilliSecondsToSeconds(row.cls),
              fcp: getMilliSecondsToSeconds(row.fcp),
              lcp: getMilliSecondsToSeconds(row.lcp),
              si: getMilliSecondsToSeconds(row.si),
              tbt: getMilliSecondsToSeconds(row.tbt),
              tti: getMilliSecondsToSeconds(row.tti),
            }))}
            columns={extendedColumns}
            pagination={{ pageSize: 5, className: "cyber-pagination" }}
            tableLayout="auto"
            scroll={{ x: 'max-content' }}
            loading={props.transactionProjectSpinner}
          />
        </div>
      </div> */}
      <div className="table-section-wrapper margin-top-32">
  <div className="table-top-bar">
    <h3>PROJECT DIAGNOSTICS</h3>
    <div className="table-actions">
      <Input 
        prefix={<SearchOutlined className="text-gray" />} 
        placeholder="Search transactions..." 
        className="table-search-input"
      />
      <button className="cyber-icon-btn"><FilterOutlined /> FILTER</button>
      <button className="cyber-icon-btn"><SwapOutlined /> COMPARE RUNS</button>
    </div>
  </div>

  <div className="cyber-table-container">
    <Table<TransactionRowData>
      dataSource={props.projectTransactionProject?.map((row: TransactionRowData, idx: number) => ({
        ...row, 
        key: row.key || idx,
        health: row.health || (idx % 2 === 0 ? 'HEALTHY' : 'DEGRADED'),
        performance: <PercentageProgress percentage={row.performance} /> as any,
        accessibility: <PercentageProgress percentage={row.accessibility} /> as any,
        seo: <PercentageProgress percentage={row.seo} /> as any,
      }))}
      columns={extendedColumns}
      pagination={{ pageSize: 5, className: "cyber-pagination" }}
      tableLayout="auto"
      scroll={{ x: 'max-content' }}
      loading={props.transactionProjectSpinner}
    />
  </div>
</div>

    </div>
  );
};

export default ProjectDashboardContent;