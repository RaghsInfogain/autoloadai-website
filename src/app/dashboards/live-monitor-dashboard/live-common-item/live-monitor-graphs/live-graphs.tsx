// import React, { useEffect, useState } from "react";
// import "./live-monitor-graphs-layout.css";
// import { GRAPH_TYPE } from "@/app/dashboards/dashboardCommon/graph-card";
// import { gridcontainLabel } from "@/constants/constant";
// import GraphCardCommon from "./live-graph-card-common";
// // import { gridcontainLabel } from "../../../../utilities/constants";
// // import { GRAPH_TYPE } from "../../../common/graph-card/graph-card";
// // import GraphCardCommon from "../../../performance-bot/ui-project-dashboard/ui-project-dashboard-constant/ui-proect-dashboard-graph/graph-card-common/graph-card-common";
// // import LiveMonitorGraphsModal from "./live-monitor-graphs-modal/live-monitor-graphs-modal";

// interface GraphData {
//     categories?: string[];
//     series?: any[];
//     width?: number;
//     yAxis?: any;
// }

// interface LiveMonitorGraphsLayoutProps {
//     hitsPerSecondOverTime?: GraphData;
//     passVSFail?: GraphData;
//     errorPerSecond?: GraphData;
//     transactionPerSecond?: GraphData;
//     serverVsNetworkAnalysis?: GraphData;
//     averageTransactionResponseTime?: GraphData;
//     hitsPerSecSpinner?: boolean;
//     passFailSpinner?: boolean;
//     errorsSpinner?: boolean;
//     transactionSpinner?: boolean;
//     serverVsNetworkSpinner?: boolean;
//     averageTransactionSpinner?: boolean;
// }

// type GraphKey = "hitsPerSecondOverTime" | "passVSFail" | "errorPerSecond" | "transactionPerSecond" | "serverVsNetworkAnalysis" | "averageTransactionResponseTime";

// interface GraphConfig {
//     data: GraphData | undefined;
//     title: string;
//     spinner: boolean | undefined;
//     gridRight: number;
// }

// const LiveMonitorGraphsLayout = (props: LiveMonitorGraphsLayoutProps) => {
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [selectedGraph, setSelectedGraph] = useState<GraphKey | null>(null);

//     useEffect(() => {
//         if (isModalOpen) {
//             setTimeout(() => {
//                 window.dispatchEvent(new Event("resize"));
//             }, 300);
//         }
//     }, [isModalOpen]);

//     const openModal = (graphKey: GraphKey) => {
//         setSelectedGraph(graphKey);
//         setIsModalOpen(true);
//     };

//     const closeModal = () => {
//         setIsModalOpen(false);
//         setSelectedGraph(null);
//     };

//     const graphs: Record<GraphKey, GraphConfig> = {
//         hitsPerSecondOverTime: { data: props?.hitsPerSecondOverTime, title: "Hits And Bytes Per Second Over Time", spinner: props?.hitsPerSecSpinner, gridRight: 100 },
//         passVSFail: { data: props?.passVSFail, title: "Pass Vs Fail", spinner: props?.passFailSpinner, gridRight: 10 },
//         errorPerSecond: { data: props?.errorPerSecond, title: "Server/Network Analysis", spinner: props?.errorsSpinner, gridRight: 10 },
//         transactionPerSecond: { data: props?.transactionPerSecond, title: "Transaction per second", spinner: props?.transactionSpinner, gridRight: 10 },
//         serverVsNetworkAnalysis: { data: props?.serverVsNetworkAnalysis, title: "Errors per second", spinner: props?.serverVsNetworkSpinner, gridRight: 10 },
//         averageTransactionResponseTime: { data: props?.averageTransactionResponseTime, title: "Average Transaction Response Time", spinner: props?.averageTransactionSpinner, gridRight: 10 },
//     };



