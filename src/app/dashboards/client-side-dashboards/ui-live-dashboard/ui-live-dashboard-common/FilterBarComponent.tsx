// "use client";

// import React, { FC } from "react";
// import { Select } from "antd";
// import { FilterOutlined } from "@ant-design/icons";

// interface FilterBarComponentProps {
//   transactions?: any[];
//   onSelectedUrlsChange: (urls: string[]) => void;
//   onSeletedTransactionChange: (transaction: any) => void;
//   onPercentageChange: (percent: any) => void;
// }

// export const FilterBarComponent: FC<FilterBarComponentProps> = ({
//   transactions = [],
//   onSelectedUrlsChange,
//   onSeletedTransactionChange,
//   onPercentageChange,
// }) => {
//   // Extract unique URLs and Transactions for options
//   const urlOptions = Array.from(new Set(transactions.map((t) => t.pageUrl).filter(Boolean))).map((url) => ({
//     label: url,
//     value: url,
//   }));

//   const transOptions = Array.from(new Set(transactions.map((t) => t.transactionName).filter(Boolean))).map((tr) => ({
//     label: tr,
//     value: tr,
//   }));

//   return (
//     <div className="filter-bar-wrapper">
//       <div className="filter-label">
//         <FilterOutlined /> <span>Filter Analytics:</span>
//       </div>

//       <div className="filter-inputs">
//         <Select
//           mode="multiple"
//           allowClear
//           placeholder="Select Page URLs"
//           style={{ minWidth: 220 }}
//           options={urlOptions.length ? urlOptions : [{ label: "All Page URLs", value: "all" }]}
//           onChange={(values) => onSelectedUrlsChange(values)}
//           maxTagCount="responsive"
//         />

//         <Select
//           mode="multiple"
//           allowClear
//           placeholder="Select Transactions"
//           style={{ minWidth: 220 }}
//           options={transOptions.length ? transOptions : [{ label: "All Transactions", value: "all" }]}
//           onChange={(values) => onSeletedTransactionChange(values)}
//           maxTagCount="responsive"
//         />

//         <Select
//           placeholder="Percentile"
//           defaultValue="p90"
//           style={{ width: 120 }}
//           onChange={(val) => onPercentageChange(val)}
//           options={[
//             { label: "P50 (Median)", value: "p50" },
//             { label: "P90 (90th %)", value: "p90" },
//             { label: "P95 (95th %)", value: "p95" },
//             { label: "P99 (99th %)", value: "p99" },
//           ]}
//         />
//       </div>
//     </div>
//   );
// };


// "use client";

// import React, { FC, useState } from "react";
// import { Select, Tag, Tooltip } from "antd";
// import {
//   FilterOutlined,
//   GlobalOutlined,
//   BranchesOutlined,
//   AreaChartOutlined,
//   ClearOutlined,
//   CheckCircleFilled,
// } from "@ant-design/icons";
// import "./FilterBarComponent.css";

// interface FilterBarComponentProps {
//   transactions?: any[];
//   onSelectedUrlsChange: (urls: string[]) => void;
//   onSeletedTransactionChange: (transaction: any) => void;
//   onPercentageChange: (percent: any) => void;
// }

// export const FilterBarComponent: FC<FilterBarComponentProps> = ({
//   transactions = [],
//   onSelectedUrlsChange,
//   onSeletedTransactionChange,
//   onPercentageChange,
// }) => {
//   const [selectedUrlsCount, setSelectedUrlsCount] = useState<number>(0);
//   const [selectedTransCount, setSelectedTransCount] = useState<number>(0);
//   const [selectedPercent, setSelectedPercent] = useState<string>("p90");

//   // Extract unique URLs
//   const urlOptions = Array.from(
//     new Set(transactions.map((t) => t.pageUrl || t.url).filter(Boolean))
//   ).map((url) => ({
//     label: url,
//     value: url,
//   }));

//   // Extract unique Transactions
//   const transOptions = Array.from(
//     new Set(transactions.map((t) => t.transactionName || t.name).filter(Boolean))
//   ).map((tr) => ({
//     label: tr,
//     value: tr,
//   }));

//   const handleUrlChange = (values: string[]) => {
//     setSelectedUrlsCount(values ? values.length : 0);
//     onSelectedUrlsChange(values);
//   };

//   const handleTransChange = (values: any) => {
//     setSelectedTransCount(values ? (Array.isArray(values) ? values.length : 1) : 0);
//     onSeletedTransactionChange(values);
//   };

//   const handlePercentChange = (val: string) => {
//     setSelectedPercent(val);
//     onPercentageChange(val);
//   };

//   const activeFiltersCount = selectedUrlsCount + selectedTransCount;

