import { Input } from 'antd';
import React from 'react';
import './scenario-common.css';

// 1. Props ke liye Interface define karo
interface ScenarioDesignInputBoxProps {
  inputType?: string;
  placeholder?: string;
  value?: string | number;
  // Standard Ant Design onChange type ya common function
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string; // Extra styling ke liye
  disabled?: boolean;
}

const ScenarioDesignInputBox: React.FC<ScenarioDesignInputBoxProps> = (props) => {
  const { 
    inputType = 'text', 
    placeholder, 
    onChange, 
    value, 
    disabled = false 
  } = props;

  return (
    <div className="scenario-input-wrapper" style={{ width: '100%' }}>
      <Input 
      className='scenarios-inputs'
        type={inputType} 
        placeholder={placeholder} 
        onChange={onChange} 
        value={value} 
        disabled={disabled}
        // Premium Dark Look ke liye style (Jo humne card design mein discuss kiya tha)
        // style={{ 
        //   background: '#0d1117', 
        //   border: '1px solid #30363d', 
        //   color: '#e6edf3',
        //   borderRadius: '6px'
        // }}
      />
    </div>
  );
}

export default ScenarioDesignInputBox;