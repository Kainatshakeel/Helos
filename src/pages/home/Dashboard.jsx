import CardComponent from "../../components/card/CardComponent";
import "../../styles/css/dashboard.scss";
import { FaGlobe } from "react-icons/fa";
import { FaMoneyBillWave } from "react-icons/fa6";
import { FaFileAlt } from "react-icons/fa";
import helo from "../../assets/images/helos.png";
import { FaArrowRight } from "react-icons/fa";
import { Flex, Progress } from "antd";
import { HiDotsHorizontal } from "react-icons/hi";
import imageCard from "../../assets/images/card1.png";
import { Switch } from "antd";
import AreaChart from "../../components/areaChart";
import BarChart from "../../components/barChart";
import icon1 from "../../assets/images/Icon.png";
import icon2 from "../../assets/images/Icon (2).png";
import icon3 from "../../assets/images/Icon (3).png";
import { FaSquareXTwitter } from "react-icons/fa6";
import CustomTable from "../../components/table/Table";
import { FaCheckCircle } from "react-icons/fa";
import { BiDotsVerticalRounded } from "react-icons/bi";
import { FaBell } from "react-icons/fa6";
const Dashboard = () => {
  const onChange = (checked) => {
    console.log(`switch to ${checked}`);
  };
  const cardContent1 = (
    <div className="card-content2">
      <p>Active</p>
      <div className="switch"><Switch className="switch" defaultChecked onChange={onChange} /></div>
    </div>
  );

  const cardContent2 = (
    <div className="card-contenttop">
      <div className="cont-ca">
      <p className="heading-card">
Today's New Users
        </p>
        {" "}

        20
        <span className="percent">+5%</span>
      </div>
      <div className='globe'><FaGlobe /></div>
    </div>
  );
  const cardContent3 = (
    <div className="card-contenttop">
      <div className="cont-ca">
        <p className="heading-card">
New Reports
        </p>
        {" "}
        +30
        <span className="percent2">-14%</span>
      </div>
      <div className='globe'> <FaFileAlt /></div>
    </div>
  );
  const cardContent4 = (
    <div className="card-contenttop">
      <div>
      <p className="heading-card">
Coming Soon
        </p>
        {""}
      Monetization
      </div>
      <div className='globe'><FaMoneyBillWave /></div>
    </div>
  );

  // const cardContent5 = (
  //   <>
  //     <div className="card-wrapper">
  //       <div className="card-image-container">
  //         <img src={imageCard} className="card-image" alt="Card" />
  //       </div>
  //       <div className="card-contentimg">
  //         <div>
  //           <p className="comp-name">Company Name</p>
  //           <p className="glad">Glad to see you again!</p>
  //         </div>
  //         <div className="glad1">
  //           <p>Tap to Explore</p>
  //           <FaArrowRight />
  //         </div>
  //       </div>
  //     </div>
  //   </>
  // );

  const subcard = (
    <div className="card-content5">
      <div className="head">
        <div className="glad">0%</div>
        <div className="mid">
          <p className="subcard-percent">95%</p>
          <p className="complete">Almost Complete</p>
        </div>
        <div className="glad">100%</div>
      </div>
    </div>
  );

  const cardContent6 = (
    <div className="card-content4">
      <p className="account">Account Setup Status</p>

      <div className="finish">
        {" "}
        <p>Finish Setup</p>
        <FaArrowRight />
      </div>

      <div className="progress-wrapper">
        <svg width="0" height="0">
          <defs>
            <linearGradient
              id="linearGradient1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop
                offset="0%"
                style={{ stopColor: "rgba(0, 117, 255, 1)", stopOpacity: 1 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "rgba(0, 117, 255, 0)", stopOpacity: 1 }}
              />
            </linearGradient>
          </defs>
        </svg>
        <div className="progress-container">
          <Progress
            type="dashboard"
            strokeColor="url(#linearGradient1)"
            percent={95}
            gapDegree={120}
            gapPosition="right"
            strokeWidth={7}
            width={220}
            className="progress"
          />
        </div>
      </div>
      <div className="pro-image">
        {" "}
        <img src={helo} alt="Center Image" className="center-image" />
      </div>
      <div>
        <CardComponent
          title={""}
          className={"subcard"}
          color={"rgba(6, 11, 40, 0.74)"}
          height={80}
          content={subcard}
        />
      </div>
    </div>
  );

  const scanscard = <div className="scan">200</div>;

  const alertscard = <div className="scan">100</div>;
  const cardContent7 = (
    <div className="card-content7">
      <div className="talent">
        <p className="status">Talents Protection Status</p>
        <div className="dot-container">
          <div className="nav-icon">
            <HiDotsHorizontal className="dots" />
          </div>
        </div>
      </div>
      <div className="maincard">
        <div className="card-content7-1">
          <CardComponent
            title={"Scans"}
            className={"scans"}
            color={"rgba(6, 11, 40, 0.74)"}
            height={80}
            content={scanscard}
          />
          <CardComponent
            title={"Alerts"}
            className={"alerts"}
            color={"rgba(6, 11, 40, 0.74)"}
            height={80}
            content={alertscard}
          />
        </div>
        <div className="prog">
          <svg width="0" height="0">
            <defs>
              <linearGradient
                id="linearGradient2"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop
                  offset="0%"
                  style={{ stopColor: "#05CD99", stopOpacity: 1 }}
                />
                <stop
                  offset="92.23%"
                  style={{ stopColor: "rgba(5, 205, 153, 0)", stopOpacity: 1 }}
                />
              </linearGradient>
            </defs>
          </svg>
          <div className="progress-wrapper">
            <div className="progress-container">
              <Progress
                type="dashboard"
                strokeColor="url(#linearGradient2)"
                percent={95}
                gapDegree={120}
                gapPosition="right"
                strokeWidth={7}
                width={180}
                className="progress-wr"
              />{" "}
            </div>
            <div className="center-text">
              <p className="safety">Safety</p>
              <p className="prog-indicator">9.3</p>
              <p className="total">Total Score</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  const areachart = (
    <div className="areachart">
      <h1 className="scans">Scans Overview</h1>
      <p className="last">
        <span className="chartcon">(+5) more</span> in 2024
      </p>
      <AreaChart />
    </div>
  );
  const barchart = (
    <div className="barchart">
      <BarChart />{" "}
      <div className="content">
        <p className="chartcontent">Active Talents Platforms</p>
        <p className="last">
          <span className="chartcon">(+23)</span> than last week
        </p>
        <div className="charticons">
          <div className="insta">
            {" "}
            <div className="social-flex">
              <img src={icon1} />
              <p className="text">Instagram</p>
            </div>
            <p className="numb">12,345</p>
            <Flex
              vertical
              className="line"
              gap="small"
              style={{
                width: "100%",
              }}
            >
              <Progress
                percent={50}
                size="small"
                status="active"
                strokeColor={"rgba(22, 129, 255, 1)"}
                trailColor="rgba(45, 46, 95, 1)"
              />
            </Flex>
          </div>
          <div className="youtube">
            <div className="social-flex">
              {" "}
              <img src={icon2} />
              <p className="text">Youtube</p>
            </div>
            <p className="numb">12,345</p>
            <Flex
              vertical
              className="line"
              gap="small"
              style={{
                width: "100%",
              }}
            >
              <Progress
                percent={50}
                size="small"
                status="active"
                strokeColor={"rgba(22, 129, 255, 1)"}
                trailColor="rgba(45, 46, 95, 1)"
              />
            </Flex>
          </div>
          <div className="facebook">
            {" "}
            <div className="social-flex">
              <img src={icon3} />
              <p className="text">Facebook</p>
            </div>
            <p className="numb">12,345</p>
            <Flex
              vertical
              className="line"
              gap="small"
              style={{
                width: "100%",
              }}
            >
              <Progress
                percent={50}
                size="small"
                status="active"
                strokeColor={"rgba(22, 129, 255, 1)"}
                trailColor="rgba(45, 46, 95, 1)"
              />
            </Flex>
          </div>
          <div className="twitter">
            {" "}
            <div className="social-flex">
              <div className="tbox">
                <FaSquareXTwitter className="tweet" />
              </div>
              <p className="text">Twitter</p>
            </div>
            <p className="numb">12,345</p>
            <Flex
              vertical
              className="line"
              gap="small"
              style={{
                width: "100%",
              }}
            >
              <Progress
                percent={50}
                size="small"
                status="active"
                strokeColor={"rgba(22, 129, 255, 1)"}
                trailColor="rgba(45, 46, 95, 1)"
              />
            </Flex>
          </div>
        </div>
      </div>
    </div>
  );

  const tablecard = (
    <div className="table-box">
      <div className="table-content">
        <div> <h1 className="scans">Last Reports</h1>
        <p className="last-rep">
          {" "}
          <span className="chartcon">
            <FaCheckCircle />
          </span>
          30 done this month
        </p>
        </div>
      <div className="text"><BiDotsVerticalRounded /></div></div>
      <div className="table">
        <CustomTable />
      </div>
    </div>
  );
  const notifycard = (
    <>
   
   <div className="table-box">
      <div className="table-content">
        <div> <h1 className="scans">Last Alerts</h1>
        <p className="last-rep">
          {" "}
          <span className="chartcon">
            <FaCheckCircle />
          </span>
          +25% alerts this month
        </p>
        </div>
      <div className="text"><BiDotsVerticalRounded /></div></div>
      <div className="notification">
     
     <div className="alert"> <div className="bell"><FaBell /></div> Helos alert</div>
    <p className="time"> 22 DEC 7:20 PM</p>

        
      </div>
      <div className="notification">
     
     <div className="alert"> <div className="bell"><FaBell /></div> Helos alert</div>
    <p className="time"> 22 DEC 7:20 PM</p>

        
      </div>
      <div className="notification">
     
     <div className="alert"> <div className="bell"><FaBell /></div> Helos alert</div>
    <p className="time"> 22 DEC 7:20 PM</p>

        
      </div>
      <div className="notification">
     
     <div className="alert"> <div className="bell"><FaBell /></div> Helos alert</div>
    <p className="time"> 22 DEC 7:20 PM</p>

        
      </div>
      <div className="notification">
     
     <div className="alert"> <div className="bell"><FaBell /></div> Helos alert</div>
    <p className="time"> 22 DEC 7:20 PM</p>

        
      </div>
      
    </div>
    
    
    
    
    
    
    
    </>
    );

  

  return (
    <div className="dashboard">
      <div className="home-cards">
        <CardComponent
          title={"Protection Status"}
          className={"card1"}
          color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
          height={80}
          content={cardContent1}
        />
        <CardComponent
          title={""}
          className={"card1"}
          color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
          height={80}
          content={cardContent2}
        />
        <CardComponent
          title={""}
          className={"card1"}
          color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
          height={80}
          content={cardContent3}
        />
        <CardComponent
          title={""}
          className={"card1"}
          color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
          height={80}
          content={cardContent4}
        />
      </div>
      <div className="home-cards2">
      <>
      <div className="card-wrapper">
        <div className="card-image-container">
         {/* / <img src={imageCard} className="card-image" alt="Card" /> */}
        </div>
        <div className="card-contentimg">
          <div>
          <p className="glad">Welcome Back,</p>
            <p className="comp-name">Company Name</p>
            <p className="glad">Glad to see you again!</p>
          </div>
          <div className="glad1">
            <p>Tap to Explore</p>
            <FaArrowRight />
          </div>
        </div>
      </div>
    </>
        <CardComponent
          title={""}
          className={"card3"}
          color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
          height={340}
          content={cardContent6}
        />
        <CardComponent
          title={""}
          className={"card4"}
          color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
          height={340}
          content={cardContent7}
        />
      </div>
      <div className="home-charts">
        <div className="areaChart" style={{ width: "60%" }}>
          <CardComponent
            title={""}
            className={"car"}
            color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
            height={430}
            content={areachart}
          />
        </div>
        <div className="barchart" style={{ width: "40%" }}>
          <CardComponent
            title={""}
            className={"bar"}
            color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
            height={430}
            content={barchart}
          />
        </div>
      </div>
      <div className="last-cards">
      <div className="tables" style={{ width: "65%" }}>
        <CardComponent
          title={""}
          className={"tabs"}
          color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
          height={500}
          content={tablecard}
        />
      </div>
      <div className="" style={{ width: "35%" }}>
        <CardComponent
          title={""}
          className={""}
          color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
          height={500}
          content={notifycard}
        />
      </div>
      </div>
    </div>
  );
};

export default Dashboard;
