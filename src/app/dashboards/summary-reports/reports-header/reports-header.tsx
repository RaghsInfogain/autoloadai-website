// import React, { useEffect, useState } from "react";
// import { Button, Select, Spin, Input } from "antd";
// import axios from "axios";
// import "./reports-header.css";
// import { getProjectId } from "@/lib/auth";
// import { END_POINTS } from "@/constants/EndPoints";
// import { reportStore } from "@/constants/constant";

// interface ReportsHeaderProps {
//   onSearchClick: (releaseId?: string, runId?: string, granularity?: string) => void;
//   searchSpinner?: boolean;
// }

// interface RunOption {
//   runId: string;
// }

// const ReportsHeader: React.FC<ReportsHeaderProps> = ({ onSearchClick, searchSpinner }) => {
//   const [releaseId, setReleaseId] = useState<string | undefined>();
//   const [runId, setRunId] = useState<string | undefined>();
//   const [granularity, setGranularity] = useState<string>("");

//   const [runIdOption, setRunIdOption] = useState<RunOption[]>([]);
//   const [projectId, setProjectId] = useState<string | null>(getProjectId());

//   // 🔥 Project change listener
//   useEffect(() => {
//   const handleProjectChange = () => {
//     setProjectId(getProjectId());
//     reportStore.reset(); // 🔥 sabse important
//   };

//   window.addEventListener("projectChanged", handleProjectChange);

//   return () => {
//     window.removeEventListener("projectChanged", handleProjectChange);
//   };
// }, []);

//   // 🔥 Fetch RunIds when project changes
// //   useEffect(() => {
// //     getRunIdOption();

// //     const storedRunId = reportRunId.runId;
// //     if (storedRunId) {
// //       setRunId(storedRunId);
// //       onSearchClick(releaseId, storedRunId, granularity);
// //     }
// //   }, [projectId]);
// useEffect(() => {
//   const init = async () => {
//     const runs = await getRunIdOption();

//     const storedRunId = reportStore.getRunId();

//     if (storedRunId && runs.some((r: { runId: string }) => r.runId === storedRunId)) {
//       setRunId(storedRunId);
//       onSearchClick(releaseId, storedRunId, granularity);
//     } else if (runs.length > 0) {
//       const firstRun = runs[0].runId;

//       setRunId(firstRun);
//       reportStore.setRunId(firstRun);

//       onSearchClick(releaseId, firstRun, granularity);
//     } else {
//       setRunId(undefined);
//       reportStore.reset(); // 🔥 IMPORTANT
//     }
//   };

//   init();
// }, [projectId]);

//   const onChangeReleaseId = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setReleaseId(e.target.value);
//   };

//   const onChangeRunId = (value: string) => {
//     setRunId(value);
//     reportStore.setRunId(value);
//   };

//   const onChangeGranularity = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.replace(/[^0-9]/g, "");
//     setGranularity(value);
//   };

//   const handleSearch = () => {
//     onSearchClick(releaseId, runId, granularity);
//   };

//   const getRunIdOption = async () => {
//     try {
//       const res = await axios.get(END_POINTS.GET_ALL_RUNS, {
//         params: { status: "COMPLETED", projectId },
//       });

//       const data = res.data || [];
//     setRunIdOption(data);
//     return data; // ✅ IMPORTANT
//     } catch (err) {
//       console.error("RunId fetch error:", err);
//      setRunIdOption([]);
//     return [];
//     }
//   };

//   return (
//     <div className="reports-header">
//       <div className="flter-section">

//         <div className="filter-feilds">
//           <Select
//             value={runId}
//             className="run-id-dropdown"
//             showSearch
//             placeholder="Select Run ID"
//             optionFilterProp="label"
//             onChange={onChangeRunId}
//             filterOption={(input, option) =>
//               (option?.label as string)?.toLowerCase().includes(input.toLowerCase())
//             }
//             options={runIdOption.map((row, idx) => ({
//               key: idx,
//               value: row.runId,
//               label: row.runId,
//             }))}
//           />
//         </div>

//         <div className="filter-feilds">
//           <Input
//             placeholder="Granularity"
//             value={granularity}
//             onChange={onChangeGranularity}
//           />
//         </div>

//         <div className="report-header-action-button">
//           <Button onClick={handleSearch} type="primary">
//             <Spin spinning={searchSpinner || false}>
//               Search
//             </Spin>
//           </Button>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default ReportsHeader;

import React, { useEffect, useState } from "react";
import { Button, Select, Spin, Input, message } from "antd";
import type { SelectProps } from "antd";
import axios from "axios";
import "./reports-header.css";

