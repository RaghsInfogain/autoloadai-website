"use client";
import { Button, Card, Spin, Tooltip } from "antd";
import ReactECharts from "echarts-for-react";
import * as echarts from 'echarts';
// import EmptyCard from "../../empty-card/empty-card";
import moment from "moment";
// import { formatBytes, yaxisMilliSeconds } from "../../../utilities/constants";
import { useState, useEffect, useMemo } from "react";
import EmptyCard from "../empty-card/empty-card";
import { formatBytes, yaxisMilliSeconds } from "@/constants/constant";
import { ToolCase } from "lucide-react";

// ✅ Graph Types
export enum GRAPH_TYPE {
  LINE = "line",
  BAR = "bar",
  AREA = "area",
}

// ✅ Types for props
interface SeriesItem {
  name: string;
  data: [number | string, number][];
  type?: string;
  yAxisIndex?: number;
  markArea?: any;
  color?: string;
}

interface YAxisItem {
  name: string;
  type: string;
}

interface GraphCardProps {
  title?: string;
  className?: string;
  series: SeriesItem[];
  yAxis: YAxisItem[];
  type?: GRAPH_TYPE;
  spinning?: boolean;
  showLegends?: boolean;
  showToolBar?: boolean;
  graphId?: string;
  xAxisTitle?: string;
  customXAxisTimeRange?: boolean;
  yaxisDataByte?: boolean;
  yaxisMilliSeconds?: any;
  areaStack?: GRAPH_TYPE;
  markAreaSeries?: any;
  graphRef?: any;
  categories?: any[];
  width?: any |string | number; // 👈 Ye line add karo
  legendStyles?: React.CSSProperties; // 👈 Ye line add karo

  // grid optional props
  gridTop?: number;
  gridLeft?: number;
  gridRight?: number;
  gridBottom?: number;
  gridContainLabel?: boolean;
tooltipFormatter?: (params: any[]) => string;
  xAxisNameGap?: number;
}

