// import React from "react";
// import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
// import { Button, Tooltip } from "antd";

// // ============================================================================
// // INTERFACES
// // ============================================================================

// /**
//  * Base column definition interface for Ant Design table
//  */

// export const uiBotLiveReportRunId: { runId: string | null } = {
//   runId: null, // ab ye string | null dono accept karega
// };
// export interface TableColumnConfig {
//   title?: string | React.ReactNode;
//   dataIndex?: string | string[];
//   key?: string;
//   width?: number;
//   ellipsis?: boolean;
//   children?: TableColumnConfig[];
//   onHeaderCell?: () => Record<string, any>;
//   render?: (text: any, record?: any, index?: number) => React.ReactNode;
//   className?: string;
// }

// /**
//  * Navigation column function parameters
//  */
// export interface UILivePageNavColumnsParams {
//   navExpanded: boolean;
//   setNavExpanded: (value: boolean) => void;
//   ueExpanded: boolean;
//   setUeExpanded: (value: boolean) => void;
//   statusExpanded: boolean;
//   setStatusExpanded: (value: boolean) => void;
//   expandedRowKeys: string[] | number[];
//   setExpandedRowKeys: (keys: (string | number)[]) => void;
//   dataSource: Array<{ key: string | number }>;
// }

// /**
//  * Performance test summary table data structure
//  */
// export interface PerformanceTestSummaryRow {
//   type?: string;
//   scriptName?: string;
//   vuser?: number;
//   startTime?: string;
//   endTime?: string;
//   testDuration?: string;
//   pass?: number;
//   fail?: number;
//   total?: number;
// }

// /**
//  * Performance summary table data structure
//  */
// export interface PerformanceSummaryRow {
//   transactioName?: string;
//   pageUrl?: string;
//   navigationTime?: string;
//   pageLoadTime?: string;
//   networkTime?: string;
//   dnsLookupTime?: string;
//   connectionTime?: string;
//   serverProcessing?: string;
//   responseTime?: string;
//   browserTime?: string;
//   domInteractiveTime?: string;
//   domCompleteTime?: string;
//   firstContentFulPaint?: string;
//   lastContentFulPaint?: string;
//   totalBlockingTime?: string;
//   cumulativeLayoutShift?: string;
//   speedIndex?: string;
//   performanceScore?: string;
//   pageLoad?: string;
//   elementLoad?: string;
//   userExperience?: string;
//   throughput?: string;
// }

// /**
//  * UI Live navigation data structure
//  */
// export interface UILivePageNavRow {
//   key: string | number;
//   transactionName?: string;
//   navigationApi?: string;
//   dnsLookupTime?: string;
//   connectionTime?: string;
//   totalConnectionTime?: string;
//   requestTime?: string;
//   serverProcessingTime?: string;
//   requestProcessingTime?: string;
//   domInteractiveTime?: string;
//   domContentLoadedTime?: string;
//   domCompleteTime?: string;
//   browserTime?: string;
//   lightHouse?: string;
//   performanceScore?: string;
//   firstContentFulPaint?: string;
//   lastContentFulPaint?: string;
//   totalBlockingTime?: string;
//   cumulativeLayoutShift?: string;
//   speedIndex?: string;
//   request?: string;
//   playwrightFullPageLoadTime?: string;
//   elementLoadTime?: string;
//   passCount?: number;
//   failCount?: number;
//   total?: number;
//   status?: string;
// }

// // ============================================================================
// // TABLE COLUMNS CONSTANTS
// // ============================================================================

// /**
//  * Performance Test Summary Report Table Columns
//  */
// export const PERFORMANCE_TEST_SUMMARY_REPORT_TABLE_COLUMN: TableColumnConfig[] = [
//     {
//         title: 'Type',
//         dataIndex: "type",
//         key: "type",
//         width:200
//       },

//       {
//         title:'Script Name',
//         dataIndex:'scriptName',
//         key:'scriptName',
//         width:250
//       },
//       {
//         title:'Vusers',
//         dataIndex:'vuser',
//         key:'vuser',
//         width:100
//       },
//       // {
//       //   title:'Testing Time',
//       //   dataIndex:'testingTime',
//       //   key:'testingTime',
//       //   children: [
//             {
//               title: <Tooltip title='Start Time'>ST</Tooltip>,
//               dataIndex: "startTime",
//               key: "startTime",
//               width: 100,
//               ellipsis: true,
//             },
//             {
//               title: <Tooltip title='End Time'>ET</Tooltip>,
//               dataIndex: "endTime",
//               key: "endTime",
//               width: 100,
//               ellipsis: true,
//             },
//             {
//               title: <Tooltip title='Test Duration'>TD</Tooltip>,
//               dataIndex: "testDuration",
//               key: "testDuration",
//               width: 100,
//               ellipsis: true,
//             },
//       //     ],
//       // },
//       // {
//       //   title:'Throughput',
//       //   dataIndex:'throughput',
//       //   key:'throughput',
//       //   children: [
            
//             {
//               title: <Tooltip title='Pass'>Pass</Tooltip>,
//               dataIndex: "pass",
//               key: "pass",
//               width: 100,
//               ellipsis: true,
//             },
//             {
//               title: 'Fail',
//               dataIndex: "fail",
//               key: "fail",
//               width: 100,
//               ellipsis: true,
//             },
//             {
//                 title: <Tooltip title='Total'>Total</Tooltip>,
//                 dataIndex: "total",
//                 key: "total",
//                 width: 100,
//                 ellipsis: true,
//               },
//       //     ],
//       // }
// ]

// /**
//  * Performance Summary Report Table Columns
//  */
// export const PERFORMANCE_SUMMARY_REPORT_TABLE_COLUMN: TableColumnConfig[] = [
   
