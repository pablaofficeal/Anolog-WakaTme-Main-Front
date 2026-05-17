import React from 'react';
import HeatMap from '@uiw/react-heat-map';

const generateFullYearData = () => {
  const data = [];
  const start = new Date('2026-01-01');
  for (let i = 0; i < 365; i++) {
    const currentDate = new Date(start);
    currentDate.setDate(start.getDate() + i);
    
    data.push({
      date: currentDate.toISOString().split('T')[0].replace(/-/g, '/'),
        count: i < 365 ? Math.floor(Math.random() * 5) : 0 // значения 0-4 как в макете
    });
  }
  return data;
};

const value = generateFullYearData();


const Demo = () => {
  return (
    <div style={{ padding: '0' }}>
      <HeatMap
        value={value}
        className='fake-heat-map'
        startDate={new Date('2026/01/01')}
        style={{ color: '#ffffff' }}
        panelColors={{
          0: '#1a1a1a',    // heatmap-0
          1: '#0e375a',    // heatmap-1
          2: '#1d4ed8',    // heatmap-2
          3: '#4483f6',    // heatmap-3
          4: '#22d3ee'     // heatmap-4
        }}
      />
    </div>
  );
};

export default Demo;