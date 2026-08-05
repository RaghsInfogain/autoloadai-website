// // import moment from "moment";
// import React from "react";

// // --- TYPES ---
// export type XAxisType =
//   | "Time"
//   | "Transaction"
//   | "Releases"
//   | "Response"
//   | "Pass"
//   | "Load"
//   | "Location";

// export const X_AXIS_TYPE: Record<string, XAxisType> = {
//   DATE: "Time",
//   TRANSACTION: "Transaction",
//   RELEASES: "Releases",
//   RESPONSE: "Response",
//   PASS: "Pass",
//   LOAD: "Load",
//   LOCATION: "Location",
// };

// export interface DataPoint {
//   x: any;
//   y: number;
// }

// export interface DataSet {
//   label: string;
//   data: DataPoint[];
//   yAxisID?: "A" | "B" | string;
// }

// export interface GraphResponse {
//   labels: string[];
//   dataSets: DataSet[];
// }

// // --- SAFE HELPERS ---
// const safeNumber = (val: any) => (Number.isFinite(val) ? val : Number(val) || 0);

// const getMin = (arr: number[]) =>
//   arr.length ? Number(Math.min(...arr).toFixed(2)) : 0;

// const getMax = (arr: number[]) =>
//   arr.length ? Number(Math.max(...arr).toFixed(2)) : 0;

// const getAverage = (len: number, sum: number) =>
//   len ? Number((sum / len).toFixed(2)) : 0;

// const getStandardDeviation = (arr: number[]) => {
//   if (!arr.length) return 0;
//   const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
//   const variance =
//     arr.map((x) => (x - mean) ** 2).reduce((a, b) => a + b, 0) /
//     arr.length;
//   return Number(Math.sqrt(variance).toFixed(2));
// };

// // --- COLORS ---
// const generateRandomColor = (): string => {
//   let color = "#";
//   for (let i = 0; i < 3; i++) {
//     color += ("0" + Math.floor(((1 + Math.random()) * 256) / 2).toString(16)).slice(-2);
//   }
//   return color;
// };

// const getColors = (idx: number): string => {
//   const colors = [
//     "#008FFB","#00E396","#FEB019","#FF4560","#775DD0",
//     "#3F51B5","#03A9F4","#4CAF50","#F9CE1D","#FF9800",
//     "#33B2DF","#546E7A","#D4526E","#13D8AA","#A5978B"
//   ];
//   return idx > colors.length - 1 ? generateRandomColor() : colors[idx];
// };

// // --- REMOVE DUPLICATE Y AXIS ---
// const removeDuplicateYAxis = (arr: any[]) => {
//   const seen = new Set();
//   return arr.filter((axis) => {
//     const key = axis.name + axis.position;
//     if (seen.has(key)) return false;
//     seen.add(key);
//     return true;
//   });
// };

// // --- MAIN GRAPH ---
// export const getGraphData = (
//   type: XAxisType,
//   response: GraphResponse,
//   title: string
// ) => {
//   let yAxis: any[] = [];
//   let table: any[] = [];
//   const categories = response.labels || [];
//   const width: number[] = [];

//   const series = response.dataSets.map((row, idx) => {
//     const color = getColors(idx);
//     const isOpposite = row.yAxisID === "B";

//     const data = row.data.map((p) => [p.x, safeNumber(p.y)]);

//     yAxis.push({
//       show: true,
//       type: "value",
//       name: isOpposite ? row.label : title,
//       position: isOpposite ? "right" : "left",
//       splitLine: { show: false },
//     });

//     width.push(isOpposite ? 2 : 1);

//     if (type !== X_AXIS_TYPE.TRANSACTION) {
//       let sum = 0;
//       const numericData = row.data.map((v) => {
//         const val = safeNumber(v.y);
//         sum += val;
//         return val;
//       });

//       table.push({
//         label: row.label,
//         min: getMin(numericData),
//         max: getMax(numericData),
//         avg: getAverage(numericData.length, sum),
//         std: getStandardDeviation(numericData),
//         color,
//         enable: true,
//       });
//     } else {
//       table = row.data.map((r) => ({
//         ...r,
//         y: safeNumber(r.y),
//       }));
//     }

//     return {
//       name: row.label,
//       type: "line",
//       data,
//       yAxisIndex: isOpposite ? 1 : 0,
//       lineStyle: { color },
//       symbolSize: 0,
//       smooth: true,
//     };
//   });

