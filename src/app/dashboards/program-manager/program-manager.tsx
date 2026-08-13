import React, { useEffect, useState } from "react";
import "./program-manager.css";
// import passGraphArrow from "../assets/icon/streamline_money-graph-arrow-increase-ascend-growth-up-arrow-stats-graph-right-grow.svg";
// import failGraphArrow from "../assets/icon/streamline_money-graph-arrow-decrease-down-stats-graph-descend-right-arrow.svg";
// import {
//   PROGRAM_DASHBOARD_TABLE_COLUMNS_TYPE_A,
//   TransactionRowData,
// } from "../../utilities/constants";
import { Card, Progress, Spin, Table } from "antd";
// import ReactApexChart from "react-apexcharts";
import axios from "axios";
import { END_POINTS } from "@/constants/EndPoints";
import { getProjectId } from "@/lib/auth";
import { getGraphDataWithoutTable, X_AXIS_TYPE } from "@/constants/graph-utils";
import { PROGRAM_DASHBOARD_TABLE_COLUMNS_TYPE_A, TransactionRowData } from "@/constants/constant";
import { GRAPH_TYPE, GraphCard } from "../dashboardCommon/graph-card";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
// import { END_POINTS } from "../../utilities/EndPoint";
// import {
//   X_AXIS_TYPE,
//   getGraphDataWithoutTable,
// } from "../../utilities/graph-utils";
// import { GRAPH_TYPE, GraphCard } from "../common/graph-card/graph-card";
// import ProgramDashboardHeader from "./program-dashboard-header/program-dashboard-header";
// import { getProjectId } from "../../utilities/common-utility";
// import { ApexOptions } from "apexcharts";

interface PassFailSummary {
  Pass?: number;
  Fail?: number;
}

interface FullLoadData {
  series: any[];
  categories: any[];
  width: any[];
  yAxis: any[];
}

interface PercentageProgressProps {
  percentage: number;
}

const PercentageProgress: React.FC<PercentageProgressProps> = ({ percentage }) => {
  return (
    <div className="progress-bar">
      <Progress
        type="circle"
        percent={percentage}
        size={50}
        strokeColor={
          percentage >= 75
            ? "green"
            : percentage >= 50
            ? "orange"
            : "red"
        }
      />
    </div>
  );
};

