export const BASE_URL = {
    // MAIN_API: "https://autoloadai.com:8082/",
    MAIN_API: "https://stage.autoloadai.com:9443/engine/", //8082
    // MAIN_API: "http://localhost:8082/",
    // MAIN_API :"http://autoloadai-engine:8080/",
    // MANAGEMENT_API: "https://autoloadai.com:8084/api/v1/",
     MANAGEMENT_API: "https://stage.autoloadai.com:9443/engine/api/v1/", //8084
    // MANAGEMENT_API: "http://localhost:8084/api/v1/",
    // MANAGEMENT_API_LOGIN: "https://autoloadai.com:8084/",
    MANAGEMENT_API_LOGIN: "https://stage.autoloadai.com:9443/engine/", //8084
    // PERFORMANCE_API: "https://autoloadai.com:8083/api/perf/",
    PERFORMANCE_API: "https://stage.autoloadai.com:9443/performance-bot/api/perf/", //8083
    // PERFORMANCE_API: "http://localhost:8083/api/perf/",
    LOCALHOST_API: "http://localhost:8084/api/perf/",

    // WEBSOCKET_BASE_URI: "wss://autoloadai.com:8082/",
    // WEBSOCKET_BASE_URI: "wss://localhost:8082/",
     WEBSOCKET_BASE_URI: "wss://stage.autoloadai.com:9443/engine/", //8082
    // REPORT_ANALYTICS_API: "https://autoloadai.com:8087/",

    ////monitoring bot////
    ////system health monitoring////
    SYSTEM_HEALTH_MONITORING_API: "https://autoloadai.com:8088/api/system-health-monitor/",

    ////jmx monitoring bot////
    
    JMX_MONITORING_BOT_API: "https://autoloadai.com:8089/monitor/",
    JMX_MONITORING_BOT_GRAPHS_API: "https://autoloadai.com:8089/jvm/graph/",

    LOCAL_HOST_API: "http://localhost:8082/",

    ANALYZER_API: "https://autoloadai.com:8087",
}