//   return {
//     table,
//     series,
//     categories,
//     yAxis: removeDuplicateYAxis(yAxis),
//     width,
//   };
// };

// // --- BASIC GRAPH ---
// export const getScenarioDesignBasicGraph = (
//   vu: number,
//   duration: number,
//   rampup: number,
//   delay: number
// ) => {
//   if (!vu || !duration) return { categories: [], series: [] };

//   const ramp = rampup || 1;
//   const del = delay || 0;
//   const totalTime = duration + ramp + del;

//   let categories: string[] = [];
//   let seriesData: any[] = [];
//   let step = 0;

//   for (let i = 0; i <= totalTime; i++) {
//     if (i > del && step < vu) step += vu / ramp;

//     const x = new Date(i * 1000).toISOString().substring(11, 19);
//     categories.push(x);
//     seriesData.push([x, Math.floor(step)]);
//   }

//   return {
//     categories,
//     series: [
//       {
//         name: "Basic",
//         type: "line",
//         data: seriesData,
//         lineStyle: { color: getColors(0) },
//         smooth: true,
//       },
//     ],
//     yAxis: [{ type: "value", name: "Basic" }],
//     width: [1],
//   };
// };

// // --- CLICK STRIKE ---
// export const onClickStrikeThrough = (
//   event: any,
//   val: string,
//   ref: any
// ) => {
//   const target = event.target as HTMLElement;
//   const instance =
//     ref?.current?.getEchartsInstance?.() ||
//     ref?.current?.echarts?.getInstanceByDom(ref.current.ele);

//   if (!instance) return;

//   if (target.style.textDecoration) {
//     target.style.textDecoration = "";
//     instance.dispatchAction({ type: "legendSelect", name: val });
//   } else {
//     target.style.textDecoration = "line-through";
//     instance.dispatchAction({ type: "legendUnSelect", name: val });
//   }
// };


import moment from "moment";
import React from "react";

/* ================= TYPES ================= */

type AnyObj = any;

/* ================= CONSTANTS ================= */

export const X_AXIS_TYPE = {
  DATE: "Time",
  TRANSACTION: "Transaction",
  RELEASES: "Releases",
  RESPONSE: "Response",
  PASS: "Pass",
  LOAD: "Load",
  LOCATION: "Location",
};

export const PERFORMANCE_REPORT_GRAPH = {
  HIT_PER_SEC_VS_VUSER: "Hit/Sec vs Vuser",
  HIT_PER_SEC_VS_AVERAGE_RESPONSE_TIME: `Hit/Sec vs Avg. Resp. Time`,
  TOTAL_TRANSACTION_PER_SECOND_VS_VUSER: `Total Transaction/Sec vs Vuser`,
  HIT_PER_SEC_VS_TOTAL_TRANSACTION: `Hit/Sec vs Total Transaction`,
  TOTAL_TRANSACTION_PER_SECOND_VS_AVERAGE_RESPONSE_TIME: `Total Transaction/Sec vs Avg. Resp. Time`,

  RESPONSE_TIME_VS_VUSER: "Response Time vs VUser",
  RESPONSE_TIME_BY_TRANSACTION: "Response Time By Transaction",
  RESPONSE_TIME_UNDER_LOAD: "Response Time Under Load",
  RESPONSE_TIME_BY_LOCATION: "Response Time By Location",
  RESPONSE_TIME_BY_LOCATION_VS_VUSER: "Response Time By Location vs VUser",

  TOTAL_ERROR_PER_SEC_VS_VUSER: `Total Error/Sec vs Vuser`,
  PASS_PERCENTAGE_VS_FAIL_PERCANTAGE_TRANSACTION: `Pass % vs Fail % (Transation)`,
  HIT_RATE_VS_ERROR: `Hit Rate vs Error`,
  FAIL_PERCENTAGE_ON_LOAD: `Fail % On Load`,
  TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE: `Total Error/Sec By Response Message`,
  TOTAL_ERROR_PER_SEC_VS_BY_RESPONSE_MESSAGE_WITH_LABEL: `Total Error/Sec By Response Message With Label`,
};

export const COMPARATIVE_ANALYSIS_GRAPH = {
  AVG_RESPONSE_TIME_BY_TRANSACTION: "Response Time By Transaction",
  NINTY_PER_RESPONSE_TIME_BY_TRANSACTION: "Ninty Per Response Time By Transaction",
  THROUGHPUT_ANALYSIS: "Throughput_Analysis",
  ERROR_ANALYSIS: "Error_Analysis",
};

