import React, { useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import '../styles/css/barchart.scss'; // Import the CSS file

// Define the colors array
const colors = ['#ffffff'];

const ApexChart = () => {
  const [series] = useState([{ data: [21, 22, 10, 28, 16, 21, 13, 30] }]);
  const [options] = useState({
    chart: {
      height: 180, // Set the height smaller
      type: 'bar',
      toolbar: {
        show: false // Hide the toolbar and its icons
      },
      events: {
        click: (chart, w, e) => {
          // console.log(chart, w, e)
        }
      }
    },
    colors: colors,
    plotOptions: {
      bar: {
        columnWidth: '15%', // Adjust the width of the columns
        distributed: true,
        borderRadius: 4 // Set the border radius for rounded corners
      }
    },
    dataLabels: {
      enabled: false
    },
    legend: {
      show: false
    },
    xaxis: {
      axisBorder: {
        show: false
      },

      labels: {
        show: false
      },
      axisTicks: {
        show: false
      },
      grid: {
        show: false // Remove x-axis grid lines
      }
    },
    yaxis: {
      grid: {
        show: false // Remove y-axis grid lines
      },
      labels:{
      style: {
        colors: '#FFFFFF', // Set label color to white
        fontSize: '12px' // Optional: Adjust font size
      }}
    },
    grid: {
      show: false // Remove general grid lines
    }
  });

  return (
    <div className="chart-container">
      <ReactApexChart options={options} series={series} type="bar" height={180} />
    </div>
  );
};

export default ApexChart;