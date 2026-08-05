// import React, { useState, useEffect, useCallback } from 'react';
// import axios from 'axios';
// import './scenario-distribution-manager.css';
// import { Card } from 'antd';
// import { END_POINTS } from '@/constants/EndPoints';

// const DistributionRow = ({ index, rowData, allRows, zones, onPremOptions, updateRow, removeRow }) => {
//     const handleChange = (field, value) => {
//         const newData = { ...rowData, [field]: value };
//         if (field === 'type') { 
//             newData.zone = ''; 
//             newData.onPremLg = ''; 
//         }
//         updateRow(index, newData);
//     };

//     const isOptionSelected = (val, field) => {
//         return allRows.some((row, i) => i !== index && row[field] === val && val !== '');
//     };

//     const isRowIncomplete = rowData.type === 'Cloud' ? !rowData.zone : !rowData.onPremLg;

//     return (
//         <div className={`row-container ${isRowIncomplete ? 'row-has-error' : ''}`}>
//             <div className="col-type">
//                 <select className="dist-select" value={rowData.type} onChange={(e) => handleChange('type', e.target.value)}>
//                     <option value="Cloud">Cloud</option>
//                     <option value="On-Prem">On-Prem</option>
//                 </select>
//             </div>

//             <div className="col-flex-main">
//                 {rowData.type === 'Cloud' ? (
//                     <div className="cloud-inputs">
//                         <select 
//                             className={`dist-select ${!rowData.zone ? 'input-invalid' : ''}`} 
//                             value={rowData.zone} 
//                             onChange={(e) => handleChange('zone', e.target.value)}
//                         >
//                             <option value="">Select Zone</option>
//                             {zones.map(z => (
//                                 <option key={z} value={z} disabled={isOptionSelected(z, 'zone')}>{z}</option>
//                             ))}
//                         </select>
//                     </div>
//                 ) : (
//                     <select 
//                         className={`dist-select ${!rowData.onPremLg ? 'input-invalid' : ''}`} 
//                         value={rowData.onPremLg || ''} 
//                         onChange={(e) => handleChange('onPremLg', e.target.value)}
//                     >
//                         <option value="">Select LG</option>
//                         {onPremOptions.map(lg => {
//                             const val = `${lg.domain}:${lg.port}`;
//                             return (
//                                 <option key={val} value={val} disabled={isOptionSelected(val, 'onPremLg')}>
//                                     {lg.domain}
//                                 </option>
//                             );
//                         })}
//                     </select>
//                 )}
//             </div>

//             <div className="col-percent percent-wrapper">
//                 <input 
//                     type="number" 
//                     className={`dist-input ${(rowData.percentage <= 0) ? 'input-invalid' : ''}`} 
//                     value={rowData.percentage} 
//                     min="1" 
//                     max="100"
//                     onChange={(e) => {
//                         const val = parseInt(e.target.value);
//                         handleChange('percentage', val > 0 ? val : 0);
//                     }} 
//                 />
//                 <span className="percent-symbol">%</span>
//             </div>
            
//             <div className="col-action">
//                 <button className="delete-btn" onClick={() => removeRow(index)} title="Remove Injector">×</button>
//             </div>
//         </div>
//     );
// };

// // ADDED machineType and usersPerLg props to display them
// const ScenarioDistributionManager = ({ onPremOptions = [], onStrategyChange, initialData, machineType, usersPerLg }) => {
//     const [zones, setZones] = useState([]);
//     const [rows, setRows] = useState([]);

//     // Safely sync initial data without triggering a dirty state
//     useEffect(() => {
//         if (initialData && initialData.length > 0) {
//             setRows(initialData);
//             if (onStrategyChange) onStrategyChange(initialData, false);
//         } else {
//             const defaultRows = [{ type: 'Cloud', zone: '', onPremLg: '', percentage: 100 }];
//             setRows(defaultRows);
//             if (onStrategyChange) onStrategyChange(defaultRows, false);
//         }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [initialData]);

//     useEffect(() => {
//         const getAllZone = () => {
//             const url = END_POINTS.CLOUD_INFO_GCP_ZONE_API;
//             axios.get(url)
//                 .then(res => setZones(res.data || []))
//                 .catch(() => setZones([]));
//         };
//         getAllZone();
//     }, []);

//     // Explicit Action Handlers -> These accurately trigger the Dirty State
//     const addRow = () => {
//         const newRows = [...rows, { type: 'Cloud', zone: '', onPremLg: '', percentage: 0 }];
//         setRows(newRows);
//         if (onStrategyChange) onStrategyChange(newRows, true);
//     };
    
//     const removeRow = (index) => {
//         if (rows.length > 1) {
//             const newRows = rows.filter((_, i) => i !== index);
//             setRows(newRows);
//             if (onStrategyChange) onStrategyChange(newRows, true);
//         }
//     };

