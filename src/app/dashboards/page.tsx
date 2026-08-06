"use client";
// import StromCrawlerDashboardPage from "./client-side-dashboards/page";
import UIStormDashboardV2 from "./client-side-dashboards/strom-crawler/UIStormDashboardV2";
import UiLiveDashboardContainer from "./client-side-dashboards/ui-live-dashboard/live-dashboard/client-live-dashboard";
import EngineerDashboard from "./engineer/page";
import LiveDashboard from "./live-monitor-dashboard/live-dashboard/live-dashboard";
import MainDashboard from "./main-dashboard/MainDashboard";
import ReleaseDashboardContents from "./release-dashboard/release-dashboard-contents/release-dashboard-contents";
import ReleaseManagement from "./release-managements/release-management";
import ScriptsDashboards from "./scripts/script";
import UploadResult from "./upload-results/upload-results";
// import ScriptsDashboard from "./scripts/page";

export default function Dashboards() {
  return (
    <>
    <MainDashboard/>
    <ReleaseDashboardContents/>
    <EngineerDashboard />
    <ScriptsDashboards />
    <LiveDashboard />
    <UploadResult />
    {/* <StromCrawlerDashboardPage /> */}
    <UIStormDashboardV2/>
    <ReleaseManagement/>
    <UiLiveDashboardContainer/>
    </>
    );
}