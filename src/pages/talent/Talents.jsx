import '../../styles/css/talents.scss'
import TalentTable from '../../components/table/talentTable'
import { IoIosCube } from "react-icons/io";
import { IoFilterCircleOutline } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import {  Input } from 'antd';
const Talents = () => {
  return (
    <div className='talents-container'>
        <div className='talent-content'>
        <h1 className='talents-heading'>Talents List</h1>
       

<div className='items'>
<div className='add'> <IoIosCube /> ADD NEW</div>
<div className='filter'> <IoFilterCircleOutline />FILTER</div>
<div>
      <div className="search">
        <Input
          placeholder="Search Here" 
          prefix={<IoSearchOutline style={{ fontSize: '20px', fontWeight: '700' }} />}
          style={{ padding: '.5rem ', backgroundColor:'#0F1535' }}
          className='custom-input'
        />
      </div></div></div></div>

<div className='table'>
<TalentTable/></div>
    
    </div>
  )
}

export default Talents