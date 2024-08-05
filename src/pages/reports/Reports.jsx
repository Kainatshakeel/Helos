import CardComponent from "../../components/card/CardComponent";
import ReportChart from "../../components/reportchart/ReportChart";
import "../../styles/css/reports.scss";
import calendar from "../../assets/images/Vector.svg";
import GenerationsList from "../../components/list/Generationslist";
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { FaFileAlt } from "react-icons/fa";

import { Button } from "antd";
const Reports = () => {
  const cardItems = new Array(4).fill(null);

  const reportcard = (
    <div>
      <div className="report">
        <ReportChart />
      </div>
      <div>
        <h1 className="rep"> NEWEST</h1>
        <div className="calenCard">
          <div className="repcardcon">
            <div className="repicon">
              <img src={calendar} className="repimg" /></div>
           
            <p className="tody">Today, 16:36</p> </div>
          
          <div className="view">
            <p>VIEW</p></div>
          
        </div>
      </div>
    </div>
  );
  const gencard = (
    <div>
      <GenerationsList/>
    </div>
  );

  const lrsubcard = (
    <div className="sub-container">
      <div className="adikol">
     <h2 className="subcards">Adi Kol</h2>
 <div className="repview"><div className="pdfview">VIEW</div> <div className="pdf"><FaFileAlt  className="pdficon"/><p>PDF</p></div> </div></div>
 <div className="insta"><p>Date: 17/6/2024</p>
 <p>Plateform: Instagram</p></div>
  </div>
  );




  const latestRep = (
    <div className="lrcard">
    <div className="lreports">
      <h1 className="lastest">Latest Reports</h1>
      <div className="report-btns">
        <Button className='platform'>PLATFORM</Button>
        <Button className='repdate'>DATE</Button>
        <div className="pagination">
          <span className="page">1-4 of 250</span>
          <Button className="pagination-btn" icon={<LeftOutlined />} />
          <Button className="pagination-btn" icon={<RightOutlined />} />
        </div>
      </div>
    </div>

    <div>
      {cardItems.map((_, index) => (
        <CardComponent
          key={index}
          title={""}
          className={"lrsubcard"}
          color={"linear-gradient(127.09deg, rgba(24, 29, 60, 0.94) 19.41%, rgba(4, 22, 110, 0.49) 76.65%)"}
          height={100}
          content={lrsubcard}
        />
      ))}
    </div>
    </div>
  );
  





  return (
    <div className="reports-screen">
      <div className="reports-page">
        {/* <div className="report-card"></div> */}
        <div className="left-reports">
          <div className="drake-reports">
            <div className="drake">
              <>
                <div className="drake-image-container">
                 
                </div>
                <div className="drake-contentimg">
                  <div>
                    <p className="dr">Drake Reports</p>
                  </div>
                  <div className="over">
                    <p>Overview</p>
                  </div>
                </div>
              </>
            </div>
            <CardComponent
              title={""}
              className={"repcard"}
              color={"linear-gradient(126.97deg, rgba(6, 11, 38, 0.74) 28.26%, rgba(26, 31, 55, 0.5) 91.2%)"}
              height={240}
              content={reportcard}
            />
          </div>
          <div className="latest-reports">
          <CardComponent
              title={""}
              className={"gencard"}
              color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
              height={545}
              content={latestRep}
            />
          
            
            
            
             </div>
        </div>

        <div className="right-reports">
        <CardComponent
              title={""}
              className={"gencard"}
              color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
              height={800}
              content={gencard}
            />
          
        </div>
      </div>
    </div>
  );
};

export default Reports;
