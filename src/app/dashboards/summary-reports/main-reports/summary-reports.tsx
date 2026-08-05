// import { useRef, useState } from "react"
// import ReportsHeader from "../reports-header/reports-header"
// import SummaryReportsTabs from "../summary-reports-common/summary-reports-tabs/summary-reports-tabs"



// const SummaryReports = () => {
//     const totalErrorSecVsVuserRef = useRef()
//   const passVsFailRef = useRef()
//   const hitRateVsErrorRef = useRef()
//   const failOnLoadRef = useRef()
//   const totalErrorSecByResponseMessageRef = useRef()
//   const totalErrorSecByResponseMessageWithLabelRef = useRef()

//   const [totalErrorSecVsVuserData,setTotalErrorSecVsVuserData]=useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [passVsFailData,setPassVsFailData]=useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [hitRateVsErrorData,setHitRateVsErrorData]=useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [failOnLoadData,setFailOnLoadData]=useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [totalErrorSecByResponseMessageData,setTotalErrorSecByResponseMessageData]=useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [totalErrorSecByResponseMessageWithLabelData,setTotalErrorSecByResponseMessageWithLabelData]=useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [tableBackup, setTableBackup] = useState({tab1: [], tab2: [], tab3: [], tab4: [], tab5: [], tab6: []});


//   const [totalErrorSecVsVuserSpinner,setTotalErrorSecVsVuserSpinner]=useState(false)
//   const [totalErrorSecByResponseMessageSpinner,setTotalErrorSecByResponseMessageSpinner]=useState(false)
//   const [passVsFailSpinner,setPassVsFailSpinner]=useState(false)
//   const [hitRateVsErrorSpinner,setHitRateVsErrorSpinner]=useState(false)
//   const [failOnLoadSpinner,setFailOnLoadSpinner]=useState(false)
//   const [totalErrorSecByResponseMessageWithLabelSpinner,setTotalErrorSecByResponseMessageWithLabelSpinner]=useState(false)
//   const [filters, setFilters] = useState({runId: null, releaseId: null, granularity: null })



//   function onSearchClickhandeler(releaseId, runId, granularity) {
//     setFilters({runId, releaseId, granularity})
//     getTotalErrorSecVsVuser(releaseId, runId, granularity)
//     getPassVsFail(releaseId, runId, granularity)
//     getHitRateVsError(releaseId, runId, granularity)
//     getFailOnLoad(releaseId, runId, granularity)
//     getTotalErrorSecByResponseMessage(releaseId, runId, granularity)
//     getTotalErrorSecByResponseMessageWithLabel(releaseId, runId, granularity)
//   }

//   const onSearchChange = (type, e) =>{
//     let val = e?.target?.value
//     switch(type) {
//       case PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_VUSER: 
//       if(val){
//         const filteredData = tableBackup.tab1?.filter(row=> 
//           {
  
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )
//         })
         
//           setTotalErrorSecVsVuserData({...totalErrorSecVsVuserData, table:filteredData})
//       }
//       else {
//         setTotalErrorSecVsVuserData({...totalErrorSecVsVuserData, table:tableBackup.tab1})
//       }
//       break;
//       case PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE: 
//       if(val){
//         const filteredData = tableBackup.tab2?.filter(row=> 
//           {
  
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )
//           })
         
//           setTotalErrorSecByResponseMessageData({...totalErrorSecByResponseMessageData, table:filteredData})
//         }
//         else {
//           setTotalErrorSecByResponseMessageData({...totalErrorSecByResponseMessageData, table:tableBackup.tab2})
//         }
//       break;
//     case PERFORMANCE_REPORT_GRAPH.PASS_PERCENTAGE_VS_FAIL_PERCANTAGE_TRANSACTION: 
//       if(val){
//         const filteredData = tableBackup.tab3?.filter(row=> 
//           {
  
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )
//           })
         
//           setPassVsFailData({...passVsFailData, table:filteredData})
//       }
//       else {
//         setPassVsFailData({...passVsFailData, table:tableBackup.tab3})
//       }
//       break;
//       case  PERFORMANCE_REPORT_GRAPH.HIT_RATE_VS_ERROR: 
//       if(val){
//         const filteredData = tableBackup.tab4?.filter(row=> 
//           {
  
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )
//           })
         
//           setHitRateVsErrorData({...hitRateVsErrorData, table:filteredData})
//       }
//       else {
//         setHitRateVsErrorData({...hitRateVsErrorData, table:tableBackup.tab4})
//       }
//       break;
//       case PERFORMANCE_REPORT_GRAPH.FAIL_PERCENTAGE_ON_LOAD: 
//       if(val){
//         const filteredData = tableBackup.tab5?.filter(row=> 
//           {
  
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )
//           })
         
//           setFailOnLoadData({...failOnLoadData, table:filteredData})
//       }
//       else {
//         setFailOnLoadData({...failOnLoadData, table:tableBackup.tab5})
//       }
//       break;
   
//       case PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE_WITH_LABEL: 
//       if(val){
//         const filteredData = tableBackup.tab6?.filter(row=> 
//           {
  
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )
//           })
//           setTotalErrorSecByResponseMessageWithLabelData({...totalErrorSecByResponseMessageWithLabelData, table:filteredData})
//         }
//         else {
//           setTotalErrorSecByResponseMessageWithLabelData({...totalErrorSecByResponseMessageWithLabelData, table:tableBackup.tab6})
//         }
//       break;
//       default:
//         break;
//     }
//   };
  
//   const onClickScratch = (e, val, ref) =>{
//     onClickStrikeThrough(e, val, ref)
//   }

//   const getTotalErrorSecVsVuser = (releaseId, runId, granularity) =>{
//     setTotalErrorSecVsVuserSpinner(true);
//     const projectId = getProjectId();
//     const url =END_POINTS.ERROR_TOTAL_ERROR_SEC_VS_VUSER_API;
//   const headers = { "Content-Type": "application/json; charset=utf-8" };
//   const params = { "runId": runId, "releaseId": releaseId, "granularity": granularity, projectId: projectId};
//   axios
//     .get(url,  { headers: headers, params: params })
//     .then((res) => {
//       setTotalErrorSecVsVuserSpinner(false);
//       const totalErrorSecVsVuser=getGraphDataScratch(X_AXIS_TYPE.DATE,res.data,"Errors", (_e, _val) => onClickScratch(_e, _val, totalErrorSecVsVuserRef), PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_VUSER)
//       setTableBackup(old=>({...old, tab1: totalErrorSecVsVuser.table}))

//       setTotalErrorSecVsVuserData(totalErrorSecVsVuser)
//     })
//     .catch((res) => {
//       setTotalErrorSecVsVuserSpinner(false);
//       setTotalErrorSecVsVuserData([])
//       setTableBackup([])
     
//     });
//   }
//   const getTotalErrorSecByResponseMessage = (releaseId, runId, granularity) =>{
//     setTotalErrorSecByResponseMessageSpinner(true);
//     const url =END_POINTS.ERROR_PER_SEC_VS_RESPONSE_VUSER_API;
//   const headers = { "Content-Type": "application/json; charset=utf-8" };
//   const params = { "runId": runId, "releaseId": releaseId, "granularity": granularity }; 
//    axios
//     .get(url,  { headers: headers, params: params })
//     .then((res) => {
//       setTotalErrorSecByResponseMessageSpinner(false);
//       const totalErrorSecByResponseMessage = getGraphDataScratch(X_AXIS_TYPE.DATE, res.data, "Errors", (_e, _val) => onClickScratch(_e, _val, totalErrorSecByResponseMessageRef), PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE)
//       setTableBackup(old=>({...old, tab2: totalErrorSecByResponseMessage.table}))
//       setTotalErrorSecByResponseMessageData(totalErrorSecByResponseMessage)
//     })
//     .catch((res) => {
//       setTotalErrorSecByResponseMessageSpinner(false);
//       setTotalErrorSecByResponseMessageData([])
//       setTableBackup([])
      
//     });
//   }

//   const getPassVsFail = (releaseId, runId, granularity) =>{
//     setPassVsFailSpinner(true);
//     const projectId = getProjectId();
//     const url =END_POINTS.ERROR_PASS_VS_FAIL_API;
//   const headers = { "Content-Type": "application/json; charset=utf-8" };
//   const params = { "runId": runId, "releaseId": releaseId, "granularity": granularity, projectId: projectId};
//   axios
//     .get(url,  { headers: headers, params: params })
//     .then((res) => {
//       setPassVsFailSpinner(false);
//       const passVsFail=getGraphDataScratch(X_AXIS_TYPE.DATE,res.data,"Count", (_e, _val) => onClickScratch(_e, _val, passVsFailRef), PERFORMANCE_REPORT_GRAPH.PASS_PERCENTAGE_VS_FAIL_PERCANTAGE_TRANSACTION)
//       setTableBackup(old=>({...old, tab3: passVsFail.table}))


//       setPassVsFailData(passVsFail)
//     })
//     .catch((res) => {
//       setPassVsFailSpinner(false);
//       setPassVsFailData([])
//       setTableBackup([])
     
//     });
//   }
//   const getHitRateVsError = (releaseId, runId, granularity) => {
//     setHitRateVsErrorSpinner(true);
//     const projectId = getProjectId();
//     const url =END_POINTS.ERROR_HIT_RATE_VS_ERROR_API;
//   const headers = { "Content-Type": "application/json; charset=utf-8"};
//   const params = { "runId": runId, "releaseId": releaseId, "granularity": granularity, projectId: projectId};
//   axios
//     .get(url,  { headers: headers, params: params })
//     .then((res) => {
//       setHitRateVsErrorSpinner(false);
      