//     {
//       title:"Transaction Name",
//       dataIndex:"transactioName",
//       key:"transactionName",
//       width:200
//     },{
//       title:"Page URL",
//       dataIndex:"pageUrl",
//       key:"pageUrl",
//       width:200
//     },
//     {
//       title:'Navigation Time',
//       dataIndex:'navigationTime',
//       key:'navigationTime',
//       onHeaderCell: () => ({ style: { backgroundColor: 'rgb(236, 184, 255)' } }),
//       children: [
//         {
//           className: "column-width",
//           title: <Tooltip title='Page Load Time'>PLT</Tooltip>,
//           dataIndex: "pageLoadTime",
//           key: "pageLoadTime",
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='Network Time'>NT</Tooltip>,
//           dataIndex: "networkTime",
//           key: "networkTime",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='DNS Lookup Time'>DLT</Tooltip>,
//           dataIndex: "dnsLookupTime",
//           key: "dnsLookupTime",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='Connection Time'>CT</Tooltip>,
//           dataIndex: "connectionTime",
//           key: "connectionTime",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='Server Processing'>SP</Tooltip>,
//           dataIndex: "serverProcessing",
//           key: "serverProcessing",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='Response Time'>RT</Tooltip>,
//           dataIndex: "responseTime",
//           key: "responseTime",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='Browser Time'>BT</Tooltip>,
//           dataIndex: "browserTime",
//           key: "browserTime",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='DOM Interactive Time'>DIT</Tooltip>,
//           dataIndex: "domInteractiveTime",
//           key: "domInteractiveTime",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='DOM Complete Time'>DCT</Tooltip>,
//           dataIndex: "domCompleteTime",
//           key: "domCompleteTime",
//           width: 100,
//           ellipsis: true,
//         },
//       ],
//     },
//     {
//       title:"User Experience",
//       dataIndex:'userExperience',
//       key:'userExperience',
//       onHeaderCell: () => ({ style: { backgroundColor: 'rgb(236 184 255)' } }),
//       children: [
       
//         {
//           title: <Tooltip title='First ContentFul Paint'>FCP</Tooltip>,
//           dataIndex: "firstContentFulPaint",
//           key: "firstContentFulPaint",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='Last ContentFul Paint'>LCP</Tooltip>,
//           dataIndex: "lastContentFulPaint",
//           key: "lastContentFulPaint",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='Total Blocking Time'>TBT</Tooltip>,
//           dataIndex: "totalBlockingTime",
//           key: "totalBlockingTime",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='Cumulative Layout Shift'>CLS</Tooltip>,
//           dataIndex: "cumulativeLayoutShift",
//           key: "cumulativeLayoutShift",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='Speed Index'>SI</Tooltip>,
//           dataIndex: "speedIndex",
//           key: "speedIndex",
//           width: 100,
//           ellipsis: true,
//         },
//         {
//           title: <Tooltip title='Performance Score'>PS</Tooltip>,
//           dataIndex: "performanceScore",
//           key: "performanceScore",
//           width: 100,
//           ellipsis: true,
//         },
//       ],

//     },
//     {
//       title:'Page Load',
//       dataIndex:'pageLoad',
//       key:'pageLoad',
//       width:100
//     },
//     {
//       title:'Element Load',
//       dataIndex:'elementLoad',
//       key:'elementLoad',
//       width:100
//     },
//     {
//       title:'Throughput',
//       dataIndex:'throughput',
//       key:'throughput',
//       children: [
          
//           {
//             title: <Tooltip title='Pass'>Pass</Tooltip>,
//             dataIndex: "pass",
//             key: "pass",
//             width: 100,
//             ellipsis: true,
//           },
//           {
//             title: 'Fail',
//             dataIndex: "fail",
//             key: "fail",
//             width: 100,
//             ellipsis: true,
//           },
//           {
//               title: <Tooltip title='Total'>Total</Tooltip>,
//               dataIndex: "total",
//               key: "total",
//               width: 100,
//               ellipsis: true,
//             },
//         ],
//     }
// ]

// /**
//  * UI Live Page Navigation Columns with Expandable Sections
//  * @param navExpanded - Whether navigation section is expanded
//  * @param setNavExpanded - Function to set navigation expansion state
//  * @param ueExpanded - Whether user experience section is expanded
//  * @param setUeExpanded - Function to set user experience expansion state
//  * @param statusExpanded - Whether status section is expanded
//  * @param setStatusExpanded - Function to set status expansion state
//  * @param expandedRowKeys - Array of expanded row keys
//  * @param setExpandedRowKeys - Function to set expanded row keys
//  * @param dataSource - Array of data source objects
//  * @returns Array of table column configurations
//  */
// // export const UI_LIVE_PAGE_NAV_COLUMNS = (params: UILivePageNavColumnsParams): TableColumnConfig[] => {
// //   const {
// //     navExpanded,
// //     setNavExpanded,
// //     ueExpanded,
// //     setUeExpanded,
// //     statusExpanded,
// //     setStatusExpanded,
// //     expandedRowKeys,
// //     setExpandedRowKeys,
// //     dataSource,
// //   } = params;

// //   return [
   
// //   {
// //     title: (
// //     <div style={{ display: 'flex', flexDirection: 'column' }}>
// //     <Button  style={{textAlign:"left", fontWeight:500}}
// //       size="small"
// //       type="text"
// //       onClick={() => {
// //         if (expandedRowKeys?.length === dataSource?.length) {
// //           setExpandedRowKeys([]);
// //         } else {
// //           setExpandedRowKeys(dataSource?.map(row => row.key));
// //         }
// //       }}
// //       icon={
// //         expandedRowKeys?.length === dataSource?.length ? (
// //           <MinusCircleOutlined />
// //         ) : (
// //           <PlusOutlined />
// //         )
// //       }
// //     >
// //       {expandedRowKeys?.length === dataSource?.length ? 'Collapse All' : 'Expand All'}
// //     </Button>
// //          <span>Transaction Name</span>
// //       </div>
// //     ),
// //     dataIndex: "transactionName",
// //     key: "transactionName",
// //     width:250,
// //     ellipsis:true
   
// //   },
  
