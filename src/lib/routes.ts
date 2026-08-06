// lib/routes.ts

const APP = "/";

export const ROUTES = {
  HOME: APP,
  LOGIN: `${APP}login`,
  SIGNUP: `${APP}sign-up`,
  REPORTS_RESULTS: `${APP}dashboards/reports-results`,
  RELEASE_MANAGEMENT: `${APP}dashboards/release-managements`,
  MAIN_DASHBOARD: `${APP}dashboards/main-dashboard`,

  ENGINEER_DASHBOARD: `${APP}dashboards/engineer`,
  PROJECT_DASHBOARD: `${APP}dashboards/project-manager`,
  RELEASE_DASHBOARD: `${APP}dashboards/release-dashboard`,
  ACCOUNT_MANAGER: `${APP}dashboards/account-manager`,
  SCRIPTS: `${APP}dashboards/scripts`,
  SCENARIOS: `${APP}dashboards/scenarios`,
  LIVE_DASHBOARD: `${APP}dashboards/live-monitor-dashboard`,
  SUMMARY_DASHBOARD: `${APP}dashboards/summary-reports`,
  UPLOAD_RESULTS: `${APP}dashboards/upload-results`,
  CLIENT_SIDE_SCRIPTS: `${APP}dashboards/client-side-dashboards/client-side-scripts`,
 // Base Route (jab direct naya script banana ho)
  CLIENT_SIDE_SCRIPTS_VIEW: `${APP}dashboards/client-side-dashboards/client-scripts-create-view`,
  
  // Dynamic Route (jab View ya Clone karna ho)
  CLIENT_SIDE_SCRIPTS_ACTION: `${APP}dashboards/client-side-dashboards/client-scripts-create-view/:id/:type`,
};