//       const hitRateVsError=getGraphDataScratch(X_AXIS_TYPE.DATE,res.data,"Hits" , (_e, _val) => onClickScratch(_e, _val, hitRateVsErrorRef), PERFORMANCE_REPORT_GRAPH.HIT_RATE_VS_ERROR)
//       setTableBackup(old=>({...old, tab4: hitRateVsError.table}))
//       setHitRateVsErrorData(hitRateVsError)
//     })
//     .catch((res) => {
//       setHitRateVsErrorSpinner(false);
//       setHitRateVsErrorData([])
//       setTableBackup([])
//     });
//   }
//   const getFailOnLoad = (releaseId, runId, granularity) =>{
//     setFailOnLoadSpinner(true);
//     const projectId = getProjectId();
//     const url =END_POINTS.ERROR_FAIL_ON_LOAD_API;
//   const headers = { "Content-Type": "application/json; charset=utf-8" };
//   const params = { "runId": runId, "releaseId": releaseId, "granularity": granularity, projectId: projectId};
//   axios
//     .get(url,  { headers: headers, params: params })
//     .then((res) => {
//       setFailOnLoadSpinner(false);
//       const failOnLoad=getGraphDataScratch(X_AXIS_TYPE.LOAD,res.data,"Fail %", (_e, _val) => onClickScratch(_e, _val, failOnLoadRef), PERFORMANCE_REPORT_GRAPH.FAIL_PERCENTAGE_ON_LOAD)
//       setTableBackup(old=>({...old, tab5: failOnLoad.table}))


//       setFailOnLoadData(failOnLoad)
//     })
//     .catch((res) => {
//       setFailOnLoadSpinner(false);
//       setFailOnLoadData([])
//       setTableBackup([])
      
//     });
//   }
//   const getTotalErrorSecByResponseMessageWithLabel = (releaseId, runId, granularity) =>{
//     setTotalErrorSecByResponseMessageWithLabelSpinner(true);
//     const url =END_POINTS.ERROR_PER_SEC_VS_RESPONSE_MESSAGE_WITH_LABEL_API;
//   const headers = { "Content-Type": "application/json; charset=utf-8" };
//   const params = { "runId": runId, "releaseId": releaseId, "granularity": granularity }; 
//   axios
//     .get(url,  { headers: headers, params: params })
//     .then((res) => {
//       setTotalErrorSecByResponseMessageWithLabelSpinner(false);
//       const totalErrorSecByResponseMessageWithLabel = getGraphDataScratch(X_AXIS_TYPE.DATE, res.data, "Errors", (_e, _val) => onClickScratch(_e, _val, totalErrorSecByResponseMessageWithLabelRef), PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE_WITH_LABEL)
//       setTableBackup(old=>({...old, tab6: totalErrorSecByResponseMessageWithLabel.table}))
//       setTotalErrorSecByResponseMessageWithLabelData(totalErrorSecByResponseMessageWithLabel)
//     })
//     .catch((res) => {
//       setTotalErrorSecByResponseMessageWithLabelSpinner(false);
//       setTotalErrorSecByResponseMessageWithLabelData([])
//       setTableBackup([])
     
//     });
//   }
//   const onProgramChange = () =>{
//     onSearchClickhandeler(filters.releaseId, filters.runId, filters.granularity);
//   }
//   const responseTimeVURef = useRef()
//   const responseTimeTransactionRef = useRef()
//   const responseTimeULRef = useRef()
//   const responseTimeLocRef = useRef()
//   const responseTimeLocVURef = useRef()
//   const [responseTimeVsVuser, setresponseTimeVsVuser] = useState({
//     series: [],
//     categories: [],
//     width: [],
//     yAxis: [],
//     table: [],
//   });
//   const [responseTimeByTransaction, setResponseTimeByTransaction] = useState({
//     series: [],
//     categories: [],
//     width: [],
//     yAxis: [],
//     table: [],
//   });
//   const [responseTimeUnderLoad, setResponseTimeUnderLoad] = useState({
//     series: [],
//     categories: [],
//     width: [],
//     yAxis: [],
//     table: [],
//   });
//   const [responseTimeByLocation, setResponseTimeByLocation] = useState({
//     series: [],
//     categories: [],
//     width: [],
//     yAxis: [],
//     table: [],
//   });
//   const [ResponseTimeByLocationVsVusers, setResponseTimeByLocationVsVusers] =
//     useState({
//       series: [],
//       categories: [],
//       width: [],
//       yAxis: [],
//       table: [],
//     });
//   const [tableBackup, setTableBackup] = useState({ tab1: [], tab2: [], tab3: [], tab4: [], tab5: [] });
//   const [vUserSpinner, setVUserSpinner] = useState(false);
//   const [loadSpinner, setLoadSpinner] = useState(false);
//   const [transactionSpinner, setTransactionSpinner] = useState(false);
//   const [locationSpinner, setLocationSpinner] = useState(false);
//   const [locationVUsersSpinner, setLocationVUsersSpinner] = useState(false);
//   const [filters, setFilters] = useState({ runId: null, releaseId: null, granularity: null })

//   const onSearchClickHandler = (releaseId, runId, granularity) => {
//     setFilters({ runId, releaseId, granularity })
//     getResponseTimeVsVuser(releaseId, runId, granularity);
//     getResponseTimeByTransaction(releaseId, runId, granularity);
//     getResponseTimeUnderLoad(releaseId, runId, granularity);
//     getResponseTimeByLocation(releaseId, runId, granularity);
//     getResponseTimeByLocationVsVusers(releaseId, runId, granularity);
//   };


//   const onSearchChange = (type, e) => {
//     let val = e.target.value
//     switch (type) {
//       case PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_VS_VUSER:
//         if (val) {
//           const filteredData = tableBackup.tab1?.filter(row => {

//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val))
//           })
//           setresponseTimeVsVuser({ ...responseTimeVsVuser, table: filteredData })
//         }
//         else {
//           setresponseTimeVsVuser({ ...responseTimeVsVuser, table: tableBackup.tab1 })
//         }
//         break;

//       case PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_TRANSACTION:
//         if (val) {
//           const filteredData = tableBackup.tab2?.filter(row => {

//             return containsValue(row.x, val) || containsValue(row.y, val)


//           })

//           setResponseTimeByTransaction({ ...responseTimeByTransaction, table: filteredData })
//         }
//         else {
//           setResponseTimeByTransaction({ ...responseTimeByTransaction, table: tableBackup.tab2 })
//         }
//         break;

//       case PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_UNDER_LOAD:
//         if (val) {
//           const filteredData = tableBackup.tab3?.filter(row => {

//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val))

//           })

//           setResponseTimeUnderLoad({ ...responseTimeUnderLoad, table: filteredData })
//         }
//         else {
//           setResponseTimeUnderLoad({ ...responseTimeUnderLoad, table: tableBackup.tab2 })
//         }
//         break;

//       case PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION:
//         if (val) {
//           const filteredData = tableBackup.tab4?.filter(row => {

//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val))



//           })

//           setResponseTimeByLocation({ ...responseTimeByLocation, table: filteredData })
//         }
//         else {
//           setResponseTimeByLocation({ ...responseTimeByLocation, table: tableBackup.tab4 })
//         }
//         break;


//       case PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION_VS_VUSER:
//         if (val) {
//           const filteredData = tableBackup.tab5?.filter(row => {

//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val))
//           })

//           setResponseTimeByLocationVsVusers({ ...ResponseTimeByLocationVsVusers, table: filteredData })
//         }
//         else {
//           setResponseTimeByLocationVsVusers({ ...ResponseTimeByLocationVsVusers, table: tableBackup.tab5 })
//         }
//         break;
//       default: break;

//     };
//   }

//   const onClickScratch = (e, val, ref) => {
//     onClickStrikeThrough(e, val, ref)
//   }

//   const getResponseTimeVsVuser = (releaseId, runId, granularity) => {
//     setVUserSpinner(true)
//     const projectId = getProjectId();
//     const url = (END_POINTS.RESPONSE_TIME_VS_VUSER_API)
//     const params = { runId: runId, releaseId: releaseId, granularity: granularity, projectId: projectId };
//     axios
//       .get(url, { params: params })
//       .then((res) => {
//         setVUserSpinner(false)
//         const responseTimeVsVuserGD = getGraphDataScratch(X_AXIS_TYPE.DATE, res.data, "#Average Response Time (Sec)", (_e, _val) => onClickScratch(_e, _val, responseTimeVURef), PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_VS_VUSER)
//         setresponseTimeVsVuser(responseTimeVsVuserGD);
//         setTableBackup(old => ({ ...old, tab1: responseTimeVsVuserGD.table }))
//       })
//       .catch((res) => {
//         setVUserSpinner(false)
//         setresponseTimeVsVuser([])
//         setTableBackup([])