//     const getGraphConfig = (graphKey: GraphKey) => {
//         const graph = graphs[graphKey];
//         return {
//             showLegends: "true",
//             GraphTitle: graph.title,
//             type: GRAPH_TYPE.LINE,
//             spinning: graph.spinner,
//             categories: graph.data?.categories,
//             series: graph.data?.series,
//             width: graph.data?.width,
//             yAxis: graph.data?.yAxis,
//             gridTop: 31,
//             gridLeft: 70,
//             gridRight: graph.gridRight,
//             gridBottom: 60,
//             xAxisNameGap: 50,
//             gridcontainLabel: gridcontainLabel,
//         };
//     };

//     return (
//         <div className="live-monitor-graphs-layout-container">
//             <div className="live-monitor-graphs-layout-content">
//                 <div className="live-monitor-graphs-layout-card" onClick={() => openModal("hitsPerSecondOverTime")}>
//                     <div className="normal-view-graph-ineteractive">
//                         <GraphCardCommon {...getGraphConfig("hitsPerSecondOverTime")} />
                       
//                     </div>
//                 </div>
//                 <div className="live-monitor-graphs-layout-card" onClick={() => openModal("passVSFail")}>
//                     <div className="normal-view-graph-ineteractive">
//                         <GraphCardCommon {...getGraphConfig("passVSFail")} />
//                         </div>
//                 </div>
//                 <div className="live-monitor-graphs-layout-card" onClick={() => openModal("serverVsNetworkAnalysis")}>
//                     <div className="normal-view-graph-ineteractive">
//                         <GraphCardCommon {...getGraphConfig("serverVsNetworkAnalysis")} />
//                         </div>
//                 </div>
//             </div>
//             <div className="live-monitor-graphs-layout-content">
//                 <div className="live-monitor-graphs-layout-card" onClick={() => openModal("transactionPerSecond")}>
//                     <div className="normal-view-graph-ineteractive">
//                         <GraphCardCommon {...getGraphConfig("transactionPerSecond")} />
//                         </div>
//                 </div>
//                 <div className="live-monitor-graphs-layout-card" onClick={() => openModal("errorPerSecond")}>
//                     <div className="normal-view-graph-ineteractive">
//                         <GraphCardCommon {...getGraphConfig("errorPerSecond")} />
//                         </div>
//                 </div>
//                 <div className="live-monitor-graphs-layout-card" onClick={() => openModal("averageTransactionResponseTime")}>
//                     <div className="normal-view-graph-ineteractive">
//                         <GraphCardCommon {...getGraphConfig("averageTransactionResponseTime")} />
//                         </div>
//                 </div>
//             </div>

//             {/* {isModalOpen && selectedGraph && (
//                 <LiveMonitorGraphsModal
//                     open={isModalOpen}
//                     onClose={closeModal}
//                     graphs={Object.keys(graphs).map((key) => getGraphConfig(key as GraphKey))}
//                     initialIndex={Object.keys(graphs).indexOf(selectedGraph)}
//                 />
//             )} */}
//         </div>
//     );
// };

// // export default LiveMonitorGraphsLayout;
// "use client";

// import React, { useEffect, useState } from "react";
// // import "./live-monitor-graphs-layout.css";
// import { GRAPH_TYPE } from "@/app/dashboards/dashboardCommon/graph-card";
// import GraphCardCommon from "./live-graph-card-common";
// // import { GraphData } from "./common-types";
// interface GraphData {
//   categories?: string[];
//   series?: any[];
//   width?: number[] ; // ✅ correct
//   yAxis?: any;
// }
// interface Props {
//   hitsPerSecondOverTime?: GraphData;
//   passVSFail?: GraphData;
//   errorPerSecond?: GraphData;
//   transactionPerSecond?: GraphData;
//   serverVsNetworkAnalysis?: GraphData;
//   averageTransactionResponseTime?: GraphData;

//   hitsPerSecSpinner?: boolean;
//   passFailSpinner?: boolean;
//   errorsSpinner?: boolean;
//   transactionSpinner?: boolean;
//   serverVsNetworkSpinner?: boolean;
//   averageTransactionSpinner?: boolean;
// }

// type GraphKey =
//   | "hitsPerSecondOverTime"
//   | "passVSFail"
//   | "errorPerSecond"
//   | "transactionPerSecond"
//   | "serverVsNetworkAnalysis"
//   | "averageTransactionResponseTime";