// //   {
// //     title: 'Navigation API',
// //     dataIndex: "navigationApi",
// //     key: "navigationApi",
// //     width:200,
// //     onHeaderCell: () => ({ style: { backgroundColor: '#fff7e6' } }),
// //     children: [
// //       {
// //         className: "column-width",
// //         title: <div>
// //         <Tooltip title='DNS Lookup Time'>DNSLT</Tooltip>
// //         {/* Button to toggle column expansion inside the header */}
// //         <Button
// //           type="link"
// //           onClick={() => setNavExpanded(!navExpanded)}
// //           style={{ marginLeft: 10 }}
// //         >
// //           {navExpanded ? <MinusCircleOutlined/> : <Tooltip title='Expand'> <PlusOutlined /> </Tooltip>}
// //         </Button>
// //       </div>,
// //         // ,
// //         dataIndex: "dnsLookupTime",
// //         key: "dnsLookupTime",
// //         width: 150,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(255, 247, 230)", padding: "8px" }}>{text}</div>
// //       },
// //      ...(navExpanded ? [
// //       // {
// //       //   title: <Tooltip title='DNS Lookup Time'>DNS LT</Tooltip>,
// //       //   dataIndex: "dnsLookupTime",
// //       //   key: "dnsLookupTime",
// //       //   width: 100,
// //       //   ellipsis: true,
// //       //   render: (text) => <div style={{ backgroundColor: "rgb(255, 247, 230)", padding: "8px" }}>{text}</div>
// //       // },
// //       {
// //         title: <Tooltip title='Connection Time'>CT</Tooltip>,
// //         dataIndex: "connectionTime",
// //         key: "connectionTime",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(255, 247, 230)" ,padding: "8px" }}>{text}</div>
// //       },
// //       {
// //         title: <Tooltip title='Total Connection Time'>TCT</Tooltip>,
// //         dataIndex: "totalConnectionTime",
// //         key: "totalConnectionTime",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(255, 247, 230)", padding: "8px" }}>{text}</div>
// //       },
      
// //       {
// //         title: <Tooltip title='Request Time'>RT</Tooltip>,
// //         dataIndex: "requestTime",
// //         key: "requestTime",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(255, 247, 230)" ,padding: "8px"}}>{text}</div>
// //       },
// //       {
// //         title: <Tooltip title='Server Processing Time'>SPT</Tooltip>,
// //         dataIndex: "serverProcessingTime",
// //         key: "serverProcessingTime",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(255, 247, 230)" ,padding: "8px"}}>{text}</div>
// //       },

// //       {
// //         title: <Tooltip title='Request Processing Time'>RPT</Tooltip>,
// //         dataIndex: "requestProcessingTime",
// //         key: "requestProcessingTime",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(255, 247, 230)" ,padding: "8px"}}>{text}</div>
// //       },
// //       {
// //         title: <Tooltip title='DOM Interactive Time'>DIT</Tooltip>,
// //         dataIndex: "domInteractiveTime",
// //         key: "domInteractiveTime",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(255, 247, 230)",padding: "8px"}}>{text}</div>
// //       },

// //       {
// //         title: <Tooltip title='DOM Content Loaded Time'>DMCLT</Tooltip>,
// //         dataIndex: "domContentLoadedTime",
// //         key: "domContentLoadedTime",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(255, 247, 230)" ,padding: "8px"}}>{text}</div>
// //       },
// //       {
// //         title: <Tooltip title='DOM Complete Time'>DCT</Tooltip>,
// //         dataIndex: "domCompleteTime",
// //         key: "domCompleteTime",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(255, 247, 230)" ,padding: "8px"}}>{text}</div>
// //       },

      
// //       {
// //         title: <Tooltip title='Browser Time'>BT</Tooltip>,
// //         dataIndex: "browserTime",
// //         key: "browserTime",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(255, 247, 230)" ,padding: "8px"}}>{text}</div>
// //       },
    
// //     ]: [] ),
// //     ],
// //   },
// //  {
// //     title: 'User Experience',
// //     dataIndex: "lightHouse",
// //     key: "lightHouse",
// //     onHeaderCell: () => ({ style: { backgroundColor: 'rgb(236 184 255)' } }),
// //     children: [
// //       {
// //         title: <div>
// //          <Tooltip title='Performance Score'>PS</Tooltip>
// //         {/* Button to toggle column expansion inside the header */}
// //         <Button
// //           type="link"
// //           onClick={() => setUeExpanded(!ueExpanded)}
// //           style={{ marginLeft: 10 }}
// //         >
// //           {ueExpanded ? <MinusCircleOutlined/> : <Tooltip title='Expand'> <PlusOutlined /> </Tooltip>}
// //         </Button>
// //       </div>,
      
// //         dataIndex: "performanceScore",
// //         key: "performanceScore",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text) => <div style={{ backgroundColor: "rgb(236 184 255)" ,padding: "8px"}}>{text}</div>
// //       },
// //       ...(ueExpanded ? [
// //       //   {
// //       //   title: <Tooltip title='Page URL'>URL</Tooltip>,
// //       //   dataIndex: "pageUrl",
// //       //   key: "pageUrl",
// //       //   width: 200,
// //       //   ellipsis: true,
// //       // },
// //        {
// //         title: <Tooltip title='First ContentFul Paint'>FCP</Tooltip>,
// //         dataIndex: "firstContentFulPaint",
// //         key: "firstContentFulPaint",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(236 184 255)" ,padding: "8px"}}>{text}</div>
// //       },
// //    {
// //         title: <Tooltip title='Last ContentFul Paint'>LCP</Tooltip>,
// //         dataIndex: "lastContentFulPaint",
// //         key: "lastContentFulPaint",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(236 184 255)" ,padding: "8px"}}>{text}</div>
// //       },
// //    {
// //         title: <Tooltip title='Total Blocking Time'>TBT</Tooltip>,
// //         dataIndex: "totalBlockingTime",
// //         key: "totalBlockingTime",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(236 184 255)" ,padding: "8px"}}>{text}</div>
// //       },
// //       {
// //         title: <Tooltip title='Cumulative Layout Shift'>CLS</Tooltip>,
// //         dataIndex: "cumulativeLayoutShift",
// //         key: "cumulativeLayoutShift",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(236 184 255)" ,padding: "8px"}}>{text}</div>
// //       },
// //     {
// //         title: <Tooltip title='Speed Index'>SI</Tooltip>,
// //         dataIndex: "speedIndex",
// //         key: "speedIndex",
// //         width: 100,
// //         ellipsis: true,
// //         render: (text: any) => <div style={{ backgroundColor: "rgb(236 184 255)" ,padding: "8px"}}>{text}</div>
// //       },
// //     ]: []),
  