//       });
//   };
//   const getResponseTimeByTransaction = (releaseId, runId, granularity) => {
//     setTransactionSpinner(true)
//     const projectId = getProjectId();
//     const url = END_POINTS.RESPONSE_TIME_BY_TRANSACTION_API
//     const params = { runId: runId, releaseId: releaseId, granularity: granularity, projectId: projectId };
//     axios
//       .get(url, { params: params })
//       .then((res) => {
//         setTransactionSpinner(false)
//         const responseTimeByTransactionGD = getGraphDataScratch(X_AXIS_TYPE.TRANSACTION, res.data, "#Average Response Time (Sec)", (_e, _val) => onClickScratch(_e, _val, responseTimeTransactionRef), PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_TRANSACTION)
//         setResponseTimeByTransaction(responseTimeByTransactionGD);
//         setTableBackup(old => ({ ...old, tab2: responseTimeByTransactionGD.table }))


//       })
//       .catch((res) => {
//         setTransactionSpinner(false)
//         setResponseTimeByTransaction([])
//         setTableBackup([])
//       });
//   };

//   const getResponseTimeUnderLoad = (releaseId, runId, granularity) => {
//     setLoadSpinner(true)
//     const projectId = getProjectId();
//     const url = END_POINTS.RESPONSE_TIME_UNDER_LOADAPI
//     const params = { runId: runId, releaseId: releaseId, granularity: granularity, projectId: projectId };
//     axios
//       .get(url, { params: params })
//       .then((res) => {
//         setLoadSpinner(false)
//         const responseTimeUnderLoadGD = getGraphDataScratch(X_AXIS_TYPE.LOAD, res.data, "#Average Response Time (Sec)", (_e, _val) => onClickScratch(_e, _val, responseTimeULRef), PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_UNDER_LOAD)

//         setTableBackup(old => ({ ...old, tab3: responseTimeUnderLoadGD.table }))
//         setResponseTimeUnderLoad(responseTimeUnderLoadGD);

//       })
//       .catch((res) => {
//         setLoadSpinner(false)
//         setResponseTimeUnderLoad([])
//         setTableBackup([])

//       });
//   };
//   const getResponseTimeByLocation = (releaseId, runId, granularity) => {
//     setLocationSpinner(true)
//     const projectId = getProjectId();
//     const url = END_POINTS.RESPONSE_TIME_BY_LOCATION_API
//     const params = { runId: runId, releaseId: releaseId, granularity: granularity, projectId: projectId };
//     axios
//       .get(url, { params: params })
//       .then((res) => {
//         setLocationSpinner(false)
//         const responseTimeByLocationGD = getGraphDataScratch(X_AXIS_TYPE.LOCATION, res.data, "#Average Response Time (Sec)", (_e, _val) => onClickScratch(_e, _val, responseTimeLocRef), PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION)
//         setTableBackup(old => ({ ...old, tab4: responseTimeByLocationGD.table }))
//         setResponseTimeByLocation(responseTimeByLocationGD);

//       })
//       .catch((res) => {
//         setLocationSpinner(false)
//         setResponseTimeByLocation([])
//         setTableBackup([])

//       });
//   };

//   const getResponseTimeByLocationVsVusers = (releaseId, runId, granularity) => {
//     setLocationVUsersSpinner(true)
//     const projectId = getProjectId();
//     const url = END_POINTS.RESPONSE_TIME_BY_LOCATIN_VUSER_API
//     const params = { runId: runId, releaseId: releaseId, granularity: granularity, projectId: projectId };
//     axios
//       .get(url, { params: params })
//       .then((res) => {
//         setLocationVUsersSpinner(false)
//         const responseTimeByLocationVsVusersGD = getGraphDataScratch(X_AXIS_TYPE.DATE, res.data, "#Average Response Time (Sec)", (_e, _val) => onClickScratch(_e, _val, responseTimeLocVURef), PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION_VS_VUSER)
//         setResponseTimeByLocationVsVusers(responseTimeByLocationVsVusersGD);


//         setTableBackup(old => ({ ...old, tab5: responseTimeByLocationVsVusersGD.table }))
//       })
//       .catch((res) => {
//         setLocationVUsersSpinner(false)
//         setResponseTimeByLocationVsVusers([])
//         setTableBackup([])

//       });
//   };
//   const onExportClickHandler = (releaseId, runId) => { };
//   const onProgramChange = () => {
//     onSearchClickHandler(filters.releaseId, filters.runId, filters.granularity);
//   }

//   const hitsPerSecVsThreadsRef = useRef()
//   const hitsVsResponseTimeRef = useRef()
//   const tpsVsThreadsRef = useRef()
//   const hitsVsTpRef = useRef()
//   const tpsVsResponseTimeRef = useRef()

//   const [hitsPerSecVsThreadsData,setHitsPerSecVsThreadsData] = useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [hitsVsResponseTimeData,setHitsVsResponseTimeData] = useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [tpsVsThreadsData,setTpsVsThreadsData] = useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [hitsVsTpsData,setHitsVsTpsData] = useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [tpsVsResponseTimeData,setTpsVsResponseTimeData] = useState({series:[], categories: [],table: [],width: [],yAxis: []})
//   const [tableBackup, setTableBackup] = useState({tab1: [], tab2: [], tab3: [], tab4: [], tab5: []});
 
  
// const [hitsPerSecVsThreadsSpinner,sethitsPerSecVsThreadsSpinner]=useState(false)
//   const [hitsVsResponseTimeSpinner,setHitsVsResponseTimeSpinner]=useState(false)
//   const [tpsVsThreadsSpinner,setTpsVsThreadsSpinner]=useState(false)
//   const [hitsVsTpsSpinner,setHitsVsTpsSpinner]=useState(false)
//   const [tpsVsResponseTimeSpinner,setTpsVsResponseTimeSpinner]=useState(false)
//   const [filters, setFilters] = useState({runId: null, releaseId: null, granularity: null })

//   function onSearchClickhandeler(releaseId, runId, granularity) {
//     setFilters({runId, releaseId, granularity})
//     getHitsPerSecVsThreads(releaseId, runId, granularity)
//     getHitsVsResponseTime(releaseId, runId, granularity)
//     getTpsVsThreads(releaseId, runId, granularity)
//     getHitsVsTps(releaseId, runId, granularity)
//     getTpsVsResponseTime(releaseId, runId, granularity)
//   }
//   const onSearchChange = (type, e) =>{
//     let val = e?.target?.value
//     switch(type) {
//       case PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_VUSER: 
//       if(val){
//         const filteredData = tableBackup.tab1?.filter(row=> 
//           {
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )

//           })
         
//           setHitsPerSecVsThreadsData({...hitsPerSecVsThreadsData, table:filteredData})
//       }
//       else {
//         setHitsPerSecVsThreadsData({...hitsPerSecVsThreadsData, table:tableBackup.tab1})
//       }
//       break;
//       case PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME: 
//       if(val){
//         const filteredData = tableBackup.tab2?.filter(row=> 
//           {
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )

//           })
         
//           setHitsVsResponseTimeData({...hitsVsResponseTimeData, table:filteredData})
//       }
//       else {
//         setHitsVsResponseTimeData({...hitsVsResponseTimeData, table:tableBackup.tab2})
//       }
//       break;
//       case  PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_VUSER: 
//       if(val){
//         const filteredData = tableBackup.tab3?.filter(row=> 
//           {
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )

//           })
         
//           setTpsVsThreadsData({...tpsVsThreadsData, table:filteredData})
//       }
//       else {
//         setTpsVsThreadsData({...tpsVsThreadsData, table:tableBackup.tab3})
//       }
//       break;
//       case PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_TOTAL_TRANSACTION: 
//       if(val){
//         const filteredData = tableBackup.tab4?.filter(row=> 
//           {
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )

//           })
         
//           setHitsVsTpsData({...hitsVsTpsData, table:filteredData})
//       }
//       else {
//         setHitsVsTpsData({...hitsVsTpsData, table:tableBackup.tab4})
//       }
//       break;
//       case  PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME: 
//       if(val){
//         const filteredData = tableBackup.tab5?.filter(row=> 
//           {
//             return (containsValue(row.transaction, val) || containsValue(row.min, val) || containsValue(row.max, val) || containsValue(row.avg, val) || containsValue(row.std, val)  )

//           })
         
//           setTpsVsResponseTimeData({...tpsVsResponseTimeData, table:filteredData})
//       }
//       else {
//         setTpsVsResponseTimeData({...tpsVsResponseTimeData, table:tableBackup.tab5})
//       }
//       break;
      
//       default: break;
//     }
//   };
//   const onClickScratch = (e, val, ref) =>{
//     onClickStrikeThrough(e, val, ref)
   
//   }
  
//   const getHitsPerSecVsThreads = (releaseId, runId, granularity) =>{
//     sethitsPerSecVsThreadsSpinner(true);
//     const projectId = getProjectId();
//     const url = END_POINTS.THROUGHPUT_HITS_PER_SEC_VS_THREADS_API
    
//   const headers = { "Content-Type": "application/json; charset=utf-8" };
//   const params = { "runId": runId, "releaseId": releaseId, granularity: granularity, projectId: projectId};
//   axios
//     .get(url,  { headers: headers, params: params })
//     .then((res) => {    sethitsPerSecVsThreadsSpinner(false);
//       const hitsPerSecVsThreads=getGraphDataScratch(X_AXIS_TYPE.DATE, res.data, "#Hits", (_e, _val) => onClickScratch(_e, _val, hitsPerSecVsThreadsRef), PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_VUSER)
//       setTableBackup(old=>({...old, tab1: hitsPerSecVsThreads.table}))
//       setHitsPerSecVsThreadsData(hitsPerSecVsThreads)
//         })
//     .catch((res) => {
//       sethitsPerSecVsThreadsSpinner(false);
//       setTableBackup([])
      
