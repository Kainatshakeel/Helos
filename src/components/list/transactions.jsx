import React, { useState } from 'react';
import { Button } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import '../../styles/css/transactions.scss';
import '../../styles/css/invoice.scss';

import { MdErrorOutline } from "react-icons/md";
import { IoArrowDownCircleOutline } from "react-icons/io5";
import { BsArrowUpCircle } from "react-icons/bs";
import { PiArrowCircleUpThin } from "react-icons/pi";
import { HiCalendarDays } from "react-icons/hi2";
import { FaCalendarAlt } from "react-icons/fa";



const Transactions = () => {
 

  return (
    <div className="transaction-container">
        
      <div className="trans-pagination">
      <h1 className="gen">Your Transactions</h1>
      
      
      <p
            className='calnd' style={{color:'#A0AEC0'}}
            >
           
           <HiCalendarDays/> 23 - 30 March 2024</p>
           <div>
       
       
        <Button className="pagination-btn" icon={<LeftOutlined />} />
        <Button className="pagination-btn" icon={<RightOutlined />}  /></div>
      
    </div>
    <div className='neww'>NEWEST</div>
      <div className="transaction-list">
      <div className='monthly'><PiArrowCircleUpThin  className='arrow'/>
    <div ><p className='helo'> HELOS Monthly Subscription</p>
    <p className='timer'>27 March 2024, at 12:30 PM</p></div></div>
        
            <p className="fee">+$2500  </p>
          </div>
          <div className="transaction-list">
          <div className='monthly'><PiArrowCircleUpThin  className='arrow'/>
 <div><p className='helo'>HELOS Monthly Subscription</p>
 <p className='timer'>27 March 2024, at 12:30 PM</p></div></div>
     
         <p className="fee">-$2500  </p>
       </div>
       <div className='neww'>YESTERDAY</div>
       <div className="transaction-list">
       <div className='monthly'><PiArrowCircleUpThin  className='arrow'/>
 <div><p className='helo'>HELOS Monthly Subscription</p>
 <p className='timer'>27 March 2024, at 12:30 PM</p></div></div>
     
         <p className="fee">$2500  </p>
       </div>
       
       <div className="transaction-list">
       <div className='monthly'> <MdErrorOutline className='error' />
 <div><p className='helo'>HELOS Monthly Subscription</p>
 <p className='timer'>27 March 2024, at 12:30 PM</p></div></div>
     
         <p className="fee">$2500  </p>
       </div>
       <div className="transaction-list">
       <div className='monthly'>    <IoArrowDownCircleOutline  className='down'/>
 <div><p className='helo'>HELOS Monthly Subscription</p>
 <p className='timer'>27 March 2024, at 12:30 PM</p></div></div>
         <p className="fee">$2500  </p>
       </div>
      
      </div>
    
  );
};

export default Transactions;
