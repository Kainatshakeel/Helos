import { IoHome } from "react-icons/io5";
import { FaUser, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { FaFile } from "react-icons/fa";
import { FaMoneyCheck } from "react-icons/fa6";
import { FaArrowDown } from 'react-icons/fa';
import CustomIcon from "../../components/icon/customIcon";



export const sidebarItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: <IoHome/>,
      color:"rgba(6, 83, 175, 1)"
    },
    {
      name: "Talents",
      path: "/talents",
      icon:<CustomIcon style={{ width: '18px', height: '18px' }} />
    },
    {
      name: "Reports",
      path: "/reports",
      icon: <FaFile /> // Add appropriate icon here
    },
    {
      name: "Billing",
      path: "/billing",
      icon: <FaMoneyCheck /> // Add appropriate icon here
    },
    {
      type: "heading",
      name: "ACCOUNT",
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <FaUser /> // Add appropriate icon here
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <FaCog />
    },
    {
      name: "Logout",
      path: "/logout",
      icon: <FaSignOutAlt />
    },
  ];