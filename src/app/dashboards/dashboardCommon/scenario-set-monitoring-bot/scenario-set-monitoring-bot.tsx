
import React, {
  useEffect,
  useState,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from "react";
import { Button, Drawer, Card, Select, Switch, InputNumber, Form } from "antd";
import axios from "axios";
import "./scenario-set-monitoring-bot.css";
import { END_POINTS } from "@/constants/EndPoints";

const RunSetMonitoringBot = forwardRef(
  ({ value: initialValue = {}, onChange, hideDurationField }: any, ref) => {

    const [open, setOpen] = useState(false);

    const [machine, setMachine] = useState(initialValue.machine || "localhost");
    const [machineList, setMachineList] = useState<any[]>([]);

    const [frequency, setFrequency] = useState<number | null>(initialValue.frequency || null);
    const [duration, setDuration] = useState<number | null>(initialValue.duration || null);

    const [healthMonitor, setHealthMonitor] = useState<boolean>(initialValue.healthMonitor || false);
    const [jmxMonitor, setJmxMonitor] = useState<boolean>(initialValue.jmxMonitor || false);

    const [enabled, setEnabled] = useState<boolean>(initialValue.enabled || false);

    const [processPID, setProcessPID] = useState<number | null>(initialValue.processPID || null);
    const [processPIDOption, setProcessPIDOption] = useState<any[]>([]);

    // ---- Fetch machines ----
    const fetchMachines = useCallback(async () => {
      try {
        // const res = await axios.get(END_POINTS.GET_MACHINES);
        const res = await axios.get("");
        const list = Array.isArray(res.data) ? res.data : [];

        const hasLocalhost = list.some((m: any) => m.value === "localhost");

        const updatedList = hasLocalhost
          ? list
          : [{ label: "localhost", value: "localhost" }, ...list];

        setMachineList(updatedList);
      } catch (err) {
        console.error("Failed to fetch machines:", err);
        setMachineList([{ label: "localhost", value: "localhost" }]);
      }
    }, []);

    // ---- Fetch process list ----
    const fetchProcessList = useCallback(async () => {
      try {
        const res = await axios.get(END_POINTS.JMX_MONITORING_BOT_PROCESS);

        if (Array.isArray(res.data)) {
          const processPIDs = res.data
            .filter((session: any) => session.attachable === "true")
            .map((session: any) => ({
              label: `(${session.pid}) ${session.displayName}`,
              value: Number(session.pid), // ✅ FIX
            }));

          setProcessPIDOption(processPIDs);
        } else {
          setProcessPIDOption([]);
        }
      } catch (err) {
        console.error("Error fetching processPIDs:", err);
        setProcessPIDOption([]);
      }
    }, []);

    // ---- Effects ----
    useEffect(() => {
      fetchMachines();
      fetchProcessList();
    }, [fetchMachines, fetchProcessList]);

    // ---- Save button validation ----
    const isSaveDisabled = !(
      (hideDurationField ? true : duration) &&
      frequency &&
      machine &&
      (healthMonitor || jmxMonitor) &&
      (!jmxMonitor || processPID)
    );

    // ---- Save ----
    const handleSave = () => {
      if (!hideDurationField && !duration) return;
      if (!frequency || !machine) return;
      if (!healthMonitor && !jmxMonitor) return;
      if (jmxMonitor && !processPID) return;

      const config = {
        machine,
        frequency,
        duration,
        healthMonitor,
        jmxMonitor,
        processPID,
        enabled: true,
      };

      onChange && onChange(config);
      setEnabled(true);
      setOpen(false);
    };

    // ---- Cancel ----
    const handleCancel = () => {
      setOpen(false);
      setEnabled(false);
      onChange && onChange({ enabled: false });
    };

    // ---- Expose methods ----
    useImperativeHandle(ref, () => ({
      openPopup: (val: boolean) => setOpen(Boolean(val)),
      getConfig: () => ({
        machine,
        frequency,
        duration,
        healthMonitor,
        jmxMonitor,
        processPID,
        enabled,
      }),
    }));

    return (
      <div className="monitoring-container">
        <Switch
          checked={enabled}
          onChange={(checked) => {
            if (checked) {
              setOpen(true);
            } else {
              setEnabled(false);
              onChange && onChange({ ...initialValue, enabled: false });
            }
          }}
          checkedChildren="Monitoring On"
          unCheckedChildren="Monitoring Off"
        />

        <Drawer
          zIndex={4000}
          title="Set Monitoring Bot"
          width={420}
          open={open}
          onClose={handleCancel}
          destroyOnClose
          className="monitoring-drawer"
        >
          <Card bordered={false}>
            <Form layout="vertical">
              <Form.Item label="Select Machine">
                <Select
                  value={machine}
                  showSearch
                  onChange={setMachine}
                  options={machineList}
                />
              </Form.Item>

              {!hideDurationField && (
                <Form.Item label="Duration (sec)">
                  <InputNumber
                    min={1}
                    value={duration}
                    onChange={(val) => setDuration(val ?? null)} // ✅ FIX
                    style={{ width: "100%" }}
                  />
                </Form.Item>
              )}

              <Form.Item label="Frequency (sec)">
                <InputNumber
                  min={1}
                  value={frequency}
                  onChange={(val) => setFrequency(val ?? null)} // ✅ FIX
                  style={{ width: "100%" }}
                />
              </Form.Item>

              <Form.Item label="Health Monitor">
                <Switch checked={healthMonitor} onChange={setHealthMonitor} />
              </Form.Item>

              <Form.Item label="JMX Monitor">
                <Switch checked={jmxMonitor} onChange={setJmxMonitor} />
              </Form.Item>

              {jmxMonitor && (
                <Form.Item label="Select Process">
                  <Select
                    value={processPID}
                    showSearch
                    onChange={setProcessPID}
                    options={processPIDOption}
                  />
                </Form.Item>
              )}
            </Form>
          </Card>

          <div className="monitoring-footer">
            <Button onClick={handleCancel}>Cancel</Button>
            <Button type="primary" disabled={isSaveDisabled} onClick={handleSave}>
              Save
            </Button>
          </div>
        </Drawer>
      </div>
    );
  }
);

export default RunSetMonitoringBot;