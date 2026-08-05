import React from 'react';
import SummaryReportsCard from './summary-report-cards';
// import SummaryReportsCard from './summary-report-cards'; // Path sahi check kar lena

interface Props {
  data: any;
  duration?: string;
}

const SummaryCardsSection: React.FC<Props> = ({ data, duration = "00:47:31" }) => {
  if (!data) return null;

  // 1. Data Extraction
  const {
    activeUser = 0,
    totalHits = 0,
    avgHits = 0,
    totalThroughput = 0,
    avgThroughput = 0,
    pass = 0,
    fail = 0,
    error = 0
  } = data;

  const formatThroughput = (bytes: number) => {
  if (bytes === 0) return "0 Bytes/s";
  if (bytes < 1024) return `${bytes.toFixed(0)} Bytes/s`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(2)} KB/s`;
  return `${(bytes / (1024 ** 2)).toFixed(2)} MB/s`;
};

  // 2. Calculations & Formatting
  const totalGB = Number((totalThroughput / (1024 ** 3)).toFixed(1)) || 0;
  const avgDisplay = formatThroughput(avgThroughput);
  const successRate = totalHits > 0 ? Number(((pass / totalHits) * 100).toFixed(1)) : 0;
  
  // Custom Formatter for K and M
  const formatCompact = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(2) + " M";
    if (num >= 1000) return (num / 1000).toFixed(1) + " K";
    return num.toString();
  };

  // 3. Dynamic Gauge Logic
  const loadPct = Math.min(Math.round((activeUser / 2500) * 100), 100);
  const hitsPct = Math.min(Math.round((totalHits / 2000000) * 100), 100);
  const throughputPct = Math.min(Math.round((totalGB / 100) * 100), 100);
  const successPct = Math.round(successRate);

  return (
    <div style={{ 
      display: 'flex', 
      gap: '15px', 
      marginBottom: '20px', 
      flexWrap: 'wrap', 
      justifyContent: 'flex-start' 
    }}>
      {/* CARD 1: USERS */}
      <SummaryReportsCard 
        title="VIRTUAL USERS"
        subtitle="Current Load"
        mainValue={activeUser.toLocaleString()}
        secondaryValue={`Duration: ${duration}`}
        iconName="Users"
        statusText={activeUser > 0 ? "Live" : "Idle"}
        percentage={loadPct}
        color="#bf8233"
        bgColor="#fdf5e6"
        chartData={[30, 50, 45, 60, 40, 70, 80]}
      />

      {/* CARD 2: HITS */}
      <SummaryReportsCard 
        title="HITS"
        subtitle="Total Requests"
        mainValue={formatCompact(totalHits)}
        secondaryValue={`Avg ${avgHits.toFixed(2)} / s`}
        iconName="Activity"
        statusText="Tracking"
        percentage={hitsPct}
        color="#2b85c1"
        bgColor="#e6f4ff"
        chartData={[40, 60, 30, 50, 60, 90, 85]}
      />

      {/* CARD 3: THROUGHPUT */}
      <SummaryReportsCard 
        title="THROUGHPUT"
        subtitle="Data Volume"
        mainValue={`${totalGB} GB`}
        secondaryValue={`Avg ${avgDisplay}`}
        iconName="Zap"
        statusText={totalThroughput > 0 ? "Active" : "Standby"}
        percentage={throughputPct}
        color="#6d5da1"
        bgColor="#f3f0ff"
        chartData={[20, 40, 60, 50, 80, 70, 90]}
      />

      {/* CARD 4: STATUS */}
      {/* <SummaryReportsCard 
        title="INTEGRITY"
        subtitle="Success Rate"
        mainValue={`${successRate}%`}
        secondaryValue={
          <div style={{ fontSize: '10px' }}>
            <span style={{ color: '#528a2c' }}>Pass: {formatCompact(pass)}</span> | 
            <span style={{ color: '#ef4444' }}> Fail: {formatCompact(fail)}</span>
          </div>
        }
        iconName="ShieldCheck"
        statusText={successPct > 95 ? "Stable" : "Critical"}
        percentage={successPct}
        color={successPct > 95 ? "#528a2c" : "#ef4444"}
        bgColor={successPct > 95 ? "#eef5e9" : "#fff5f5"}
        chartData={[90, 95, 99, 100, 98, 99, 100]}
        onValueClick={() => console.log("Open Modal")}
      /> */}
      <SummaryReportsCard 
        title="INTEGRITY"
        subtitle="Success Rate"
        mainValue={`${successRate}%`}
        secondaryValue={
          <div style={{ 
            fontSize: '14px', 
            display: 'flex', 
            // flexDirection: 'column', 
            gap: '5px',
            marginTop: '4px' 
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#528a2c', fontWeight: 600 }}>● Pass:</span>
              <span>{formatCompact(pass)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#bf8233', fontWeight: 600 }}>● Fail:</span>
              <span>{formatCompact(fail)}</span>
            </div>
            <div 
              style={{ display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}
              onClick={() => console.log("Open Error Modal")}
            >
              <span style={{ color: '#ef4444', fontWeight: 600 }}>● Error:</span>
              <span >{formatCompact(error)}</span>
            </div>
          </div>
        }
        iconName="ShieldCheck"
        // Status logic: Agar error ya fail zyada hain toh "Critical"
        statusText={successPct > 95 && error === 0 ? "Stable" : "Critical"}
        percentage={successPct}
        color={successPct > 95 && error === 0 ? "#528a2c" : "#ef4444"}
        bgColor={successPct > 95 && error === 0 ? "#eef5e9" : "#fff5f5"}
        chartData={[90, 95, 99, 100, 98, 99, 100]}
        onValueClick={() => console.log("Open Overall Modal")}
      />
    </div>
  );
};

export default SummaryCardsSection;