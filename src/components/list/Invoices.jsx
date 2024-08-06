import React, { useState } from 'react';
import { Button } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
// import '../../styles/css/generationslist.scss';
import '../../styles/css/invoice.scss';
import { FaFileAlt } from "react-icons/fa";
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
];
const pageSize = 5;

const Invoices = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(data.length / pageSize);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const paginatedData = data.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="generations-container">
        
      <div className="in-pagination">
      <Button
            className='repdate' style={{color:'white'}}>
           
            DATES
         </Button>
        <span className="page">
          {pageSize * (currentPage - 1) + 1}-{Math.min(pageSize * currentPage, data.length)} of {data.length}
        </span>
        <Button className="pagination-btn" icon={<LeftOutlined />} onClick={handlePrevPage} disabled={currentPage === 1} />
        <Button className="pagination-btn" icon={<RightOutlined />} onClick={handleNextPage} disabled={currentPage === totalPages} />
      </div>
      <h1 className="gen">Invoices</h1>
    
      <div className="generations-list">
    
        {paginatedData.map((item, index) => (
          <div key={index} className="generation-item">
            <div className="generation-details">
              <p className="date">{item.date}</p>
              <p className="id">{item.id}</p>
            </div>
            <p className="status">$180  <div className="pdf">
                        <FaFileAlt className="pdficon" /><p>PDF</p>
                    </div></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Invoices;