// export default function LiveMonitorGraphsLayout(props: Props) {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedGraph, setSelectedGraph] = useState<GraphKey | null>(null);

//   useEffect(() => {
//     if (isModalOpen) {
//       setTimeout(() => window.dispatchEvent(new Event("resize")), 300);
//     }
//   }, [isModalOpen]);

//   const openModal = (key: GraphKey) => {
//     setSelectedGraph(key);
//     setIsModalOpen(true);
//   };

//   const graphs = {
//     hitsPerSecondOverTime: {
//       data: props.hitsPerSecondOverTime,
//       title: "Hits Per Second",
//       spinner: props.hitsPerSecSpinner,
//     },
//     passVSFail: {
//       data: props.passVSFail,
//       title: "Pass vs Fail",
//       spinner: props.passFailSpinner,
//     },
//     errorPerSecond: {
//       data: props.errorPerSecond,
//       title: "Errors Per Second",
//       spinner: props.errorsSpinner,
//     },
//     transactionPerSecond: {
//       data: props.transactionPerSecond,
//       title: "Transaction Per Second",
//       spinner: props.transactionSpinner,
//     },
//     serverVsNetworkAnalysis: {
//       data: props.serverVsNetworkAnalysis,
//       title: "Server vs Network",
//       spinner: props.serverVsNetworkSpinner,
//     },
//     averageTransactionResponseTime: {
//       data: props.averageTransactionResponseTime,
//       title: "Avg Response Time",
//       spinner: props.averageTransactionSpinner,
//     },
//   };

//   const getGraphProps = (key: GraphKey) => {
//     const g = graphs[key];

//     return {
//       title: g.title,
//       type: GRAPH_TYPE.LINE,
//       spinning: g.spinner,
//       categories: g.data?.categories,
//       series: g.data?.series,
//       yAxis: g.data?.yAxis,

//       // SaaS layout tuning
//       gridTop: 40,
//       gridLeft: 60,
//       gridRight: 30,
//       gridBottom: 60,
//       gridContainLabel: true,
//       xAxisNameGap: 40,
//       showLegends: true,
//     };
//   };

//   return (
//     <div className="live-monitor-graphs-layout-container">

//       {(Object.keys(graphs) as GraphKey[]).map((key) => (
//         <div
//           key={key}
//           className="live-monitor-graphs-layout-card"
//           onClick={() => openModal(key)}
//         >
//           <GraphCardCommon {...getGraphProps(key)} />
//         </div>
//       ))}

//     </div>
//   );
// }

// "use client";

// import React, { useEffect, useState } from "react";
// import { GRAPH_TYPE } from "@/app/dashboards/dashboardCommon/graph-card";
// import GraphCardCommon from "./live-graph-card-common";
// import "./live-graph-card.css";

// interface GraphData {
//   categories?: string[];
//   series?: any[];
//   width?: number[];
//   yAxis?: any;
// }

// type GraphKey =
//   | "hitsPerSecondOverTime"
//   | "passVSFail"
//   | "errorPerSecond"
//   | "transactionPerSecond"
//   | "serverVsNetworkAnalysis"
//   | "averageTransactionResponseTime";

// interface Props {
//   hitsPerSecondOverTime?: GraphData;
//   passVSFail?: GraphData;
//   errorPerSecond?: GraphData;
//   transactionPerSecond?: GraphData;
//   serverVsNetworkAnalysis?: GraphData;
//   averageTransactionResponseTime?: GraphData;

//   // 🔥 APIs trigger
//   loadGraphData: (keys: GraphKey[]) => void;
// }

// export default function LiveMonitorGraphsLayout(props: Props) {
//   const [selectedGraphs, setSelectedGraphs] = useState<GraphKey[]>([
//     "hitsPerSecondOverTime",
//   ]);