const Programdashboard: React.FC = () => {
  const [projectId, setProjectId] = useState<number | string | undefined>();

  const onProjectChange = (e: number | string) => {
    setProjectId(e);
  };

  const [passFailSummay, setPassFailSummay] = useState<PassFailSummary>({
    Pass: undefined,
    Fail: undefined,
  });

  const [percenatges, setPercenatges] = useState<number[]>([]);

  const [fullLoad, setFullLoad] = useState<FullLoadData>({
    series: [],
    categories: [],
    width: [],
    yAxis: [],
  });

  const [userExperianceData, setUserExperianceData] = useState<TransactionRowData[]>([]);
  const [programTableLoading, setProgramTableLoading] = useState<boolean>(false);
  const [programGraphSpinner, setProgramGraphSpinner] = useState<boolean>(false);
  const [passFailGraphSpinner, srtPassFailGraphSpinner] = useState<boolean>(false);

  useEffect(() => {
    if (projectId) {
      getUserExperianceData();
      getFullLoad();
      getPassFail();
    }
  }, [projectId]);

  const getPassFail = () => {
    srtPassFailGraphSpinner(true);
    const projId = getProjectId();
    const url = END_POINTS.PASS_FAIL_BY_PROJECT_API;
    const params = { projectId: projId };

    axios
      .get(url, { params })
      .then((res) => {
        srtPassFailGraphSpinner(false);
        setPassFailSummay(res.data);
        const total = (res.data?.Pass || 0) + (res.data?.Fail || 0);
        if (total > 0) {
          const passPercentage = ((res.data.Pass || 0) * 100) / total;
          const failPercentage = ((res.data.Fail || 0) * 100) / total;
          setPercenatges([passPercentage, failPercentage]);
        } else {
          setPercenatges([0, 0]);
        }
      })
      .catch(() => {
        srtPassFailGraphSpinner(false);
        setPercenatges([]);
      });
  };

  const getFullLoad = () => {
    setProgramGraphSpinner(true);
    const projId = getProjectId();
    const url = END_POINTS.RESP_TIME_BY_PROJ_API;
    const params = { projectId: projId };

    axios
      .get(url, { params })
      .then((res) => {
        setProgramGraphSpinner(false);
        const graphData = getGraphDataWithoutTable(
          X_AXIS_TYPE?.DATE,
          res?.data,
          "Response Time"
        );
        setFullLoad(graphData || { series: [], categories: [], width: [], yAxis: [] });
      })
      .catch(() => {
        setProgramGraphSpinner(false);
        setFullLoad({ series: [], categories: [], width: [], yAxis: [] });
      });
  };

  const getUserExperianceData = () => {
    setProgramTableLoading(true);
    const projId = getProjectId();
    const url = END_POINTS.USER_EXPERIANCE_DATA_API;
    const params = { projectId: projId };

    axios
      .get(url, { params })
      .then((res) => {
        setProgramTableLoading(false);
        setUserExperianceData(res.data || []);
      })
      .catch(() => {
        setProgramTableLoading(false);
      });
  };

  const options: ApexOptions = {
    labels: ["Pass %", "Fail %"],
    chart: {
      type: "donut",
    },
    plotOptions: {
      pie: {
        startAngle: -90,
        endAngle: 90,
        offsetY: 10,
      },
    },
    grid: {
      padding: {
        bottom: -80,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: { width: 200 },
          legend: { position: "bottom" },
        },
      },
      {
        breakpoint: 1200,
        options: {
          chart: { height: 100 },
          legend: { position: "right" },
        },
      },
    ],
    legend: {
      position: "right",
    },
  };

  // 🎯 Columns mapping for Performance, Accessibility, & SEO progress bar renderers
  const columnsWithProgress = PROGRAM_DASHBOARD_TABLE_COLUMNS_TYPE_A.map((col:any) => {
    if (["performance", "accessibility", "seo"].includes(col.dataIndex as string)) {
      return {
        ...col,
        render: (val: number) => <PercentageProgress percentage={val} />,
      };
    }
    return col;
  });

  return (
    <div className="program-dashboard" style={{ height: "100vh" }}>
      {/* <ProgramDashboardHeader onProgramChange={onProjectChange} /> */}

      <div className="program-dashboard-graph-container">
        <div className="pass-fail-container">
          <div className="pass-fail-card">
            <Card className="pass-fail-text-card" bordered={false}>
              <Spin spinning={passFailGraphSpinner}>
                <div className="percentage-icon-text">
                  <p>Pass</p>
                  <img alt="pass-graph" src={"passGraphArrow"} />
                </div>
                <div className="program-data-progress-showing">
                  <p>{passFailSummay.Pass}</p>
                </div>
              </Spin>
            </Card>
            <Card
              className="pass-fail-text-card"
              bordered={false}
              style={{ width: "49.5%", height: "100%" }}
            >
              <Spin spinning={passFailGraphSpinner}>
                <div className="percentage-icon-text">
                  <p className="fail"> Fail</p>
                  <img alt="fail-graph" src={"failGraphArrow"} />
                </div>
                <div className="program-data-progress-showing">
                  <p>{passFailSummay.Fail}</p>
                </div>
              </Spin>
            </Card>
          </div>
          <Card
            className="pass-fail-graph-card"
            title={"Pass Vs Fail"}
            bordered={false}
          >
            <Spin spinning={passFailGraphSpinner}>
              <ReactApexChart
                options={options}
                series={percenatges}
                type="donut"
                height={"100%"}
              />
            </Spin>
          </Card>
        </div>
        <GraphCard
          className="full-load-graph-card"
          title={"Full Load"}
          type={GRAPH_TYPE.LINE}
          categories={fullLoad.categories}
          series={fullLoad.series}
          width={fullLoad.width}
          yAxis={fullLoad.yAxis}
          spinning={programGraphSpinner}
        />
      </div>

      <div
        className="program-dashboard-table-container"
        style={{ "--col-count": PROGRAM_DASHBOARD_TABLE_COLUMNS_TYPE_A.length } as React.CSSProperties}
      >
        <Table<TransactionRowData>
          loading={programTableLoading}
          dataSource={userExperianceData.map((row, index) => ({
            ...row,
            key: row.key || index,
          }))}
          columns={columnsWithProgress}
          scroll={{ y: "calc(40vh - 80px)" }}
          tableLayout={"auto"}
          pagination={false}
        />
      </div>
    </div>
  );
};

export default Programdashboard;