export const GraphCard: React.FC<GraphCardProps> = (props) => {
  const [legendWidth, setLegendWidth] = useState<string>("40%");

const [showToolbox, setShowToolbox] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w >= 1600) setLegendWidth("60%");
      else if (w >= 1200) setLegendWidth("50%");
      else if (w >= 992) setLegendWidth("40%"); // Fixed: Added %
      else setLegendWidth("30%");
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ 2. Dynamic Time Range Formatter (From Code 2)
  // const range = max - min;
  const getTimeRangeFormatter = (seriesData: any) => {
    if (!Array.isArray(seriesData) || seriesData.length === 0) return (v: any) => '';

    const xValues = seriesData.map((d: any) => d[0]);
    let min = Math.min(...xValues);
    let max = Math.max(...xValues);
    if (min === max) max += 1;

    const range = max - min;
  const isEpochTime = min >= 0;
    return (val: any) => {
    //   const date = moment.unix(val).utc();
    //   if (range < 24 * 3600) return date.format("HH:mm:ss");
    //   if (range < 7 * 24 * 3600) return `${date.format("D MMM")}\n${date.format("HH:mm:ss")}`;
    //   return date.format("D MMM");
    // };
    //  if (isEpochTime) {
    //   const date = moment.unix(val).utc();

    //   if (range < 24 * 3600) {
    //     return date.format("HH:mm:ss");
    //   } else if (range < 7 * 24 * 3600) {
    //     return `${date.format("D MMM")}\n${date.format("HH:mm:ss")}`;
    //   } else if (range < 240 * 24 * 3600) {
    //     return date.format("D MMM");
    //   } else if (range < 365 * 24 * 3600) {
    //     return date.format("MMM YYYY");
    //   } else {
    //     return date.format("MMM YYYY");
    //   }
    // } else {
      val = val > 0 ? val/1000 : val; // Convert milliseconds to seconds for better readability
      const hours = Math.floor(val / 3600);
      const mins = Math.floor((val % 3600) / 60);
      const secs = val % 60;
      return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    // }
  };
  };

  // ✅ 3. Improved X-Axis Formatter
  const formatX = (val: any) => {
    if (props?.customXAxisTimeRange) {
      const formatter = getTimeRangeFormatter(props?.series?.[0]?.data);
      return formatter(val);
    }
    if (typeof val === "number") {
      return typeof val === "number" && props?.xAxisTitle !== "VUser" ? moment(val).utc().format("HH:mm:ss") : val;
    }
    else {
      const maxLength = 15; // Maximum length before truncation
      if (val.length > maxLength) {
        return val.slice(0, maxLength) + '...'; // Append ellipsis if label is too long
      } else {
        return val;
      }
    }
    // return typeof val === "string" && val.length > 15 ? val.slice(0, 15) + "..." : val;
  };

  // ✅ 4. Improved Y-Axis Formatter (With Index Logic)
  const formatY = (val: any, axisLabel: string, index: number) => {
    if (props.yaxisDataByte) return formatBytes(val, 1, "");
    
    // Sirf Axis 0 (Left) ke liye MilliSeconds check
    if (props.yaxisMilliSeconds === yaxisMilliSeconds && index === 0) {
      return (val / 1000).toFixed(1);
    }
    if (axisLabel === "Bytes") return formatBytes(val, 1, "");
    return val;
  };

  const stableId = useMemo(() => props.graphId || `graph_${Math.floor(Math.random() * 10000)}`, []);
  // ✅ 5. Final ECharts Option
  const option: any = {
    id: stableId,
    animation: true,
    animationDuration: 800,
    animationThreshold: 2000,
    
    // dataZoom: [
    //   { type: 'inside', start: 0, end: 100, throttle: 50 },
    //   { type: 'slider', show: true, height: 20, bottom: 10 }
    // ],

    toolbox: {
      show: props.showToolBar !== false,
      right: 10,
      top: 0,
      feature: {
        dataZoom: { yAxisIndex: 'none' },
        restore: {},
        saveAsImage: {},
        magicType: { type: ["line", "bar"] },
        dataView: {},
      }
    },

    legend: {
      show: props.showLegends ?? true,
      top: 0,
      left: 0,
      width: legendWidth,
      type: "scroll",
      textStyle: { color: '#8b949e', fontSize: 12 },
      data: props.series?.map((s: any) => s.name),
    },

    tooltip: {
  // Hum 'axis' hi rakhenge taaki mouse line ke thoda paas bhi ho toh tooltip dikhe
  trigger: "axis", 
  axisPointer: { 
    type: 'cross', // 'cross' se cursor line track karna asaan hota hai
    label: { show: false } 
  },
  backgroundColor: 'rgba(17, 25, 40, 0.95)',
  borderColor: '#3b82f6',
  borderWidth: 1,
  textStyle: { color: '#fff' },
  
  formatter: props.tooltipFormatter || function (params: any[]) {
    if (!params.length) return '';

    // 💡 TRICK: ECharts 'axis' trigger mein saare params bhejta hai.
    // Hum sirf us series ko pakdenge jo cursor ke sabse kareeb hai.
    // Agar aap single line data hi bhej rahe ho tab toh ye hamesha ek hi dikhayega.
    
    // Lekin agar multiple lines hain aur aapne sirf 'Active' line dikhani hai:
    // Hum 'item' trigger jaisa behavior lane ke liye params[0] ya specific logic use karenge.
    
    // Yahan hum sirf pehli matching series dikha rahe hain:
    const p = params[0]; 
    const rawValue = p.data[1] !== undefined ? p.data[1] : p.data;
    const formattedValue = typeof rawValue === 'number' ? rawValue.toFixed(6) : rawValue;

    return `
      <div style="padding: 4px;">
        <div style="margin-bottom: 5px; opacity: 0.7; font-size: 11px;">X: ${p.axisValue}</div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${p.color};"></span>
          <span style="font-weight: bold; color: ${p.color}">${p.seriesName}</span>
          <span style="color: var(--db-text-main); font-family: monospace;">${formattedValue}</span>
        </div>
      </div>
    `;
  },
},

    xAxis: {
      type: props.customXAxisTimeRange ? "time" : (props.xAxisTitle === "VUser" ? "value" : "category"),
      name: props.xAxisTitle || "Time",
      nameLocation: "center",
      nameGap: props.xAxisNameGap ?? 55,
      splitLine: { show: false },
      axisLabel: {
        color: '#8b949e',
        rotate: 45,
        formatter: (val: any) => (val !== 0 ? formatX(val) : ""),
      },
      min: props.xAxisTitle === "VUser" ? 0 : "dataMin",
    },

    yAxis: props.yAxis?.map((y: any, index: number) => ({
      ...y,
      nameLocation: "middle",
      nameGap: y.name === "Bytes" ? 70 : 30,
      splitLine: { show: false },
      axisLabel: {
        color: '#8b949e',
        formatter: (val: number) => formatY(val, y.name, index),
      },
      min: 0,
    })),

    series: props.series?.map((s: any) => ({
      ...s,
      type: props.type || 'line',
      smooth: true,
      symbol: 'none',
      // areaStyle: props.areaStack === 'line' ? { opacity: 0.1 } : undefined,
      areaStyle: props.areaStack === GRAPH_TYPE.AREA ? {
    // Creates the vertical fade from top to bottom
    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      {
        offset: 0,
        color: 'rgba(92, 225, 230, 0.4)' // Brighter teal/cyan matching your line at the top
      },
      {
        offset: 1,
        color: 'rgba(92, 225, 230, 0.01)' // Fades away completely near the X-axis
      }
    ])
  } : undefined,
      markArea: props.markAreaSeries?.markArea,
    })),
  };
  
  const grid: any = {};
  if (props.gridTop !== undefined) grid.top = props.gridTop;
  if (props.gridLeft !== undefined) grid.left = props.gridLeft;
  if (props.gridRight !== undefined) grid.right = props.gridRight;
  if (props.gridBottom !== undefined) grid.bottom = props.gridBottom;
  if (props.gridContainLabel !== undefined) grid.containLabel = props.gridContainLabel;

  if (Object.keys(grid).length) option.grid = grid;
  return (
    <Card title={props.title || null} className={props.className} bordered={false}  extra={
      props.title && 
     props.series?.length &&
    props.series[0]?.data?.length &&
    option.yAxis?.length ? (
      <Tooltip title="Show Tools">
        <Button
        style={{color:"var(--db-text-main)", background: 'var(--db-accent)'}}
          type="primary"
          onClick={() => setShowToolbox(prev => !prev)}
          icon={<ToolCase size={18} />}
        />
      </Tooltip>
    ) : null
  }>
      
      <div style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "absolute",
          top: "50%",
        }}>
        <Spin spinning={props.spinning || false} />
      </div>
      {/* <Button onClick={() => setShowToolbox(prev => !prev)}>
  <ToolCase size={20}/>
</Button> */}

      {props.series?.length &&
      props.series[0]?.data?.length &&
      option.yAxis?.length ? (
        <ReactECharts
         key={props.graphId} 
          ref={props.graphRef}
          option={option}
          notMerge={false}
          lazyUpdate={true}
          style={{ height: "100%", width: "100%" }}
        />
      ) : (
        <EmptyCard />
      )}
    </Card>
  );
};