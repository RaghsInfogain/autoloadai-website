'use client';

import React, { useState, useEffect, useCallback, ChangeEvent } from 'react';
import axios from 'axios';
import './script-distribution-manager.css';
import { END_POINTS } from '@/constants/EndPoints';
// import { END_POINTS } from '../../../../utilities/EndPoint';

// Interface Definitions
export interface OnPremOption {
  domain: string;
  port: string | number;
  [key: string]: any;
}

export interface DistributionRowData {
  type: 'Cloud' | 'On-Prem';
  zone: string;
  onPremLg: string;
  percentage: number;
}

interface DistributionRowProps {
  index: number;
  rowData: DistributionRowData;
  allRows: DistributionRowData[];
  zones: string[];
  onPremOptions: OnPremOption[];
  updateRow: (index: number, newData: DistributionRowData) => void;
  removeRow: (index: number) => void;
}

interface DistributionManagerProps {
  onPremOptions?: OnPremOption[];
  onStrategyChange?: (rows: DistributionRowData[]) => void;
  userPerLg?: number | string;
  machineType?: string;
}

const DistributionRow: React.FC<DistributionRowProps> = ({
  index,
  rowData,
  allRows,
  zones,
  onPremOptions,
  updateRow,
  removeRow,
}) => {
  const handleChange = (field: keyof DistributionRowData, value: any) => {
    const newData: DistributionRowData = { ...rowData, [field]: value };
    if (field === 'type') {
      newData.zone = '';
      newData.onPremLg = '';
    }
    updateRow(index, newData);
  };

  const isOptionSelected = (val: string, field: 'zone' | 'onPremLg') => {
    return allRows.some((row, i) => i !== index && row[field] === val && val !== '');
  };

  // Row is incomplete if it's Cloud without a zone, or On-Prem without an LG
  const isRowIncomplete = rowData.type === 'Cloud' ? !rowData.zone : !rowData.onPremLg;

  return (
    <div className={`dist-row-container ${isRowIncomplete ? 'row-has-error' : ''}`}>
      {/* Type Selector */}
      <div className="col-type">
        <select
          className="dist-select"
          value={rowData.type}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            handleChange('type', e.target.value as 'Cloud' | 'On-Prem')
          }
        >
          <option value="Cloud">Cloud</option>
          <option value="On-Prem">On-Prem</option>
        </select>
      </div>

      {/* Target Zone or LG Selector */}
      <div className="col-flex-main">
        {rowData.type === 'Cloud' ? (
          <div className="cloud-inputs">
            <select
              className={`dist-select ${!rowData.zone ? 'input-invalid' : ''}`}
              value={rowData.zone}
              onChange={(e: ChangeEvent<HTMLSelectElement>) => handleChange('zone', e.target.value)}
            >
              <option value="">Select Zone</option>
              {zones.map((z) => (
                <option key={z} value={z} disabled={isOptionSelected(z, 'zone')}>
                  {z}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <select
            className={`dist-select ${!rowData.onPremLg ? 'input-invalid' : ''}`}
            value={rowData.onPremLg}
            onChange={(e: ChangeEvent<HTMLSelectElement>) => handleChange('onPremLg', e.target.value)}
          >
            <option value="">Select LG</option>
            {onPremOptions.map((lg) => {
              const val = `${lg.domain}:${lg.port}`;
              return (
                <option key={val} value={val} disabled={isOptionSelected(val, 'onPremLg')}>
                  {lg.domain}
                </option>
              );
            })}
          </select>
        )}
      </div>

      {/* Percentage Input */}
      <div className="col-percent percent-wrapper">
        <input
          type="number"
          className={`dist-input ${rowData.percentage <= 0 ? 'input-invalid' : ''}`}
          value={rowData.percentage}
          min="1"
          max="100"
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            const val = parseInt(e.target.value, 10);
            handleChange('percentage', !isNaN(val) && val > 0 ? val : 0);
          }}
        />
        <span className="percent-symbol">%</span>
      </div>

      {/* Remove Action Button */}
      <div className="col-action">
        <button
          type="button"
          className="delete-btn"
          onClick={() => removeRow(index)}
          title="Remove Injector"
        >
          ×
        </button>
      </div>
    </div>
  );
};

const DistributionManager: React.FC<DistributionManagerProps> = ({
  onPremOptions = [],
  onStrategyChange,
  userPerLg,
  machineType,
}) => {
  const [zones, setZones] = useState<string[]>([]);
  const [rows, setRows] = useState<DistributionRowData[]>([
    { type: 'Cloud', zone: '', onPremLg: '', percentage: 100 },
  ]);

  // 1. Fetch GCP Zones on mount
  useEffect(() => {
    const getAllZone = () => {
      const url = END_POINTS.CLOUD_INFO_GCP_ZONE_API;
      axios
        .get(url)
        .then((res) => setZones(res.data || []))
        .catch(() => setZones([]));
    };
    getAllZone();
  }, []);

  // 2. Sync state changes up to parent component
  useEffect(() => {
    if (onStrategyChange) {
      onStrategyChange(rows);
    }
  }, [rows, onStrategyChange]);

  const addRow = () => {
    setRows((prev) => [...prev, { type: 'Cloud', zone: '', onPremLg: '', percentage: 0 }]);
  };

  const removeRow = (index: number) => {
    if (rows.length > 1) {
      setRows((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const updateRow = useCallback((index: number, newData: DistributionRowData) => {
    setRows((prev) => {
      const next = [...prev];
      next[index] = newData;
      return next;
    });
  }, []);

  const total = rows.reduce((acc, row) => acc + (row.percentage || 0), 0);
  const isValid = total === 100;

  return (
    <div className="distribution-container">
      <div className="dist-header-wrapper">
        <h4 className="distribution-title">Load Distribution</h4>
        
        {/* Read-only info badges if passed */}
        {(machineType || userPerLg) && (
          <div className="info-badges">
            {machineType && <span className="dist-badge">Machine: {machineType}</span>}
            {userPerLg && <span className="dist-badge">Users/LG: {userPerLg}</span>}
          </div>
        )}
      </div>

      {/* Grid Headers */}
      <div className="dist-header-row">
        <span className="col-type">Type</span>
        <span className="col-flex-main">Configuration (Zone / LG)</span>
        <span className="col-percent">Load %</span>
        <span className="col-action"></span>
      </div>

      {/* Rows */}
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

      {/* Footer Controls */}
      <div className="dist-footer">
        <button className="add-lg-btn" type="button" onClick={addRow}>
          + Add Injector
        </button>
        <div className={`total-status ${isValid ? 'status-valid' : 'status-invalid'}`}>
          Total: <strong>{total}%</strong> {isValid ? '✓' : '(Must be 100%)'}
        </div>
      </div>
    </div>
  );
};

export default DistributionManager;