//   return (
//     <div className="filter-bar-container">
//       {/* Header Info Badge */}
//       <div className="filter-brand-section">
//         <div className="filter-icon-wrapper">
//           <FilterOutlined className="filter-main-icon" />
//         </div>
//         <div className="filter-title-block">
//           <span className="filter-title">Analytics Filters</span>
//           <span className="filter-subtitle">Refine Performance Scope</span>
//         </div>
//         {activeFiltersCount > 0 && (
//           <Tag className="active-filters-tag">
//             <CheckCircleFilled /> {activeFiltersCount} Active
//           </Tag>
//         )}
//       </div>

//       {/* Input Controls */}
//       <div className="filter-controls-grid">
//         {/* Page URLs Select */}
//         <div className="filter-input-group">
//           <div className="input-label">
//             <GlobalOutlined className="field-icon" />
//             <span>Target Pages</span>
//             {selectedUrlsCount > 0 && <span className="counter-pill">{selectedUrlsCount}</span>}
//           </div>
//           <Select
//             mode="multiple"
//             allowClear
//             placeholder="All Page URLs"
//             className="custom-filter-select"
//             popupClassName="custom-filter-dropdown"
//             options={urlOptions}
//             onChange={handleUrlChange}
//             maxTagCount="responsive"
//             maxTagPlaceholder={(omitted) => `+${omitted.length} Pages`}
//           />
//         </div>

//         {/* Transactions Select */}
//         <div className="filter-input-group">
//           <div className="input-label">
//             <BranchesOutlined className="field-icon" />
//             <span>Transactions</span>
//             {selectedTransCount > 0 && <span className="counter-pill">{selectedTransCount}</span>}
//           </div>
//           <Select
//             mode="multiple"
//             allowClear
//             placeholder="All Transactions"
//             className="custom-filter-select"
//             popupClassName="custom-filter-dropdown"
//             options={transOptions}
//             onChange={handleTransChange}
//             maxTagCount="responsive"
//             maxTagPlaceholder={(omitted) => `+${omitted.length} Txns`}
//           />
//         </div>

//         {/* Percentile Dropdown */}
//         <div className="filter-input-group percentile-group">
//           <div className="input-label">
//             <AreaChartOutlined className="field-icon" />
//             <span>Percentile</span>
//           </div>
//           <Select
//             value={selectedPercent}
//             className="custom-filter-select percentile-select"
//             popupClassName="custom-filter-dropdown"
//             onChange={handlePercentChange}
//             options={[
//               { label: "P50 (Median)", value: "p50" },
//               { label: "P90 (90th %)", value: "p90" },
//               { label: "P95 (95th %)", value: "p95" },
//               { label: "P99 (99th %)", value: "p99" },
//             ]}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// "use client";

// import React, { FC, useState, useMemo } from "react";
// import { Select, Tag } from "antd";
// import {
//   FilterOutlined,
//   GlobalOutlined,
//   BranchesOutlined,
//   AreaChartOutlined,
//   CheckCircleFilled,
// } from "@ant-design/icons";
// import "./FilterBarComponent.css";

// interface FilterBarComponentProps {
//   transactions?: any[];
//   onSelectedUrlsChange: (urls: string[]) => void;
//   onSeletedTransactionChange: (transaction: any) => void;
//   onPercentageChange: (percent: any) => void;
// }

// export const FilterBarComponent: FC<FilterBarComponentProps> = ({
//   transactions = [],
//   onSelectedUrlsChange,
//   onSeletedTransactionChange,
//   onPercentageChange,
// }) => {
//   const [selectedUrls, setSelectedUrls] = useState<string[]>([]);
//   const [selectedTxns, setSelectedTxns] = useState<string[]>([]);
//   const [selectedPercent, setSelectedPercent] = useState<string>("p90");

//   // 1. Extract Unique Transaction Names (Parent Level)
//   const transOptions = useMemo(() => {
//     if (!Array.isArray(transactions)) return [];
    
//     const txnSet = new Set<string>();
//     transactions.forEach((t) => {
//       const name = t.transactionName || t.name || t.key;
//       if (name) txnSet.add(name);
//     });

//     return Array.from(txnSet).map((tr) => ({
//       label: tr,
//       value: tr,
//     }));
//   }, [transactions]);

//   // 2. Extract Unique Page URLs based on Selected Transactions (Children Level)
//   const urlOptions = useMemo(() => {
//     if (!Array.isArray(transactions)) return [];

//     // Agar Transaction Select hai to unka filter banao, warna Saare Transactions consider karo
//     const filteredTxns =
//       selectedTxns.length > 0
//         ? transactions.filter((t) =>
//             selectedTxns.includes(t.transactionName || t.name || t.key)
//           )
//         : transactions;

