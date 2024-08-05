import React, { useState } from 'react';
import { Pagination, Calendar as AntCalendar, Modal, Button } from 'antd';
import { CalendarOutlined } from '@ant-design/icons'; // Ensure you have this package installed
import '../../styles/css/generationslist.scss';
import { HiMiniCalendarDays } from "react-icons/hi2";


const data = [
    { date: 'March, 01, 2024', id: '#MS-415646' },
  { date: 'February, 10, 2024', id: '#RV-126749' },
  { date: 'April, 05, 2024', id: '#FB-212562' },
  { date: 'June, 25, 2024', id: '#QW-103578' },
  { date: 'March, 01, 2024', id: '#AR-803481' },
  { date: 'April, 05, 2024', id: '#FB-212562' },
  { date: 'June, 25, 2024', id: '#QW-103578' },
  { date: 'February, 10, 2024', id: '#RV-126749' },
  { date: 'April, 05, 2024', id: '#FB-212562' },
  { date: 'June, 25, 2024', id: '#QW-103578' },
  { date: 'March, 01, 2024', id: '#AR-803481' },
  { date: 'March, 01, 2024', id: '#MS-415646' },
  { date: 'February, 10, 2024', id: '#RV-126749' },

  // Your data here
];

const pageSize = 10;

const GenerationsList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleCalendarClick = () => {
    setCalendarVisible(true);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setCalendarVisible(false);
  };

  const handleCancel = () => {
    setCalendarVisible(false);
  };

  const paginatedData = data.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="generations-container">
      <div className='generation'>
        <h1 className='gen'>Generations</h1>
       <div className='calicon'> <Button icon={<HiMiniCalendarDays />} onClick={handleCalendarClick}  />23-30March 2024</div>
       
      </div>
      <div className="generations-list">
        {paginatedData.map((item, index) => (
          <div key={index} className="generation-item">
            <div className="generation-details">
              <p className="date">{item.date}</p>
              <p className="id">{item.id}</p>
            </div>
            <p className="status">Completed</p>
          </div>
        ))}
      </div>
      <div className="pagination-container">
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={data.length}
          onChange={handlePageChange}
        />
      </div>
      <Modal
        title="Select Date"
        visible={calendarVisible}
        onCancel={handleCancel}
        footer={null}
      >
        <AntCalendar 
          fullscreen={false}
          onChange={handleDateSelect}
        />
      </Modal>
    </div>
  );
};

export default GenerationsList;
