// import React from 'react';

// const CustomIcon = ({ className, ...props }) => (
//   <svg
//     viewBox="0 0 48 48"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     className={className}
//     {...props}
//   >
//     <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
//     <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
//     <g id="SVGRepo_iconCarrier">
//       <circle cx="24" cy="11" r="7" fill="rgba(26, 31, 55, 1)" stroke="#0653AF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"></circle>
//       <path d="M27 44H21L8 24H40L27 44Z" fill="rgba(26, 31, 55, 1)" stroke="#0653AF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"></path>
//     </g>
//   </svg>
// );

// export default CustomIcon;

import React from 'react';

const CustomIcon = (props) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
    <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
    <g id="SVGRepo_iconCarrier">
      <circle cx="24" cy="11" r="7" fill="currentColor" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"></circle>
      <path d="M27 44H21L8 24H40L27 44Z" fill="currentColor" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"></path>
    </g>
  </svg>
);

export default CustomIcon;