//     const urlSet = new Set<string>();

//     filteredTxns.forEach((txn) => {
//       // Direct property check (in case flat array ho)
//       if (txn.pageUrl || txn.url) {
//         urlSet.add(txn.pageUrl || txn.url);
//       }

//       // Children array traversing (Nested Structure support)
//       if (Array.isArray(txn.children)) {
//         txn.children.forEach((child: any) => {
//           if (child?.pageUrl || child?.url) {
//             urlSet.add(child.pageUrl || child.url);
//           }
//         });
//       }
//     });

//     return Array.from(urlSet).map((url) => ({
//       label: url,
//       value: url,
//     }));
//   }, [transactions, selectedTxns]);

//   // 3. Handle Transaction Change & Sync Pages
//   const handleTransChange = (values: string[]) => {
//     const selectedList = values || [];
//     setSelectedTxns(selectedList);
//     onSeletedTransactionChange(selectedList);

//     // Filter invalid URLs when transaction selection changes
//     if (selectedList.length > 0) {
//       const validUrls = new Set<string>();
//       transactions
//         .filter((t) => selectedList.includes(t.transactionName || t.name || t.key))
//         .forEach((txn) => {
//           if (txn.pageUrl || txn.url) validUrls.add(txn.pageUrl || txn.url);
//           if (Array.isArray(txn.children)) {
//             txn.children.forEach((child: any) => {
//               if (child?.pageUrl || child?.url) {
//                 validUrls.add(child.pageUrl || child.url);
//               }
//             });
//           }
//         });

//       // Retain only those selected URLs that exist in current transaction scope
//       const updatedUrls = selectedUrls.filter((url) => validUrls.has(url));
//       setSelectedUrls(updatedUrls);
//       onSelectedUrlsChange(updatedUrls);
//     }
//   };

//   // 4. Handle URL Selection Change
//   const handleUrlChange = (values: string[]) => {
//     const selectedList = values || [];
//     setSelectedUrls(selectedList);
//     onSelectedUrlsChange(selectedList);
//   };

//   // 5. Handle Percentile Change
//   const handlePercentChange = (val: string) => {
//     setSelectedPercent(val);
//     onPercentageChange(val);
//   };

//   const activeFiltersCount = selectedUrls.length + selectedTxns.length;

//   return (
//     <div className="filter-bar-container">
//       {/* Header Info Badge */}
//       <div className="filter-brand-section">
//         <div className="filter-icon-wrapper">
//           <FilterOutlined className="filter-main-icon" />
//         </div>
//         <div className="filter-title-block">
//           <span className="filter-title">Analytics Filters</span>
//           <span className="filter-subtitle">Refine Performance Scope</span>
//         </div>
//         {activeFiltersCount > 0 && (
//           <Tag className="active-filters-tag">
//             <CheckCircleFilled /> {activeFiltersCount} Active
//           </Tag>
//         )}
//       </div>

//       {/* Input Controls */}
//       <div className="filter-controls-grid">
//         {/* Transactions Select */}
//         <div className="filter-input-group">
//           <div className="input-label">
//             <BranchesOutlined className="field-icon" />
//             <span>Transactions</span>
//             {selectedTxns.length > 0 && (
//               <span className="counter-pill">{selectedTxns.length}</span>
//             )}
//           </div>
//           <Select
//             mode="multiple"
//             allowClear
//             value={selectedTxns}
//             placeholder="All Transactions"
//             className="custom-filter-select"
//             popupClassName="custom-filter-dropdown"
//             options={transOptions}
//             onChange={handleTransChange}
//             maxTagCount="responsive"
//             maxTagPlaceholder={(omitted) => `+${omitted.length} Txns`}
//           />
//         </div>

//         {/* Target Pages Select */}
//         <div className="filter-input-group">
//           <div className="input-label">
//             <GlobalOutlined className="field-icon" />
//             <span>Target Pages</span>
//             {selectedUrls.length > 0 && (
//               <span className="counter-pill">{selectedUrls.length}</span>
//             )}
//           </div>
//           <Select
//             mode="multiple"
//             allowClear
//             value={selectedUrls}
//             placeholder={
//               urlOptions.length === 0
//                 ? "No pages available"
//                 : "All Page URLs"
//             }
//             className="custom-filter-select"
//             popupClassName="custom-filter-dropdown"
//             options={urlOptions}
//             onChange={handleUrlChange}
//             maxTagCount="responsive"
//             maxTagPlaceholder={(omitted) => `+${omitted.length} Pages`}
//           />
//         </div>

