import { END_POINTS } from "@/constants/EndPoints";
import axios from "axios";
// import { END_POINTS } from "../../../../../../../utilities/EndPoint";

// -------- TYPES --------

export interface MonitoringConfig {
  enabled: boolean;
  duration: number;
  frequency: number;
  healthMonitor?: boolean;
  jmxMonitor?: boolean;
  processPID?: number;
  initialDelay?: number;
}

interface MonitoringResult {
  ok: boolean;
  reason?: string;
  error?: string;
  results?: {
    health?: any;
    jmx?: any;
  };
}

// -------- FUNCTION --------

export const startMonitoring = async (
  runId: string,
  config: MonitoringConfig
): Promise<MonitoringResult> => {

  if (!runId) {
    console.warn("⚠️ startMonitoring: missing runId");
    return { ok: false, reason: "no-runid" };
  }

  if (!config?.enabled) {
    console.warn("⚠️ startMonitoring: not enabled");
    return { ok: false, reason: "not-enabled" };
  }

  const {
    duration,
    frequency,
    healthMonitor,
    jmxMonitor,
    processPID,
    initialDelay
  } = config;

  const results: MonitoringResult["results"] = {};

  try {
    // -------- HEALTH MONITOR --------
    if (healthMonitor) {
      try {
        const payload: {
          runId: string;
          duration: number;
          frequency: number;
          initialDelay?: number;
        } = {
          runId,
          duration,
          frequency
        };

        if (initialDelay !== undefined) {
          payload.initialDelay = initialDelay;
        }

        const res = await axios.post(
          END_POINTS.HEALTH_MONITORING_EXECUTE_BOT_WITH_RUNID,
          payload
        );

        results!.health = res.data;
        console.log(`✅ Health monitor started for runId: ${runId}`);

      } catch (err: any) {
        console.error("❌ Failed to start health monitoring:", err);
        results!.health = { error: err?.message || "Unknown error" };
      }
    }

    // -------- JMX MONITOR --------
    if (jmxMonitor) {
      try {
        const payload: {
          runId: string;
          duration: number;
          frequency: number;
          pid?: number;
          initialDelay?: number;
        } = {
          runId,
          duration,
          frequency,
          pid: processPID
        };

        if (initialDelay !== undefined) {
          payload.initialDelay = initialDelay;
        }

        const res = await axios.post(
          END_POINTS.JMX_MONITORING_BOT_EXECUTE_BOT_WITH_RUNID,
          payload
        );

        results!.jmx = res.data;
        console.log(`✅ JMX monitor started for runId: ${runId}`);

      } catch (err: any) {
        console.error("❌ Failed to start JMX monitoring:", err);
        results!.jmx = { error: err?.message || "Unknown error" };
      }
    }

    return { ok: true, results };

  } catch (err: any) {
    console.error("❌ startMonitoring error:", err);
    return { ok: false, error: err?.message || "Unknown error" };
  }
};