//     const updateRow = useCallback((index, newData) => {
//         setRows(prev => {
//             const next = [...prev];
//             next[index] = newData;
//             if (onStrategyChange) onStrategyChange(next, true);
//             return next;
//         });
//     }, [onStrategyChange]);

//     const total = rows.reduce((acc, row) => acc + (row.percentage || 0), 0);
//     const isValid = total === 100;

//     return (
//         <div className="scenario-distribution-container">
//             <div className="dist-header-wrapper">
//                 <h4 className="distribution-title">Load Distribution</h4>
                
//                 {/* UNCOMMENTED: Displaying the values fetched from the API */}
//                 {/* <div className="fixed-config-display" >
//                     <div className="config-badge">
//                         <span style={{ color: '#595959', fontWeight: 500, marginRight: '8px' }}>Machine Type:</span>
//                         <span style={{ color: '#1890ff', fontWeight: 600 }}>{machineType}</span>
//                     </div>
//                     <div className="config-badge" >
//                         <span style={{ color: '#595959', fontWeight: 500, marginRight: '8px' }}>Users/LG:</span>
//                         <span style={{ color: '#1890ff', fontWeight: 600 }}>{usersPerLg}</span>
//                     </div>
//                 </div> */}
//             </div>
//                 <div className="footer">
//                 <button className="add-btn" type="button" onClick={addRow}>+ Add lg</button>

//                 <div className={`total-status ${isValid ? 'status-valid' : 'status-invalid'}`}>
//                     Total: {total}% {isValid ? '✓' : '(Must be 100%)'}
//                 </div>
//             </div>

//             <div className="header-row">
//                 <span className="col-type">TE</span>
//                 <span className="col-flex-main">Configuration (Zone / LG)</span>
//                 <span className="col-percent">Load %</span>
//                 <span className="col-action"></span>
//             </div>

//             <Card className="distribution-card" size="small" bordered={false}>
            
//             {rows.map((row, index) => (
//                 <DistributionRow 
//                     key={index} 
//                     index={index} 
//                     rowData={row} 
//                     allRows={rows} 
//                     zones={zones} 
//                     onPremOptions={onPremOptions} 
//                     updateRow={updateRow} 
//                     removeRow={removeRow} 
//                 />
//             ))}
//             </Card>


//         </div>
//     );
// };

// export default ScenarioDistributionManager;

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Card, Select, InputNumber, Button, Tooltip, message } from 'antd';
import { PlusOutlined, DeleteOutlined, CheckCircleOutlined, WarningOutlined } from '@ant-design/icons';
import { END_POINTS } from '@/constants/EndPoints';
import './scenario-distribution-manager.css';

const { Option } = Select;

// --- Interfaces ---
interface DistributionRowData {
    type: 'Cloud' | 'On-Prem';
    zone: string;
    onPremLg: string;
    percentage: number;
}

interface ScenarioDistributionManagerProps {
    onPremOptions?: any[];
    onStrategyChange?: (data: DistributionRowData[], isDirty: boolean) => void;
    initialData?: DistributionRowData[];
    machineType?: string;
    usersPerLg?: number | string;
}

// --- Sub-Component: DistributionRow ---
const DistributionRow = ({ index, rowData, allRows, zones, onPremOptions, updateRow, removeRow }: any) => {
    
    const isOptionSelected = (val: string, field: string) => {
        return allRows.some((row: any, i: number) => i !== index && row[field] === val && val !== '');
    };

    const isRowIncomplete = rowData.type === 'Cloud' ? !rowData.zone : !rowData.onPremLg;

    return (
        <div className={`row-container ${isRowIncomplete ? 'row-has-error' : ''}`} style={{ display: 'flex', gap: '10px', marginBottom: '8px', alignItems: 'center' }}>
            {/* TE Type Selection */}
            <div className="col-type" style={{ width: '120px' }}>
                <Select 
                    style={{ width: '100%' }} 
                    value={rowData.type} 
                    onChange={(val) => updateRow(index, { ...rowData, type: val, zone: '', onPremLg: '' })}
                >
                    <Option value="Cloud">Cloud</Option>
                    <Option value="On-Prem">On-Prem</Option>
                </Select>
            </div>

            {/* Configuration Selection */}
            <div className="col-flex-main" style={{ flex: 1 }}>
                {rowData.type === 'Cloud' ? (
                    <Select
                        placeholder="Select Zone"
                        style={{ width: '100%' }}
                        status={!rowData.zone ? 'error' : ''}
                        value={rowData.zone || undefined}
                        onChange={(val) => updateRow(index, { ...rowData, zone: val })}
                    >
                        {zones.map((z: string) => (
                            <Option key={z} value={z} disabled={isOptionSelected(z, 'zone')}>{z}</Option>
                        ))}
                    </Select>
                ) : (
                    <Select
                        placeholder="Select LG"
                        style={{ width: '100%' }}
                        status={!rowData.onPremLg ? 'error' : ''}
                        value={rowData.onPremLg || undefined}
                        onChange={(val) => updateRow(index, { ...rowData, onPremLg: val })}
                    >
                        {onPremOptions.map((lg: any) => {
                            const val = `${lg.domain}:${lg.port}`;
                            return (
                                <Option key={val} value={val} disabled={isOptionSelected(val, 'onPremLg')}>
                                    {lg.domain}
                                </Option>
                            );
                        })}
                    </Select>
                )}
            </div>

            {/* Percentage Input */}
            <div className="col-percent" style={{ width: '100px' }}>
                <InputNumber
                    min={0}
                    max={100}
                    style={{ width: '100%' }}
                    formatter={value => `${value}%`}
                    parser={value => value!.replace('%', '') as any}
                    value={rowData.percentage}
                    status={rowData.percentage <= 0 ? 'error' : ''}
                    onChange={(val) => updateRow(index, { ...rowData, percentage: val || 0 })}
                />
            </div>
            
            {/* Delete Action */}
            <div className="col-action">
                <Button 
                    type="text" 
                    danger 
                    icon={<DeleteOutlined />} 
                    onClick={() => removeRow(index)} 
                    disabled={allRows.length <= 1}
                />
            </div>
        </div>
    );
};