/* ================= HELPERS ================= */

function removeDuplicateYAxis(yAxisArray: AnyObj[]) {
  const uniqueNames = new Set();
  const filteredYAxis = yAxisArray?.filter((axis: AnyObj) => {
    if (uniqueNames.has(axis.name)) {
      return false;
    } else {
      uniqueNames.add(axis.name);
      return true;
    }
  });
  return filteredYAxis;
}

export const getGraphDataWithoutTable = (type: AnyObj, response: AnyObj, title: string) => {
  let yAxis: AnyObj[] = [];
  let categories = response.labels;
  let width: number[] = [];

  let series = response.dataSets.map((row: AnyObj, idx: number) => {

    let ccRow = {
      name: row.label,
      type: 'line',
      data: row.data.map((point: AnyObj) => [point.x, point.y]),
      connectNulls: true,
      yAxisIndex: row?.label === "Bytes" ? 1 : (!row?.yAxisID || row.yAxisID === 'A') ? 0 : 1,
      lineStyle: {
        color: getColors(idx)
      },
      symbolSize: 0,
      smooth: true,
      emphasis: {
        focus: 'series'
      },
    };

    const yAxisId = row?.label === 'Bytes' ? 'Bytes' : row?.yAxisID;
    let isOpposite = yAxisId === "B" || yAxisId === 'Bytes';
    let ccLabel = isOpposite ? ccRow.name : title;

    yAxis.push({
      show: yAxis.length === 0 || isOpposite,
      type: 'value',
      name: ccLabel,
      splitLine: { show: false }
    });

    width.push(isOpposite ? 2 : 1);

    return ccRow;
  });

  return { series, categories, yAxis: removeDuplicateYAxis(yAxis), width };
};

export const getGraphData = (type: AnyObj, response: AnyObj, title: string) => {
  let yAxis: AnyObj[] = [];
  let table: AnyObj[] = [];
  let categories = response.labels;
  let width: number[] = [];

  let series = response.dataSets.map((row: AnyObj, idx: number) => {

    let ccRow = {
      name: row.label,
      type: 'line',
      data: row.data.map((point: AnyObj) => [point.x, point.y]),
      connectNulls: true,
      yAxisIndex: !row?.yAxisID || row.yAxisID === 'A' || (!row?.yAxisID && row?.label !== "Bytes") ? 0 : 1,
      lineStyle: {
        color: getColors(idx)
      },
      symbolSize: 0,
      smooth: true,
      emphasis: {
        focus: 'series'
      },
    };

    let isOpposite = (row.yAxisID === "B");
    let ccLabel = isOpposite ? ccRow.name : title;

    yAxis.push({
      show: yAxis.length === 0 || isOpposite,
      type: 'value',
      name: ccLabel,
      splitLine: { show: false }
    });

    width.push(isOpposite ? 2 : 1);

    if (type !== X_AXIS_TYPE.TRANSACTION)
      table.push(getGraphTableData(ccRow, idx));
    else {
      table = row.data.map((row: AnyObj) => ({ ...row, y: row.y?.toFixed(2) }));
    }

    return ccRow;
  });

  return { table, series, categories, yAxis: removeDuplicateYAxis(yAxis), width };
};

const getGraphTableData = (row: AnyObj, idx: number) => {
  let sum = 0;

  const cc = row.data.map((value: any) => {
    sum = sum + value[1];
    return value[1];
  });

  return {
    label: <span style={{ color: row.color }}>{row.name}</span>,
    min: getMin(cc),
    max: getMax(cc),
    avg: getAverage(cc.length, sum),
    std: getStandardDeviation(cc),
    index: idx,
    color: row.lineStyle.color,
    enable: true,
    transaction: row.name,
  };
};

const getSeriesDataPoints = (array: AnyObj[], type: AnyObj) => {
  switch (type) {
    case X_AXIS_TYPE.DATE:
      return array?.map((row: AnyObj) => ({
        x: moment(row.x).utc().format("HH:mm:ss"),
        y: row.y,
      }));
    default:
      return array;
  }
};

const getMin = (array: number[]) => {
  const val = Math.min(...array);
  return val > 1 ? val.toFixed(2) : val > 0 ? val.toFixed(2) : val;
};