//     });
//   }
//   const getHitsVsResponseTime = (releaseId, runId, granularity) =>{
//     setHitsVsResponseTimeSpinner(true);
//     const projectId = getProjectId();
//     const url =END_POINTS.THROUGHPUT_HITS_VS_RESPONSE_TIME_API;
//   const headers = { "Content-Type": "application/json; charset=utf-8" };
//   const params = { "runId": runId, "releaseId": releaseId, granularity: granularity, projectId: projectId};
//   axios
//     .get(url,  { headers: headers ,params:params}) 
//     .then((res) => {
//       setHitsVsResponseTimeSpinner(false);
//       const hitsVsResponseTime=getGraphDataScratch(X_AXIS_TYPE.DATE,res.data,"#Average Response Time (Sec)", (_e, _val) => onClickScratch(_e, _val, hitsVsResponseTimeRef), PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME)
//       setTableBackup(old=>({...old, tab2: hitsVsResponseTime.table}))

//       setHitsVsResponseTimeData(hitsVsResponseTime)
//     })
//     .catch((res) => {
//       setHitsVsResponseTimeSpinner(false);
//       setHitsVsResponseTimeData([])
//       setTableBackup([])
    
//     });
//   }
//   const getTpsVsThreads = (releaseId, runId, granularity) =>{
//     setTpsVsThreadsSpinner(true);
//     const projectId = getProjectId();
//     const url =END_POINTS.THROUGHPUT_TPS_VS_THREADS_API;
//   const headers = { "Content-Type": "application/json; charset=utf-8" };
//   const params = { "runId": runId, "releaseId": releaseId, granularity: granularity, projectId: projectId };
//   axios
//     .get(url,  { headers: headers ,params:params})
//     .then((res) => {
//       setTpsVsThreadsSpinner(false);
//       const tpsVsThreads=getGraphDataScratch(X_AXIS_TYPE.DATE,res.data,"#Transaction / Second", (_e, _val) => onClickScratch(_e, _val, tpsVsThreadsRef), PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_VUSER)
//       setTableBackup(old=>({...old, tab3: tpsVsThreads.table}))


//       setTpsVsThreadsData(tpsVsThreads)
//     })
//     .catch((res) => {
//       setTpsVsThreadsSpinner(false);
//       setTpsVsThreadsData([])
//       setTableBackup([])
      
//     });
//   }
//   const getHitsVsTps = (releaseId, runId, granularity) =>{
//     setHitsVsTpsSpinner(true);
//     const projectId = getProjectId();
//     const url =END_POINTS.THROUGHPUT_HITS_VS_TPS_API;
//   const headers = { "Content-Type": "application/json; charset=utf-8" };

//   const params = { "runId": runId, "releaseId": releaseId, granularity: granularity, projectId: projectId };
//   axios
//     .get(url,  { headers: headers,params:params })
//     .then((res) => {
//       setHitsVsTpsSpinner(false);
//       const hitsVsTps=getGraphDataScratch(X_AXIS_TYPE.DATE,res.data,"#Hits", (_e, _val) => onClickScratch(_e, _val, hitsVsTpRef), PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_TOTAL_TRANSACTION)
//       setTableBackup(old=>({...old, tab4: hitsVsTps.table}))


//       setHitsVsTpsData(hitsVsTps)
//     })
//     .catch((res) => {
//       setHitsVsTpsSpinner(false);
//       setHitsVsTpsData([])
//       setTableBackup([])
      
//     });
//   }
//   const getTpsVsResponseTime = (releaseId, runId, granularity) =>{
//     setTpsVsResponseTimeSpinner(true);
//     const projectId = getProjectId();
//     const url =END_POINTS.THROUGHPUT_TPS_VS_RESPONSE_TIME_API;
//   const headers = { "Content-Type": "application/json; charset=utf-8" };
  
//   const params = { "runId": runId, "releaseId": releaseId, granularity: granularity, projectId: projectId};
//   axios
//     .get(url,  { headers: headers,params:params })
//     .then((res) => {
//       setTpsVsResponseTimeSpinner(false);
//       const tpsVsResponseTime=getGraphDataScratch(X_AXIS_TYPE.DATE,res.data,"#Average Response Time (Sec)", (_e, _val) => onClickScratch(_e, _val, tpsVsResponseTimeRef), PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME)
//       setTableBackup(old=>({...old, tab5: tpsVsResponseTime.table}))

//       setTpsVsResponseTimeData(tpsVsResponseTime)
//     })
//     .catch((res) => {
//       setTpsVsResponseTimeSpinner(false);
//       setTpsVsResponseTimeData([])
//       setTableBackup([])
      
//     });
//   }
//   function onExportClickhandeler(releaseId, runId) {}
//   const onProgramChange = () =>{
//     onSearchClickhandeler(filters.releaseId, filters.runId, filters.granularity);
//   }
//     return (
//         <> 
//         <ReportsHeader onSearchClick={onSearchClickhandeler}/>
//         <SummaryReportsTabs/>
//          </>
//     );  

// }
// // export default SummaryReports;
//  import { useState, useRef } from "react";
// import ReportsHeader from "../reports-header/reports-header";
// // import SummaryReportsTabs from "./summary-reports-tabs";
// import axios from "axios";

// // import { END_POINTS } from "@/constants/endpoints";
// import {
//   PERFORMANCE_REPORT_GRAPH,
//   X_AXIS_TYPE,
//   getGraphDataScratch,
//   onClickStrikeThrough,
// } from "@/constants/graph-utils";
// // import { getProjectId } from "@/utils/common";
// // import { containsValue } from "@/constants/constant";
// import { getProjectId } from "@/lib/auth";
// import { END_POINTS } from "@/constants/EndPoints";
// import SummaryReportsTabs from "../summary-reports-common/summary-reports-tabs/summary-reports-tabs";

// const emptyObj = {
//   table: [],
//   series: [],
//   categories: [],
//   width: [],
//   yAxis: [],
// };

// const SummaryReports = () => {
//   const projectId = getProjectId();

//   // ================== REFS ==================
//   const refs = {
//     responseTimeVURef: useRef(null),
//     responseTimeTransactionRef: useRef(null),
//     responseTimeULRef: useRef(null),
//     responseTimeLocRef: useRef(null),
//     responseTimeLocVURef: useRef(null),

//     hitsPerSecVsThreadsRef: useRef(null),
//     hitsVsResponseTimeRef: useRef(null),
//     tpsVsThreadsRef: useRef(null),
//     hitsVsTpRef: useRef(null),
//     tpsVsResponseTimeRef: useRef(null),

//     totalErrorSecVsVuserRef: useRef(null),
//     totalErrorSecByResponseMessageRef: useRef(null),
//     passVsFailRef: useRef(null),
//     hitRateVsErrorRef: useRef(null),
//     failOnLoadRef: useRef(null),
//     totalErrorSecByResponseMessageWithLabelRef: useRef(null),
//   };

//   // ================== STATE ==================
//   const [data, setData] = useState<any>({});
//   const [loading, setLoading] = useState(false);

//   // ================== CLICK HANDLER ==================
//   const onClickScratch = (e: any, val: any, ref: any) => {
//     onClickStrikeThrough(e, val, ref);
//   };

//   // ================== SEARCH ==================
//   const onSearchClick = async (releaseId: any, runId: any, granularity: any) => {
//     setLoading(true);

//     try {
//       const params = { releaseId, runId, granularity, projectId };

//       const [
//         res1,
//         res2,
//         res3,
//         res4,
//         res5,
//         res6,
//         res7,
//         res8,
//         res9,
//         res10,
//         res11,
//         res12,
//         res13,
//         res14,
//         res15,
//         res16,
//       ] = await Promise.all([
//         axios.get(END_POINTS.RESPONSE_TIME_VS_VUSER_API, { params }),
//         axios.get(END_POINTS.RESPONSE_TIME_BY_TRANSACTION_API, { params }),
//         axios.get(END_POINTS.RESPONSE_TIME_UNDER_LOADAPI, { params }),
//         axios.get(END_POINTS.RESPONSE_TIME_BY_LOCATION_API, { params }),
//         axios.get(END_POINTS.RESPONSE_TIME_BY_LOCATIN_VUSER_API, { params }),

//         axios.get(END_POINTS.THROUGHPUT_HITS_PER_SEC_VS_THREADS_API, { params }),
//         axios.get(END_POINTS.THROUGHPUT_HITS_VS_RESPONSE_TIME_API, { params }),
//         axios.get(END_POINTS.THROUGHPUT_TPS_VS_THREADS_API, { params }),
//         axios.get(END_POINTS.THROUGHPUT_HITS_VS_TPS_API, { params }),
//         axios.get(END_POINTS.THROUGHPUT_TPS_VS_RESPONSE_TIME_API, { params }),

//         axios.get(END_POINTS.ERROR_TOTAL_ERROR_SEC_VS_VUSER_API, { params }),
//         axios.get(END_POINTS.ERROR_PER_SEC_VS_RESPONSE_VUSER_API, { params }),
//         axios.get(END_POINTS.ERROR_PASS_VS_FAIL_API, { params }),
//         axios.get(END_POINTS.ERROR_HIT_RATE_VS_ERROR_API, { params }),
//         axios.get(END_POINTS.ERROR_FAIL_ON_LOAD_API, { params }),
//         axios.get(
//           END_POINTS.ERROR_PER_SEC_VS_RESPONSE_MESSAGE_WITH_LABEL_API,
//           { params }
//         ),
//       ]);

