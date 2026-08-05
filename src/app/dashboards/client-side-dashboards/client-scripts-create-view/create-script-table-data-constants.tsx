import React from 'react';
import { Input, Select, Button, Tag, Tooltip } from 'antd';
import { PlusOutlined, DeleteOutlined, SaveOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { ColumnsType } from 'antd/es/table';

interface ColumnProps {
  handleChange?: (dataIndex: string, key: any, value: any) => void;
  handleAddRowLine?: (index: number) => void;
  handleRemoveRow?: (index: number) => void;
  handleUpdateRow?: (record: any) => void;
  pageNavHandleChange?: (dataIndex: string, key: any, value: any) => void;
  handleNAVAddRowLine?: (index: number) => void;
  handleNAVRemoveRow?: (index: number) => void;
}

export const UI_FLOW_CREAT_SCRIPT_TABLE_COLUMN = ({
  handleChange,
  handleAddRowLine,
  handleRemoveRow,
  handleUpdateRow,
}: ColumnProps): ColumnsType<any> => [
  {
    title: 'TRANSACTION NAME',
    dataIndex: 'testCaseName',
    key: 'testCaseName',
    width: 170,
    render: (text, record) => (
      <Input
        value={text}
        placeholder="Build_Model_..."
        onChange={(e) => handleChange?.('testCaseName', record.key || record.id, e.target.value)}
      />
    ),
  },
  {
    title: 'TEST STEP',
    dataIndex: 'step',
    key: 'step',
    width: 80,
    align: 'center',
    render: (text, _, index) => (
      <span style={{ fontWeight: 600, color: '#64748b' }}>{text || index + 1}</span>
    ),
  },
  {
    title: 'OBJECT NAME',
    dataIndex: 'objectName',
    key: 'objectName',
    width: 150,
    render: (text, record) => (
      <Input
        value={text}
        placeholder="Model_Dr..."
        onChange={(e) => handleChange?.('objectName', record.key || record.id, e.target.value)}
      />
    ),
  },
  {
    title: 'ACTION',
    dataIndex: 'action',
    key: 'action',
    width: 140,
    render: (text, record) => (
      <Select
        value={text || 'Click'}
        onChange={(val) => handleChange?.('action', record.key || record.id, val)}
        options={[
          { value: 'Navigate', label: '⚡ Navigate' },
          { value: 'ThinkTime', label: '🕒 ThinkTime' },
          { value: 'Click', label: '🎯 Click' },
          { value: 'SetText', label: '✍️ SetText' },
        ]}
        style={{ width: '100%' }}
      />
    ),
  },
  {
    title: 'PARAMETER',
    dataIndex: 'parameter',
    key: 'parameter',
    width: 140,
    render: (text, record) => (
      <Input
        value={text}
        placeholder="Parameter / URL"
        onChange={(e) => handleChange?.('parameter', record.key || record.id, e.target.value)}
      />
    ),
  },
  {
    title: 'LOCATOR TYPE',
    dataIndex: 'locator',
    key: 'locator',
    width: 120,
    align: 'center',
    render: (text) => (
      <Tag color={text === 'XPATH' ? 'processing' : 'default'} style={{ fontWeight: 700, fontFamily: 'monospace' }}>
        {text || 'XPATH'}
      </Tag>
    ),
  },
  {
    title: 'SELECTOR / IDENTIFIER',
    dataIndex: 'selector',
    key: 'selector',
    width: 220,
    render: (text, record) => (
      <Input
        value={text}
        placeholder="//button[@class='...']"
        style={{ fontFamily: 'monospace', fontSize: '12px' }}
        onChange={(e) => handleChange?.('selector', record.key || record.id, e.target.value)}
      />
    ),
  },
  {
    title: 'CONTROLS',
    key: 'controls',
    width: 120,
    align: 'center',
    render: (_, record, index) => (
      <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
        <Tooltip title="Add Step Below">
          <Button type="text" icon={<PlusOutlined />} onClick={() => handleAddRowLine?.(index)} />
        </Tooltip>
        {record.id && (
          <Tooltip title="Update Row">
            <Button type="text" icon={<SaveOutlined style={{ color: '#0284c7' }} />} onClick={() => handleUpdateRow?.(record)} />
          </Tooltip>
        )}
        <Tooltip title="Delete Step">
          <Button type="text" danger icon={<DeleteOutlined />} onClick={() => handleRemoveRow?.(index)} />
        </Tooltip>
      </div>
    ),
  },
];

export const PAGE_NAV_CREATE_SCRIPT_TABLE_COLUMN = ({
  pageNavHandleChange,
  handleNAVAddRowLine,
  handleNAVRemoveRow,
}: ColumnProps): ColumnsType<any> => [
  {
    title: 'TEST CASE NAME',
    dataIndex: 'testCasesName',
    key: 'testCasesName',
    render: (text, record) => (
      <Input
        value={text}
        onChange={(e) => pageNavHandleChange?.('testCasesName', record.key || record.id, e.target.value)}
      />
    ),
  },
  {
    title: 'PAGE PATH / URL',
    dataIndex: 'pagePathUrl',
    key: 'pagePathUrl',
    render: (text, record) => (
      <Input
        value={text}
        placeholder="/dashboard/..."
        onChange={(e) => pageNavHandleChange?.('pagePathUrl', record.key || record.id, e.target.value)}
      />
    ),
  },
  {
    title: 'TIMER (MS)',
    dataIndex: 'timerValue',
    key: 'timerValue',
    width: 140,
    render: (text, record) => (
      <Input
        value={text}
        placeholder="1000"
        onChange={(e) => pageNavHandleChange?.('timerValue', record.key || record.id, e.target.value)}
      />
    ),
  },
  {
    title: 'CONTROLS',
    key: 'controls',
    width: 100,
    align: 'center',
    render: (_, record, index) => (
      <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
        <Tooltip title="Add Row">
          <Button type="text" icon={<PlusOutlined />} onClick={() => handleNAVAddRowLine?.(index)} />
        </Tooltip>
        <Tooltip title="Remove Row">
          <Button type="text" danger icon={<DeleteOutlined />} onClick={() => handleNAVRemoveRow?.(index)} />
        </Tooltip>
      </div>
    ),
  },
];