// //     ],
// //   },

// //   {
// //     title: 'Request',
// //     dataIndex: "request",
// //     key: "request",
// //     onHeaderCell: () => ({ style: { backgroundColor: '#f6ffed' } }),
// //     children: [
// //       {
// //         title:<div>
// //         <Tooltip title=' FullPage Load Time'>FPLT</Tooltip>
       
// //         {/* Button to toggle column expansion inside the header */}
// //         <Button
// //           type="link"
// //           onClick={() => setStatusExpanded(!statusExpanded)}
// //           style={{ marginLeft: 10 }}
// //         >
// //           {statusExpanded ? <MinusCircleOutlined/> : <Tooltip title='Expand'> <PlusOutlined /> </Tooltip>}
// //         </Button>
// //       </div>,
// //         dataIndex:"playwrightFullPageLoadTime",
// //         key:"playwrightFullPageLoadTime",
// //         width: 100,
// //       },
// //       ...(statusExpanded ? [
// //         // {title:  ,
        
// //         // },
// //       {title: <Tooltip title="Element Load Time">ELT</Tooltip>,
// //         dataIndex:"elementLoadTime",
// //         key:"elementLoadTime",
// //         width: 100,
// //       },
// //       {title: "Pass",
// //         dataIndex:"passCount",
// //         key:"passCount",
// //         width: 100,
// //       },
// //       {title: "Fail",
// //         dataIndex:"failCount",
// //         key:"failCount",
// //         width: 100,
// //       },
// //       {title: "Total",
// //         dataIndex:"total",
// //         key:"total",
// //         width: 100,
// //       },
// //       {
// //        title: <Tooltip title='Status'>Status</Tooltip>,
// //       dataIndex: "status",
// //       key: "status",
// //       width: 100,
// //       render: (text: any) => {
// //         const normalizedText = text?.trim().toLowerCase();
// //         const isPass = normalizedText === "pass";
      
// //         return (
// //           <span style={{ color: isPass ? "green" : "red" }}>
// //             {text}
// //           </span>
// //         );
// //       },
// //       ellipsis:true
// //     },
// //       ]: []),
// //       // {
// //       //   title: 'Fail',
// //       //   dataIndex: "fail",
// //       //   key: "fail",
// //       //   width: 200,
// //       //   ellipsis: true,
// //       // },
// //     ],
// //   },
// //   // {playwrightFullPageLoadTime
// //   //   title: 'Element Load Time',
// //   //   dataIndex: "elementLoadTime",
// //   //   key: "elementLoadTime",
// //   //   onHeaderCell: () => ({ style: { backgroundColor: '#f6ffed' } }),
// //   //   children: [
// //   //     {
// //   //       title: <Tooltip title='PW-Page Load'>PWL</Tooltip>,
// //   //       dataIndex: "pwPageLoad",
// //   //       key: "pwPageLoad",
// //   //       width: 200,
// //   //       ellipsis: true,
// //   //     },
// //   //     {
// //   //       title: <Tooltip title='Element Load Time'>ELT</Tooltip>,
// //   //       dataIndex: "elementLoadTime",
// //   //       key: "elementLoadTime",
// //   //       width: 200,
// //   //       ellipsis: true,
// //   //     },
// //   //     {
// //   //       title: 'Status',
// //   //       dataIndex: "status",
// //   //       key: "status",
// //   //       width: 200,
// //   //       ellipsis: true,
// //   //     },
// //   //   ],
// //   // },
// // ]
// // };


// // src/constants/tableColumns.tsx (ya aapki jo bhi common file ho)

// // import React from "react";
// // import { Button, Tooltip, Tag } from "antd";
// // import {
// //   PlusOutlined,
// //   MinusCircleOutlined,
// //   CheckCircleFilled,
// //   CloseCircleFilled,
// // } from "@ant-design/icons";

// // export interface UILivePageNavColumnsParams {
// //   navExpanded: boolean;
// //   setNavExpanded: (val: boolean) => void;
// //   ueExpanded: boolean;
// //   setUeExpanded: (val: boolean) => void;
// //   statusExpanded: boolean;
// //   setStatusExpanded: (val: boolean) => void;
// //   expandedRowKeys?: any[];
// //   setExpandedRowKeys?: (keys: any[]) => void;
// //   dataSource?: any[];
// // }

// export const getUiLivePageNavColumns = (params: UILivePageNavColumnsParams) => {
//   const {
//     navExpanded,
//     setNavExpanded,
//     ueExpanded,
//     setUeExpanded,
//     statusExpanded,
//     setStatusExpanded,
//     expandedRowKeys = [],
//     setExpandedRowKeys,
//     dataSource = [],
//   } = params;

//   const isAllExpanded = expandedRowKeys.length > 0 && expandedRowKeys.length === dataSource.length;

//   return [
//     /* ---------------- TRANSACTION NAME ---------------- */
//     {
//       title: (
//         <div className="table-header-group-title">
//           <Button
//             size="small"
//             type="text"
//             className="global-expand-btn"
//             onClick={() => {
//               if (isAllExpanded) {
//                 setExpandedRowKeys?.([]);
//               } else {
//                 setExpandedRowKeys?.(dataSource.map((row) => row.key || row.id));
//               }
//             }}
//             icon={isAllExpanded ? <MinusCircleOutlined /> : <PlusOutlined />}
//           >
//             {isAllExpanded ? "Collapse Rows" : "Expand Rows"}
//           </Button>
//           <span className="col-title-main">Transaction Name</span>
//         </div>
//       ),
//       dataIndex: "transactionName",
//       key: "transactionName",
//       width: 260,
//       fixed: "left",
//       ellipsis: true,
//       render: (text: string) => <span className="txn-name-cell">{text || "N/A"}</span>,
//     },