//   const graphs = {
//     hitsPerSecondOverTime: {
//       data: props.hitsPerSecondOverTime,
//       title: "Hits Per Second",
//     },
//     passVSFail: {
//       data: props.passVSFail,
//       title: "Pass vs Fail",
//     },
//     errorPerSecond: {
//       data: props.errorPerSecond,
//       title: "Errors Per Second",
//     },
//     transactionPerSecond: {
//       data: props.transactionPerSecond,
//       title: "Transaction Per Second",
//     },
//     serverVsNetworkAnalysis: {
//       data: props.serverVsNetworkAnalysis,
//       title: "Server vs Network",
//     },
//     averageTransactionResponseTime: {
//       data: props.averageTransactionResponseTime,
//       title: "Avg Response Time",
//     },
//   };

//   // 🔥 toggle select
//   const toggleGraph = (key: GraphKey) => {
//     setSelectedGraphs((prev) =>
//       prev.includes(key)
//         ? prev.filter((k) => k !== key)
//         : [...prev, key]
//     );
//   };

//   // 🔥 call APIs based on selection
//   useEffect(() => {
//     props.loadGraphData(selectedGraphs);
//   }, [selectedGraphs]);

//   const getGraphProps = (key: GraphKey) => {
//     const g = graphs[key];

//     return {
//       GraphTitle: g.title,
//       type: GRAPH_TYPE.LINE,
//       categories: g.data?.categories,
//       series: g.data?.series,
//       yAxis: g.data?.yAxis,
//       gridTop: 40,
//       gridLeft: 60,
//       gridRight: 30,
//       gridBottom: 60,
//       gridContainLabel: true,
//       xAxisNameGap: 40,
//       showLegends: true,
//     };
//   };

//   return (
//     <div>

//       {/* 🔥 SELECTOR */}
//       <div className="graph-selector">
//         {(Object.keys(graphs) as GraphKey[]).map((key) => (
//           <label key={key} className="graph-option">
//   <input
//     type="checkbox"
//     checked={selectedGraphs.includes(key)}
//     onChange={() => toggleGraph(key)}
//   />
//   <span>{graphs[key].title}</span>
// </label>
//         ))}
//       </div>

//       {/* 🔥 GRAPH VIEW */}
//       <div className="live-monitor-graphs-layout-container">
//         {selectedGraphs.map((key) => (
//           <div key={key} className="live-monitor-graphs-layout-card">
//             <GraphCardCommon {...getGraphProps(key)} />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// "use client";

// import React, { useEffect, useState } from "react";
// import { GRAPH_TYPE } from "@/app/dashboards/dashboardCommon/graph-card";
// import GraphCardCommon from "./live-graph-card-common";
// import "./live-graph-card.css";

// interface GraphData {
//   categories?: string[];
//   series?: any[];
//   width?: number[];
//   yAxis?: any;
// }

// type GraphKey =
//   | "hitsPerSecondOverTime"
//   | "passVSFail"
//   | "errorPerSecond"
//   | "transactionPerSecond"
//   | "serverVsNetworkAnalysis"
//   | "averageTransactionResponseTime";

// interface Props {
//   hitsPerSecondOverTime?: GraphData;
//   passVSFail?: GraphData;
//   errorPerSecond?: GraphData;
//   transactionPerSecond?: GraphData;
//   serverVsNetworkAnalysis?: GraphData;
//   averageTransactionResponseTime?: GraphData;

//   loadGraphData: (keys: GraphKey[]) => void;
// }

// export default function LiveMonitorGraphsLayout(props: Props) {
//   const [selectedGraphs, setSelectedGraphs] = useState<GraphKey[]>([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const graphs = {
//     hitsPerSecondOverTime: {
//       data: props.hitsPerSecondOverTime,
//       title: "Hits Per Second",
//     },
//     passVSFail: {
//       data: props.passVSFail,
//       title: "Pass vs Fail",
//     },
//     errorPerSecond: {
//       data: props.errorPerSecond,
//       title: "Errors Per Second",
//     },
//     transactionPerSecond: {
//       data: props.transactionPerSecond,
//       title: "Transaction Per Second",
//     },
//     serverVsNetworkAnalysis: {
//       data: props.serverVsNetworkAnalysis,
//       title: "Server vs Network",
//     },
//     averageTransactionResponseTime: {
//       data: props.averageTransactionResponseTime,
//       title: "Avg Response Time",
//     },
//   };

