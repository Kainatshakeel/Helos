import React, { useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import '../styles/css/areachart.scss'
const ApexChart = () => {
  const [series] = useState([
    {
      name: 'Series 1',
      data: [500, 250, 150, 300, 200, 100, 190, 400, 230, 190, 200, 90],
      fill: {
        type: 'gradient',
        gradient: {
          shade: 'light',
          type: 'horizontal',
          shadeIntensity: 1,
          gradientToColors: ['#0075FF'],
          inverseColors: false,
          opacityFrom: 1,
          opacityTo: 0,
          stops: [0, 100]
        }
      }
    },
    {
      name: 'Series 2',
      data: [170, 200, 300, 400, 340, 500, 410, 300, 160, 390, 290, 100],
      fill: {
        type: 'gradient',
        gradient: {
          shade: 'light',
          type: 'horizontal', // or 'vertical' depending on the desired gradient direction
          shadeIntensity: 1,
          gradientToColors: ['#2CD9FF'], // End color of the gradient
          inverseColors: false,
          opacityFrom: 0.36,
          opacityTo: 0,
          stops: [0, 36, 100], // Adjust these stops to match your gradient transitions
          colors: ['#2CD9FF', '#2CD9FF', '#2CD9FF'] // All colors are the same
        }
      }
    }
    
  ]);
  
  const [options] = useState({
    chart: {
      height: 150,
      type: 'area',
      toolbar: {
        show: false
      },
      zoom: {
        enabled: false
      },
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      width: [2, 2],
      colors: ['#1681FF', '#1681FF']
    },
    colors: ['#1681FF', '#1681FF'],
    xaxis: {
      type: 'category',
      categories: [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
      ],
      labels: {
        formatter: function(value) {
          return value;
        },
        style: {
          colors: '#FFFFFF',
          fontSize: '12px'
        }
      },
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      grid: {
        borderColor: '#1681FF',
        borderDashArray: 5
      },
    },
    yaxis: {
      min: 0,
      max: 500,
      tickAmount: 5,
      labels: {
        formatter: function(value) {
          return value;
        },
        style: {
          colors: '#FFFFFF',
          fontSize: '12px'
        }
      },
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      grid: {
        borderColor: '#1681FF',
        borderDashArray: 0 // Dashed grid lines for y-axis
      },
    },
    tooltip: {
      x: {
        format: 'MMM'
      },
    },
    legend: {
      show: false
    },
    grid: {
      borderColor: '#56577A',
      strokeDashArray: 4,
      
    }
  });

  return (
    <div>
      <div id="chart">
        <ReactApexChart options={options} series={series} type="area" height={350} />
      </div>
      <div id="html-dist"></div>
    </div>
  );
};

export default ApexChart;
