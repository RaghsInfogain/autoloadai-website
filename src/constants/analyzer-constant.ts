import axios from "axios";

// const API_BASE_URL =
//   process.env.REACT_APP_API_URL ||
//   "http://localhost:8000";

// const api = axios.create({
//   baseURL: API_BASE_URL,
// });
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "https://autoloadai.com:8087";

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const uploadFiles = async (files: File[], categories: string[]): Promise<{ files: UploadedFile[] }> => {
  console.log('API_BASE_URL:', API_BASE_URL);
  console.log('Upload URL:', `${API_BASE_URL}/api/upload`);
  console.log('Files:', files.map(f => ({ name: f.name, size: f.size, type: f.type })));
  console.log('Categories:', categories);
  
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('files', file);
  });
  categories.forEach((category) => {
    formData.append('categories', category);
  });

  // Log upload details for debugging
  console.log('Uploading:', {
    fileCount: files.length,
    fileNames: files.map(f => f.name),
    categories: categories
  });

  // Use axios directly - don't set Content-Type, let browser set it with boundary
  const response = await axios.post(`${API_BASE_URL}/api/upload`, formData);
  return response.data;
};

export function reportGenerationTimeoutMs(
  totalBytes?: number,
  totalRecords?: number
): number {
  const MB = 1024 * 1024;

  const mb =
    typeof totalBytes === "number" &&
    totalBytes > 0
      ? totalBytes / MB
      : 0;

  let sec: number;

  if (mb <= 0) sec = 180;
  else if (mb <= 200)
    sec = 180 + mb * 0.5;
  else if (mb <= 500)
    sec = 280 + (mb - 200) * 1.2;
  else sec = 640 + (mb - 500) * 3;

  const rec =
    typeof totalRecords === "number" &&
    totalRecords > 0
      ? totalRecords
      : 0;

  if (rec > 2_000_000) {
    sec = Math.max(
      sec,
      400 + rec / 8000
    );
  }

  sec = Math.min(
    Math.max(sec, 180),
    10800
  );

  return Math.ceil(sec * 1000) + 120000;
}

export interface UploadedFile {
  file_id: string;
  filename: string;
  category: string;
  file_path: string;
  file_size: number;
  record_count: number;
  report_status: string;
  uploaded_at: string;
  has_analysis: boolean;
  has_reports: boolean;
}

export interface RunInfo {
  run_id: string;
  file_count: number;
  total_size: number;
  total_records: number;
  uploaded_at: string;
  report_status: string;
  categories: string[];
  files: UploadedFile[];
  base_url?: string;
}

export interface RunTargets {
  application_name?: string;
  availability_target?: number;
  avg_response_time_target?: number;
  error_rate_target?: number;
  throughput_target?: number;
  p95_target?: number;
  sla_compliance_target?: number;
}

export interface ReportProgress {
  run_id: string;

  status:
    | "in_progress"
    | "completed"
    | "failed"
    | "stuck"
    | "unknown"
    | "not_found";

  started_at?: string;

  completed_at?: string;

  current_task?: string;

  tasks: {
    [key: string]: {
      name: string;
      description: string;

      status:
        | "pending"
        | "in_progress"
        | "completed"
        | "failed";

      started_at?: string;

      completed_at?: string;

      progress_percent: number;
    };
  };

  overall_progress: number;

  message: string;

  last_updated: string;

  can_retry?: boolean;
}

export const listRuns = async (): Promise<{
  runs: RunInfo[];
}> => {
  const response = await api.get(
    "/api/runs"
  );

  return response.data;
};

export const deleteRun = async (
  runId: string
): Promise<{ message: string }> => {
  const response = await api.delete(
    `/api/runs/${runId}`
  );

  return response.data;
};
export const regenerateReportFromDB = async (
  runId: string,
  source: "autometer" | "bot",
  responseFormat: "json" | "html" = "json"
) => {
  const response = await api.post(
    "/api/reports/generate-from-db",
    {
      run_id: runId,
      source,
      response_format: responseFormat,
      regenerate: true,
    }
  );

  return response.data;
};
export const generateRunReport =
  async (
    runId: string,
    regenerate: boolean = false,
    totalSizeBytes?: number,
    totalRecords?: number
  ): Promise<{
    success: boolean;
    run_id: string;
    file_count: number;
    total_records: number;
    analysis_duration: number;

    report_urls: {
      html: string;
      pdf: string;
      ppt: string;
    };
  }> => {
    const response = await api.post(
      `/api/runs/${runId}/generate-report?regenerate=${regenerate}`,
      undefined,
      {
        timeout:
          reportGenerationTimeoutMs(
            totalSizeBytes,
            totalRecords
          ),
      }
    );

    return response.data;
  };

export const getRunReport = async (
  runId: string,
  reportType: "html" | "pdf" | "ppt"
): Promise<Blob | string> => {
  const response = await api.get(
    `/api/runs/${runId}/reports/${reportType}`,
    {
      responseType:
        reportType === "html"
          ? "text"
          : "blob",
    }
  );

  return response.data;
};

export const getReportProgress =
  async (
    runId: string
  ): Promise<ReportProgress> => {
    const response = await api.get(
      `/api/runs/${runId}/progress`
    );

    return response.data;
  };

export const getRunTargets = async (
  runId: string
): Promise<{
  run_id: string;
  targets: RunTargets | null;
}> => {
  const response = await api.get(
    `/api/runs/${runId}/targets`
  );

  return response.data;
};

export const saveRunTargets = async (
  runId: string,
  targets: RunTargets
): Promise<{
  run_id: string;
  targets: RunTargets;
}> => {
  const response = await api.put(
    `/api/runs/${runId}/targets`,
    targets
  );

  return response.data;
};

export default api;