// --- Main Component ---
const ScenarioDistributionManager: React.FC<ScenarioDistributionManagerProps> = ({ 
    onPremOptions = [], 
    onStrategyChange, 
    initialData, 
    machineType, 
    usersPerLg 
}) => {
    const [zones, setZones] = useState<string[]>([]);
    const [rows, setRows] = useState<DistributionRowData[]>([]);

    // Sync Initial Data
    useEffect(() => {
        if (initialData && initialData.length > 0) {
            setRows(initialData);
        } else {
            setRows([{ type: 'Cloud', zone: '', onPremLg: '', percentage: 100 }]);
        }
    }, [initialData]);

    // Fetch Zones
    useEffect(() => {
    // ✅ Axios ko batao ki data 'string[]' ka array aayega
    axios.get<string[]>(END_POINTS.CLOUD_INFO_GCP_ZONE_API)
        .then(res => {
            // ✅ Double check: Agar res.data array hai tabhi state update karo
            if (Array.isArray(res.data)) {
                setZones(res.data);
            } else {
                setZones([]);
            }
        })
        .catch(() => {
            setZones([]);
        });
}, []);

    // Central Update Logic (Avoids Infinite Loops)
    const handleRowsUpdate = (newRows: DistributionRowData[]) => {
        setRows(newRows);
        if (onStrategyChange) {
            onStrategyChange(newRows, true);
        }
    };

    const addRow = () => {
        const newRows: DistributionRowData[] = [...rows, { type: 'Cloud', zone: '', onPremLg: '', percentage: 0 }];
        handleRowsUpdate(newRows);
    };
    
    const removeRow = (index: number) => {
        const newRows = rows.filter((_, i) => i !== index);
        handleRowsUpdate(newRows);
    };

    const updateRow = (index: number, newData: DistributionRowData) => {
        const newRows = [...rows];
        newRows[index] = newData;
        handleRowsUpdate(newRows);
    };

    const total = rows.reduce((acc, row) => acc + (Number(row.percentage) || 0), 0);
    const isValid = total === 100;

    return (
        <div className="scenario-distribution-container">
            <Card 
                title={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Load Distribution Strategy</span>
                        <div style={{ fontSize: '12px', fontWeight: 'normal' }}>
                            {machineType && <span style={{ marginRight: '15px' }}>Type: <b>{machineType}</b></span>}
                            {usersPerLg && <span>Users/LG: <b>{usersPerLg}</b></span>}
                        </div>
                    </div>
                }
                size="small"
                className="distribution-card"
                actions={[
                    <div style={{ padding: '0 15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <Button type="dashed" icon={<PlusOutlined />} onClick={addRow}>Add Injector (LG)</Button>
                        <div className={`total-status ${isValid ? 'text-success' : 'text-danger'}`} style={{ fontWeight: 'bold' }}>
                            {isValid ? <CheckCircleOutlined /> : <WarningOutlined />} Total: {total}% 
                            {!isValid && <span style={{ fontSize: '11px', marginLeft: '5px' }}>(Must be 100%)</span>}
                        </div>
                    </div>
                ]}
            >
                {/* Table Header */}
                <div className="header-row" >
                    <span style={{ width: '120px' }}>TE Type</span>
                    <span style={{ flex: 1 }}>Configuration (Zone / LG)</span>
                    <span style={{ width: '100px' }}>Load %</span>
                    <span style={{ width: '32px' }}></span>
                </div>

                {/* Rows */}
                <div style={{ minHeight: '100px' }}>
                    {rows.map((row, index) => (
                        <DistributionRow 
                            key={index} 
                            index={index} 
                            rowData={row} 
                            allRows={rows} 
                            zones={zones} 
                            onPremOptions={onPremOptions} 
                            updateRow={updateRow} 
                            removeRow={removeRow} 
                        />
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default ScenarioDistributionManager;