const getMax = (array: number[]) => {
  const val = Math.max(...array);
  return val > 1 ? val.toFixed(2) : val > 0 ? val.toFixed(2) : val;
};

const getAverage = (len: number, sum: number) => {
  const val = sum / len;
  return val > 1 ? val.toFixed(2) : val > 0 ? val.toFixed(2) : val;
};

const getStandardDeviation = (array: number[]) => {
  const n = array.length;
  const mean = array.reduce((a, b) => a + b) / n;

  const val = Math.sqrt(
    array.map((x) => Math.pow(x - mean, 2)).reduce((a, b) => a + b) / n
  );

  return val > 1 ? val.toFixed(2) : val > 0 ? val.toFixed(2) : val;
};

const getColors = (idx: number) => {
  let colors = [
    "#008FFB","#00E396","#FEB019","#FF4560","#775DD0","#3F51B5",
    "#03A9F4","#4CAF50","#F9CE1D","#FF9800","#33B2DF","#546E7A",
    "#D4526E","#13D8AA","#A5978B","#4ECDC4","#C7F464","#81D4FA",
    "#546E7A","#FD6A6A","#2B908F","#F9A3A4","#90EE7E","#FA4443",
    "#69D2E7","#449DD1","#F86624","#EA3546","#662E9B","#C5D86D",
    "#D7263D","#1B998B","#2E294E","#F46036","#E2C044","#662E9B",
    "#F86624","#F9C80E","#EA3546","#43BCCD","#5C4742","#A5978B",
    "#8D5B4C","#5A2A27","#C4BBAF","#A300D6","#7D02EB","#5653FE",
    "#2983FF","#00B1F2",
  ];

  return idx > colors.length - 1 ? generateRandomColor() : colors[idx];
};

const generateRandomColor = () => {
  let color = "#";
  for (let i = 0; i < 3; i++) {
    color += (
      "0" + Math.floor(((1 + Math.random()) * Math.pow(16, 2)) / 2).toString(16)
    ).slice(-2);
  }
  return color;
};

export const getGraphDataScratch = (
  type: any,
  response: any,
  title: string,
  onClickScratch: any,
  graphType: any,
) => {
  let yAxis: any[] = [];
  let table: any[] = [];
  let categories = response.labels;
  // let categories: any[] = [];
// if (type === X_AXIS_TYPE.TRANSACTION || type === X_AXIS_TYPE.LOCATION) {
//   categories = response.dataSets?.[0]?.data.map((d: any) => d.x);
// } else {
//   categories = response.labels;
// }
  let width: number[] = [];

  let series = response.dataSets.map((row: any, idx: number) => {
    //   let isCategoryAxis =
    // type === X_AXIS_TYPE.TRANSACTION || type === X_AXIS_TYPE.LOCATION;
    let ccRow = {
      name: row.label,
      type: 'line',
      data: row.data.map((point: any) => [point.x, point.y]),
      // data: isCategoryAxis
      // ? row.data.map((point: any) => point.y)   // ✅ category axis
      // : row.data.map((point: any) => [point.x, point.y]), // ✅ बाकी सब
      connectNulls: true,
      yAxisIndex: !row?.yAxisID ? 0 : row.yAxisID === 'A' ? 0 : 1,
      lineStyle: {
        color: getColors(idx)
      },
      symbolSize: 0.1,
      smooth: true,
      emphasis: {
        focus: 'series'
      },
    }

    let isOpposite = row.yAxisID === "B";
    let ccLabel = isOpposite ? ccRow.name : title;

    yAxis.push(
      { show: yAxis.length === 0 || isOpposite, type: 'value', name: ccLabel, splitLine: { show: false } }
    )

    width.push(isOpposite ? 2 : 1);

    if (type !== X_AXIS_TYPE.TRANSACTION)
      table.push(
        getGraphTableDataScratch(ccRow, idx, onClickScratch)
      );
    else {
      table = row.data.map((irow: any) => ({ ...irow, y: irow.y?.toFixed(2) }));
    }

    return ccRow;
  });

  return { table, series, categories, yAxis: removeDuplicateYAxis(yAxis), width };
};