//   // ✅ checkbox toggle
//   const toggleGraph = (key: GraphKey) => {
//     setSelectedGraphs((prev) =>
//       prev.includes(key)
//         ? prev.filter((k) => k !== key)
//         : [...prev, key]
//     );
//   };

//   // 🔥 whenever selection changes → open modal + load data
//   useEffect(() => {
//     if (selectedGraphs.length > 0) {
//       props.loadGraphData(selectedGraphs);
//       setIsModalOpen(true);
//     }
//   }, [selectedGraphs]);

//   const getGraphProps = (key: GraphKey) => {
//     const g = graphs[key];

//     return {
//       GraphTitle: g.title,
//       type: GRAPH_TYPE.LINE,
//       categories: g.data?.categories,
//       series: g.data?.series,
//       yAxis: g.data?.yAxis,
//       gridTop: 40,
//       gridLeft: 60,
//       gridRight: 30,
//       gridBottom: 60,
//       gridContainLabel: true,
//       xAxisNameGap: 40,
//       showLegends: true,
//     };
//   };

//   return (
//     <div>
//       {/* 🔥 SELECTOR */}
//       <div className="graph-selector">
//         {(Object.keys(graphs) as GraphKey[]).map((key) => (
//           <label key={key} className="graph-option">
//             <input
//               type="checkbox"
//               checked={selectedGraphs.includes(key)}
//               onChange={() => toggleGraph(key)}
//             />
//             <span>{graphs[key].title}</span>
//           </label>
//         ))}
//       </div>

//       {/* 🔥 MODAL */}
//       {isModalOpen && (
//         <div className="graph-modal-overlay">
//           <div className="graph-modal">

//             {/* HEADER */}
//             <div className="graph-modal-header">
//               <h2>Selected Graphs</h2>
//               <button onClick={() => setIsModalOpen(false)}>✖</button>
//             </div>

//             {/* BODY */}
//             <div className="graph-modal-body">
//               {selectedGraphs.map((key) => (
//                 <div key={key} className="graph-modal-card">
//                   <GraphCardCommon {...getGraphProps(key)} />
//                 </div>
//               ))}
//             </div>

//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import { GRAPH_TYPE } from "@/app/dashboards/dashboardCommon/graph-card";
import GraphCardCommon from "./live-graph-card-common";
import { Modal } from "antd";
import "antd/dist/reset.css";
import "./live-graph-card.css";
import BottomSheet from "../bottom-modal-sheet/bottom-sheet";

interface GraphData {
  categories?: string[];
  series?: any[];
  width?: number[];
  yAxis?: any;
}

type GraphKey =
  | "hitsPerSecondOverTime"
  | "passVSFail"
  | "errorPerSecond"
  | "transactionPerSecond"
  | "serverVsNetworkAnalysis"
  | "averageTransactionResponseTime";

interface Props {
  hitsPerSecondOverTime?: GraphData;
  passVSFail?: GraphData;
  errorPerSecond?: GraphData;
  transactionPerSecond?: GraphData;
  serverVsNetworkAnalysis?: GraphData;
  averageTransactionResponseTime?: GraphData;

  loadGraphData: (keys: GraphKey[]) => void;
  setSelectedGraphsGlobal: (
  keys: string[]
) => void;
}