//       setData({
//         // ================= RESPONSE =================
//         responseTimeVsVuser: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res1.data,
//           "#Avg Resp Time",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.responseTimeVURef),
//           PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_VS_VUSER
//         ),

//         responseTimeByTransaction: getGraphDataScratch(
//           X_AXIS_TYPE.TRANSACTION,
//           res2.data,
//           "#Avg Resp Time",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.responseTimeTransactionRef),
//           PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_TRANSACTION
//         ),

//         responseTimeUnderLoad: getGraphDataScratch(
//           X_AXIS_TYPE.LOAD,
//           res3.data,
//           "#Avg Resp Time",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.responseTimeULRef),
//           PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_UNDER_LOAD
//         ),

//         responseTimeByLocation: getGraphDataScratch(
//           X_AXIS_TYPE.LOCATION,
//           res4.data,
//           "#Avg Resp Time",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.responseTimeLocRef),
//           PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION
//         ),

//         ResponseTimeByLocationVsVusers: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res5.data,
//           "#Avg Resp Time",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.responseTimeLocVURef),
//           PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION_VS_VUSER
//         ),

//         // ================= THROUGHPUT =================
//         throughputHitsPerSecVsThreads: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res6.data,
//           "#Hits",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.hitsPerSecVsThreadsRef),
//           PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_VUSER
//         ),

//         throughputHitsVsResponseTime: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res7.data,
//           "#Resp Time",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.hitsVsResponseTimeRef),
//           PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME
//         ),

//         throughputTpsVsThreads: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res8.data,
//           "#TPS",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.tpsVsThreadsRef),
//           PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_VUSER
//         ),

//         throughputHitsVsTps: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res9.data,
//           "#Hits",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.hitsVsTpRef),
//           PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_TOTAL_TRANSACTION
//         ),

//         throughputTpsVsResponseTime: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res10.data,
//           "#Resp Time",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.tpsVsResponseTimeRef),
//           PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME
//         ),

//         // ================= ERROR =================
//         errorTotalErrorSecVsVuser: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res11.data,
//           "Errors",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.totalErrorSecVsVuserRef),
//           PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_VUSER
//         ),

//         errorTotalErrorSecByResponseMsg: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res12.data,
//           "Errors",
//           (_e:any, v:any) =>
//             onClickScratch(_e, v, refs.totalErrorSecByResponseMessageRef),
//           PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE
//         ),

//         errorPassVsFail: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res13.data,
//           "Count",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.passVsFailRef),
//           PERFORMANCE_REPORT_GRAPH.PASS_PERCENTAGE_VS_FAIL_PERCANTAGE_TRANSACTION
//         ),

//         errorHitRateVsError: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res14.data,
//           "Hits",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.hitRateVsErrorRef),
//           PERFORMANCE_REPORT_GRAPH.HIT_RATE_VS_ERROR
//         ),

//         errorFailOnLoad: getGraphDataScratch(
//           X_AXIS_TYPE.LOAD,
//           res15.data,
//           "Fail %",
//           (_e:any, v:any) => onClickScratch(_e, v, refs.failOnLoadRef),
//           PERFORMANCE_REPORT_GRAPH.FAIL_PERCENTAGE_ON_LOAD
//         ),

//         errorTotalErrorSecByResponseMsgWithLabels: getGraphDataScratch(
//           X_AXIS_TYPE.DATE,
//           res16.data,
//           "Errors",
//           (_e:any, v:any) =>
//             onClickScratch(
//               _e,
//               v,
//               refs.totalErrorSecByResponseMessageWithLabelRef
//             ),
//           PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE_WITH_LABEL
//         ),
//       });
//     } catch (e) {
//       console.error("API Error", e);
//     }

//     setLoading(false);
//   };

//   // ================== SEARCH FILTER ==================
// //   const onSearchChange = (type: string, e: any) => {
// //     const val = e?.target?.value?.toLowerCase();

// //     if (!val) return;

// //     const updated = { ...data };

// //     Object.keys(updated).forEach((key) => {
// //       if (updated[key]?.table) {
// //         updated[key].table = updated[key].table.filter((row: any) =>
// //           Object.values(row).some((v) =>
// //             String(v).toLowerCase().includes(val)
// //           )
// //         );
// //       }
// //     });

// //     setData(updated);
// //   };
// const onSearchChange = (type: string, e: any) => {
//   const val = e?.target?.value?.toLowerCase();
  
//   // Agar search khali hai, toh original data restore karo
//   if (!val || val.trim() === "") {
//     setData(originalData);
//     return;
//   }

//   // Original data ki copy lo filter karne ke liye
//   const updatedData = { ...data };

//   // Helper function to map graph type to the correct data key in state
//   const getKeyByType = (graphType: string) => {
//     const mapping: any = {
//       [PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_VS_VUSER]: "responseTimeVsVuser",
//       [PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_TRANSACTION]: "responseTimeByTransaction",
//       [PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_UNDER_LOAD]: "responseTimeUnderLoad",
//       [PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION]: "responseTimeByLocation",
//       [PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION_VS_VUSER]: "ResponseTimeByLocationVsVusers",
//       [PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_VUSER]: "throughputHitsPerSecVsThreads",
//       [PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME]: "throughputHitsVsResponseTime",
//       [PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_VUSER]: "throughputTpsVsThreads",
//       [PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_TOTAL_TRANSACTION]: "throughputHitsVsTps",
//       [PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME]: "throughputTpsVsResponseTime",
//       [PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_VUSER]: "errorTotalErrorSecVsVuser",
//       [PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE]: "errorTotalErrorSecByResponseMsg",
//       [PERFORMANCE_REPORT_GRAPH.PASS_PERCENTAGE_VS_FAIL_PERCANTAGE_TRANSACTION]: "errorPassVsFail",
//       [PERFORMANCE_REPORT_GRAPH.HIT_RATE_VS_ERROR]: "errorHitRateVsError",
//       [PERFORMANCE_REPORT_GRAPH.FAIL_PERCENTAGE_ON_LOAD]: "errorFailOnLoad",
//       [PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE_WITH_LABEL]: "errorTotalErrorSecByResponseMsgWithLabels",
//     };
//     return mapping[graphType];
//   };

//   const stateKey = getKeyByType(type);

//   if (stateKey && originalData[stateKey]) {
//     // Sirf us specific table ko filter karo jo "type" se match ho rahi hai
//     const filteredTable = originalData[stateKey].table?.filter((row: any) => {
//       // Puraane code wala logic: har column check karo
//       return (
//         String(row.transaction || "").toLowerCase().includes(val) ||
//         String(row.x || "").toLowerCase().includes(val) ||
//         String(row.y || "").toLowerCase().includes(val) ||
//         String(row.min || "").toLowerCase().includes(val) ||
//         String(row.max || "").toLowerCase().includes(val) ||
//         String(row.avg || "").toLowerCase().includes(val) ||
//         String(row.std || "").toLowerCase().includes(val)
//       );
//     });

//     // Sirf us specific graph ka data update karo
//     updatedData[stateKey] = {
//       ...originalData[stateKey],
//       table: filteredTable,
//     };

//     setData(updatedData);
//   }
// };
//   // ================== RENDER ==================
//   return (
//     <>
//       <ReportsHeader onSearchClick={onSearchClick} />

//       <SummaryReportsTabs
//         onSearchChange={onSearchChange}

//         {...Object.fromEntries(
//           Object.keys(data).map((k) => [k, data[k] || emptyObj])
//         )}

//         // spinners (simple)
//         vUserSpinner={loading}
//         transactionSpinner={loading}
//         loadSpinner={loading}
//         locationSpinner={loading}
//         locationVUsersSpinner={loading}
//         hitsPerSecVsThreadsSpinner={loading}
//         hitsVsResponseTimeSpinner={loading}
//         tpsVsThreadsSpinner={loading}
//         hitsVsTpsSpinner={loading}
//         tpsVsResponseTimeSpinner={loading}
//         totalErrorSecVsVuserSpinner={loading}
//         passVsFailSpinner={loading}
//         hitRateVsErrorSpinner={loading}
//         failOnLoadSpinner={loading}
//         totalErrorSecByResponseMessageWithLabelSpinner={loading}

//         {...refs}
//       />
//     </>
//   );
// };

// export default SummaryReports;

import { useState, useRef } from "react";
import ReportsHeader from "../reports-header/reports-header";
import axios from "axios";
import "./summary-reports.css";
import {
  PERFORMANCE_REPORT_GRAPH,
  X_AXIS_TYPE,
  getGraphDataScratch,
  onClickStrikeThrough,
} from "@/constants/graph-utils";
import { ThunderboltOutlined } from "@ant-design/icons";
import { getProjectId } from "@/lib/auth";
import { END_POINTS } from "@/constants/EndPoints";
import SummaryReportsTabs from "../summary-reports-common/summary-reports-tabs/summary-reports-tabs";
import { Button, message, Table } from "antd";
import { updateTransactionData,  TransactionRowOutput, SUMMARY_TABLE_COLUMN } from "@/constants/constant";
import SummaryReportsCard from "../summary-reports-common/summary-cards/summary-report-cards";
import SummaryCardsSection from "../summary-reports-common/summary-cards/SummaryCardsSection";
import JMeterPage from "../ai-analysis-reports/autoloadai-reports-analysis/autoloadai-analysis-report";