export const END_POINTS = {
  LOGIN_API: BASE_URL.MANAGEMENT_API_LOGIN+"auth/login",
  SIGN_UP_API:BASE_URL.MAIN_API +"auth/register",
  USERS_API: `${BASE_URL}/users`,
  ALL_SCRIPT_API: BASE_URL.MAIN_API +"plans/get-all-scripts",
  ALL_SCENARIO_API: BASE_URL.MAIN_API + "scenarios",
  PROJECT_AVERAGE_RESPONSE_TIME_API: BASE_URL.MAIN_API+"admin/dashboard/get-resp-time-by-transaction-on-release",
  PROJECT_TRANSACTIONS_PER_SECOND_API: BASE_URL.MAIN_API+"admin/dashboard/get-total-tps-by-release",

  // LOGIN_API: BASE_URL.MANAGEMENT_API_LOGIN+"auth/login",
    FORGOT_PASSWORD_API: BASE_URL.MANAGEMENT_API_LOGIN+"auth/forgot-password",    
    RESET_PASSWORD_API: BASE_URL.MANAGEMENT_API_LOGIN+"auth/reset-password",

    THROUGHPUT_HITS_PER_SEC_VS_THREADS_API: BASE_URL.MAIN_API+"reports/hits-per-sec-vs-threads",
    THROUGHPUT_HITS_VS_RESPONSE_TIME_API: BASE_URL.MAIN_API+"reports/hits-vs-response-time",
    THROUGHPUT_TPS_VS_THREADS_API: BASE_URL.MAIN_API+"reports/tps-vs-threads",
    THROUGHPUT_HITS_VS_TPS_API: BASE_URL.MAIN_API+"reports/hits-vs-tps",
    THROUGHPUT_TPS_VS_RESPONSE_TIME_API: BASE_URL.MAIN_API+"reports/tps-vs-response-time",

    //SUMMARY API

    SUMMARY_TRANSACTION_SUMMARY_API: BASE_URL.MAIN_API+"reports/transaction-summary",
    SUMMARY_ANALYSIS_SUMMARY_API: BASE_URL.MAIN_API+"reports/analysis-summary",
    SUMMARY_ERROR_WITH_DESC_API:BASE_URL.MAIN_API+"performance-live-dashboard/errors-with-desc",

    //PROJECT API
    // PROJECT_AVERAGE_RESPONSE_TIME_API: BASE_URL.MAIN_API+"admin/dashboard/get-resp-time-by-transaction-on-release",
    // PROJECT_TRANSACTIONS_PER_SECOND_API: BASE_URL.MAIN_API+"admin/dashboard/get-total-tps-by-release",
    PROJECT_FULL_LOAD_API: BASE_URL.MAIN_API+"admin/dashboard/get-throughput-by-release",
    PROJECT_HITS_PER_SECOND_OVER_TIME_API: BASE_URL.MAIN_API+"admin/dashboard/get-hit-per-sec-by-release",
    PROJECT_PASS_PPERCENTAGE_API: BASE_URL.MAIN_API+"admin/dashboard/get-pass-by-release",
    PROJECT_TRANSACTION_PROJECT_API: BASE_URL.MAIN_API+"admin/dashboard/get-lh-data",
  

    //ERROR API
    ERROR_TOTAL_ERROR_SEC_VS_VUSER_API: BASE_URL.MAIN_API+"reports/errors-per-sec-thread",
    ERROR_PER_SEC_VS_RESPONSE_VUSER_API: BASE_URL.MAIN_API+"reports/errors-per-sec-by-response-message",
    ERROR_PER_SEC_VS_RESPONSE_MESSAGE_WITH_LABEL_API: BASE_URL.MAIN_API+"reports/errors-per-sec-by-response-message-wit-label",
    ERROR_PASS_VS_FAIL_API: BASE_URL.MAIN_API+"reports/pass-vs-fail",
    ERROR_HIT_RATE_VS_ERROR_API: BASE_URL.MAIN_API+"reports/hits-vs-error",
    ERROR_FAIL_ON_LOAD_API: BASE_URL.MAIN_API+"reports/fail-percentage-on-load",
  
    RESPONSE_TIME_VS_VUSER_API:BASE_URL.MAIN_API + "reports/response-time-vs-threads",
    RESPONSE_TIME_BY_TRANSACTION_API:BASE_URL.MAIN_API + "reports/response-time-by-transaction",
    RESPONSE_TIME_UNDER_LOADAPI:BASE_URL.MAIN_API + "reports/response-time-under-load",
    RESPONSE_TIME_BY_LOCATION_API:BASE_URL.MAIN_API + "reports/response-time-by-location",
    RESPONSE_TIME_BY_LOCATIN_VUSER_API:BASE_URL.MAIN_API + "reports/rt-by-loc-vs-threads",

//LIVE DASHBOARD API

    TEST_SUMMARY_API:BASE_URL.MAIN_API + "performance-live-dashboard/test-summary",
    LIVE_SUMMARY_API:BASE_URL.MAIN_API +"performance-live-dashboard/live-summary",
    HITSPER_SECOND_OVER_TIME_API:BASE_URL.MAIN_API + "performance-live-dashboard/hit-and-byte",
    PASS_VS_FAIL_API:BASE_URL.MAIN_API + "performance-live-dashboard/pass-vs-fail",
    ERROR_PER_SECOND_API:BASE_URL.MAIN_API + "performance-live-dashboard/error-per-sec",
    TRANSACTION_PER_SECOND_API:BASE_URL.MAIN_API + "performance-live-dashboard/transaction-per-sec",
    SEREVER_VS_NETWORK_ANALYSIS_API:BASE_URL.MAIN_API + "performance-live-dashboard/server-vs-network",
    AVERAGE_TRANSACTION_RESPONSE_TIME_API:BASE_URL.MAIN_API + "performance-live-dashboard/avg-response-time",
    PASS_VS_FAIL_TRANSACTION_API:BASE_URL.MAIN_API + "performance-live-dashboard/pass-vs-fail-transaction",
    ERROR_WITH_DESC_API:BASE_URL.MAIN_API + "performance-live-dashboard/errors-with-desc",
    LIVE_STOP_TEST_API:BASE_URL.MAIN_API + "performance-live-dashboard/stopTest",
    LIVE_AVERAGE_RESPONSE_VS_USERS_API:BASE_URL.MAIN_API + "performance-live-dashboard/avg-response-time-vs-users",
    LIVE_PASS_FAIL_VS_VUSERS_API:BASE_URL.MAIN_API + "performance-live-dashboard/pass-vs-fail-graph",

// sign up

  //  SIGN_UP_API:BASE_URL.MAIN_API +"auth/register",
   
   // PROGRAM DASHBOARD
   
   PASS_FAIL_BY_PROJECT_API:BASE_URL.MAIN_API +"admin/dashboard/pass-fail-by-project",
   RESP_TIME_BY_PROJ_API:BASE_URL.MAIN_API +"admin/dashboard/resp-time-by-project",
   USER_EXPERIANCE_DATA_API:BASE_URL.MAIN_API + "admin/dashboard/get-lh-data",

//ENGINEERING DASHBOARD

ALL_PROJECT_API:BASE_URL.MAIN_API +"admin/dashboard/get-all-projects",
RECENT_SCRIPT_API:BASE_URL.MAIN_API +"plans/get-recent-scripts",
RECENT_RESULT_API:BASE_URL.MAIN_API +"plans/get-recent-runs",
DOWNLOAD_SCRIPT_API:BASE_URL.MAIN_API + "plans/download",

MERGE_SCRIPT_API:BASE_URL.MAIN_API + "plans/merge-script",

// UPLOAD FILE
UPLOAD_RESULT_API:BASE_URL.LOCAL_HOST_API +"reports/upload-result",
//EXECUTE
EXECTE_PLAN_API:BASE_URL.MAIN_API +"performance-execution-controller/execute",

//USER EXPERIENCE
USER_EXPERIANCE_TABLE_DATA_API:BASE_URL.MAIN_API + "admin/dashboard/get-lh-data-run",
USER_EXPERIANCE_TABLE_BROWSER_DATA_API:BASE_URL.MAIN_API + "reports/get-browser-data",



//ALL SCRIPT 
// ALL_SCRIPT_API:BASE_URL.MAIN_API +"plans/get-all-scripts",

//ALL RESULT
ALL_RESULT_API:BASE_URL.MAIN_API +"plans/get-all-runs",

//
// GET_ALL_RUNS:BASE_URL.MAIN_API +"performance-live-dashboard/get-all-runs",
GET_ALL_RUNS:BASE_URL.MAIN_API +"plans/get-all-runs",

// Available get all accountId 
GET_ALL_ACCOUNT_API: BASE_URL.MANAGEMENT_API +"accounts/get-all",
//
DOWNLOAD_RECORDER: BASE_URL.MAIN_API +"record/download-recorder?os=",

// delete script api
DELETE_SCRIPT_API: BASE_URL.MAIN_API +"plans/delete-test-plan",
OPEN_SCRIPT: BASE_URL.MAIN_API +"plans/open-script",
// delete result api
DELETE_RESULT_API: BASE_URL.MAIN_API +"reports/delete-result",

Create_SCRIPT_API: BASE_URL.MAIN_API +"record/save/api",

Create_SCRIPT_ADD_API: BASE_URL.MAIN_API +"plans/add",

Create_SCRIPT_UPLOAD_SCRIPT_API: BASE_URL.MAIN_API +"plans/upload-script",

//
UPLOAD_CLICK_API: BASE_URL.MAIN_API +"plans/add",
UPLOAD_SCRIPT_CLICK_API: BASE_URL.MAIN_API +"plans/upload-script",
// Available Host
AVAILABALE_HOST_GET_API: BASE_URL.MAIN_API +"available-host/all",
AVAILABALE_ACTIVE_HOST_GET_API: BASE_URL.MAIN_API +"available-host/all-active",
AVAILABALE_HOST_SAVE_API: BASE_URL.MAIN_API +"available-host/save",
// delete host 
AVAILABALE_HOST_DELETE_API: BASE_URL.MAIN_API +"available-host/delete",
//script view api
SCRIPT_VIEW_API: BASE_URL.MAIN_API +"plans/getXMLtoJSON",
RESPONSE_VIEW_API: BASE_URL.MAIN_API +"plans/get-script-json",
// RESPONSE_VIEW_API: BASE_URL.MAIN_API +"plans/get-response-details",
SCRIPT_VIEW_NEW_API: BASE_URL.MAIN_API +"plans/script-view-new",
SCRIPT_VIEW_EDIT: BASE_URL.MAIN_API +"plans/edit",


//comparative analysis 
//Responsiveness Analysis api
RESPONSIVE_ANALYSIS_API: BASE_URL.MAIN_API +"reports/compare/response-time-by-transaction",
//Throughput Analysis api
THROUGHPUT_ANALYSIS_API: BASE_URL.MAIN_API +"reports/compare/total-tps",
//Error Analysis api
ERROR_ANALYSIS_API: BASE_URL.MAIN_API +"reports/compare/eps",
//comparative Analysis Report api
COMPARATIVE_ANALYSIS_REPORT_API: BASE_URL.MAIN_API +"reports/compare/analysis-report",

//comparative Analysis report Report api

COMPARATIVE_SUMMARY_REPORT_API: BASE_URL.MAIN_API +"reports/compare/summary-report",

// project name api

ALL_PROGRAM_API:BASE_URL.MAIN_API +"admin/dashboard/get-all-programs",

// Account Manager Api

ACCOUNT_MANAGER_PROGRAMS_GET_API:BASE_URL.MANAGEMENT_API +"program/get-all",
ACCOUNT_MANAGER_USERS_GET_API:BASE_URL.MANAGEMENT_API +"user/get-all",

ACCOUNT_MANAGER_PROGRAMS_SAVE_API:BASE_URL.MANAGEMENT_API +"program/save", 
ACCOUNT_MANAGER_USERS_SAVE_API:BASE_URL.MANAGEMENT_API +"user/save",

//delete account manager program api

ACCOUNT_MANAGER_PROGRAMS_DELETE_API:BASE_URL.MANAGEMENT_API +"program/delete",

//delete account manager user api

ACCOUNT_MANAGER_USERS_DELETE_API:BASE_URL.MANAGEMENT_API +"user/delete",
GET_ALL_USER_API: BASE_URL.MANAGEMENT_API + "user/get-all",
GET_ALLOCATED_USER: BASE_URL.MANAGEMENT_API + "project/get-allocated-users",
GET_RELEASES_API: BASE_URL.MANAGEMENT_API + "",
PROJECT_SAVE_API: BASE_URL.MANAGEMENT_API + "project/save",
ALLOCATE_PROJECTS_API: BASE_URL.MANAGEMENT_API + "project/allocate-projects",
GET_ALL_PROJECTS_API:BASE_URL.MANAGEMENT_API + "project/get-all",
GET_ALL_PROGRAM_API:BASE_URL.MANAGEMENT_API + "program/get-all",
SAVE_USER_API:BASE_URL.MANAGEMENT_API + "user/save",
SLA_CONFIGURATION_SAVE_API:BASE_URL.MANAGEMENT_API + "sla-configuration/save",
SLA_CONFIGURATION_SAVE_ALL_API:BASE_URL.MANAGEMENT_API + "sla-configuration/save-all",
SLA_CONFIGURATION_GET_ALL_API:BASE_URL.MANAGEMENT_API + "sla-configuration/get-all",
SLA_ANALYSIS_REPORT_API : BASE_URL.MAIN_API +"reports/sla/analysis-report",

//releaseId api
GET_ALL_RELEASE_API:BASE_URL.MANAGEMENT_API + "release/get-all",
SAVE_RELEASE_API:BASE_URL.MANAGEMENT_API + "release/save",
UPDATE_RELEASE_API:BASE_URL.MANAGEMENT_API + "release/update",
RELEASE_DELETE_API:BASE_URL.MANAGEMENT_API + "release/delete",

// Release dashboard api

RELEASE_SYMMARY_API: BASE_URL.MAIN_API + "reports/release/summary",
AVG_RESP_TIME_BY_TRNS_API: BASE_URL.MAIN_API + "reports/release/avg-respt-by-trns",
NINTY_RESP_TIME_BY_TRANS: BASE_URL.MAIN_API + "reports/release/ninty-resp-time-by-trans",
THRPT_BY_TRANS_API: BASE_URL.MAIN_API + "reports/release/thrpt-by-trans",
ERROR_BY_TRANS_API: BASE_URL.MAIN_API + "reports/release/err-by-trans",
SPEED_IDX_BY_TRNS_API: BASE_URL.MAIN_API + "reports/release/speed-indx-by-trns",
LCP_BY_TRANS_API: BASE_URL.MAIN_API + "reports/release/lcp-by-trns",
FCP_BY_TRNS_API: BASE_URL.MAIN_API + "reports/release/fcp-by-trns",
TBT_BY_TRANS_API: BASE_URL.MAIN_API + "reports/release/tbt-by-trns",
CLS_BY_TRNS_API: BASE_URL.MAIN_API + "reports/release/cls-by-trns",
TTI_BY_TRANS_API: BASE_URL.MAIN_API + "reports/release/tti-by-trns",
PERFORMANCE_BY_TRANS_API: BASE_URL.MAIN_API + "reports/release/performance-by-trns",

///// open script api
OPEN_SCRIPT_API: BASE_URL.MAIN_API + "reports/open-script",
SCENARIO_SAVE_API:BASE_URL.MAIN_API + "scenario/save",
SCENARIO_GET_ALL_API:BASE_URL.MAIN_API + "scenario/get-all",
GET_SCENARIO_PROJECT_ID_ALL_API:BASE_URL.MAIN_API + "scenario/get-all",
SCENARIO_TABLE_DELETED_API:BASE_URL.MAIN_API + "scenario/remove",
DOWNLOAD_SCENARIO_API:BASE_URL.MAIN_API + "scenario/download",
EXECUTE_SCENARIO_API:BASE_URL.MAIN_API + "scenario/execute",
UPLOAD_CSV_DATASET: BASE_URL.MAIN_API + "plans/upload-csv",
ADD_RANDOM_VAR: BASE_URL.MAIN_API + "plans/add-random-variable",
UPDATE_PARAMETERIZATION_DATA: BASE_URL.MAIN_API + "plans/update-parameterization",
GET_PARAMETERIZATION_DATA: BASE_URL.MAIN_API + "plans/get-parameterization-data",

// Licencing

GET_ALL_ACCOUNT: BASE_URL.MANAGEMENT_API + "accounts/get-all",
GET_ALL_LICENCE: BASE_URL.MANAGEMENT_API + "licence-controller/get-all",
GENERATE_LICENCE: BASE_URL.MANAGEMENT_API + "licence-controller/generate",
APPLY_LICENCE: BASE_URL.MANAGEMENT_API + "licence-controller/apply",

// Scheduler

GET_ALL_SCHEDULE_EXECUTION: BASE_URL.MAIN_API + "schedule-execution/get-all",
SAVE_SCHEDULE_EXECUTION: BASE_URL.MAIN_API + "schedule-execution/save",
DELETE_SCHEDULE_EXECUTION: BASE_URL.MAIN_API + "schedule-execution/delete",


//// Licence Module

// Available Licence Module
LICENCE_MODULE_GET_API: BASE_URL.MANAGEMENT_API +"licence-controller/get-all",
// add save edit licence module
LICENCE_MODULE_SAVE_API: BASE_URL.MANAGEMENT_API +"licence-controller/generate",
// delete licence module 
LICENCE_MODULE_DELETE_API: BASE_URL.MANAGEMENT_API +"licence-controller/remove",
///////// Performance Bot All apis ////////

PERF_BOT_UI_FLOW_CREATE_SCRIPT_API: BASE_URL.PERFORMANCE_API + "performance-bot-ui-flow-script/saveAll",
PERF_BOT_UI_FLOW_UPDATE_API: BASE_URL.PERFORMANCE_API + "performance-bot-ui-flow-test-cases/update",
PERF_BOT_UI_FLOW_DELETE_API: BASE_URL.PERFORMANCE_API + "performance-bot-ui-flow-script/deleteScript",
PAGE_NAV_RESULT_GET_API:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-report/get-all",
GET_ALL__PERF_BOT_SCRIPT_API:BASE_URL.PERFORMANCE_API + "performance-bot-ui-flow-script/get-all",
PERF_BOT_PAGE_NAV_CREATE_SCRIPT_API:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-script/saveAll",
PERF_BOT_PAGE_NAV_UPDATE_SCRIPT_API:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-script/update",
PERF_BOT_PAGE_NAV_DELETE_SCRIPT_API:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-script/deleteScript",
GET_PERF_BOT_PGE_NAV_API:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-script/get-all",

PERF_BOT_SCRIPT_SAVE_API:BASE_URL.PERFORMANCE_API + "performance-bot-ui-flow-test-cases/save",
PERF_BOT_SCRIPT_DELETE_API:BASE_URL.PERFORMANCE_API + "performance-bot-ui-flow-test-cases/delete",

PERF_BOT_SCRIPT_GET_API:BASE_URL.PERFORMANCE_API + "performance-bot-ui-flow-test-cases/get-all",
PERF_BOT_PAGE_NAV_SCRIPT_SAVE_API:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-test-cases/save",
PERF_BOT_PAGE_NAV_SCRIPT_GET_API:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-test-cases/get-all",
PERF_BOT_PAGE_NAV_SCRIPT_TESTCASE_DELETE_API:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-test-cases/delete",


PERF_BOT_PAGE_NAV_CREATE_SCRIPT_API_SAVE: BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-script/save",
// PAGE_NAV_RESULT_GET_API:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-script/get-all",
/// locac testing api
// PERF_BOT_EXECUTE_API: "https://autoloadai.com:8085/api/perf-bot-executor/execute", 
    PERF_BOT_EXECUTE_API: "https://stage.autoloadai.com:9443/performance-bot/api/perf-bot-executor/execute", //8085
// PERF_BOT_EXECUTE_API: "http://localhost:8085/api/perf-bot-executor/execute", 
PERF_BOT_URL_CRAWLER_API: BASE_URL.PERFORMANCE_API + "performance-bot-url-crawler/get-all/{runId}",
PERF_BOT_UI_STORM_REPORT_DATA_API: BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-report/get-all/{runId}",

// UI PERF BOT TEST SUMMART
PERF_SUMMARY_TEST_API: BASE_URL.PERFORMANCE_API + "performance-bot-test-run-summary/get-test-summary/{runId}",
PERF_PROJECT_SUMMARY_TEST_API: BASE_URL.PERFORMANCE_API + "performance-bot-test-run-summary/get-all-test-summary/{projectId}",


//perf ui project dashboard 
//get project all data
PROJECT_DATA_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/get-project-all-data",

// rum
PROJECT_PAGELOAD_TIMING_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/page-load-timing",
PROJECT_PAGELOAD_TIME_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/page-load-time",
PROJECT_FULLPAGELOAD_OVER_TIME_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/full-page-load_over-time",
PROJECT_FULLPAGELOAD_TIME_BY_TRANSACTION_OVER_TIME_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/full-page-load-time-by-transaction-over-time",
PROJECT_ELEMENT_LOAD_TIME_BY_TRANSACTION_OVER_TIME_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/element-load-time-by-transaction-over-time",
//uem
PROJECT_PERFORMANCE_SCORE_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/performance-score",
PROJECT_FIRST_CONTENTFUL_PAINT_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/first-contentful-paint",
PROJECT_LARGEST_CONTENTFUL_PAINT_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/largest-contentful-paint",
PROJECT_TOTAL_BLOCKING_TIME_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/total-blocking-time",
PROJECT_CUMULATIVE_LAYOUT_SHIFT_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/cumulative-layout-shift",
PROJECT_SPEED_INDEX_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/speed-index",
//summary
PROJECT_SUMMARY_DAY_REPORT_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/summary-day-report",
PROJECT_SUMMARY_PERFORMANCE_REPORT_API: BASE_URL.PERFORMANCE_API + "project-dashboard-report/performance-report",


GET_AVG_REPOR_DATA:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-report/reports",
GET_HITS:BASE_URL.PERFORMANCE_API + "performance-bot-page-nav-report/hits",

GET_ALL_MERGE_SCRIPTS:BASE_URL.PERFORMANCE_API + "performance-bot-ui-flow-test-cases/get-all-scripts",
GET_PERF_RECENT_MERGE_SCRIPTS:BASE_URL.PERFORMANCE_API + "performance-bot-ui-flow-test-cases/get-recent-scripts",
GET_ALL_PERF_SUMMARY_RESULT_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/stats",

GET_ALL_PERF_AVG_FULLPSGELOADTIMING_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/page-load-timing",
GET_ALL_PERF_AVG_FULLPSGELOADTIME_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/page-load-time",
GET_ALL_PERF_AVG_FULL_PAGELOAD_OVER_TIME_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/full-page-load-over-time",
GET_ALL_PERF_AVG_PLWPLTBYTRANSACTION_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/avg-fullpageload-time-vs-transaction",
GET_ALL_PERF_AVG_ELTBYTRANSACTION_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/avg-element-load-time-by-transaction",
GET_ALL_PERF_AVG_PERFORMANCE_SCORE_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/avg-performance-score",
GET_ALL_PERF_AVG_FCP_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/avg-fcp",
GET_ALL_PERF_AVG_LCP_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/avg-lcp",
GET_ALL_PERF_AVG_TBT_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/avg-tbt",
GET_ALL_PERF_AVG_SI_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/avg-si",
GET_ALL_PERF_AVG_CLS_DATA:BASE_URL.PERFORMANCE_API +"performance-bot-page-nav-report/avg-cls",

// perf test summary ////

GET_PERF_TEST_SUMMARY_DATA_BY_RUNID:BASE_URL.PERFORMANCE_API +"performance-bot-test-run-summary/get-test-summary",
GET_ALL_PERF_TEST_SUMMARY_RUNS:BASE_URL.PERFORMANCE_API +"performance-bot-test-run-summary/get-all-test-summary",
DELETE_PERF_RECENT_RESULT:BASE_URL.PERFORMANCE_API +"performance-bot-test-run-summary/delete-test-summary",

// REPORT ANALYTICS API
GET_REPORT_ANALYTICS_API: BASE_URL.MAIN_API + "ai/reports",

// perf cdp recorder and update
GET_CDP_SCRIPT_UPDATE_ALL: BASE_URL.PERFORMANCE_API + "update-all",






/////

////monitoring bot////
    ////system health monitoring////

    HEALTH_MONITORING_EXECUTE_BOT_WITH_RUNID: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "start-with-runid",
    HEALTH_MONITORING_EXECUTE_BOT: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "start",
    HEALTH_MONITORING_RUNID_OPTION: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "sessions/runid",
    HEALTH_MONITORING_RUNID_STATUS: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "runid-status",
    HEALTH_MONITORING_STOP_TEST: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "stop",

    ///live AND completed dashboard///

    HEALTH_MONITORING_GET_SYSTEM_CPU_AND_MEMORY_BY_TIME: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "system-health-by-time",
    HEALTH_MONITORING_GET_SYSTEM_DISK_BY_TIME: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "system-disk-by-time",
    HEALTH_MONITORING_GET_SYSTEM_NETWORK_BY_TIME: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "system-net-by-time",
    HEALTH_MONITORING_GET_SYSTEM_TABLE_DATA: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "get-system-by-time",
    HEALTH_MONITORING_GET_TEMP_PROCESSES_DATA: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "get-temp-process-names",
    HEALTH_MONITORING_GET_SAVE_TEMP_PROCESSES_TO_MAIN_DATA: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "save-selected-processes",
    HEALTH_MONITORING_GET_TOP_PROCESSES: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "top-processes",
    HEALTH_MONITORING_GET_PROCESS_CPU_AND_MEMORY_BY_TIME: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "processor-health-by-time",
    HEALTH_MONITORING_GET_PROCESSES_TABLE_DATA: BASE_URL.SYSTEM_HEALTH_MONITORING_API + "get-processes-by-time",


    ////jmx monitoring bot////
    JMX_MONITORING_BOT_PROCESS: BASE_URL.JMX_MONITORING_BOT_API + "processes",
    JMX_MONITORING_BOT_EXECUTE_BOT_WITH_RUNID: BASE_URL.JMX_MONITORING_BOT_API + "start-with-runid",
    JMX_MONITORING_BOT_EXECUTE_BOT: BASE_URL.JMX_MONITORING_BOT_API + "start",
    JMX_MONITORING_BOT_RUNID_OPTION: BASE_URL.JMX_MONITORING_BOT_API + "sessions",
    JMX_MONITORING_BOT_RUNID_STATUS: BASE_URL.JMX_MONITORING_BOT_API + "session-status",
    JMX_MONITORING_BOT_STOP_TEST: BASE_URL.JMX_MONITORING_BOT_API + "stop",

    ///jmx monitoring bot GRAPHS live AND completed dashboard///

    JMX_MONITORING_BOT_GET_CARD_DATA: BASE_URL.JMX_MONITORING_BOT_API + "summary/average",
    /////graphs///
    JMX_MONITORING_BOT_GET_MEMORY: BASE_URL.JMX_MONITORING_BOT_GRAPHS_API + "memory",
    JMX_MONITORING_BOT_GET_THREADS: BASE_URL.JMX_MONITORING_BOT_GRAPHS_API + "threads",
    JMX_MONITORING_BOT_GET_CPU: BASE_URL.JMX_MONITORING_BOT_GRAPHS_API + "cpu",
    JMX_MONITORING_BOT_GET_CLASSES: BASE_URL.JMX_MONITORING_BOT_GRAPHS_API + "classes",
    JMX_MONITORING_BOT_GET_COMPILATION: BASE_URL.JMX_MONITORING_BOT_GRAPHS_API + "compilation",
    JMX_MONITORING_BOT_GET_MEMORY_POOL: BASE_URL.JMX_MONITORING_BOT_GRAPHS_API + "memory-pools",
    JMX_MONITORING_BOT_GET_GC_COUNT: BASE_URL.JMX_MONITORING_BOT_GRAPHS_API + "gc-count",
    JMX_MONITORING_BOT_GET_GC_TIME: BASE_URL.JMX_MONITORING_BOT_GRAPHS_API + "gc-time",
    JMX_MONITORING_BOT_GET_FILE: BASE_URL.JMX_MONITORING_BOT_GRAPHS_API + "file-descriptors",



    //cloud and agent for test execution
    CLOUD_INFO_GCP_ZONE_API: BASE_URL.MANAGEMENT_API + "cloud-info/zones",
    CLOUD_INFO_GCP_MACHINE_TYPE_API: BASE_URL.MANAGEMENT_API + "cloud-info/machine-types",
    SCRIPT_EXECUTION_BY_AGENT_API:  BASE_URL.MANAGEMENT_API + "load-tests/script-execute-test",
    CLOUD_INFO_GCP_ALL_COMMON_MACHINE_TYPE_API: BASE_URL.MANAGEMENT_API + "cloud-info/common-machine-types",
    SCENARIO_EXECUTION_BY_AGENT_API:  BASE_URL.MANAGEMENT_API + "load-tests/scenario-execute-test",


    //cloud vm config api
    VM_CONFIG_SAVE_API: BASE_URL.MAIN_API + "cloud-vm-config/save",
    VM_CONFIG_UPDATE_API: BASE_URL.MAIN_API + "cloud-vm-config/update",
    VM_CONFIG_GET_ALL_API: BASE_URL.MAIN_API + "cloud-vm-config/get",
    VM_CONFIG_DELETE_API: BASE_URL.MAIN_API + "cloud-vm-config/delete",

    PERFORMANCE_LIVE_DASHBOARD_EXPORT_AND_UPLOAD: BASE_URL.LOCAL_HOST_API + "performance-live-dashboard/export-and-upload",

    /// reports ananlyzer
    REPORT_ANALYZER_GENERATE: BASE_URL.ANALYZER_API + "/api/reports/generate-from-db",
    REPORT_ANALYZER_COMPARE_RUNS: BASE_URL.ANALYZER_API + "/api/jmeter/comparison-reports",
    REPORT_ANALYZER_ALL_RUNS: BASE_URL.ANALYZER_API + "/api/runs"
};