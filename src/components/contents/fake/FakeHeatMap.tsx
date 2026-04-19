import React from 'react';
import HeatMap from '@uiw/react-heat-map';

// Функция для генерации плотных данных на весь 2016 год
const generateFullYearData = () => {
  const data = [];
  // Начинаем с 1 января 2026
  const start = new Date('2026-01-01');
  // Заполняем на 365 дней вперед
  for (let i = 0; i < 365; i++) {
    const currentDate = new Date(start);
    currentDate.setDate(start.getDate() + i);
    
    data.push({
      date: currentDate.toISOString().split('T')[0].replace(/-/g, '/'),
      // count: 0 даст самый светлый цвет, больше 0 — оттенки красного
// До 365-го дня будет активность, после — пустые клетки
        count: i < 365 ? Math.floor(Math.random() * 40) : 0
    });
  }
  return data;
};

const value = generateFullYearData();


const Demo = () => {
  return (
    <div style={{ padding: '20px' }}>
      <HeatMap
        value={value}
        className='fake-heat-map'
        startDate={new Date('2026/01/01')}
        style={{ color: '#ffffff' }}
        panelColors={{
          0: '#f4decd',
          7: '#e4b293',
          14: '#d48462',
          21: '#c2533a',
          28: '#ad001d',
          35: '#6c0012'
        }}
      />
    </div>
  );
};

export default Demo;
