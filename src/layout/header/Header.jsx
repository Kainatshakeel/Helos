

import { useState } from 'react';
import { IoSearchOutline } from "react-icons/io5";
import { RiUserFill } from "react-icons/ri";
import { IoIosSettings } from "react-icons/io";
import { FiMenu } from "react-icons/fi";
import { Modal, Input } from 'antd';
import { GoBell } from "react-icons/go";
import '../../styles/css/header.scss';
import SidebarComponent from '../sidebar/Sidebar';


const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <div className='main-header' >
      <div className="menu-icon" onClick={showModal}>
        <FiMenu size={30} />
      </div>
      <div className='right-icons'>
      <div className="search">
        <Input
          placeholder="Search Here" 
          prefix={<IoSearchOutline style={{ fontSize: '20px', fontWeight: '700' }} />}
          style={{ padding: '.5rem ', backgroundColor:'#0F1535' }}
          className='custom-input'
        />
      </div>
     
        <div className='signin-icon'><RiUserFill  />Sign in</div>
       
<IoIosSettings /> <GoBell />
        {/* <img className='pic' src={image} /> */}
      </div>

      <Modal
        visible={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        className="sidebar-modal"
      >
        <SidebarComponent />
      </Modal>
    </div>
  );
};

export default Header;



