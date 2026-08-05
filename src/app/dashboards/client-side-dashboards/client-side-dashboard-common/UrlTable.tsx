"use client";
import React, { useState } from "react";
import { Button, Drawer, InputNumber, Modal, Table, Tag } from "antd";
import DetailedPerformanceDrawer from "./performance-analytics/DetailedPerformanceDrawer";

interface Props {
  pageURLData: any[];
  uiStormData: any[];
  selectedMetrics: any;
  setSelectedMetrics: (value: any) => void;
  sla: any;
  setSla: any;
}

const UrlTable = ({
  pageURLData,
  uiStormData,
  selectedMetrics,
  setSelectedMetrics,
   sla,
  setSla,
}: Props) => {

    const [drawerOpen,setDrawerOpen] =
  useState(false);
const [slaModalOpen, setSlaModalOpen] =
  useState(false);
  const columns = [
    // {
    //   title: "Page URL",
    //   dataIndex: "pageUrl",
    //   key: "pageUrl",
    //   ellipsis: true,
    //   width: "70%",
    // },
    {
 title:"URL",
 dataIndex:"pageUrl",
 width:"50%"
},
{
 title:"Load Time",
 render: (_: any, record: any) => {

 const report=
 uiStormData.find(
 item=>
 item.pageUrl===
 record.pageUrl
 );

 return (
 report?.playwrightFullPageLoadTime ||
 "-"
 );

}
},
{
 title:"Performance",
 render: (_: any, record: any) => {

 const report=
 uiStormData.find(
 item=>
 item.pageUrl===
 record.pageUrl
 );

 return (
 Math.round(
  (report?.performanceScore||0)
  *100
 )
 +"%"
 );

}
},
    {
      title: "Status",
      key: "status",
      render: (_: any, record: any) => {

        const report = uiStormData.find(
          (item) =>
            item.pageUrl === record.pageUrl
        );

        const status = report?.status;

        return (
          <Tag
            color={
              status === "PASS"
                ? "green"
                : "red"
            }
          >
            {status || "PENDING"}
          </Tag>
        );
      },
    },
  ];

  return (
    <div className="glass-card url-table-card">

      <div className="section-title">
       <span> Crawled URLs</span>

         <Button
    type="primary"
    onClick={() =>
      setSlaModalOpen(true)
    }
  >
    Configure SLA
  </Button>
      </div>
     

      <Table
        rowKey="id"
        columns={columns}
        dataSource={pageURLData}
        pagination={{
          pageSize: 5,
        }}
        onRow={(record) => ({
          onClick: () => {
            const report =
              uiStormData.find(
                (item) =>
                  item.pageUrl ===
                  record.pageUrl
              );

            if (report) {
              setSelectedMetrics(report);
              
            }
            setDrawerOpen(true);

          },
        })}
      />
      <Drawer
  open={drawerOpen}
  onClose={() =>
    setDrawerOpen(false)
  }
  width={"95%"}
  placement="right"
  className="analytics-drawer"
>
  <DetailedPerformanceDrawer
    selectedMetrics={
      selectedMetrics
    }
     sla={sla}
  />
</Drawer>
<Modal
  title="Configure SLA"
  open={slaModalOpen}
  onCancel={() =>
    setSlaModalOpen(false)
  }
  footer={null}
>
  <div className="sla-grid">

    <label>FCP (ms)</label>
    <InputNumber
      value={sla.fcp}
      onChange={(v) =>
        setSla({
          ...sla,
          fcp: Number(v),
        })
      }
    />

    <label>LCP (ms)</label>
    <InputNumber
      value={sla.lcp}
      onChange={(v) =>
        setSla({
          ...sla,
          lcp: Number(v),
        })
      }
    />

    <label>CLS</label>
    <InputNumber
      step={0.01}
      value={sla.cls}
      onChange={(v) =>
        setSla({
          ...sla,
          cls: Number(v),
        })
      }
    />

    <label>TBT (ms)</label>
    <InputNumber
      value={sla.tbt}
      onChange={(v) =>
        setSla({
          ...sla,
          tbt: Number(v),
        })
      }
    />

    <label>SI (ms)</label>
    <InputNumber
      value={sla.si}
      onChange={(v) =>
        setSla({
          ...sla,
          si: Number(v),
        })
      }
    />

    <label>TTI (ms)</label>
    <InputNumber
      value={sla.tti}
      onChange={(v) =>
        setSla({
          ...sla,
          tti: Number(v),
        })
      }
    />

  </div>
</Modal>
    </div>
  );
};

export default UrlTable;