const emptyObj = {
  table: [],
  series: [],
  categories: [],
  width: [],
  yAxis: [],
};

const SummaryReports = () => {
  const projectId = getProjectId();
  const [viewMode, setViewMode] = useState<'table' | 'graph'>('table');
  const [selectedKeys, setSelectedKeys] = useState<string[]>(["1"]);

  // ================== REFS ==================
  const refs = {
    responseTimeVURef: useRef(null),
    responseTimeTransactionRef: useRef(null),
    responseTimeULRef: useRef(null),
    responseTimeLocRef: useRef(null),
    responseTimeLocVURef: useRef(null),
    hitsPerSecVsThreadsRef: useRef(null),
    hitsVsResponseTimeRef: useRef(null),
    tpsVsThreadsRef: useRef(null),
    hitsVsTpRef: useRef(null),
    tpsVsResponseTimeRef: useRef(null),
    totalErrorSecVsVuserRef: useRef(null),
    totalErrorSecByResponseMessageRef: useRef(null),
    passVsFailRef: useRef(null),
    hitRateVsErrorRef: useRef(null),
    failOnLoadRef: useRef(null),
    totalErrorSecByResponseMessageWithLabelRef: useRef(null),
  };
const API_CONFIG: any = {
  responseTimeVsVuser: {
    url: END_POINTS.RESPONSE_TIME_VS_VUSER_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "#Avg Resp Time",
    graph: PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_VS_VUSER,
    ref: refs.responseTimeVURef,
  },

  responseTimeByTransaction: {
    url: END_POINTS.RESPONSE_TIME_BY_TRANSACTION_API,
    xAxis: X_AXIS_TYPE.TRANSACTION,
    label: "#Avg Resp Time",
    graph: PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_TRANSACTION,
    ref: refs.responseTimeTransactionRef,
  },

  responseTimeUnderLoad: {
    url: END_POINTS.RESPONSE_TIME_UNDER_LOADAPI,
    xAxis: X_AXIS_TYPE.LOAD,
    label: "#Avg Resp Time",
    graph: PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_UNDER_LOAD,
    ref: refs.responseTimeULRef,
  },

  responseTimeByLocation: {
    url: END_POINTS.RESPONSE_TIME_BY_LOCATION_API,
    xAxis: X_AXIS_TYPE.LOCATION,
    label: "#Avg Resp Time",
    graph: PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION,
    ref: refs.responseTimeLocRef,
  },

  ResponseTimeByLocationVsVusers: {
    url: END_POINTS.RESPONSE_TIME_BY_LOCATIN_VUSER_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "#Avg Resp Time",
    graph: PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION_VS_VUSER,
    ref: refs.responseTimeLocVURef,
  },

  throughputHitsPerSecVsThreads: {
    url: END_POINTS.THROUGHPUT_HITS_PER_SEC_VS_THREADS_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "#Hits",
    graph: PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_VUSER,
    ref: refs.hitsPerSecVsThreadsRef,
  },

  throughputHitsVsResponseTime: {
    url: END_POINTS.THROUGHPUT_HITS_VS_RESPONSE_TIME_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "#Resp Time",
    graph: PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME,
    ref: refs.hitsVsResponseTimeRef,
  },

  throughputTpsVsThreads: {
    url: END_POINTS.THROUGHPUT_TPS_VS_THREADS_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "#TPS",
    graph: PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_VUSER,
    ref: refs.tpsVsThreadsRef,
  },

  throughputHitsVsTps: {
    url: END_POINTS.THROUGHPUT_HITS_VS_TPS_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "#Hits",
    graph: PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_TOTAL_TRANSACTION,
    ref: refs.hitsVsTpRef,
  },

  throughputTpsVsResponseTime: {
    url: END_POINTS.THROUGHPUT_TPS_VS_RESPONSE_TIME_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "#Resp Time",
    graph: PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME,
    ref: refs.tpsVsResponseTimeRef,
  },

  errorTotalErrorSecVsVuser: {
    url: END_POINTS.ERROR_TOTAL_ERROR_SEC_VS_VUSER_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "Errors",
    graph: PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_VUSER,
    ref: refs.totalErrorSecVsVuserRef,
  },

  errorTotalErrorSecByResponseMsg: {
    url: END_POINTS.ERROR_PER_SEC_VS_RESPONSE_VUSER_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "Errors",
    graph: PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE,
    ref: refs.totalErrorSecByResponseMessageRef,
  },

  errorPassVsFail: {
    url: END_POINTS.ERROR_PASS_VS_FAIL_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "Count",
    graph: PERFORMANCE_REPORT_GRAPH.PASS_PERCENTAGE_VS_FAIL_PERCANTAGE_TRANSACTION,
    ref: refs.passVsFailRef,
  },

  errorHitRateVsError: {
    url: END_POINTS.ERROR_HIT_RATE_VS_ERROR_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "Hits",
    graph: PERFORMANCE_REPORT_GRAPH.HIT_RATE_VS_ERROR,
    ref: refs.hitRateVsErrorRef,
  },

  errorFailOnLoad: {
    url: END_POINTS.ERROR_FAIL_ON_LOAD_API,
    xAxis: X_AXIS_TYPE.LOAD,
    label: "Fail %",
    graph: PERFORMANCE_REPORT_GRAPH.FAIL_PERCENTAGE_ON_LOAD,
    ref: refs.failOnLoadRef,
  },

  errorTotalErrorSecByResponseMsgWithLabels: {
    url: END_POINTS.ERROR_PER_SEC_VS_RESPONSE_MESSAGE_WITH_LABEL_API,
    xAxis: X_AXIS_TYPE.DATE,
    label: "Errors",
    graph: PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE_WITH_LABEL,
    ref: refs.totalErrorSecByResponseMessageWithLabelRef,
  },
};
  // ================== STATE ==================
  const [data, setData] = useState<any>({});
  const [originalData, setOriginalData] = useState<any>({}); // ✅ Added missing state
//   const [loading, setLoading] = useState(false);
//   const [activeTab, setActiveTab] = useState<string>(
//   "responseTimeVsVuser"
// );

const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});
// const [filters, setFilters] = useState({
//   releaseId: "",
//   runId: "",
//   granularity: "",
// });
const [filters, setFilters] = useState<{
  releaseId?: string;
  runId?: string;
  granularity?: string;
}>({
  releaseId: "",
  runId: "",
  granularity: "",
});
  const [transactionSummarySpinner, setTransactionSummarySpinner] = useState(false);
  const [transactionSummaryData, setTransactionSummaryData] = useState<any>([]);
  const [analysisSummarySpinner, setAnalysisSummarySpinner] = useState(false);
  const [analysisSummaryData, setAnalysisSummaryData] = useState<any>([]);  
  // ================== CLICK HANDLER ==================
  const onClickScratch = (e: any, val: any, ref: any) => {
    onClickStrikeThrough(e, val, ref);
  };

  const transactionSummary = (releaseId: any, runId: any, granularity: any) => {
    setTransactionSummarySpinner(true);
    const projectId = getProjectId();

    const url = END_POINTS.SUMMARY_TRANSACTION_SUMMARY_API;

    const params = { "runId": runId, "releaseId": releaseId, projectId: projectId };
    const headers = { "Content-Type": "application/json; charset=utf-8" };
    axios
      .get(url, { headers: headers, params: params })
      .then((res) => {
        setTransactionSummarySpinner(false);
        setTransactionSummaryData(res.data)
      })
      .catch((res) => {
        setTransactionSummarySpinner(false);
        message.error({ content: "Ah, something went wrong! Unable to load the report." });
        setTransactionSummaryData([])

      });

  }
  const analysisSummary = (releaseId: any, runId: any) => {
    setAnalysisSummarySpinner(true);
    const projectId = getProjectId();
    const url = END_POINTS.SUMMARY_ANALYSIS_SUMMARY_API;
    const params = { "runId": runId, "releaseId": releaseId, projectId: projectId };
    const headers = { "Content-Type": "application/json; charset=utf-8" };
    axios
      .get(url, { headers: headers, params: params })
      .then((res) => {
        setAnalysisSummarySpinner(false);
        setAnalysisSummaryData(res.data)
      })
      .catch((res) => {
        setAnalysisSummarySpinner(false);
        setAnalysisSummaryData([])


      });
  }
// const fetchGraphData = async (
//   key: string,
//   releaseId: string,
//   runId: string,
//   granularity: string
// ) => {

//   // cache
//   if (data[key]) return;

//   try {

//     setLoadingMap((prev) => ({
//       ...prev,
//       [key]: true,
//     }));

//     const config = API_CONFIG[key];

//     if (!config) return;

//     const params = {
//       releaseId,
//       runId,
//       granularity,
//       projectId,
//     };

//     const response = await axios.get(config.url, {
//       params,
//     });

//     const graphData = getGraphDataScratch(
//       config.xAxis,
//       response.data,
//       config.label,
//       (_e: any, v: any) =>
//         onClickScratch(_e, v, config.ref),
//       config.graph
//     );

//     setData((prev: any) => ({
//       ...prev,
//       [key]: graphData,
//     }));

//     setOriginalData((prev: any) => ({
//       ...prev,
//       [key]: graphData,
//     }));

//   } catch (error) {
//     console.error("Graph API Error", error);
//   } finally {

//     setLoadingMap((prev) => ({
//       ...prev,
//       [key]: false,
//     }));
//   }
// };