const getGraphTableDataScratch = (row: any, idx: number, onClickScratch: any) => {
  let sum = 0;

  const cc = row.data.map((value: any) => {
    sum = sum + value[1];
    return value[1];
  });

  return {
    label: (
      <span
        onClick={(e) => onClickScratch(e, row.name)}
        style={{ color: row.lineStyle.color }}
      >
        {row.name}{" "}
      </span>
    ),
    min: getMin(cc),
    max: getMax(cc),
    avg: getAverage(cc.length, sum),
    std: getStandardDeviation(cc),
    index: idx,
    color: row.color,
    enable: true,
    transaction: row.name,
  };
};

export const onClickStrikeThrough = (event: any, val: string, ref: any) => {
  if (event.target.style.textDecoration) {
    event.target.style.removeProperty("text-decoration");

    const id = ref?.current?.ele?.getAttribute('_echarts_instance_');

    if (id) {
      ref.current.echarts.getInstanceById(id).dispatchAction({
        type: "legendToggleSelect",
        name: val
      });
    }

  } else {
    event.target.style.setProperty("text-decoration", "line-through");

    const id = ref?.current?.ele?.getAttribute('_echarts_instance_');

    if (id) {
      ref.current.echarts.getInstanceById(id).dispatchAction({
        type: "legendToggleSelect",
        name: val
      });
    }
  }
};

// export const getScenarioDesignBasicGraph = (
//   vu: any,
//   duration: any,
//   rampup: any,
//   delay: any
// ) => {

//   if (!vu || !duration) {
//     return { categories: [], series: [{ name: "Basic", data: [] }] };
//   }

//   if (!rampup) {
//     rampup = 1;
//   }

//   if (!delay) {
//     delay = 0;
//   }

//   const _duration =
//     parseInt("" + duration) + parseInt(rampup) + parseInt(delay);

//   let categories: any[] = [];
//   let series: any[] = [];
//   let step = 0;

//   for (let i = 0; i <= _duration; i++) {
//     if (i > delay && step < vu) {
//       step = step + vu / rampup;
//     }

//     let x = moment(i * 1000)
//       .utc()
//       .format("HH:mm:ss");

//     categories.push(x);
//     series.push([x, step.toFixed(0)]);
//   }

//   const yAxis = [
//     { show: true, type: 'value', name: "Basic", splitLine: { show: false } }
//   ];

//   return {
//     categories: categories,
//     series: [{
//       name: "Basic",
//       type: 'line',
//       data: series,
//       connectNulls: true,
//       yAxisIndex: 0,
//       lineStyle: {
//         color: getColors(0)
//       },
//       symbolSize: 0,
//       smooth: true,
//       emphasis: {
//         focus: 'series'
//       }
//     }],
//     yAxis: removeDuplicateYAxis(yAxis),
//     width: [1]
//   };
// };

export const getScenarioDesignBasicGraph = (
  vu: any,
  duration: any,
  rampup: any,
  delay: any
) => {

  // ✅ FIXED: Early return with full structure
  if (!vu || !duration) {
    return {
      categories: [] as string[],
      series: [
        {
          name: "Basic",
          data: [] as any[]
        }
      ],
      yAxis: [] as any[],
      width: [] as number[]
    };
  }

  if (!rampup) {
    rampup = 1;
  }

  if (!delay) {
    delay = 0;
  }

  const _duration =
    parseInt("" + duration) + parseInt(rampup) + parseInt(delay);

  let categories: string[] = [];
  let series: any[] = [];
  let step = 0;

  for (let i = 0; i <= _duration; i++) {
    if (i > delay && step < vu) {
      step = step + vu / rampup;
    }

    let x = moment(i * 1000)
      .utc()
      .format("HH:mm:ss");

    categories.push(x);
    series.push([x, Number(step.toFixed(0))]); // ✅ number me convert
  }

  const yAxis = [
    { show: true, type: 'value', name: "Basic", splitLine: { show: false } }
  ];

  return {
    categories: categories,
    series: [
      {
        name: "Basic",
        type: 'line',
        data: series,
        connectNulls: true,
        yAxisIndex: 0,
        lineStyle: {
          color: getColors(0)
        },
        symbolSize: 0,
        smooth: true,
        emphasis: {
          focus: 'series'
        }
      }
    ],
    yAxis: removeDuplicateYAxis(yAxis),
    width: [1]
  };
};

// export const getScenarioDesignUniformStressGraph = (
//   vuser: any,
//   stepSize: any,
//   stepDur: any,
//   stepRampup: any,
//   holdTime: any,
//   stopTime: any,
//   stopSize: any
// ) => {

