"use client";

import { useEffect, useState } from "react";
import "./engineer-dashboards.css";
import { Select } from "antd";
import ProjectDashboardContent from "./eng-component";
import { getGraphDataWithoutTable, X_AXIS_TYPE } from "@/constants/graph-utils";
import { getProjectId } from "@/lib/auth";
import { END_POINTS } from "@/constants/EndPoints";
import axios from "axios";
import SummaryCard from "../dashboardCommon/summary-card";
import ExecutionProgressBar from "../dashboardCommon/progress-bar";
// import SummaryCard from "../dashboardCommon/summary-card";
interface GraphState {
  series: any[];
  categories: any[];
  yAxis: any[];
  width: number[];
}

// 2. Initial State object
const emptyGraph: GraphState = {
  series: [],
  categories: [],
  yAxis: [],
  width: []
};
export default function EngineerDashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [averageResponseTimeSpinner, setAverageResponseTimeSpinner] = useState(false);
  const [transactionsPerSecondSpinner, setTransactionsPerSecondSpinner] = useState(false);
  const [fullLoadSpinner, setFullLoadSpinner] = useState(false);
  const [hitsPerSecondOverTimeSpinner, setHitsPerSecondOverTimeSpinner] = useState(false);
  const [passPercentageSpinner, setPassPercentageSpinner] = useState(false);
  // const [averageResponseTimeData, setAverageResponseTimeData] = useState<any>(null);
  // const [transactionsPerSecondData, setTransactionsPerSecondData] = useState<any>(null);
  // const [fullLoadData, setFullLoadData] = useState<any>(null);
  // const [hitsPerSecondOverTimeData, setHitsPerSecondOverTimeData] = useState<any>(null);
  // const [passPercentageData, setPassPercentageData] = useState<any>(null);
  // const [averageResponseTimeData, setAverageResponseTimeData] = useState(emptyGraph);
  const [averageResponseTimeData, setAverageResponseTimeData] = useState<GraphState>(emptyGraph);
  const [transactionsPerSecondData, setTransactionsPerSecondData] = useState<GraphState>(emptyGraph);
  const [fullLoadData, setFullLoadData] = useState<GraphState>(emptyGraph);
  const [hitsPerSecondOverTimeData, setHitsPerSecondOverTimeData] = useState<GraphState>(emptyGraph);
  const [passPercentageData, setPassPercentageData] = useState<GraphState>(emptyGraph);

