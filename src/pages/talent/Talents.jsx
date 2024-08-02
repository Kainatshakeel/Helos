
import '../../styles/css/talents.scss';
import TalentTable from '../../components/table/talentTable';
import { IoIosCube } from "react-icons/io";
import { IoFilterCircleOutline } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import { Button, Input } from 'antd';
import DropDown from '../../components/dropdown/dropDown';

const Talents = () => {
  return (
    <div className='talents-container'>
      <div className='talent-content'>
        <h1 className='talents-heading'>Talents List</h1>

        <div className='items'>
          <Button className='add'>
            <IoIosCube /> ADD NEW
          </Button> 
        
            <DropDown prefix={<IoFilterCircleOutline/>} className='ant-dropdown-trigger' />
         
          <div className="search">
            <Input
              placeholder="Search Here"
              prefix={<IoSearchOutline style={{ fontSize: '20px', fontWeight: '700' }} />}
              style={{ padding: '.5rem', backgroundColor: '#0F1535' }}
              className='custom-input'
            />
          </div>
        </div>
      </div>

      <div className='table'>
        <TalentTable />
      </div>
    </div>
  );
};

export default Talents;