//     /* ---------------- NAVIGATION API GROUP ---------------- */
//     {
//       title: (
//         <div className="table-group-header group-nav">
//           <span>NAVIGATION API</span>
//           <Button
//             type="text"
//             size="small"
//             className="header-toggle-btn"
//             onClick={() => setNavExpanded(!navExpanded)}
//           >
//             {navExpanded ? <MinusCircleOutlined /> : <PlusOutlined />}
//           </Button>
//         </div>
//       ),
//       dataIndex: "navigationApi",
//       key: "navigationApi",
//       className: "col-group-nav-parent",
//       children: [
//         {
//           title: <Tooltip title="DNS Lookup Time">DNSLT</Tooltip>,
//           dataIndex: "dnsLookupTime",
//           key: "dnsLookupTime",
//           width: 110,
//           render: (val: any) => <span className="metric-pill nav-pill">{val ?? "-"}</span>,
//         },
//         ...(navExpanded
//           ? [
//               {
//                 title: <Tooltip title="Connection Time">CT</Tooltip>,
//                 dataIndex: "connectionTime",
//                 key: "connectionTime",
//                 width: 90,
//                 render: (val: any) => <span className="metric-pill nav-pill">{val ?? "-"}</span>,
//               },
//               {
//                 title: <Tooltip title="Total Connection Time">TCT</Tooltip>,
//                 dataIndex: "totalConnectionTime",
//                 key: "totalConnectionTime",
//                 width: 90,
//                 render: (val: any) => <span className="metric-pill nav-pill">{val ?? "-"}</span>,
//               },
//               {
//                 title: <Tooltip title="Request Time">RT</Tooltip>,
//                 dataIndex: "requestTime",
//                 key: "requestTime",
//                 width: 90,
//                 render: (val: any) => <span className="metric-pill nav-pill">{val ?? "-"}</span>,
//               },
//               {
//                 title: <Tooltip title="Server Processing Time">SPT</Tooltip>,
//                 dataIndex: "serverProcessingTime",
//                 key: "serverProcessingTime",
//                 width: 90,
//                 render: (val: any) => <span className="metric-pill nav-pill">{val ?? "-"}</span>,
//               },
//               {
//                 title: <Tooltip title="Browser Time">BT</Tooltip>,
//                 dataIndex: "browserTime",
//                 key: "browserTime",
//                 width: 90,
//                 render: (val: any) => <span className="metric-pill nav-pill">{val ?? "-"}</span>,
//               },
//             ]
//           : []),
//       ],
//     },

//     /* ---------------- USER EXPERIENCE GROUP ---------------- */
//     {
//       title: (
//         <div className="table-group-header group-ue">
//           <span>USER EXPERIENCE</span>
//           <Button
//             type="text"
//             size="small"
//             className="header-toggle-btn"
//             onClick={() => setUeExpanded(!ueExpanded)}
//           >
//             {ueExpanded ? <MinusCircleOutlined /> : <PlusOutlined />}
//           </Button>
//         </div>
//       ),
//       dataIndex: "lightHouse",
//       key: "lightHouse",
//       className: "col-group-ue-parent",
//       children: [
//         {
//           title: <Tooltip title="Performance Score">PS</Tooltip>,
//           dataIndex: "performanceScore",
//           key: "performanceScore",
//           width: 100,
//           render: (val: any) => {
//             const numVal = parseFloat(val);
//             let scoreClass = "score-low";
//             if (numVal >= 90) scoreClass = "score-high";
//             else if (numVal >= 50) scoreClass = "score-mid";
//             return <span className={`metric-pill score-badge ${scoreClass}`}>{val ?? "-"}</span>;
//           },
//         },
//         ...(ueExpanded
//           ? [
//               {
//                 title: <Tooltip title="First Contentful Paint">FCP</Tooltip>,
//                 dataIndex: "firstContentFulPaint",
//                 key: "firstContentFulPaint",
//                 width: 90,
//                 render: (val: any) => <span className="metric-pill ue-pill">{val ?? "-"}</span>,
//               },
//               {
//                 title: <Tooltip title="Largest Contentful Paint">LCP</Tooltip>,
//                 dataIndex: "lastContentFulPaint",
//                 key: "lastContentFulPaint",
//                 width: 90,
//                 render: (val: any) => <span className="metric-pill ue-pill">{val ?? "-"}</span>,
//               },
//               {
//                 title: <Tooltip title="Total Blocking Time">TBT</Tooltip>,
//                 dataIndex: "totalBlockingTime",
//                 key: "totalBlockingTime",
//                 width: 90,
//                 render: (val: any) => <span className="metric-pill ue-pill">{val ?? "-"}</span>,
//               },
//             ]
//           : []),
//       ],
//     },

//     /* ---------------- REQUEST & METRICS ---------------- */
//     {
//       title: (
//         <div className="table-group-header group-req">
//           <span>REQUEST & METRICS</span>
//           <Button
//             type="text"
//             size="small"
//             className="header-toggle-btn"
//             onClick={() => setStatusExpanded(!statusExpanded)}
//           >
//             {statusExpanded ? <MinusCircleOutlined /> : <PlusOutlined />}
//           </Button>
//         </div>
//       ),
//       dataIndex: "request",
//       key: "request",
//       className: "col-group-req-parent",
//       children: [
//         {
//           title: <Tooltip title="Full Page Load Time">FPLT</Tooltip>,
//           dataIndex: "playwrightFullPageLoadTime",
//           key: "playwrightFullPageLoadTime",
//           width: 100,
//           render: (val: any) => <span className="metric-pill req-pill">{val ?? "-"}</span>,
//         },
//         ...(statusExpanded
//           ? [
//               {
//                 title: "Pass",
//                 dataIndex: "passCount",
//                 key: "passCount",
//                 width: 80,
//                 render: (val: any) => <span className="count-tag pass">{val ?? 0}</span>,
//               },
//               {
//                 title: "Fail",
//                 dataIndex: "failCount",
//                 key: "failCount",
//                 width: 80,
//                 render: (val: any) => <span className="count-tag fail">{val ?? 0}</span>,
//               },
//               {
//                 title: "Status",
//                 dataIndex: "status",
//                 key: "status",
//                 width: 110,
//                 render: (text: string) => {
//                   const isPass = text?.trim().toLowerCase() === "pass";
//                   return (
//                     <Tag
//                       className={`status-pill-tag ${isPass ? "pass" : "fail"}`}
//                       icon={isPass ? <CheckCircleFilled /> : <CloseCircleFilled />}
//                     >
//                       {text ? text.toUpperCase() : "N/A"}
//                     </Tag>
//                   );
//                 },
//               },
//             ]
//           : []),
//       ],
//     },
//   ];
// };

