"use client";

import React, { useEffect, useState } from 'react';
// import ProjectDashboardContent from './ProjectDashboardContent';
// import ProjectDashboardHeader from './ProjectDashboardHeader';
import axios from "axios";
import { getProjectId } from '@/lib/auth';
import { END_POINTS } from '@/constants/EndPoints';
import { getGraphDataWithoutTable, X_AXIS_TYPE } from '@/constants/graph-utils';
import ProjectDashboardHeader from './project-dashboard-header/project-dashboard-header';
import ProjectDashboardContent from './project-dashboard-content/project-dashboard-content';
// import { END_POINTS } from '../../utilities/EndPoint';
// import { X_AXIS_TYPE, getGraphDataWithoutTable } from '../../utilities/graph-utils';
// import { getProjectId } from '../../utilities/common-utility';
import "./project-dashboard.css";

interface GraphDataState {
  series: any[];
  categories: any[];
  width: any[];
  yAxis: any[];
}

export default function ProjectDashboard() {
  const [averageResponseTimeData, setAverageResponseTimeData] = useState<GraphDataState>({ series: [], categories: [], width: [], yAxis: [] });
  const [transactionsPerSecondData, setTransactionsPerSecondData] = useState<GraphDataState>({ series: [], categories: [], width: [], yAxis: [] });
  const [fullLoadData, setFullLoadData] = useState<GraphDataState>({ series: [], categories: [], width: [], yAxis: [] });
  const [hitsPerSecondOverTimeData, setHitsPerSecondOverTimeData] = useState<GraphDataState>({ series: [], categories: [], width: [], yAxis: [] });
  const [passPercentageData, setPassPercentageData] = useState<GraphDataState>({ series: [], categories: [], width: [], yAxis: [] });
  const [transactionProjectData, setTransactionProjectData] = useState<any[]>([]);

  const [averageResponseTimeSpinner, setAverageResponseTimeSpinner] = useState<boolean>(false);
  const [transactionsPerSecondSpinner, setTransactionsPerSecondSpinner] = useState<boolean>(false);
  const [fullLoadSpinner, setFullLoadSpinner] = useState<boolean>(false);
  const [hitsPerSecondOverTimeSpinner, setHitsPerSecondOverTimeSpinner] = useState<boolean>(false);
  const [passPercentageSpinner, setPassPercentageSpinner] = useState<boolean>(false);
  const [transactionProjectSpinner, setTransactionProjectSpinner] = useState<boolean>(false);

  const projectId = getProjectId();

  useEffect(() => {    
    if (projectId) {
      getAverageResponseTime(projectId);
      getTransactionsPerSecond(projectId);
      getFullLoad(projectId);
      getHitsPerSecondOverTime(projectId);
      getPassPercentage(projectId);
      getTransactionProject(projectId);
    }
  }, [projectId]);

  const getAverageResponseTime = (id: string | number) => {
    setAverageResponseTimeSpinner(true);
    const url = END_POINTS.PROJECT_AVERAGE_RESPONSE_TIME_API;
    const headers = { "Content-Type": "application/json; charset=utf-8" };
    const params = { "projectId": id };
    axios.get(url, { headers, params })
      .then((res) => {
        setAverageResponseTimeSpinner(false);
        const data = getGraphDataWithoutTable(X_AXIS_TYPE.RESPONSE, res.data, "#Average Response Time (sec)");
        setAverageResponseTimeData(data);
      })
      .catch(() => setAverageResponseTimeSpinner(false));
  };

  const getTransactionsPerSecond = (id: string | number) => {
    setTransactionsPerSecondSpinner(true);
    const url = END_POINTS.PROJECT_TRANSACTIONS_PER_SECOND_API;
    const headers = { "Content-Type": "application/json; charset=utf-8" };
    const params = { "projectId": id };
    axios.get(url, { headers, params })
      .then((res) => {
        setTransactionsPerSecondSpinner(false);
        const data = getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, "#Transaction / Second");
        setTransactionsPerSecondData(data);
      })
      .catch(() => setTransactionsPerSecondSpinner(false));
  };

  const getFullLoad = (id: string | number) => {
    setFullLoadSpinner(true);
    const url = END_POINTS.PROJECT_FULL_LOAD_API;
    const headers = { "Content-Type": "application/json; charset=utf-8" };
    const params = { "projectId": id };
    axios.get(url, { headers, params })
      .then((res) => {
        setFullLoadSpinner(false);
        const data = getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, "#Full Load");
        setFullLoadData(data);
      })
      .catch(() => setFullLoadSpinner(false));
  };

  const getHitsPerSecondOverTime = (id: string | number) => {
    setHitsPerSecondOverTimeSpinner(true);
    const url = END_POINTS.PROJECT_HITS_PER_SECOND_OVER_TIME_API;
    const headers = { "Content-Type": "application/json; charset=utf-8" };
    const params = { "projectId": id };
    axios.get(url, { headers, params })
      .then((res) => {
        setHitsPerSecondOverTimeSpinner(false);
        const data = getGraphDataWithoutTable(X_AXIS_TYPE.DATE, res.data, "#Hits / Second ");
        setHitsPerSecondOverTimeData(data);
      })
      .catch(() => setHitsPerSecondOverTimeSpinner(false));
  };

  const getPassPercentage = (id: string | number) => {
    setPassPercentageSpinner(true);
    const url = END_POINTS.PROJECT_PASS_PPERCENTAGE_API;
    const headers = { "Content-Type": "application/json; charset=utf-8" };
    const params = { "projectId": id };
    axios.get(url, { headers, params })
      .then((res) => {
        setPassPercentageSpinner(false);
        const data = getGraphDataWithoutTable(X_AXIS_TYPE.PASS, res.data, "#Pass %");
        setPassPercentageData(data);
      })
      .catch(() => setPassPercentageSpinner(false));
  };

 const getTransactionProject = (id: string | number) => {
  setTransactionProjectSpinner(true);

  const url = END_POINTS.PROJECT_TRANSACTION_PROJECT_API;
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
  };
  const params = { projectId: id };

  axios
    .get(url, { headers, params })
    .then((res) => {
      setTransactionProjectSpinner(false);

      const data = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
          ? res.data.data
          : Array.isArray(res.data?.content)
            ? res.data.content
            : [];

      setTransactionProjectData(data);
    })
    .catch((error) => {
      console.error("PROJECT_TRANSACTION_PROJECT_API error:", error);
      setTransactionProjectData([]);
      setTransactionProjectSpinner(false);
    });
};

  return (     
    <div className="dark-theme-wrapper">
      <ProjectDashboardHeader />
      <ProjectDashboardContent 
        averageResponseTimeSpinner={averageResponseTimeSpinner} 
        transactionsPerSecondSpinner={transactionsPerSecondSpinner}  
        fullLoadSpinner={fullLoadSpinner} 
        hitsPerSecondOverTimeSpinner={hitsPerSecondOverTimeSpinner} 
        passPercentageSpinner={passPercentageSpinner} 
        transactionProjectSpinner={transactionProjectSpinner} 
        projectAverageResponseTime={averageResponseTimeData} 
        projectTransactionsPerSecond={transactionsPerSecondData} 
        projectFullLoad={fullLoadData} 
        projectHitsPerSecondOverTime={hitsPerSecondOverTimeData} 
        projectPassPercentage={passPercentageData} 
        projectTransactionProject={transactionProjectData}
      />
    </div>
  );
}