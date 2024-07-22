import { IoHome } from "react-icons/io5";
import { FaUser, FaCog, FaSignOutAlt } from 'react-icons/fa';



export const sidebarItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: <IoHome color="white"  />
    },
    {
      name: "Talents",
      path: "/talents",
      icon: <FaUser color="white" /> // Add appropriate icon here
    },
    {
      name: "Reports",
      path: "/reports",
      icon: <FaUser color="white" /> // Add appropriate icon here
    },
    {
      name: "Billing",
      path: "/billing",
      icon: <FaUser color="white" /> // Add appropriate icon here
    },
    {
      type: "heading",
      name: "ACCOUNT",
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <FaUser color="white" /> // Add appropriate icon here
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <FaCog color="white" />
    },
    {
      name: "Logout",
      path: "/logout",
      icon: <FaSignOutAlt color="white" />
    },
  ];