//         {/* Percentile Dropdown */}
//         <div className="filter-input-group percentile-group">
//           <div className="input-label">
//             <AreaChartOutlined className="field-icon" />
//             <span>Percentile</span>
//           </div>
//           <Select
//             value={selectedPercent}
//             className="custom-filter-select percentile-select"
//             popupClassName="custom-filter-dropdown"
//             onChange={handlePercentChange}
//             options={[
//               { label: "P50 (Median)", value: "p50" },
//               { label: "P90 (90th %)", value: "p90" },
//               { label: "P95 (95th %)", value: "p95" },
//               { label: "P99 (99th %)", value: "p99" },
//             ]}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// "use client";

// import React, { FC, useState, useMemo, useEffect } from "react";
// import { Select, Tag } from "antd";
// import {
//   FilterOutlined,
//   GlobalOutlined,
//   BranchesOutlined,
//   AreaChartOutlined,
//   CheckCircleFilled,
// } from "@ant-design/icons";
// import "./FilterBarComponent.css";

// interface FilterBarComponentProps {
//   selectedRunId?: string; // 👈 RunId passed to trigger reset on run change
//   transactions?: any[];
//   onSelectedUrlsChange: (urls: string[]) => void;
//   onSeletedTransactionChange: (transaction: any) => void;
//   onPercentageChange: (percent: any) => void;
// }

// export const FilterBarComponent: FC<FilterBarComponentProps> = ({
//   selectedRunId,
//   transactions = [],
//   onSelectedUrlsChange,
//   onSeletedTransactionChange,
//   onPercentageChange,
// }) => {
//   const [selectedUrls, setSelectedUrls] = useState<string[]>([]);
//   const [selectedTxns, setSelectedTxns] = useState<string[]>([]);
//   const [selectedPercent, setSelectedPercent] = useState<string>("p90");

//   // 💡 AUTO-RESET EFFECT: Jab bhi selectedRunId ya transactions list change hogi, filters reset honge
//   useEffect(() => {
//     setSelectedTxns([]);
//     setSelectedUrls([]);
//     onSeletedTransactionChange([]);
//     onSelectedUrlsChange([]);
//   }, [selectedRunId, transactions]);

//   // 1. Extract Unique Transaction Names (Parent Level)
//   const transOptions = useMemo(() => {
//     if (!Array.isArray(transactions)) return [];

//     const txnSet = new Set<string>();
//     transactions.forEach((t) => {
//       const name = t.transactionName || t.name || t.key;
//       if (name) txnSet.add(name);
//     });

//     return Array.from(txnSet).map((tr) => ({
//       label: tr,
//       value: tr,
//     }));
//   }, [transactions]);

//   // 2. Extract Unique Page URLs based on Selected Transactions (Children Level)
//   const urlOptions = useMemo(() => {
//     if (!Array.isArray(transactions)) return [];

//     // Agar Transaction Select hai to unka filter banao, warna Saare Transactions consider karo
//     const filteredTxns =
//       selectedTxns.length > 0
//         ? transactions.filter((t) =>
//             selectedTxns.includes(t.transactionName || t.name || t.key)
//           )
//         : transactions;

//     const urlSet = new Set<string>();

//     filteredTxns.forEach((txn) => {
//       // Direct property check (in case flat array ho)
//       if (txn.pageUrl || txn.url) {
//         urlSet.add(txn.pageUrl || txn.url);
//       }

//       // Children array traversing (Nested Structure support)
//       if (Array.isArray(txn.children)) {
//         txn.children.forEach((child: any) => {
//           if (child?.pageUrl || child?.url) {
//             urlSet.add(child.pageUrl || child.url);
//           }
//         });
//       }
//     });

//     return Array.from(urlSet).map((url) => ({
//       label: url,
//       value: url,
//     }));
//   }, [transactions, selectedTxns]);

//   // 3. Handle Transaction Change & Sync Pages
//   const handleTransChange = (values: string[]) => {
//     const selectedList = values || [];
//     setSelectedTxns(selectedList);
//     onSeletedTransactionChange(selectedList);

//     // Filter invalid URLs when transaction selection changes
//     if (selectedList.length > 0) {
//       const validUrls = new Set<string>();
//       transactions
//         .filter((t) => selectedList.includes(t.transactionName || t.name || t.key))
//         .forEach((txn) => {
//           if (txn.pageUrl || txn.url) validUrls.add(txn.pageUrl || txn.url);
//           if (Array.isArray(txn.children)) {
//             txn.children.forEach((child: any) => {
//               if (child?.pageUrl || child?.url) {
//                 validUrls.add(child.pageUrl || child.url);
//               }
//             });
//           }
//         });

