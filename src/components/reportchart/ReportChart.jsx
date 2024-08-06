// import React, { useState } from 'react';
// import ReactApexChart from 'react-apexcharts';

// const ReportChart = () => {
//   const [series] = useState([
//     {
//         name: 'Series 1',
//         data: [30, 25, 15, 30, 20, 10, 19, 40, 23, 19, 20, 40, 40, 35, 39, 30, 23,12,23,26,28,19,18,16,12,12,12,12],
//         fill: {
//           type: 'gradient',
//           gradient: {
//             shade: 'light',
//             type: 'horizontal',
//             shadeIntensity: 1,
//             gradientToColors: ['#01B574'], // End color of gradient
//             inverseColors: false,
//             opacityFrom: 1,
//             opacityTo: 0,
//             stops: [0, 100] // Stops to match the gradient
//           }
//         }
//       }
      
    
//   ]);
  
//   const [options] = useState({
//     chart: {
//       height: 150,
//       type: 'area',
//       toolbar: {
//         show: false
//       },
//       zoom: {
//         enabled: false
//       },
//     },
//     dataLabels: {
//       enabled: false
//     },
//     stroke: {
//         curve: 'smooth',
//         width: [4],
//         colors: ['#01B574']  // Use the starting color of your gradient
//       },
      
//     colors: ['#1681FF'],
//     xaxis: {
//       type: 'category',
//       categories: [
//         30, 25, 15, 30, 20, 10, 19, 40, 23, 19, 20, 40, 80, 35, 79, 30, 23,12,23,56,78,90,98,76,55,43,23,12
//       ],
//       labels: {
//        show: false,
        
//       },
//       axisBorder: {
//         show: false
//       },
//       axisTicks: {
//         show: false
//       },
//       grid: {
//         borderColor: '#1681FF',
//         borderDashArray: 5
//       },
//     },
//     yaxis: {
//       min: 0,
//       max: 100,
//       tickAmount: 5,
//       labels: {
//         show: false
//       },
//       axisBorder: {
//         show: false
//       },
//       axisTicks: {
//         show: false
//       },
//       grid: {
//       show: false // Dashed grid lines for y-axis
//       },
//     },
//     tooltip: {
//       x: {
//         format: 'MMM'
//       },
//     },
//     legend: {
//       show: false
//     },
//     grid: {
//   show: false
      
//     }
//   });

//   return (
//     <div>
//       <div id="chart">
//         <ReactApexChart options={options} series={series} type="area" height={200} />
//       </div>
//       <div id="html-dist"></div>
//     </div>
//   );
// };

// export default ReportChart;

import React from 'react';
import Chart from 'react-apexcharts';

const ReportsChart = () => {
  const chartData = {
    series: [{
      name: 'Reports',
      data:  [20,40,90,10, 90, 10, 90, 10, 40, 70, 30, 90,20,10,30, 50]
    }],
    options: {
      chart: {
        type: 'area',
        height: 100,
        sparkline: {
          enabled: true
        }
      },
      stroke: {
        color:'#01B574',
        curve: 'smooth',
        width: 3
      },
      fill: {
        type: 'gradient',
        gradient: {
          shade: 'light',
                     type: 'horizontal',
                     shadeIntensity: .1,
                     gradientToColors: ['#01B574'], // End color of gradient
                     inverseColors: false,
                     opacityFrom: .4,
                     opacityTo: 0,
                     stops: [0, 100] // Stops to match the gradient
        }
      },
      colors: ['#01B574'],
      tooltip: {
        enabled: false
      },
      grid: {
        show: false
      },
      yaxis: {
        show: false
      },
      xaxis: {
        labels: {
          show: false
        },
        axisBorder: {
          show: false
        },
        axisTicks: {
          show: false
        }
      }
    }
  };

  return (
    <div style={{ 
        background: 'linear-gradient(126.97deg, rgba(6, 11, 38, 0.74) 28.26%, rgba(26, 31, 55, 0.5) 91.2%)', 
        borderRadius: '20px', 
        padding: '1rem', 
        color: 'white', 
        display: 'flex', 
        gap:'10px',
        alignItems: 'center', 
        justifyContent: 'space-between' 
    }}>
      <div  >
        <p style={{ margin: 0, color:'#A0AEC0' }}>Reports</p>
        <h2 style={{ margin: 0,  display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', fontSize:'22px', color:'white'  }}>224 <span style={{ color: '#01B574', fontSize: '14px' }}>+5%</span></h2>
      </div>
      <div>
        <Chart options={chartData.options} series={chartData.series} type="area" height="50" />
      </div>
    </div>
  );
};

export default ReportsChart;
