import { NavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import '../../styles/css/sidebar.scss';
import image1 from '../../assets/images/Rectangle 1.png'
import { sidebarItems } from '../../libs/sidebar/generateMenuItems.jsx'

const Sidebar = () => {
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
              <NavLink to={item.path}>
              {item.icon && <span className="nav-icon">{item.icon}</span>}
                {item.name}
              </NavLink>
            </div>
          
          )
        ))}

      </div>
    <div className='side-box1'>
<img className='side-box1-image'src={image1}/>
<div className='side-box1-text'>Adi Kol <span className='admin-text'>Admin</span></div>


    </div>
    </div>
  );
};
export default Sidebar;