//       // Retain only those selected URLs that exist in current transaction scope
//       const updatedUrls = selectedUrls.filter((url) => validUrls.has(url));
//       setSelectedUrls(updatedUrls);
//       onSelectedUrlsChange(updatedUrls);
//     } else {
//       // Clear URL selections if all transactions are deselected
//       setSelectedUrls([]);
//       onSelectedUrlsChange([]);
//     }
//   };

//   // 4. Handle URL Selection Change
//   const handleUrlChange = (values: string[]) => {
//     const selectedList = values || [];
//     setSelectedUrls(selectedList);
//     onSelectedUrlsChange(selectedList);
//   };

//   // 5. Handle Percentile Change
//   const handlePercentChange = (val: string) => {
//     setSelectedPercent(val);
//     onPercentageChange(val);
//   };

//   const activeFiltersCount = selectedUrls.length + selectedTxns.length;

//   return (
//     <div className="filter-bar-container">
//       {/* Header Info Badge */}
//       <div className="filter-brand-section">
//         <div className="filter-icon-wrapper">
//           <FilterOutlined className="filter-main-icon" />
//         </div>
//         <div className="filter-title-block">
//           <span className="filter-title">Analytics Filters</span>
//           <span className="filter-subtitle">Refine Performance Scope</span>
//         </div>
//         {activeFiltersCount > 0 && (
//           <Tag className="active-filters-tag">
//             <CheckCircleFilled /> {activeFiltersCount} Active
//           </Tag>
//         )}
//       </div>

//       {/* Input Controls */}
//       <div className="filter-controls-grid">
//         {/* Transactions Select */}
//         <div className="filter-input-group">
//           <div className="input-label">
//             <BranchesOutlined className="field-icon" />
//             <span>Transactions</span>
//             {selectedTxns.length > 0 && (
//               <span className="counter-pill">{selectedTxns.length}</span>
//             )}
//           </div>
//           <Select
//             mode="multiple"
//             allowClear
//             value={selectedTxns}
//             placeholder="All Transactions"
//             className="custom-filter-select"
//             popupClassName="custom-filter-dropdown"
//             options={transOptions}
//             onChange={handleTransChange}
//             maxTagCount="responsive"
//             maxTagPlaceholder={(omitted) => `+${omitted.length} Txns`}
//           />
//         </div>

//         {/* Target Pages Select */}
//         <div className="filter-input-group">
//           <div className="input-label">
//             <GlobalOutlined className="field-icon" />
//             <span>Target Pages</span>
//             {selectedUrls.length > 0 && (
//               <span className="counter-pill">{selectedUrls.length}</span>
//             )}
//           </div>
//           <Select
//             mode="multiple"
//             allowClear
//             value={selectedUrls}
//             placeholder={
//               urlOptions.length === 0
//                 ? "No pages available"
//                 : "All Page URLs"
//             }
//             className="custom-filter-select"
//             popupClassName="custom-filter-dropdown"
//             options={urlOptions}
//             onChange={handleUrlChange}
//             maxTagCount="responsive"
//             maxTagPlaceholder={(omitted) => `+${omitted.length} Pages`}
//           />
//         </div>

//         {/* Percentile Dropdown */}
//         <div className="filter-input-group percentile-group">
//           <div className="input-label">
//             <AreaChartOutlined className="field-icon" />
//             <span>Percentile</span>
//           </div>
//           <Select
//             value={selectedPercent}
//             className="custom-filter-select percentile-select"
//             popupClassName="custom-filter-dropdown"
//             onChange={handlePercentChange}
//             options={[
//               { label: "P50 (Median)", value: "p50" },
//               { label: "P90 (90th %)", value: "p90" },
//               { label: "P95 (95th %)", value: "p95" },
//               { label: "P99 (99th %)", value: "p99" },
//             ]}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// "use client";

// import React, { FC, useState, useMemo, useEffect, useRef } from "react";
// import { Select, Tag } from "antd";
// import {
//   FilterOutlined,
//   GlobalOutlined,
//   BranchesOutlined,
//   AreaChartOutlined,
//   CheckCircleFilled,
// } from "@ant-design/icons";
// import "./FilterBarComponent.css";

// interface FilterBarComponentProps {
//   selectedRunId?: string;
//   transactions?: any[];
//   onSelectedUrlsChange: (urls: string[]) => void;
//   onSeletedTransactionChange: (transaction: any) => void;
//   onPercentageChange: (percent: string) => void;
// }

// export const FilterBarComponent: FC<FilterBarComponentProps> = ({
//   selectedRunId,
//   transactions = [],
//   onSelectedUrlsChange,
//   onSeletedTransactionChange,
//   onPercentageChange,
// }) => {
//   const [selectedUrls, setSelectedUrls] = useState<string[]>([]);
//   const [selectedTxns, setSelectedTxns] = useState<string[]>([]);
  
