
import CardComponent from '../../components/card/CardComponent'
import ReportChart from '../../components/reportchart/ReportChart'
import '../../styles/css/reports.scss'
import calendar from '../../assets/images/Vector.svg' 
const Reports = () => {

  const reportcard =(
<div>
<div className="report">
  <ReportChart/>
</div>
<div>
  <h1 className='rep'> Newest</h1>
<div className='repicon'><img src={calendar}  className='repimg' /></div>
</div>


</div>
  );

  return (
    <div className='reports-screen'>
<div>
<div className="left-reports">

<div className='drake-reports'>



  
<div className="drake">
<>
    
        <div className="drake-image-container">
         {/* / <img src={imageCard} className="card-image" alt="Card" /> */}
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
          color={"linear-gradient(to right, #060B28 94%, #0A0E23 49%)"}
          height={240}
          content={reportcard}
          
        />



</div>
<div className='latest-reports'>  </div>


</div>

<div className="right-reports"></div>

    </div></div>
  )
}

export default Reports