const fetchGraphData = async (
   key: string,
  customFilters?: {
    releaseId?: string;
    runId?: string;
    granularity?: string;
  },
  force = false
) => {

  // cache
//   if (data[key]) return;
if (
     !force &&
    data[key] &&
    data[key]?.table?.length > 0
  ) {
    return;
  }

  try {

    setLoadingMap((prev) => ({
      ...prev,
      [key]: true,
    }));

    const config = API_CONFIG[key];

    if (!config) return;

    // const params = {
    //   ...filters,
    //   projectId,
    // };
//   const params = {
//   ...(customFilters || filters),
//   projectId,
// };
if (!customFilters?.runId) {
  return;
}

const params = {
  ...customFilters,
  projectId,
};

    const response = await axios.get(
      config.url,
      { params }
    );

    const graphData = getGraphDataScratch(
      config.xAxis,
      response.data,
      config.label,
      (_e: any, v: any) =>
        onClickScratch(_e, v, config.ref),
      config.graph
    );

    setData((prev: any) => ({
      ...prev,
      [key]: graphData,
    }));

    setOriginalData((prev: any) => ({
      ...prev,
      [key]: graphData,
    }));

  } catch (error) {

    console.error(
      "Graph API Error",
      error
    );

  } finally {

    setLoadingMap((prev) => ({
      ...prev,
      [key]: false,
    }));
  }
};

  // ================== SEARCH (API CALL) ==================
//   const onSearchClick = async (releaseId: any, runId: any, granularity: any) => {
//     setLoading(true);
//     transactionSummary(releaseId, runId, granularity);
//     analysisSummary(releaseId, runId);
//     try {
//       const params = { releaseId, runId, granularity, projectId };

//       const responses = await Promise.all([
//         axios.get(END_POINTS.RESPONSE_TIME_VS_VUSER_API, { params }),
//         axios.get(END_POINTS.RESPONSE_TIME_BY_TRANSACTION_API, { params }),
//         axios.get(END_POINTS.RESPONSE_TIME_UNDER_LOADAPI, { params }),
//         axios.get(END_POINTS.RESPONSE_TIME_BY_LOCATION_API, { params }),
//         axios.get(END_POINTS.RESPONSE_TIME_BY_LOCATIN_VUSER_API, { params }),
//         axios.get(END_POINTS.THROUGHPUT_HITS_PER_SEC_VS_THREADS_API, { params }),
//         axios.get(END_POINTS.THROUGHPUT_HITS_VS_RESPONSE_TIME_API, { params }),
//         axios.get(END_POINTS.THROUGHPUT_TPS_VS_THREADS_API, { params }),
//         axios.get(END_POINTS.THROUGHPUT_HITS_VS_TPS_API, { params }),
//         axios.get(END_POINTS.THROUGHPUT_TPS_VS_RESPONSE_TIME_API, { params }),
//         axios.get(END_POINTS.ERROR_TOTAL_ERROR_SEC_VS_VUSER_API, { params }),
//         axios.get(END_POINTS.ERROR_PER_SEC_VS_RESPONSE_VUSER_API, { params }),
//         axios.get(END_POINTS.ERROR_PASS_VS_FAIL_API, { params }),
//         axios.get(END_POINTS.ERROR_HIT_RATE_VS_ERROR_API, { params }),
//         axios.get(END_POINTS.ERROR_FAIL_ON_LOAD_API, { params }),
//         axios.get(END_POINTS.ERROR_PER_SEC_VS_RESPONSE_MESSAGE_WITH_LABEL_API, { params }),
//       ]);

//       const fetchedData = {
//         responseTimeVsVuser: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[0].data, "#Avg Resp Time", (_e:any, v:any) => onClickScratch(_e, v, refs.responseTimeVURef), PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_VS_VUSER),
//         responseTimeByTransaction: getGraphDataScratch(X_AXIS_TYPE.TRANSACTION, responses[1].data, "#Avg Resp Time", (_e:any, v:any) => onClickScratch(_e, v, refs.responseTimeTransactionRef), PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_TRANSACTION),
//         responseTimeUnderLoad: getGraphDataScratch(X_AXIS_TYPE.LOAD, responses[2].data, "#Avg Resp Time", (_e:any, v:any) => onClickScratch(_e, v, refs.responseTimeULRef), PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_UNDER_LOAD),
//         responseTimeByLocation: getGraphDataScratch(X_AXIS_TYPE.LOCATION, responses[3].data, "#Avg Resp Time", (_e:any, v:any) => onClickScratch(_e, v, refs.responseTimeLocRef), PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION),
//         ResponseTimeByLocationVsVusers: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[4].data, "#Avg Resp Time", (_e:any, v:any) => onClickScratch(_e, v, refs.responseTimeLocVURef), PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION_VS_VUSER),
//         throughputHitsPerSecVsThreads: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[5].data, "#Hits", (_e:any, v:any) => onClickScratch(_e, v, refs.hitsPerSecVsThreadsRef), PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_VUSER),
//         throughputHitsVsResponseTime: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[6].data, "#Resp Time", (_e:any, v:any) => onClickScratch(_e, v, refs.hitsVsResponseTimeRef), PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME),
//         throughputTpsVsThreads: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[7].data, "#TPS", (_e:any, v:any) => onClickScratch(_e, v, refs.tpsVsThreadsRef), PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_VUSER),
//         throughputHitsVsTps: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[8].data, "#Hits", (_e:any, v:any) => onClickScratch(_e, v, refs.hitsVsTpRef), PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_TOTAL_TRANSACTION),
//         throughputTpsVsResponseTime: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[9].data, "#Resp Time", (_e:any, v:any) => onClickScratch(_e, v, refs.tpsVsResponseTimeRef), PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME),
//         errorTotalErrorSecVsVuser: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[10].data, "Errors", (_e:any, v:any) => onClickScratch(_e, v, refs.totalErrorSecVsVuserRef), PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_VUSER),
//         errorTotalErrorSecByResponseMsg: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[11].data, "Errors", (_e:any, v:any) => onClickScratch(_e, v, refs.totalErrorSecByResponseMessageRef), PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE),
//         errorPassVsFail: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[12].data, "Count", (_e:any, v:any) => onClickScratch(_e, v, refs.passVsFailRef), PERFORMANCE_REPORT_GRAPH.PASS_PERCENTAGE_VS_FAIL_PERCANTAGE_TRANSACTION),
//         errorHitRateVsError: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[13].data, "Hits", (_e:any, v:any) => onClickScratch(_e, v, refs.hitRateVsErrorRef), PERFORMANCE_REPORT_GRAPH.HIT_RATE_VS_ERROR),
//         errorFailOnLoad: getGraphDataScratch(X_AXIS_TYPE.LOAD, responses[14].data, "Fail %", (_e:any, v:any) => onClickScratch(_e, v, refs.failOnLoadRef), PERFORMANCE_REPORT_GRAPH.FAIL_PERCENTAGE_ON_LOAD),
//         errorTotalErrorSecByResponseMsgWithLabels: getGraphDataScratch(X_AXIS_TYPE.DATE, responses[15].data, "Errors", (_e:any, v:any) => onClickScratch(_e, v, refs.totalErrorSecByResponseMessageWithLabelRef), PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE_WITH_LABEL),
//       };

//       setData(fetchedData);
//       setOriginalData(fetchedData); // ✅ Update backup
//     } catch (e) {
//       console.error("API Error", e);
//     }
//     setLoading(false);
//   };
// const onSearchClick = async (
//   releaseId: string,
//   runId: string,
//   granularity: string
// ) => {
// setFilters({
//     releaseId,
//     runId,
//     granularity,
//   });
//   setData({});
//   setOriginalData({});

//   transactionSummary(releaseId, runId, granularity);

//   analysisSummary(releaseId, runId);

//   // sirf first tab load
//   fetchGraphData(
//     activeTab,
//     releaseId,
//     runId,
//     granularity
//   );
// };
// const onSearchClick = async (
//   releaseId?: string,
//   runId?: string,
//   granularity?: string
// ): Promise<void> => {

//   // safety check
//   if (
//     !releaseId ||
//     !runId ||
//     !granularity
//   ) {
//     return;
//   }

//   setFilters({
//     releaseId,
//     runId,
//     granularity,
//   });

//   setData({});
//   setOriginalData({});

//   transactionSummary(
//     releaseId,
//     runId,
//     granularity
//   );

//   analysisSummary(
//     releaseId,
//     runId
//   );
//  await fetchGraphData(
//   "responseTimeVsVuser",
//   {
//     releaseId,
//     runId,
//     granularity,
//   }
// );
// };
// const onSearchClick = async (
//   releaseId?: string,
//   runId?: string,
//   granularity?: string
// ): Promise<void> => {

// //   if (
// //     !releaseId ||
// //     !runId ||
// //     !granularity
// //   ) {
// //     return;
// //   }
// if (!runId) {
//   return;
// }

//   const currentFilters = {
//     releaseId,
//     runId,
//     granularity,
//   };

//   setFilters(currentFilters);
//   await fetchGraphData(
//   "responseTimeVsVuser",
//   currentFilters
// );

//   setData({});
//   setOriginalData({});

//   transactionSummary(
//     releaseId,
//     runId,
//     granularity
//   );

//   analysisSummary(
//     releaseId,
//     runId
//   );