import React from "react";
import { Button, Tooltip, Tag } from "antd";
import {
  MinusCircleOutlined,
  PlusOutlined,
  CheckCircleFilled,
  CloseCircleFilled,
} from "@ant-design/icons";
// import "../ui-report-dashboard-table-common/UiReportDashboardTable.css";

// ============================================================================
// GLOBAL STATE / CONSTANTS
// ============================================================================

export const uiBotLiveReportRunId: { runId: string | null } = {
  runId: null,
};

// ============================================================================
// INTERFACES
// ============================================================================

/**
 * Base column definition interface for Ant Design table
 */
export interface TableColumnConfig {
  title?: string | React.ReactNode;
  dataIndex?: string | string[];
  key?: string;
  width?: number;
  ellipsis?: boolean;
  fixed?: "left" | "right" | boolean; // Added fixed property
  children?: TableColumnConfig[];
  onHeaderCell?: () => Record<string, any>;
  render?: (text: any, record?: any, index?: number) => React.ReactNode;
  className?: string;
}

/**
 * Navigation column function parameters
 */
export interface UILivePageNavColumnsParams {
  navExpanded: boolean;
  setNavExpanded: (value: boolean) => void;
  ueExpanded: boolean;
  setUeExpanded: (value: boolean) => void;
  statusExpanded: boolean;
  setStatusExpanded: (value: boolean) => void;
  expandedRowKeys?: (string | number)[];
  setExpandedRowKeys?: (keys: (string | number)[]) => void;
  dataSource?: Array<{ key?: string | number; id?: string | number; [key: string]: any }>;
}

/**
 * Performance test summary table data structure
 */
export interface PerformanceTestSummaryRow {
  type?: string;
  scriptName?: string;
  vuser?: number;
  startTime?: string;
  endTime?: string;
  testDuration?: string;
  pass?: number;
  fail?: number;
  total?: number;
}

/**
 * Performance summary table data structure
 */
export interface PerformanceSummaryRow {
  transactioName?: string;
  pageUrl?: string;
  navigationTime?: string;
  pageLoadTime?: string;
  networkTime?: string;
  dnsLookupTime?: string;
  connectionTime?: string;
  serverProcessing?: string;
  responseTime?: string;
  browserTime?: string;
  domInteractiveTime?: string;
  domCompleteTime?: string;
  firstContentFulPaint?: string;
  lastContentFulPaint?: string;
  totalBlockingTime?: string;
  cumulativeLayoutShift?: string;
  speedIndex?: string;
  performanceScore?: string;
  pageLoad?: string;
  elementLoad?: string;
  userExperience?: string;
  throughput?: string;
}

/**
 * UI Live navigation data structure
 */
export interface UILivePageNavRow {
  key: string | number;
  transactionName?: string;
  navigationApi?: string;
  dnsLookupTime?: string;
  connectionTime?: string;
  totalConnectionTime?: string;
  requestTime?: string;
  serverProcessingTime?: string;
  requestProcessingTime?: string;
  domInteractiveTime?: string;
  domContentLoadedTime?: string;
  domCompleteTime?: string;
  browserTime?: string;
  lightHouse?: string;
  performanceScore?: string;
  firstContentFulPaint?: string;
  lastContentFulPaint?: string;
  totalBlockingTime?: string;
  cumulativeLayoutShift?: string;
  speedIndex?: string;
  request?: string;
  playwrightFullPageLoadTime?: string;
  elementLoadTime?: string;
  passCount?: number;
  failCount?: number;
  total?: number;
  status?: string;
}

// ============================================================================
// TABLE COLUMNS CONSTANTS
// ============================================================================

/**
 * Performance Test Summary Report Table Columns
 */
export const PERFORMANCE_TEST_SUMMARY_REPORT_TABLE_COLUMN: TableColumnConfig[] = [
  {
    title: "Type",
    dataIndex: "type",
    key: "type",
    width: 200,
  },
  {
    title: "Script Name",
    dataIndex: "scriptName",
    key: "scriptName",
    width: 250,
  },
  {
    title: "Vusers",
    dataIndex: "vuser",
    key: "vuser",
    width: 100,
  },
  {
    title: <Tooltip title="Start Time">ST</Tooltip>,
    dataIndex: "startTime",
    key: "startTime",
    width: 100,
    ellipsis: true,
  },
  {
    title: <Tooltip title="End Time">ET</Tooltip>,
    dataIndex: "endTime",
    key: "endTime",
    width: 100,
    ellipsis: true,
  },
  {
    title: <Tooltip title="Test Duration">TD</Tooltip>,
    dataIndex: "testDuration",
    key: "testDuration",
    width: 100,
    ellipsis: true,
  },
  {
    title: <Tooltip title="Pass">Pass</Tooltip>,
    dataIndex: "pass",
    key: "pass",
    width: 100,
    ellipsis: true,
  },
  {
    title: "Fail",
    dataIndex: "fail",
    key: "fail",
    width: 100,
    ellipsis: true,
  },
  {
    title: <Tooltip title="Total">Total</Tooltip>,
    dataIndex: "total",
    key: "total",
    width: 100,
    ellipsis: true,
  },
];

/**
 * Performance Summary Report Table Columns
 */
