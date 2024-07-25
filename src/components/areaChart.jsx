import React from 'react';
import { Area } from '@ant-design/plots';

const CustomAreaChart = () => {
  const data = [
    { month: 'Jan', value: 200, category: 'A' },
    { month: 'Feb', value: 300, category: 'A' },
    { month: 'Mar', value: 250, category: 'A' },
    { month: 'Apr', value: 350, category: 'A' },
    { month: 'May', value: 300, category: 'A' },
    { month: 'Jun', value: 400, category: 'A' },
    { month: 'Jul', value: 300, category: 'A' },
    { month: 'Aug', value: 350, category: 'A' },
    { month: 'Sep', value: 450, category: 'A' },
    { month: 'Oct', value: 300, category: 'A' },
    { month: 'Nov', value: 400, category: 'A' },
    { month: 'Dec', value: 430, category: 'A' },

    { month: 'Jan', value: 500, category: 'B' },
    { month: 'Feb', value: 200, category: 'B' },
    { month: 'Mar', value: 350, category: 'B' },
    { month: 'Apr', value: 450, category: 'B' },
    { month: 'May', value: 400, category: 'B' },
    { month: 'Jun', value: 500, category: 'B' },
    { month: 'Jul', value: 400, category: 'B' },
    { month: 'Aug', value: 450, category: 'B' },
    { month: 'Sep', value: 550, category: 'B' },
    { month: 'Oct', value: 400, category: 'B' },
    { month: 'Nov', value: 500, category: 'B' },
    { month: 'Dec', value: 600, category: 'B' },
  ];

  const config = {
    data,
    xField: 'month',
    yField: 'value',
    seriesField: 'category',
    smooth: true,
    height: 280,
    xAxis: {
      label: {
        style: {
          fill: 'red', // Color for month names
        },
        autoHide: true,
        autoRotate: false,
      },
      title: {
        style: {
          fill: 'red', // Color for month axis title if present
        },
      },
    },
    yAxis: {
      label: {
        style: {
          fill: 'yellow', // Color for value labels
        },
        autoHide: true,
        autoRotate: false,
      },
      title: {
        style: {
          fill: 'yellow', // Color for value axis title if present
        },
      },
      grid: {
        line: {
          style: {
            stroke: 'white',
          },
        },
      },
    },
    tooltip: {
      showCrosshairs: true,
      shared: true,
    },
    areaStyle: (item) => {
      return item.category === 'A'
        ? { fill: 'l(270) 0:rgba(0, 117, 255, 1) 1:rgba(0, 117, 255, 0)' }
        : { fill: 'l(270) 0:rgba(22, 129, 255, 1) 1:rgba(22, 129, 255, 0)' };
    },
    line: {
      size: 3,
      style: (item) => ({
        stroke: item.category === 'A' ? 'rgba(0, 117, 255, 1)' : 'rgba(22, 129, 255, 1)',
        shadowColor: item.category === 'A' ? 'rgba(0, 117, 255, 1)' : 'rgba(22, 129, 255, 1)',
        shadowBlur: 6,
      }),
    },
    point: {
      size: 0,
    },
  };

  return <Area {...config} />;
};

export default CustomAreaChart;
