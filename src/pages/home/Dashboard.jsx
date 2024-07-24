import CardComponent from "../../components/card/CardComponent";
import "../../styles/css/dashboard.scss";
import { FaGlobe } from "react-icons/fa";
import { FaMoneyBillWave } from "react-icons/fa6";
import { FaFileAlt } from "react-icons/fa";

import { FaArrowRight } from "react-icons/fa";
import { Flex, Progress } from "antd";

import { Switch } from "antd";
const Dashboard = () => {
  const onChange = (checked) => {
    console.log(`switch to ${checked}`);
  };
  const cardContent1 = (
    <div className="card-content2">
      <p>Active</p>
      <Switch className="switch" defaultChecked onChange={onChange} />
    </div>
  );

  const cardContent2 = (
    <div className="card-content2">
      <div className="cont-card1">
        {" "}
        20
        <div className="percent">+5%</div>
      </div>
      {/* <div className='globe'> <FaFileAlt /></div> */}
    </div>
  );
  const cardContent3 = (
    <div className="card-content2">
      <div className="cont-card1">
        {" "}
        <p>+30</p>
        <p className="percent2">-14%</p>
      </div>
      {/* <div className='globe'><FaGlobe /></div> */}
    </div>
  );
  const cardContent4 = (
    <div className="card-content2">
      <p>Monetization</p>

      {/* <div className='globe'><FaMoneyBillWave /></div> */}
    </div>
  );

  const cardContent5 = (
    <div className="card-content3">
      <div>
        {" "}
        <p className="comp-name">Company Name</p>
        <p className="glad">Glad to see you again!</p>
      </div>
      <div className="glad1">
        {" "}
        <p>Tap to Explore</p>
        <FaArrowRight />
      </div>
    </div>
  );

  const subcard = (
    <div className="card-content3">
      <div className="head">
        <p className="glad">0%</p>
        <p className="glad">100%</p>
      </div>
      <p className="glad"></p>
      <div className="glad1">
        {" "}
        <p></p>
        <FaArrowRight />
      </div>
    </div>
  );

  const cardContent6 = (
    <div className="card-content4">
      <p className="account">Account Setup Status</p>

      <div className="finish">
        {" "}
        <p>Tap to Explore</p>
        <FaArrowRight />
      </div>
      <Flex gap="small" wrap>
      <svg width="0" height="0">
        <defs>
          <linearGradient id="linearGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: 'rgba(0, 117, 255, 1)', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: 'rgba(0, 117, 255, 0)', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
      </svg><Progress
        type="dashboard"
        strokeColor="url(#linearGradient)"
        percent={95}
        gapDegree={120}
        strokeWidth={10}
        className="progress"
      />
      </Flex>
      <CardComponent
        title={""}
        className={"card1"}
        color={"rgba(6, 11, 40, 0.74)"}
        height={80}
        content={subcard}
      />
    </div>
  );

  return (
    <div className="dashboard">
      <div className="home-cards">
        <CardComponent
          title={"Protection Status"}
          className={"card1"}
          color={"#071436"}
          height={80}
          content={cardContent1}
        />
        <CardComponent
          title={"Today's New Users"}
          className={"card1"}
          color={"#071436"}
          height={80}
          content={cardContent2}
        />
        <CardComponent
          title={"New Reports"}
          className={"card1"}
          color={"#071436"}
          height={80}
          content={cardContent3}
        />
        <CardComponent
          title={"Coming Soon"}
          className={"card1"}
          color={"#071436"}
          height={80}
          content={cardContent4}
        />
      </div>
      <div className="home-cards">
        <CardComponent
          title={"Welcome back,"}
          className={"card2"}
          color={"#071436"}
          height={300}
          content={cardContent5}
        />
        <CardComponent
          title={""}
          className={"card3"}
          color={"#071436"}
          height={300}
          content={cardContent6}
        />
        <CardComponent
          title={"Coming Soon"}
          className={"card4"}
          color={"#071436"}
          height={300}
          content={cardContent4}
        />
      </div>
    </div>
  );
};

export default Dashboard;