import { getProjectId } from "@/lib/auth";
import { END_POINTS } from "@/constants/EndPoints";
import { reportStore } from "@/constants/constant";

interface ReportsHeaderProps {
    onSearchClick: (
        releaseId?: string,
        runId?: string,
        granularity?: string
    ) => void;
    searchSpinner?: boolean;
}

interface RunOption {
    runId: string;
}

type SelectOption = {
    value: string;
    label: string;
};

const ReportsHeader: React.FC<ReportsHeaderProps> = ({
    onSearchClick,
    searchSpinner,
}) => {
    const [releaseId, setReleaseId] = useState<string>();
    const [runId, setRunId] = useState<string>();
    const [granularity, setGranularity] = useState<string>("");

    const [runIdOption, setRunIdOption] = useState<RunOption[]>([]);
    const [projectId, setProjectId] = useState<string | null>(getProjectId());

    // 🔥 Project change listener
    //   useEffect(() => {
    //     const handleProjectChange = () => {
    //       const newProjectId = getProjectId();
    //       setProjectId(newProjectId);
    //       reportStore.reset();
    //     };

    //     window.addEventListener("projectChanged", handleProjectChange);

    //     return () => {
    //       window.removeEventListener("projectChanged", handleProjectChange);
    //     };
    //   }, []);
    useEffect(() => {
        const handleProjectChange = () => {
            const newProjectId = getProjectId();
            setProjectId(newProjectId);
            reportStore.reset();
        };

        window.addEventListener("projectChanged", handleProjectChange);

        return () => {
            window.removeEventListener("projectChanged", handleProjectChange);
        };
    }, []);

    // 🔥 Fetch RunIds when project changes
    useEffect(() => {
        const init = async () => {
            const runs = await getRunIdOption();

            const storedRunId = reportStore.getRunId();

            if (
                storedRunId &&
                runs.some((r) => r.runId === storedRunId)
            ) {
                setRunId(storedRunId);
                onSearchClick(releaseId, storedRunId, granularity);
            } else if (runs.length > 0) {
                const firstRun = runs[0].runId;

                setRunId(firstRun);
                reportStore.setRunId(firstRun);

                onSearchClick(releaseId, firstRun, granularity);
            } else {
                setRunId(undefined);
                reportStore.reset();
            }
        };

        init();
    }, [projectId]);

    // ================= HANDLERS =================

    const onChangeReleaseId = (e: React.ChangeEvent<HTMLInputElement>) => {
        setReleaseId(e.target.value);
    };

    const onChangeRunId = (value: string) => {
        setRunId(value);
        reportStore.setRunId(value);
    };

    const onChangeGranularity = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/[^0-9]/g, "");
        setGranularity(value);
    };

    const handleSearch = () => {
        if (!runId) {
            message.warning("Please select Run ID first");
            return;
        }
        onSearchClick(releaseId, runId, granularity);
    };

    // ================= API =================

    const getRunIdOption = async (): Promise<RunOption[]> => {
        try {
            const res = await axios.get<RunOption[]>(
                END_POINTS.GET_ALL_RUNS,
                {
                    params: { status: "COMPLETED", projectId },
                }
            );

            const data = res.data || [];
            setRunIdOption(data);
            return data;
        } catch (err) {
            console.error("RunId fetch error:", err);
            setRunIdOption([]);
            return [];
        }
    };

    // ================= SELECT OPTIONS =================

    const selectOptions: SelectOption[] = runIdOption.map((row) => ({
        value: row.runId,
        label: row.runId,
    }));

    // ================= UI =================

    return (
        <div className="reports-header">
            <div className="flter-section">

                {/* RUN ID */}
                <div className="filter-feilds">
                    <Select<string>
                        value={runId}
                        className="run-id-dropdown"
                        showSearch
                        placeholder="Select Run ID"
                        optionFilterProp="label"
                        onChange={onChangeRunId}
                        options={selectOptions}
                        filterOption={(input, option) =>
                            String(option?.label ?? "")
                                .toLowerCase()
                                .includes(input.toLowerCase())
                        }
                    />
                </div>

                {/* GRANULARITY */}
                <div className="filter-feilds">
                    <Input
                    className="granularity-input"
                        placeholder="Granularity"
                        value={granularity}
                        onChange={onChangeGranularity}
                    />
                </div>

                {/* SEARCH BUTTON */}
                <div className="report-header-action-button">
                    <Button onClick={handleSearch} type="primary">
                        <Spin spinning={searchSpinner ?? false}>
                            Search
                        </Spin>
                    </Button>
                </div>

            </div>
        </div>
    );
};

export default ReportsHeader;