export default function LiveMonitorGraphsLayout(props: Props) {
  const [selectedGraphs, setSelectedGraphs] = useState<GraphKey[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openSheet, setOpenSheet] = useState(false);

  const graphs = {
    hitsPerSecondOverTime: {
      data: props.hitsPerSecondOverTime,
      title: "Hits Per Second",
    },
    passVSFail: {
      data: props.passVSFail,
      title: "Pass vs Fail",
    },
    errorPerSecond: {
      data: props.errorPerSecond,
      title: "Errors Per Second",
    },
    transactionPerSecond: {
      data: props.transactionPerSecond,
      title: "Transaction Per Second",
      customXAxisTimeRange: true,
    },
    serverVsNetworkAnalysis: {
      data: props.serverVsNetworkAnalysis,
      title: "Server vs Network",
      customXAxisTimeRange: true,
    },
    averageTransactionResponseTime: {
      data: props.averageTransactionResponseTime,
      title: "Avg Response Time",
      customXAxisTimeRange: true,
    },
  };

  // ✅ toggle checkbox
  // const toggleGraph = (key: GraphKey) => {
  //   setSelectedGraphs((prev) =>
  //     prev.includes(key)
  //       ? prev.filter((k) => k !== key)
  //       : [...prev, key]
  //   );
  // };
  const toggleGraph = (
  key: GraphKey
) => {

  setSelectedGraphs((prev) => {

    const updated =
      prev.includes(key)
        ? prev.filter(
            (k) => k !== key
          )
        : [...prev, key];

    props.setSelectedGraphsGlobal(
      updated
    );

    return updated;
  });
};

  // 🔥 load only selected graphs
  // useEffect(() => {
  //   if (selectedGraphs.length > 0) {
  //     props.loadGraphData(selectedGraphs);
  //     setIsModalOpen(true);
  //   }
  // }, [selectedGraphs]);

  const getGraphProps = (key: GraphKey) => {
    const g = graphs[key];

    return {
      GraphTitle: g.title,
      type: GRAPH_TYPE.LINE,
      categories: g.data?.categories,
      series: g.data?.series,
      yAxis: g.data?.yAxis,
      // some graph entries may not have customXAxisTimeRange in their type union
      customXAxisTimeRange: 'customXAxisTimeRange' in g ? (g as any).customXAxisTimeRange : undefined,
      gridTop: 40,
      gridLeft: 60,
      gridRight: 30,
      gridBottom: 60,
      gridContainLabel: true,
      xAxisNameGap: 40,
      showLegends: true,
    };
  };

  return (
    <div className="live-monitor-layouts-containers">
      {/* 🔥 SELECTOR */}
      {/* <div className="graph-selector">
        {(Object.keys(graphs) as GraphKey[]).map((key) => (
          <label key={key} className="graph-option">
            <input
              type="checkbox"
              checked={selectedGraphs.includes(key)}
              onChange={() => toggleGraph(key)}
            />
            <span>{graphs[key].title}</span>
          </label>
        ))}
      </div> */}
      <button onClick={() => setIsModalOpen(true)}>Open Graphs</button>
<Modal
  title="Select & View Graphs"
  open={isModalOpen}
  onCancel={() => setIsModalOpen(false)}
  footer={null}
  width="75%"
  centered
  className="graph-modal"
  destroyOnClose
>
  {/* 🔥 GRAPH SELECTOR INSIDE MODAL */}
  <div className="graph-selector">
    {(Object.keys(graphs) as GraphKey[]).map((key) => (
      <label key={key} className="graph-option">
        <input
          type="checkbox"
          checked={selectedGraphs.includes(key)}
          onChange={() => toggleGraph(key)}
        />
        <span>{graphs[key].title}</span>
      </label>
    ))}
  </div>

  {/* 🔥 GRAPH VIEW */}
  <div className="graph-modal-body">
    {selectedGraphs.length === 0 ? (
      <div className="empty-state">
        Select graphs to view
      </div>
    ) : (
      selectedGraphs.map((key) => (
        <div key={key} className="graph-modal-card">
          <GraphCardCommon {...getGraphProps(key)} />
        </div>
      ))
    )}
  </div>
</Modal>
      {/* 🔥 ANT MODAL */}
      {/* <Modal
        title="Selected Graphs"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        // style={{ bottom: 0, top: 0, padding: 0 }}
        width="70%"
        style={{ top: "50%" }}
        destroyOnClose
      >
        <div className="graph-modal-body">
          {selectedGraphs.map((key) => (
            <div key={key} className="graph-modal-card">
              <GraphCardCommon {...getGraphProps(key)} />
            </div>
          ))}
        </div>
      </Modal> */}
      {/* <BottomSheet open={openSheet} onClose={() => setOpenSheet(false)}>
  <div className="graph-grid">
    {selectedGraphs.map((key) => (
      <div key={key} className="graph-card">
        <GraphCardCommon {...getGraphProps(key)} />
      </div>
    ))}
  </div>
</BottomSheet> */}
    </div>
  );
}