//   // 💡 Default set to "90th" matching backend JSON key
//   const [selectedPercent, setSelectedPercent] = useState<string>("avg");

//   const prevRunIdRef = useRef<string | undefined>(selectedRunId);

//   // Reset filters ONLY when runId changes
//   useEffect(() => {
//     if (prevRunIdRef.current !== undefined && prevRunIdRef.current !== selectedRunId) {
//       setSelectedTxns([]);
//       setSelectedUrls([]);
//       onSeletedTransactionChange([]);
//       onSelectedUrlsChange([]);
//     }
//     prevRunIdRef.current = selectedRunId;
//   }, [selectedRunId]);

//   // 1. Extract Unique Transaction Names
//   const transOptions = useMemo(() => {
//     if (!Array.isArray(transactions)) return [];

//     const txnSet = new Set<string>();
//     transactions.forEach((t) => {
//       const name = t.transactionName || t.name || t.key;
//       if (name) txnSet.add(name);
//     });

//     return Array.from(txnSet).map((tr) => ({
//       label: tr,
//       value: tr,
//     }));
//   }, [transactions]);

//   // 2. Extract Unique Page URLs
//   const urlOptions = useMemo(() => {
//     if (!Array.isArray(transactions)) return [];

//     const filteredTxns =
//       selectedTxns.length > 0
//         ? transactions.filter((t) =>
//             selectedTxns.includes(t.transactionName || t.name || t.key)
//           )
//         : transactions;

//     const urlSet = new Set<string>();

//     filteredTxns.forEach((txn) => {
//       if (txn.pageUrl || txn.url) {
//         urlSet.add(txn.pageUrl || txn.url);
//       }

//       if (Array.isArray(txn.children)) {
//         txn.children.forEach((child: any) => {
//           if (child?.pageUrl || child?.url) {
//             urlSet.add(child.pageUrl || child.url);
//           }
//         });
//       }
//     });

//     return Array.from(urlSet).map((url) => ({
//       label: url,
//       value: url,
//     }));
//   }, [transactions, selectedTxns]);

//   // 3. Handle Transaction Change
//   const handleTransChange = (values: string[]) => {
//     const selectedList = values || [];
//     setSelectedTxns(selectedList);
//     onSeletedTransactionChange(selectedList);

//     if (selectedList.length > 0) {
//       const validUrls = new Set<string>();
//       transactions
//         .filter((t) => selectedList.includes(t.transactionName || t.name || t.key))
//         .forEach((txn) => {
//           if (txn.pageUrl || txn.url) validUrls.add(txn.pageUrl || txn.url);
//           if (Array.isArray(txn.children)) {
//             txn.children.forEach((child: any) => {
//               if (child?.pageUrl || child?.url) {
//                 validUrls.add(child.pageUrl || child.url);
//               }
//             });
//           }
//         });

//       const updatedUrls = selectedUrls.filter((url) => validUrls.has(url));
//       setSelectedUrls(updatedUrls);
//       onSelectedUrlsChange(updatedUrls);
//     } else {
//       setSelectedUrls([]);
//       onSelectedUrlsChange([]);
//     }
//   };

//   // 4. Handle URL Selection Change
//   const handleUrlChange = (values: string[]) => {
//     const selectedList = values || [];
//     setSelectedUrls(selectedList);
//     onSelectedUrlsChange(selectedList);
//   };

//   // 5. Handle Percentile / Average Change
//   const handlePercentChange = (val: string) => {
//     setSelectedPercent(val);
//     onPercentageChange(val); // Passes "90th", "70th", "50th", or "avg"
//   };

//   const activeFiltersCount = selectedUrls.length + selectedTxns.length;

//   return (
//     <div className="filter-bar-container">
//       {/* Header Info Badge */}
//       <div className="filter-brand-section">
//         <div className="filter-icon-wrapper">
//           <FilterOutlined className="filter-main-icon" />
//         </div>
//         <div className="filter-title-block">
//           <span className="filter-title">Analytics Filters</span>
//           <span className="filter-subtitle">Refine Performance Scope</span>
//         </div>
//         {activeFiltersCount > 0 && (
//           <Tag className="active-filters-tag">
//             <CheckCircleFilled /> {activeFiltersCount} Active
//           </Tag>
//         )}
//       </div>

