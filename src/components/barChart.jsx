import React from 'react';
import { Column } from '@ant-design/charts';

const BarChart = () => {
  const data = [
    { type: ' 1', value: 300 },
    { type: ' 2', value: 120 },
    { type: ' 3', value: 100 },
    { type: ' 4', value: 450 },
    { type: ' 5', value: 200 },
    { type: ' 6', value: 400 },
    { type: ' 7', value: 150 },
  ];

  const config = {
    data,
    xField: 'type',
    yField: 'value',
    height: 200,
    columnWidthRatio: 0.1,  // Adjust as needed
    color: '#FFFFFF',  // Set the color of the bars to white
    label: false,
    xAxis: {
      label: null, // This hides the x-axis labels
      line: null,
      tickLine: null,  // Hide the tick lines if needed
      title: null, // This hides the x-axis title if you have one
    },
    yAxis: {
      label: {
        style: { fill: '#FFFFFF' },  // Set the color of the y-axis labels to white
      },
      grid: null,
      min: 0,
      max: 500,  // Adjust as needed based on your data
      tickCount: 5,  // Adjust the number of ticks on the y-axis
    },
    legend: false,
    tooltip: false,
    barStyle: {
      radius: [4, 4, 0, 0],
    },
  };
  

  return <Column {...config} />;
};

export default BarChart;