export const PERFORMANCE_SUMMARY_REPORT_TABLE_COLUMN: TableColumnConfig[] = [
  {
    title: "Transaction Name",
    dataIndex: "transactioName",
    key: "transactionName",
    width: 200,
  },
  {
    title: "Page URL",
    dataIndex: "pageUrl",
    key: "pageUrl",
    width: 200,
  },
  {
    title: "Navigation Time",
    dataIndex: "navigationTime",
    key: "navigationTime",
    onHeaderCell: () => ({ style: { backgroundColor: "rgb(236, 184, 255)" } }),
    children: [
      {
        className: "column-width",
        title: <Tooltip title="Page Load Time">PLT</Tooltip>,
        dataIndex: "pageLoadTime",
        key: "pageLoadTime",
        ellipsis: true,
      },
      {
        title: <Tooltip title="Network Time">NT</Tooltip>,
        dataIndex: "networkTime",
        key: "networkTime",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="DNS Lookup Time">DLT</Tooltip>,
        dataIndex: "dnsLookupTime",
        key: "dnsLookupTime",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="Connection Time">CT</Tooltip>,
        dataIndex: "connectionTime",
        key: "connectionTime",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="Server Processing">SP</Tooltip>,
        dataIndex: "serverProcessing",
        key: "serverProcessing",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="Response Time">RT</Tooltip>,
        dataIndex: "responseTime",
        key: "responseTime",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="Browser Time">BT</Tooltip>,
        dataIndex: "browserTime",
        key: "browserTime",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="DOM Interactive Time">DIT</Tooltip>,
        dataIndex: "domInteractiveTime",
        key: "domInteractiveTime",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="DOM Complete Time">DCT</Tooltip>,
        dataIndex: "domCompleteTime",
        key: "domCompleteTime",
        width: 100,
        ellipsis: true,
      },
    ],
  },
  {
    title: "User Experience",
    dataIndex: "userExperience",
    key: "userExperience",
    onHeaderCell: () => ({ style: { backgroundColor: "rgb(236 184 255)" } }),
    children: [
      {
        title: <Tooltip title="First ContentFul Paint">FCP</Tooltip>,
        dataIndex: "firstContentFulPaint",
        key: "firstContentFulPaint",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="Last ContentFul Paint">LCP</Tooltip>,
        dataIndex: "lastContentFulPaint",
        key: "lastContentFulPaint",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="Total Blocking Time">TBT</Tooltip>,
        dataIndex: "totalBlockingTime",
        key: "totalBlockingTime",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="Cumulative Layout Shift">CLS</Tooltip>,
        dataIndex: "cumulativeLayoutShift",
        key: "cumulativeLayoutShift",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="Speed Index">SI</Tooltip>,
        dataIndex: "speedIndex",
        key: "speedIndex",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="Performance Score">PS</Tooltip>,
        dataIndex: "performanceScore",
        key: "performanceScore",
        width: 100,
        ellipsis: true,
      },
    ],
  },
  {
    title: "Page Load",
    dataIndex: "pageLoad",
    key: "pageLoad",
    width: 100,
  },
  {
    title: "Element Load",
    dataIndex: "elementLoad",
    key: "elementLoad",
    width: 100,
  },
  {
    title: "Throughput",
    dataIndex: "throughput",
    key: "throughput",
    children: [
      {
        title: <Tooltip title="Pass">Pass</Tooltip>,
        dataIndex: "pass",
        key: "pass",
        width: 100,
        ellipsis: true,
      },
      {
        title: "Fail",
        dataIndex: "fail",
        key: "fail",
        width: 100,
        ellipsis: true,
      },
      {
        title: <Tooltip title="Total">Total</Tooltip>,
        dataIndex: "total",
        key: "total",
        width: 100,
        ellipsis: true,
      },
    ],
  },
];

/**
 * UI Live Page Navigation Columns Dynamic Generator
 */
