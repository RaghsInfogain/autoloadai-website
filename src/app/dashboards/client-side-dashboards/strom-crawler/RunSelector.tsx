import React from "react";
import { Select, Tag } from "antd";

const { Option } = Select;

interface RunItem {
  runId: string;
  status: string;
  endTime?: string;
}

interface Props {
  runId: string;
  runIdOption: RunItem[];
  setRunId: (value: string) => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "Completed":
      return "success";

    case "InProgress":
      return "processing";

    case "Failed":
      return "error";

    default:
      return "default";
  }
};

const formatDate = (date: string) => {
  if (!date) return "-";

  return new Date(date).toLocaleString();
};

const RunSelector = ({
  runId,
  runIdOption,
  setRunId,
}: Props) => {
  return (
    <div className="glass-card run-selector-card">
      <div className="run-selector-header">
        <div>
          <h3>Run History</h3>
          <span>Select previous execution</span>
        </div>

        <Tag color="blue">
          {runIdOption.length} Runs
        </Tag>
      </div>

      <Select
        size="large"
        value={runId}
        style={{ width: "100%" }}
        placeholder="Select Run"
        onChange={(value) =>
          setRunId(value)
        }
        popupClassName="storm-dropdown"
      >
        {runIdOption.map((item) => (
          <Option
            key={item.runId}
            value={item.runId}
            label={item.runId}
          >
            <div className="run-option">
              <div>
                <strong>
                  {item.runId}
                </strong>
              </div>

              <div className="run-meta">
                <Tag
                  color={getStatusColor(
                    item.status
                  )}
                >
                  {item.status}
                </Tag>

                <span>
                  {formatDate(
                    item.endTime || ""
                  )}
                </span>
              </div>
            </div>
          </Option>
        ))}
      </Select>
    </div>
  );
};

export default RunSelector;