//       {/* Input Controls */}
//       <div className="filter-controls-grid">
//         {/* Transactions Select */}
//         <div className="filter-input-group">
//           <div className="input-label">
//             <BranchesOutlined className="field-icon" />
//             <span>Transactions</span>
//             {selectedTxns.length > 0 && (
//               <span className="counter-pill">{selectedTxns.length}</span>
//             )}
//           </div>
//           <Select
//             mode="multiple"
//             allowClear
//             value={selectedTxns}
//             placeholder="All Transactions"
//             className="custom-filter-select"
//             popupClassName="custom-filter-dropdown"
//             options={transOptions}
//             onChange={handleTransChange}
//             maxTagCount="responsive"
//             maxTagPlaceholder={(omitted) => `+${omitted.length} Txns`}
//           />
//         </div>

//         {/* Target Pages Select */}
//         <div className="filter-input-group">
//           <div className="input-label">
//             <GlobalOutlined className="field-icon" />
//             <span>Target Pages</span>
//             {selectedUrls.length > 0 && (
//               <span className="counter-pill">{selectedUrls.length}</span>
//             )}
//           </div>
//           <Select
//             mode="multiple"
//             allowClear
//             value={selectedUrls}
//             placeholder={
//               urlOptions.length === 0
//                 ? "No pages available"
//                 : "All Page URLs"
//             }
//             className="custom-filter-select"
//             popupClassName="custom-filter-dropdown"
//             options={urlOptions}
//             onChange={handleUrlChange}
//             maxTagCount="responsive"
//             maxTagPlaceholder={(omitted) => `+${omitted.length} Pages`}
//           />
//         </div>

//         {/* Percentile / Metric Type Dropdown */}
//         <div className="filter-input-group percentile-group">
//           <div className="input-label">
//             <AreaChartOutlined className="field-icon" />
//             <span>Metric Type</span>
//           </div>
//           <Select
//             value={selectedPercent}
//             className="custom-filter-select percentile-select"
//             popupClassName="custom-filter-dropdown"
//             onChange={handlePercentChange}
//             options={[
//               { label: "P90 (90th %)", value: "90th" },
//               { label: "P70 (70th %)", value: "70th" },
//               { label: "P50 (Median)", value: "50th" },
//               { label: "AVG (Average)", value: "avgData" },
//             ]}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };


"use client";

