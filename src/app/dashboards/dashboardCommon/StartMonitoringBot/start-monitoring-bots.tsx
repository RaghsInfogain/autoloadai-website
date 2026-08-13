// import { END_POINTS } from "@/constants/EndPoints";
// import axios from "axios";
// // import { END_POINTS } from "../../../../../../../utilities/EndPoint";

// // -------- TYPES --------

// export interface MonitoringConfig {
//   enabled: boolean;
//   duration: number;
//   frequency: number;
//   healthMonitor?: boolean;
//   jmxMonitor?: boolean;
//   processPID?: number;
//   initialDelay?: number;
// }

// interface MonitoringResult {
//   ok: boolean;
//   reason?: string;
//   error?: string;
//   results?: {
//     health?: any;
//     jmx?: any;
//   };
// }

// // -------- FUNCTION --------

// export const startMonitoring = async (
//   runId: string,
//   config: MonitoringConfig
// ): Promise<MonitoringResult> => {

//   if (!runId) {
//     console.warn("⚠️ startMonitoring: missing runId");
//     return { ok: false, reason: "no-runid" };
//   }

//   if (!config?.enabled) {
//     console.warn("⚠️ startMonitoring: not enabled");
//     return { ok: false, reason: "not-enabled" };
//   }

//   const {
//     duration,
//     frequency,
//     healthMonitor,
//     jmxMonitor,
//     processPID,
//     initialDelay
//   } = config;

//   const results: MonitoringResult["results"] = {};

//   try {
//     // -------- HEALTH MONITOR --------
//     if (healthMonitor) {
//       try {
//         const payload: {
//           runId: string;
//           duration: number;
//           frequency: number;
//           initialDelay?: number;
//         } = {
//           runId,
//           duration,
//           frequency
//         };

//         if (initialDelay !== undefined) {
//           payload.initialDelay = initialDelay;
//         }

//         const res = await axios.post(
//           END_POINTS.HEALTH_MONITORING_EXECUTE_BOT_WITH_RUNID,
//           payload
//         );

//         results!.health = res.data;
//         console.log(`✅ Health monitor started for runId: ${runId}`);

//       } catch (err: any) {
//         console.error("❌ Failed to start health monitoring:", err);
//         results!.health = { error: err?.message || "Unknown error" };
//       }
//     }

//     // -------- JMX MONITOR --------
//     if (jmxMonitor) {
//       try {
//         const payload: {
//           runId: string;
//           duration: number;
//           frequency: number;
//           pid?: number;
//           initialDelay?: number;
//         } = {
//           runId,
//           duration,
//           frequency,
//           pid: processPID
//         };

//         if (initialDelay !== undefined) {
//           payload.initialDelay = initialDelay;
//         }

//         const res = await axios.post(
//           END_POINTS.JMX_MONITORING_BOT_EXECUTE_BOT_WITH_RUNID,
//           payload
//         );

//         results!.jmx = res.data;
//         console.log(`✅ JMX monitor started for runId: ${runId}`);

//       } catch (err: any) {
//         console.error("❌ Failed to start JMX monitoring:", err);
//         results!.jmx = { error: err?.message || "Unknown error" };
//       }
//     }

//     return { ok: true, results };

//   } catch (err: any) {
//     console.error("❌ startMonitoring error:", err);
//     return { ok: false, error: err?.message || "Unknown error" };
//   }
// };

import { END_POINTS } from "@/constants/EndPoints";
import axios from "axios";

// -------- TYPES --------

export interface MonitoringConfig {
  enabled?: boolean;
  duration?: number | string;
  frequency?: number | string;
  healthMonitor?: boolean;
  jmxMonitor?: boolean;
  processPID?: number;
  initialDelay?: number | string;
  rampUpDuration?: number | string;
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

  // ✅ FIX 1: If enabled is undefined, default to true or check health/jmx flags
  const isEnabled = config?.enabled ?? (config?.healthMonitor || config?.jmxMonitor || true);

  if (!isEnabled) {
    console.warn("⚠️ startMonitoring: not enabled");
    return { ok: false, reason: "not-enabled" };
  }

  // ✅ FIX 2: Default Fallback values for duration & frequency
  const duration = Number(config?.duration) || 60;
  const frequency = Number(config?.frequency) || 5; 
  const initialDelay = config?.initialDelay !== undefined ? Number(config.initialDelay) : 0;
  
  // ✅ FIX 3: Default healthMonitor & jmxMonitor to true if not explicitly set to false
  const healthMonitor = config?.healthMonitor ?? true;
  const jmxMonitor = config?.jmxMonitor ?? false;
  const processPID = config?.processPID;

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
          frequency,
          initialDelay
        };

        console.log("🚀 Executing Health Monitoring Payload:", payload);

        const res = await axios.post(
          END_POINTS.HEALTH_MONITORING_EXECUTE_BOT_WITH_RUNID,
          payload
        );

        results.health = res.data;
        console.log(`✅ Health monitor started successfully for runId: ${runId}`, res.data);

      } catch (err: any) {
        console.error("❌ Failed to start health monitoring:", err);
        results.health = { error: err?.message || "Unknown error" };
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
          pid: processPID,
          initialDelay
        };

        console.log("🚀 Executing JMX Monitoring Payload:", payload);

        const res = await axios.post(
          END_POINTS.JMX_MONITORING_BOT_EXECUTE_BOT_WITH_RUNID,
          payload
        );

        results.jmx = res.data;
        console.log(`✅ JMX monitor started successfully for runId: ${runId}`, res.data);

      } catch (err: any) {
        console.error("❌ Failed to start JMX monitoring:", err);
        results.jmx = { error: err?.message || "Unknown error" };
      }
    }

    return { ok: true, results };

  } catch (err: any) {
    console.error("❌ startMonitoring error:", err);
    return { ok: false, error: err?.message || "Unknown error" };
  }
};