const projectitem = [
  { label: "Project A", value: "project-a" },
  { label: "Project B", value: "project-b" },
  { label: "Project C", value: "project-c" },
];
useEffect(() => {
  const handleProjectChange = () => {
    getAverageResponseTime();
    getTransactionsPerSecond();
  };

  window.addEventListener("projectChanged", handleProjectChange);

  // initial load
  getAverageResponseTime();
  getTransactionsPerSecond();

  return () => {
    window.removeEventListener("projectChanged", handleProjectChange);
  };
}, []);
const getAverageResponseTime = () =>{
    setAverageResponseTimeSpinner(true);
    const projectId = getProjectId();
    const url =END_POINTS.PROJECT_AVERAGE_RESPONSE_TIME_API;
  const headers = { "Content-Type": "application/json; charset=utf-8" };
  const params = {"projectId":projectId};
  axios
    .get(url,  { headers: headers,params:params})
    .then((res) => {
      setAverageResponseTimeSpinner(false);
      const averageResponseTime=getGraphDataWithoutTable(X_AXIS_TYPE.RESPONSE,res.data,"#Average Response Time (sec)")
      setAverageResponseTimeData(averageResponseTime)
    })
    .catch((res) => {
      setAverageResponseTimeSpinner(false);
    });
  }
  const getTransactionsPerSecond = () =>{
    setTransactionsPerSecondSpinner(true);
    const projectId = getProjectId();
    const url =END_POINTS.PROJECT_TRANSACTIONS_PER_SECOND_API;
  const headers = { "Content-Type": "application/json; charset=utf-8" };
    const params = {"projectId":projectId};
  axios
    .get(url,  { headers: headers ,params: params})
    .then((res) => {
      setTransactionsPerSecondSpinner(false);
      const transactionsPerSecond=getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, "#Transaction / Second")
      setTransactionsPerSecondData(transactionsPerSecond)
    })
    .catch((res) => {
      setTransactionsPerSecondSpinner(false);
      
    });
  }
  return (
    <div className={`engineer-dashboard ${darkMode ? "dark" : "light"}`}>
      
      {/* HEADER */}
      {/* <div className="engineer-header">
        <div>
          <h2>Engineer Dashboard</h2>
          <p className="sub-text">Overview of your performance</p>
        </div>
        <div>
         <Select 
  className="porjectSelector" 
  // Popup ke andar 'root' property mein class deni hogi
  classNames={{
    popup: {
      root: "customDropdown" 
    }
  }}
  options={projectitem} 
  placeholder="Select Project" 
  style={{ width: 200 }} 
/>
        </div>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div> */}

      {/* STATS CARDS */}
      {/* <div className="stats-section"> */}
        {/* <div className="stat-card">
          <h4>Total Tasks</h4>
          <p>128</p>
        </div> */}
        {/* <div style={{ display: 'flex', gap: '16px' }}> */}
  {/* <SummaryCard title="TPS" value="2.8K" iconName="Zap" variant="blue" />
  <SummaryCard title="Success" value="99.9%" iconName="CheckCircle" variant="green" />
  <SummaryCard title="Users" value="1,200" iconName="Users" variant="purple" />
  <SummaryCard title="Errors" value="12" iconName="AlertTriangle" variant="orange" /> */}
  <div style={{ width: '100%', display: 'flex', gap: '16px' }}>
  {/* Variant Blue */}
  <SummaryCard 
    title="Active Runs" 
    value="3" 
    iconName="Activity" 
    variant="orange" 
  />
  <SummaryCard 
    title="TPS" 
    value="2.8K" 
    iconName="Zap" 
    variant="blue" 
  />

  {/* Variant Green (CheckCircle ki jagah CircleCheck) */}
  <SummaryCard 
    title="Success Rate" 
    value="99.9%" 
    iconName="CircleCheck" 
    variant="green" 
  />

  {/* Variant Purple */}
  <SummaryCard 
    title="Total Users" 
    value="1,200" 
    iconName="Users" 
    variant="purple" 
  />

  {/* Variant Orange (AlertTriangle ki jagah TriangleAlert) */}
  <SummaryCard 
    title="Errors" 
    value="12" 
    iconName="TriangleAlert" 
    variant="orange" 
  />
</div>

{/* </div> */}
        {/* <SummaryCard 
    title="TPS" 
    value="2.8K" 
    iconName="Zap" 
    color="#3b82f6" 
    colorRgb="59, 130, 246" 
    trend="+12.3%"
  /> */}

        {/* <div className="stat-card">
          <h4>Completed</h4>
          <p>96</p>
        </div>

        <div className="stat-card">
          <h4>Pending</h4>
          <p>32</p>
        </div>

        <div className="stat-card">
          <h4>Efficiency</h4>
          <p>82%</p>
        </div>
      </div> */}

      {/* CHART SECTION */}
      <div className="chart-section">
        <div className="chart-header">
          {/* <h3>Monthly Performance</h3> */}
        </div>

        <div className="chart-box">
          {/* Chart Area (Graph will come here) */}
         <ProjectDashboardContent 
            averageResponseTimeSpinner={averageResponseTimeSpinner}
            transactionsPerSecondSpinner={transactionsPerSecondSpinner}
            fullLoadSpinner={fullLoadSpinner}
            hitsPerSecondOverTimeSpinner={hitsPerSecondOverTimeSpinner}
            passPercentageSpinner={passPercentageSpinner}
            // 👈 Ye data props bhi pass karne honge agar eng-component mein graph dikhana hai
            projectAverageResponseTime={averageResponseTimeData}
            projectTransactionsPerSecond={transactionsPerSecondData} projectFullLoad={undefined} projectHitsPerSecondOverTime={undefined} projectPassPercentage={undefined}          />
        </div>
      </div>

    </div>
  );
}