import React, { FC, useState, useMemo, useEffect, useRef } from "react";
import { Select, Tag } from "antd";
import {
  FilterOutlined,
  GlobalOutlined,
  BranchesOutlined,
  AreaChartOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";
import "./FilterBarComponent.css";

interface FilterBarComponentProps {
  selectedRunId?: string;
  transactions?: any[];
  onSelectedUrlsChange: (urls: string[]) => void;
  onSeletedTransactionChange: (transaction: any) => void;
  onPercentageChange: (percent: string) => void;
}

export const FilterBarComponent: FC<FilterBarComponentProps> = ({
  selectedRunId,
  transactions = [],
  onSelectedUrlsChange,
  onSeletedTransactionChange,
  onPercentageChange,
}) => {
  const [selectedUrls, setSelectedUrls] = useState<string[]>([]);
  const [selectedTxns, setSelectedTxns] = useState<string[]>([]);
  
  // 💡 Default value set to "avg" to match the default view requested
  const [selectedPercent, setSelectedPercent] = useState<string>("avg");

  const prevRunIdRef = useRef<string | undefined>(selectedRunId);

  // Reset filters ONLY when runId changes
  useEffect(() => {
    if (prevRunIdRef.current !== undefined && prevRunIdRef.current !== selectedRunId) {
      setSelectedTxns([]);
      setSelectedUrls([]);
      onSeletedTransactionChange([]);
      onSelectedUrlsChange([]);
    }
    prevRunIdRef.current = selectedRunId;
  }, [selectedRunId]);

  // 1. Extract Unique Transaction Names
  const transOptions = useMemo(() => {
    if (!Array.isArray(transactions)) return [];

    const txnSet = new Set<string>();
    transactions.forEach((t) => {
      const name = t.transactionName || t.name || t.key;
      if (name) txnSet.add(name);
    });

    return Array.from(txnSet).map((tr) => ({
      label: tr,
      value: tr,
    }));
  }, [transactions]);

  // 2. Extract Unique Page URLs
  const urlOptions = useMemo(() => {
    if (!Array.isArray(transactions)) return [];

    const filteredTxns =
      selectedTxns.length > 0
        ? transactions.filter((t) =>
            selectedTxns.includes(t.transactionName || t.name || t.key)
          )
        : transactions;

    const urlSet = new Set<string>();

    filteredTxns.forEach((txn) => {
      if (txn.pageUrl || txn.url) {
        urlSet.add(txn.pageUrl || txn.url);
      }

      if (Array.isArray(txn.children)) {
        txn.children.forEach((child: any) => {
          if (child?.pageUrl || child?.url) {
            urlSet.add(child.pageUrl || child.url);
          }
        });
      }
    });

    return Array.from(urlSet).map((url) => ({
      label: url,
      value: url,
    }));
  }, [transactions, selectedTxns]);

  // 3. Handle Transaction Change
  const handleTransChange = (values: string[]) => {
    const selectedList = values || [];
    setSelectedTxns(selectedList);
    onSeletedTransactionChange(selectedList);

    if (selectedList.length > 0) {
      const validUrls = new Set<string>();
      transactions
        .filter((t) => selectedList.includes(t.transactionName || t.name || t.key))
        .forEach((txn) => {
          if (txn.pageUrl || txn.url) validUrls.add(txn.pageUrl || txn.url);
          if (Array.isArray(txn.children)) {
            txn.children.forEach((child: any) => {
              if (child?.pageUrl || child?.url) {
                validUrls.add(child.pageUrl || child.url);
              }
            });
          }
        });

      const updatedUrls = selectedUrls.filter((url) => validUrls.has(url));
      setSelectedUrls(updatedUrls);
      onSelectedUrlsChange(updatedUrls);
    } else {
      setSelectedUrls([]);
      onSelectedUrlsChange([]);
    }
  };

  // 4. Handle URL Selection Change
  const handleUrlChange = (values: string[]) => {
    const selectedList = values || [];
    setSelectedUrls(selectedList);
    onSelectedUrlsChange(selectedList);
  };

  // 5. Handle Percentile / Average Change
  const handlePercentChange = (val: string) => {
    setSelectedPercent(val);
    onPercentageChange(val); // Sends "avg", "90th", "70th", or "50th"
  };

  const activeFiltersCount = selectedUrls.length + selectedTxns.length;

  return (
    <div className="filter-bar-container">
      {/* Header Info Badge */}
      <div className="filter-brand-section">
        <div className="filter-icon-wrapper">
          <FilterOutlined className="filter-main-icon" />
        </div>
        <div className="filter-title-block">
          <span className="filter-title">Analytics Filters</span>
          <span className="filter-subtitle">Refine Performance Scope</span>
        </div>
        {activeFiltersCount > 0 && (
          <Tag className="active-filters-tag">
            <CheckCircleFilled /> {activeFiltersCount} Active
          </Tag>
        )}
      </div>

      {/* Input Controls */}
      <div className="filter-controls-grid">
        {/* Transactions Select */}
        <div className="filter-input-group">
          <div className="input-label">
            <BranchesOutlined className="field-icon" />
            <span>Transactions</span>
            {selectedTxns.length > 0 && (
              <span className="counter-pill">{selectedTxns.length}</span>
            )}
          </div>
          <Select
            mode="multiple"
            allowClear
            value={selectedTxns}
            placeholder="All Transactions"
            className="custom-filter-select"
            popupClassName="custom-filter-dropdown"
            options={transOptions}
            onChange={handleTransChange}
            maxTagCount="responsive"
            maxTagPlaceholder={(omitted) => `+${omitted.length} Txns`}
          />
        </div>

        {/* Target Pages Select */}
        <div className="filter-input-group">
          <div className="input-label">
            <GlobalOutlined className="field-icon" />
            <span>Target Pages</span>
            {selectedUrls.length > 0 && (
              <span className="counter-pill">{selectedUrls.length}</span>
            )}
          </div>
          <Select
            mode="multiple"
            allowClear
            value={selectedUrls}
            placeholder={
              urlOptions.length === 0
                ? "No pages available"
                : "All Page URLs"
            }
            className="custom-filter-select"
            popupClassName="custom-filter-dropdown"
            options={urlOptions}
            onChange={handleUrlChange}
            maxTagCount="responsive"
            maxTagPlaceholder={(omitted) => `+${omitted.length} Pages`}
          />
        </div>

        {/* Percentile / Metric Type Dropdown */}
        <div className="filter-input-group percentile-group">
          <div className="input-label">
            <AreaChartOutlined className="field-icon" />
            <span>Metric Type</span>
          </div>
          <Select
            value={selectedPercent}
            className="custom-filter-select percentile-select"
            popupClassName="custom-filter-dropdown"
            onChange={handlePercentChange}
            options={[
              { label: "AVG (Average)", value: "avg" }, // 🛠️ FIX: Changed "avgData" to "avg"
              { label: "P90 (90th %)", value: "90th" },
              { label: "P70 (70th %)", value: "70th" },
              { label: "P50 (Median)", value: "50th" },
            ]}
          />
        </div>
      </div>
    </div>
  );
};