//   await fetchGraphData(
//     "responseTimeVsVuser",
//     currentFilters
//   );
// };
// const onSearchClick = async (
//   releaseId?: string,
//   runId?: string,
//   granularity?: string
// ): Promise<void> => {

//   if (!runId) {
//     return;
//   }

//   const currentFilters = {
//     releaseId: releaseId || "",
//     runId,
//     granularity: granularity || "",
//   };

//   setFilters(currentFilters);

//   setData({});
//   setOriginalData({});

//   transactionSummary(
//     releaseId,
//     runId,
//     granularity
//   );

//   analysisSummary(
//     releaseId,
//     runId
//   );

//   // initial graph load
//   await fetchGraphData(
//     "responseTimeVsVuser",
//     currentFilters,
//      true
//   );
// };

const onSearchClick = async (
  releaseId?: string,
  runId?: string,
  granularity?: string
): Promise<void> => {

  if (!runId) {
    return;
  }

  const currentFilters = {
    releaseId: releaseId || "",
    runId,
    granularity: granularity || "",
  };

  setFilters(currentFilters);

  setData({});
  setOriginalData({});

  transactionSummary(
    releaseId,
    runId,
    granularity
  );

  analysisSummary(
    releaseId,
    runId
  );

  await Promise.all(
    selectedKeys.map((selectedKey) => {

      const tabKey = Object.keys(API_CONFIG).find(
        (_, index) =>
          String(index + 1) === selectedKey
      );

      if (!tabKey) {
        return Promise.resolve();
      }

      return fetchGraphData(
        tabKey,
        currentFilters,
        true
      );
    })
  );
};

  // ================== SEARCH FILTER LOGIC ==================
  const onSearchChange = (type: string, e: any) => {
    const val = e?.target?.value?.toLowerCase();
    
    if (!val || val.trim() === "") {
      setData(originalData); // ✅ Restore from backup
      return;
    }

    const mapping: any = {
      [PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_VS_VUSER]: "responseTimeVsVuser",
      [PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_TRANSACTION]: "responseTimeByTransaction",
      [PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_UNDER_LOAD]: "responseTimeUnderLoad",
      [PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION]: "responseTimeByLocation",
      [PERFORMANCE_REPORT_GRAPH.RESPONSE_TIME_BY_LOCATION_VS_VUSER]: "ResponseTimeByLocationVsVusers",
      [PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_VUSER]: "throughputHitsPerSecVsThreads",
      [PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME]: "throughputHitsVsResponseTime",
      [PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_VUSER]: "throughputTpsVsThreads",
      [PERFORMANCE_REPORT_GRAPH.HIT_PER_SEC_VS_TOTAL_TRANSACTION]: "throughputHitsVsTps",
      [PERFORMANCE_REPORT_GRAPH.TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME]: "throughputTpsVsResponseTime",
      [PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_VUSER]: "errorTotalErrorSecVsVuser",
      [PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE]: "errorTotalErrorSecByResponseMsg",
      [PERFORMANCE_REPORT_GRAPH.PASS_PERCENTAGE_VS_FAIL_PERCANTAGE_TRANSACTION]: "errorPassVsFail",
      [PERFORMANCE_REPORT_GRAPH.HIT_RATE_VS_ERROR]: "errorHitRateVsError",
      [PERFORMANCE_REPORT_GRAPH.FAIL_PERCENTAGE_ON_LOAD]: "errorFailOnLoad",
      [PERFORMANCE_REPORT_GRAPH.TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE_WITH_LABEL]: "errorTotalErrorSecByResponseMsgWithLabels",
    };

    const stateKey = mapping[type];
    if (stateKey && originalData[stateKey]) {
      const filteredTable = originalData[stateKey].table?.filter((row: any) => {
        return Object.values(row).some(v => String(v).toLowerCase().includes(val));
      });

      setData((prev: any) => ({
        ...prev,
        [stateKey]: { ...originalData[stateKey], table: filteredTable }
      }));
    }
  };

  const [showReportsPage, setShowReportsPage] =
  useState(false);

const setActivePage = (value: boolean) => {
  setShowReportsPage(value);
};
  // ================== RENDER ==================
  return (
    <>
    <div className="summary-main-headers">
    <div className="view-toggle-buttons">
      <Button.Group>
        <Button 
          type={viewMode === 'table' ? 'primary' : 'default'} 
          icon={<span style={{marginRight: '5px'}}>📋</span>}
          onClick={() => setViewMode('table')}
          className={viewMode === 'table' ? 'active-view-btn' : ''}
        >
          Tabular Representation
        </Button>
        <Button 
          type={viewMode === 'graph' ? 'primary' : 'default'} 
          icon={<span style={{marginRight: '5px'}}>📊</span>}
          onClick={() => setViewMode('graph')}
          className={viewMode === 'graph' ? 'active-view-btn' : ''}
        >
          Graphical Representation
        </Button>
      
      </Button.Group>
    </div>
      <ReportsHeader onSearchClick={onSearchClick} />
      </div>
      {viewMode === 'graph' && (
      <SummaryReportsTabs
        onSearchChange={onSearchChange}
        fetchGraphData={fetchGraphData}
         selectedKeys={selectedKeys}
         setSelectedKeys={setSelectedKeys}
        filters={filters}
        // ✅ Fixed the object rendering issue by safely spreading current data keys
        responseTimeVsVuser={data.responseTimeVsVuser || emptyObj}
        responseTimeByTransaction={data.responseTimeByTransaction || emptyObj}
        responseTimeUnderLoad={data.responseTimeUnderLoad || emptyObj}
        responseTimeByLocation={data.responseTimeByLocation || emptyObj}
        ResponseTimeByLocationVsVusers={data.ResponseTimeByLocationVsVusers || emptyObj}
        throughputHitsPerSecVsThreads={data.throughputHitsPerSecVsThreads || emptyObj}
        throughputHitsVsResponseTime={data.throughputHitsVsResponseTime || emptyObj}
        throughputTpsVsThreads={data.throughputTpsVsThreads || emptyObj}
        throughputHitsVsTps={data.throughputHitsVsTps || emptyObj}
        throughputTpsVsResponseTime={data.throughputTpsVsResponseTime || emptyObj}
        errorTotalErrorSecVsVuser={data.errorTotalErrorSecVsVuser || emptyObj}
        errorTotalErrorSecByResponseMsg={data.errorTotalErrorSecByResponseMsg || emptyObj}
        errorPassVsFail={data.errorPassVsFail || emptyObj}
        errorHitRateVsError={data.errorHitRateVsError || emptyObj}
        errorFailOnLoad={data.errorFailOnLoad || emptyObj}
        errorTotalErrorSecByResponseMsgWithLabels={data.errorTotalErrorSecByResponseMsgWithLabels || emptyObj}

vUserSpinner={
  loadingMap.responseTimeVsVuser
}

transactionSpinner={
  loadingMap.responseTimeByTransaction
}

loadSpinner={
  loadingMap.responseTimeUnderLoad
}

locationSpinner={
  loadingMap.responseTimeByLocation
}

locationVUsersSpinner={
  loadingMap.ResponseTimeByLocationVsVusers
}

hitsPerSecVsThreadsSpinner={
  loadingMap.throughputHitsPerSecVsThreads
}

hitsVsResponseTimeSpinner={
  loadingMap.throughputHitsVsResponseTime
}

tpsVsThreadsSpinner={
  loadingMap.throughputTpsVsThreads
}

hitsVsTpsSpinner={
  loadingMap.throughputHitsVsTps
}

tpsVsResponseTimeSpinner={
  loadingMap.throughputTpsVsResponseTime
}

totalErrorSecVsVuserSpinner={
  loadingMap.errorTotalErrorSecVsVuser
}

passVsFailSpinner={
  loadingMap.errorPassVsFail
}

hitRateVsErrorSpinner={
  loadingMap.errorHitRateVsError
}

failOnLoadSpinner={
  loadingMap.errorFailOnLoad
}

totalErrorSecByResponseMessageWithLabelSpinner={
  loadingMap.errorTotalErrorSecByResponseMsgWithLabels
}
        {...refs}
      />
        )}

       {viewMode === 'table' && (
        <div className="summary-content-wrapper">
          <SummaryCardsSection data={analysisSummaryData} duration="00:47:31" />

          {/* ================== THE TABLE ================== */}
          <div className="summary-table" style={{ "--col-count": SUMMARY_TABLE_COLUMN.length } as React.CSSProperties}>
            <Table
              className="summary-reports-table-content"
              columns={SUMMARY_TABLE_COLUMN}
              dataSource={getTransactionSummary(updateTransactionData(transactionSummaryData))}
              pagination={false}
              scroll={{ x: true, y: "calc(100vh - 480px)" }}
              tableLayout="fixed"
              loading={transactionSummarySpinner || false}
            />
          </div>
        </div>
      )}
    </>
  );
};
const getTransactionSummary = (transactionSummary: TransactionRowOutput[]) => {
  let cc:Record<string, any> = {};
  transactionSummary.filter(row=> row.transaction).forEach(row=> {
    if (!cc[row.transactionName]) {
      cc = { ...cc, [row.transactionName]: { ...row, children: [] } };
    }
  })
  transactionSummary.filter(row => !row.transaction).forEach((item) => {
      if (item.parent && cc[item.parent])  {
        cc[item.parent].children.push(item);
      } else {
        cc[item.transactionName] = {...item, children: []}
      }
  });

  let finalResponse = Object.values(cc).map((val) => val);

  return finalResponse;
};
export default SummaryReports;