//   if (
//     !vuser ||
//     !stepSize ||
//     !stepDur ||
//     !stepRampup ||
//     !holdTime ||
//     !stopSize ||
//     !stopTime
//   ) {
//     return { categories: [], series: [{ name: "Basic", data: [] }] };
//   }

//   vuser = parseInt(vuser);
//   stepSize = parseInt(stepSize);
//   stepDur = parseInt(stepDur);
//   stepRampup = parseInt(stepRampup);
//   holdTime = parseInt(holdTime);
//   stopSize = parseInt(stopSize);
//   stopTime = parseInt(stopTime);

//   let time = 0;
//   let vusers = 0;
//   let categories: any[] = [];
//   let series: any[] = [];

//   const formatTime = (seconds: number) => {
//     const date = new Date(seconds * 1000);
//     return date.toISOString().substr(11, 8);
//   };

//   for (let i = 0; i < vuser / stepSize; i++) {
//     const rampupIncrementTime = stepRampup / stepSize;

//     for (let j = 0; j < stepSize; j++) {
//       categories.push(time);
//       series.push([formatTime(time), vusers]);
//       time += rampupIncrementTime;
//       vusers++;
//     }

//     for (let j = 0; j < stepDur; j++) {
//       categories.push(time);
//       series.push([formatTime(time), vusers]);
//       time++;
//     }
//   }

//   for (let i = 0; i < holdTime; i++) {
//     categories.push(time);
//     series.push([formatTime(time), vusers]);
//     time++;
//   }

//   const stopInterval = stopTime / (vuser / stopSize);

//   for (let i = 0; i < stopTime; i++) {
//     categories.push(time);
//     series.push([formatTime(time), vusers]);

//     if (i % stopInterval === 0 && vusers > 0) {
//       vusers -= stopSize;
//     }

//     time++;
//   }

//   if (vusers > 0) {
//     categories.push(time);
//     series.push([formatTime(time), 0]);
//   }

//   const xAxis = {
//     type: 'category',
//     data: categories,
//     axisLabel: {
//       formatter: function (value: string) {
//         return value === '00:00:00' ? '' : value;
//       }
//     }
//   };

//   const yAxis = [{
//     show: true,
//     type: 'value',
//     name: "VUsers",
//     splitLine: { show: false }
//   }];

//   return {
//     categories,
//     series: [{
//       name: "VUsers",
//       data: series,
//       type: "line",
//       connectNulls: true,
//       yAxisIndex: 0,
//       lineStyle: {
//         color: getColors(0)
//       },
//       symbolSize: 0,
//       smooth: true,
//       emphasis: {
//         focus: 'series'
//       }
//     }],
//     xAxis,
//     yAxis,
//     width: [1]
//   };
// };
export const getScenarioDesignUniformStressGraph = (
  vuser: any,
  stepSize: any,
  stepDur: any,
  stepRampup: any,
  holdTime: any,
  stopTime: any,
  stopSize: any
) => {

  if (
    !vuser ||
    !stepSize ||
    !stepDur ||
    !stepRampup ||
    !holdTime ||
    !stopSize ||
    !stopTime
  ) {
    // ✅ FIX: full structure return karo
    return {
      categories: [] as string[],
      series: [{ name: "VUsers", data: [] as any[] }],
      yAxis: [] as any[],
      width: [] as number[]
    };
  }

  vuser = parseInt(vuser);
  stepSize = parseInt(stepSize);
  stepDur = parseInt(stepDur);
  stepRampup = parseInt(stepRampup);
  holdTime = parseInt(holdTime);
  stopSize = parseInt(stopSize);
  stopTime = parseInt(stopTime);

  let time = 0;
  let vusers = 0;
  let categories: any[] = [];
  let series: any[] = [];

  const formatTime = (seconds: number) => {
    const date = new Date(seconds * 1000);
    return date.toISOString().substr(11, 8);
  };

  for (let i = 0; i < vuser / stepSize; i++) {
    const rampupIncrementTime = stepRampup / stepSize;

    for (let j = 0; j < stepSize; j++) {
      categories.push(time);
      series.push([formatTime(time), vusers]);
      time += rampupIncrementTime;
      vusers++;
    }

    for (let j = 0; j < stepDur; j++) {
      categories.push(time);
      series.push([formatTime(time), vusers]);
      time++;
    }
  }

  for (let i = 0; i < holdTime; i++) {
    categories.push(time);
    series.push([formatTime(time), vusers]);
    time++;
  }

  const stopInterval = stopTime / (vuser / stopSize);

  for (let i = 0; i < stopTime; i++) {
    categories.push(time);
    series.push([formatTime(time), vusers]);

    if (i % stopInterval === 0 && vusers > 0) {
      vusers -= stopSize;
    }

    time++;
  }

  if (vusers > 0) {
    categories.push(time);
    series.push([formatTime(time), 0]);
  }

  const xAxis = {
    type: 'category',
    data: categories,
    axisLabel: {
      formatter: function (value: string) {
        return value === '00:00:00' ? '' : value;
      }
    }
  };

  const yAxis = [{
    show: true,
    type: 'value',
    name: "VUsers",
    splitLine: { show: false }
  }];

  return {
    categories,
    series: [{
      name: "VUsers",
      data: series,
      type: "line",
      connectNulls: true,
      yAxisIndex: 0,
      lineStyle: {
        color: getColors(0)
      },
      symbolSize: 0,
      smooth: true,
      emphasis: {
        focus: 'series'
      }
    }],
    xAxis,
    yAxis,
    width: [1]
  };
};

