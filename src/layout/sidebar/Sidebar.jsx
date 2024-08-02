import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import '../../styles/css/sidebar.scss';
import image1 from '../../assets/images/Rectangle 1.png';
import { sidebarItems } from '../../libs/sidebar/generateMenuItems.jsx';
import CardComponent from '../../components/card/CardComponent.jsx';
import iconimg from '../../assets/icons/IONIcon/H/help/circle.png';

const Sidebar = () => {
  const cardContent = (
    <div className='card-content'>
      <p style={{ fontSize: '14px', fontWeight: 700 }}>Need help?</p>
      <p style={{ fontSize: '12px', fontWeight: 400 }}>Please check our docs</p>
      <button className='doc-button'>DOCUMENTATION</button>
    </div>
  );

  return (
    <div id="sidebar" className="d-flex flex-column gradient-background">
      <div className="sidebar-header">
        <img className="logo" src={logo} alt="Logo" />
      </div>
      <div className="mynav">
        {sidebarItems.map((item) => (
          item.type === "heading" ? (
            <div className="sidebar-heading" key={item.name}>
              {item.name}
            </div>
          ) : (
            <div className="nav-item" key={item.name}>
              <NavLink to={item.path} activeClassName="active-link">
                {item.icon && (
                  <span
                    className={`nav-icon ${item.path === window.location.pathname ? 'active' : ''}`}
                  >
                    {React.cloneElement(item.icon, { className: 'custom-icon' })}
                  </span>
                )}
                {item.name}
              </NavLink>
            </div>
          )
        ))}
      </div>
      <div className='side-box1'>
        <img className='side-box1-image' src={image1} alt="Side Box" />
        <div className='side-box1-text'>
          Adi Kol <span className='admin-text'>Admin</span>
        </div>
      </div>
      <div className='side-box2'>
        <CardComponent
          className={'sidebar-card'}
          title={<img src={iconimg} alt="Card Title" className='card-img' />}
          color="rgba(6, 83, 175, 1)"
          content={cardContent}
        />
      </div>
    </div>
  );
};

export default Sidebar;