export const getUiLivePageNavColumns = (
  params: UILivePageNavColumnsParams
): TableColumnConfig[] => {
  const {
    navExpanded,
    setNavExpanded,
    ueExpanded,
    setUeExpanded,
    statusExpanded,
    setStatusExpanded,
    expandedRowKeys = [],
    setExpandedRowKeys,
    dataSource = [],
  } = params;

  const isAllExpanded =
    expandedRowKeys.length > 0 && expandedRowKeys.length === dataSource.length;

  return [
    /* ---------------- TRANSACTION NAME ---------------- */
      // {
      //   title: (
      //     <div className="table-header-group-title">
      //       <Button
      //         size="small"
      //         type="text"
      //         className="global-expand-btn"
      //         onClick={() => {
      //           if (isAllExpanded) {
      //             setExpandedRowKeys?.([]);
      //           } else {
      //             setExpandedRowKeys?.(
      //               dataSource.map((row) => row.key ?? row.id ?? "")
      //             );
      //           }
      //         }}
      //         icon={isAllExpanded ? <MinusCircleOutlined /> : <PlusOutlined />}
      //       >
      //         {isAllExpanded ? "Collapse Rows" : "Expand Rows"}
      //       </Button>
      //       <span className="col-title-main">Transaction Name</span>
      //     </div>
      //   ),
      //   dataIndex: "transactionName",
      //   key: "transactionName",
      //   width: 260,
      //   fixed: "left",
      //   ellipsis: true,
      //   render: (text: string) => (
      //     <span className="txn-name-cell">{text || "N/A"}</span>
      //   ),
      // },

      {
  title: (
    <div className="table-header-group-title">
      <Button
        size="small"
        type="text"
        className="global-expand-btn"
        onClick={() => {
          if (isAllExpanded) {
            setExpandedRowKeys?.([]);
          } else {
            setExpandedRowKeys?.(
              dataSource.map((row) => row.key ?? row.id ?? "")
            );
          }
        }}
        icon={isAllExpanded ? <MinusCircleOutlined /> : <PlusOutlined />}
      >
        {isAllExpanded ? "Collapse Rows" : "Expand Rows"}
      </Button>
      <span className="col-title-main">Transaction Name</span>
    </div>
  ),
  dataIndex: "transactionName",
  key: "transactionName",
  width: 260,
  fixed: "left",
  ellipsis: true,
  render: (text: string, record: any) => {
    // Agar child row hai jisme pageUrl mojood hai, to URL render karo
    if (record?.pageUrl) {
      return (
        <a
          href={record.pageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="txn-url-cell"
          title={record.pageUrl}
          style={{ color: "var(--db-accent)", wordBreak: "break-all" }}
        >
          {record.pageUrl}
        </a>
      );
    }

    // Otherwise Parent Row ka Transaction Name dikhao
    return <span className="txn-name-cell">{text || "N/A"}</span>;
  },
},


    /* ---------------- NAVIGATION API GROUP ---------------- */
    {
      title: (
        <div className="table-group-header group-nav">
          <span>NAVIGATION API</span>
          <Button
            type="text"
            size="small"
            className="header-toggle-btn"
            onClick={() => setNavExpanded(!navExpanded)}
          >
            {navExpanded ? <MinusCircleOutlined /> : <PlusOutlined />}
          </Button>
        </div>
      ),
      dataIndex: "navigationApi",
      key: "navigationApi",
      className: "col-group-nav-parent",
      children: [
        {
          title: <Tooltip title="DNS Lookup Time">DNSLT</Tooltip>,
          dataIndex: "dnsLookupTime",
          key: "dnsLookupTime",
          width: 110,
          render: (val: any) => (
            <span className="metric-pill nav-pill">{val ?? "-"}</span>
          ),
        },
        ...(navExpanded
          ? [
              {
                title: <Tooltip title="Connection Time">CT</Tooltip>,
                dataIndex: "connectionTime",
                key: "connectionTime",
                width: 90,
                render: (val: any) => (
                  <span className="metric-pill nav-pill">{val ?? "-"}</span>
                ),
              },
              {
                title: <Tooltip title="Total Connection Time">TCT</Tooltip>,
                dataIndex: "totalConnectionTime",
                key: "totalConnectionTime",
                width: 90,
                render: (val: any) => (
                  <span className="metric-pill nav-pill">{val ?? "-"}</span>
                ),
              },
              {
                title: <Tooltip title="Request Time">RT</Tooltip>,
                dataIndex: "requestTime",
                key: "requestTime",
                width: 90,
                render: (val: any) => (
                  <span className="metric-pill nav-pill">{val ?? "-"}</span>
                ),
              },
              {
                title: <Tooltip title="Server Processing Time">SPT</Tooltip>,
                dataIndex: "serverProcessingTime",
                key: "serverProcessingTime",
                width: 90,
                render: (val: any) => (
                  <span className="metric-pill nav-pill">{val ?? "-"}</span>
                ),
              },
              {
                title: <Tooltip title="Browser Time">BT</Tooltip>,
                dataIndex: "browserTime",
                key: "browserTime",
                width: 90,
                render: (val: any) => (
                  <span className="metric-pill nav-pill">{val ?? "-"}</span>
                ),
              },
            ]
          : []),
      ],
    },

    /* ---------------- USER EXPERIENCE GROUP ---------------- */
    {
      title: (
        <div className="table-group-header group-ue">
          <span>USER EXPERIENCE</span>
          <Button
            type="text"
            size="small"
            className="header-toggle-btn"
            onClick={() => setUeExpanded(!ueExpanded)}
          >
            {ueExpanded ? <MinusCircleOutlined /> : <PlusOutlined />}
          </Button>
        </div>
      ),
      dataIndex: "lightHouse",
      key: "lightHouse",
      className: "col-group-ue-parent",
      children: [
        {
          title: <Tooltip title="Performance Score">PS</Tooltip>,
          dataIndex: "performanceScore",
          key: "performanceScore",
          width: 100,
          render: (val: any) => {
            const numVal = parseFloat(val);
            let scoreClass = "score-low";
            if (numVal >= 90) scoreClass = "score-high";
            else if (numVal >= 50) scoreClass = "score-mid";
            return (
              <span className={`metric-pill score-badge ${scoreClass}`}>
                {val ?? "-"}
              </span>
            );
          },
        },
        ...(ueExpanded
          ? [
              {
                title: <Tooltip title="First Contentful Paint">FCP</Tooltip>,
                dataIndex: "firstContentFulPaint",
                key: "firstContentFulPaint",
                width: 90,
                render: (val: any) => (
                  <span className="metric-pill ue-pill">{val ?? "-"}</span>
                ),
              },
              {
                title: <Tooltip title="Largest Contentful Paint">LCP</Tooltip>,
                dataIndex: "lastContentFulPaint",
                key: "lastContentFulPaint",
                width: 90,
                render: (val: any) => (
                  <span className="metric-pill ue-pill">{val ?? "-"}</span>
                ),
              },
              {
                title: <Tooltip title="Total Blocking Time">TBT</Tooltip>,
                dataIndex: "totalBlockingTime",
                key: "totalBlockingTime",
                width: 90,
                render: (val: any) => (
                  <span className="metric-pill ue-pill">{val ?? "-"}</span>
                ),
              },
            ]
          : []),
      ],
    },

    /* ---------------- REQUEST & METRICS ---------------- */
    {
      title: (
        <div className="table-group-header group-req">
          <span>REQUEST & METRICS</span>
          <Button
            type="text"
            size="small"
            className="header-toggle-btn"
            onClick={() => setStatusExpanded(!statusExpanded)}
          >
            {statusExpanded ? <MinusCircleOutlined /> : <PlusOutlined />}
          </Button>
        </div>
      ),
      dataIndex: "request",
      key: "request",
      className: "col-group-req-parent",
      children: [
        {
          title: <Tooltip title="Full Page Load Time">FPLT</Tooltip>,
          dataIndex: "playwrightFullPageLoadTime",
          key: "playwrightFullPageLoadTime",
          width: 100,
          render: (val: any) => (
            <span className="metric-pill req-pill">{val ?? "-"}</span>
          ),
        },
        ...(statusExpanded
          ? [
              {
                title: "Pass",
                dataIndex: "passCount",
                key: "passCount",
                width: 80,
                render: (val: any) => (
                  <span className="count-tag pass">{val ?? 0}</span>
                ),
              },
              {
                title: "Fail",
                dataIndex: "failCount",
                key: "failCount",
                width: 80,
                render: (val: any) => (
                  <span className="count-tag fail">{val ?? 0}</span>
                ),
              },
              {
                title: "Status",
                dataIndex: "status",
                key: "status",
                width: 110,
                render: (text: string) => {
                  const isPass = text?.trim().toLowerCase() === "pass";
                  return (
                    <Tag
                      className={`status-pill-tag ${isPass ? "pass" : "fail"}`}
                      icon={
                        isPass ? (
                          <CheckCircleFilled />
                        ) : (
                          <CloseCircleFilled />
                        )
                      }
                    >
                      {text ? text.toUpperCase() : "N/A"}
                    </Tag>
                  );
                },
              },
            ]
          : []),
      ],
    },
  ];
};