export const GetScenarioDesignCustomGraph = (customDataSource: any[]) => {

  const calculateVuserData = (
    vuser: number,
    initialDelay: number,
    rampUp: number,
    duration: number,
    rampDown: number,
    maxTime: number
  ) => {

    const data = Array(maxTime).fill(0);

    for (let t = 1; t <= maxTime; t++) {
      let vuserCount = 0;

      if (t > initialDelay && t <= initialDelay + rampUp) {
        vuserCount = Math.floor(((t - initialDelay) * vuser) / rampUp);
      } else if (t > initialDelay + rampUp && t <= initialDelay + rampUp + duration) {
        vuserCount = vuser;
      } else if (t > initialDelay + rampUp + duration && t <= initialDelay + rampUp + duration + rampDown) {
        vuserCount = vuser - Math.floor(((t - (initialDelay + rampUp + duration)) * vuser) / rampDown);
        if (vuserCount < 0) vuserCount = 0;
      }

      data[t - 1] = vuserCount;
    }

    return data;
  };

  const updateGraphData = () => {

    const maxTime = customDataSource.reduce((acc: number, row: any) => {
      const initialDelay = parseInt(row.initialDelay) || 0;
      const rampUp = parseInt(row.rampUp) || 0;
      const duration = parseInt(row.totalDuration) || 0;
      const rampDown = parseInt(row.rampDown) || 0;

      return Math.max(acc, initialDelay + rampUp + duration + rampDown);
    }, 0);

    if (maxTime === 0) return { time: [], data: [] };

    let combinedData = Array(maxTime).fill(0);

    const time = Array.from({ length: maxTime }, (_, i) =>
      moment().startOf('day').seconds(i).format('HH:mm:ss')
    );

    customDataSource.forEach((row: any) => {
      const vuser = parseInt(row.vUsers) || 0;
      const initialDelay = parseInt(row.initialDelay) || 0;
      const rampUp = parseInt(row.rampUp) || 0;
      const duration = parseInt(row.totalDuration) || 0;
      const rampDown = parseInt(row.rampDown) || 0;

      const rowData = calculateVuserData(
        vuser,
        initialDelay,
        rampUp,
        duration,
        rampDown,
        maxTime
      );

      combinedData = combinedData.map((value, index) =>
        value + (rowData[index] || 0)
      );
    });

    return { time, data: combinedData };
  };

  const graphData = updateGraphData();

  const xAxis = {
    type: 'category',
    data: graphData.time,
    name: "E-Time",
    axisLabel: {
      formatter: function (value: string) {
        return value === '00:00:00' ? '' : value;
      }
    }
  };

  const yAxis = [{
    show: true,
    type: 'value',
    name: "VUsers",
    splitLine: { show: false }
  }];

  const formattedSeriesData = graphData.data.map((value, index) => [
    graphData.time[index],
    value
  ]);

  return {
    categories: graphData?.time,
    series: [{
      name: "VUsers",
      data: formattedSeriesData,
      type: "line",
      connectNulls: true,
      yAxisIndex: 0,
      lineStyle: {
        color: getColors(0)
      },
      symbolSize: 0,
      smooth: true,
      emphasis: {
        focus: 'series'
      }
    }],
    xAxis,
    yAxis,
    width: [1]
  };
};