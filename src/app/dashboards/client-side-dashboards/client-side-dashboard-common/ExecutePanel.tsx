"use client";

import { Button, Input, message } from "antd";
import {
  PlayCircleOutlined,
  LinkOutlined,
} from "@ant-design/icons";
import { getProjectId } from "@/lib/auth";
import { useState } from "react";

// import { getProjectId } from "../../../../utilities/common-utility";

interface Props {
  executeStorm: (payload: any) => Promise<any>;
}

const ExecutePanel = ({ executeStorm }: Props) => {
  const [crawlerURL, setCrawlerURL] = useState("");
  const [threadNumber, setThreadNumber] = useState("1");
  const [iterationNumber, setIterationNumber] =
    useState("1");

  const [loading, setLoading] = useState(false);

  const validateURL = (url: string) => {
    const pattern =
      /^(https?:\/\/)(localhost|\d{1,3}(\.\d{1,3}){3}|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})(:[0-9]+)?(\/.*)?$/;

    return pattern.test(url);
  };

  const handleStart = async () => {
    if (!validateURL(crawlerURL)) {
      message.error("Invalid URL");
      return;
    }

    try {
      setLoading(true);

      const body = {
        incognitoMode: true,
        takeScreenshot: false,
        scriptedFlow: false,
        userExperience: true,
        testDurationSeconds: 500,
        thinkTime: 0,
        multiThreading:
          parseInt(threadNumber),
        iteration:
          parseInt(iterationNumber),
        browserType: "chrome",
        crawlerURL,
        scriptType: "UI_STORM",
        projectId: (() => {
          const pid = getProjectId();
          return pid ? parseInt(pid, 10) : undefined;
        })(),
      };

      await executeStorm(body);

      setCrawlerURL("");
      setThreadNumber("1");
      setIterationNumber("1");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card execute-panel">

      <div className="panel-title">
        UI Storm Monitor
      </div>

      <div className="execute-fields">

        <Input
          size="large"
          prefix={<LinkOutlined />}
          placeholder="https://www.apple.com"
          value={crawlerURL}
          onChange={(e) =>
            setCrawlerURL(e.target.value)
          }
        />

        <Input
          size="large"
          placeholder="Threads"
          value={threadNumber}
          onChange={(e) =>
            setThreadNumber(e.target.value)
          }
        />

        <Input
          size="large"
          placeholder="Iterations"
          value={iterationNumber}
          onChange={(e) =>
            setIterationNumber(e.target.value)
          }
        />

        <Button
          type="primary"
          size="large"
          icon={<PlayCircleOutlined />}
          loading={loading}
          onClick={handleStart}
        >
          Start Monitoring
        </Button>

      </div>
    </div>
  );
};

export default ExecutePanel;